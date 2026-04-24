const cloud = require('wx-server-sdk');

cloud.init({
  env: cloud.DYNAMIC_CURRENT_ENV
});

const db = cloud.database();
const _ = db.command;

exports.main = async (event) => {
  const { OPENID } = cloud.getWXContext();
  const { page = 1, pageSize = 20 } = event;
  const limit = Math.min(Number(pageSize) || 20, 20);
  const skip = (Math.max(Number(page), 1) - 1) * limit;

  const voteRes = await db.collection('lock_vote')
    .where({
      openid: OPENID
    })
    .orderBy('voteTime', 'desc')
    .skip(skip)
    .limit(limit + 1)
    .get();

  const voteList = voteRes.data.slice(0, limit);
  const postIds = voteList.map((item) => item.postId);

  if (!postIds.length) {
    return {
      list: [],
      hasMore: voteRes.data.length > limit
    };
  }

  const postRes = await db.collection('lock_post')
    .where({
      _id: _.in(postIds)
    })
    .get();

  const postMap = new Map(postRes.data.map((item) => [item._id, item]));
  const list = voteList
    .map((vote) => {
      const post = postMap.get(vote.postId);
      if (!post) {
        return null;
      }
      return {
        ...post,
        hasLiked: true
      };
    })
    .filter(Boolean);

  return {
    list,
    hasMore: voteRes.data.length > limit
  };
};
