const cloud = require('wx-server-sdk');

cloud.init({
  env: cloud.DYNAMIC_CURRENT_ENV
});

const db = cloud.database();

exports.main = async (event) => {
  const { OPENID } = cloud.getWXContext();
  const { page = 1, pageSize = 20 } = event;
  const limit = Math.min(Number(pageSize) || 20, 20);
  const skip = (Math.max(Number(page), 1) - 1) * limit;

  const result = await db.collection('lock_post')
    .where({
      openid: OPENID
    })
    .orderBy('createTime', 'desc')
    .skip(skip)
    .limit(limit + 1)
    .get();

  return {
    list: result.data.slice(0, limit),
    hasMore: result.data.length > limit
  };
};
