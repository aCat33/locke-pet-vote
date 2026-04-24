const cloud = require('wx-server-sdk');

cloud.init({
  env: cloud.DYNAMIC_CURRENT_ENV
});

const db = cloud.database();
const _ = db.command;

async function injectLikedState(list, openid) {
  if (!list.length) {
    return list;
  }

  const ids = list.map((item) => item._id);
  const votesRes = await db.collection('lock_vote')
    .where({
      openid,
      postId: _.in(ids)
    })
    .get();

  const votedSet = new Set(votesRes.data.map((item) => item.postId));
  return list.map((item) => ({
    ...item,
    hasLiked: votedSet.has(item._id)
  }));
}

exports.main = async (event) => {
  const { OPENID } = cloud.getWXContext();
  const { type, page = 1, pageSize = 30 } = event;

  if (![1, 2].includes(type)) {
    throw new Error('榜单类型错误');
  }

  const limit = Math.min(Number(pageSize) || 30, 30);
  const skip = (Math.max(Number(page), 1) - 1) * limit;
  const fromDate = new Date(Date.now() - 24 * 60 * 60 * 1000);

  const result = await db.collection('lock_post')
    .where({
      type,
      status: 1,
      createTime: _.gte(fromDate)
    })
    .orderBy('createTime', 'desc')
    .skip(skip)
    .limit(limit + 1)
    .get();

  const list = result.data.slice(0, limit);
  return {
    list: await injectLikedState(list, OPENID),
    hasMore: result.data.length > limit
  };
};
