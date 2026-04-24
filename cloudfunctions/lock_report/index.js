const cloud = require('wx-server-sdk');

cloud.init({
  env: cloud.DYNAMIC_CURRENT_ENV
});

const db = cloud.database();

exports.main = async (event) => {
  const { OPENID } = cloud.getWXContext();
  const { postId, reason = 'default' } = event;

  if (!postId) {
    throw new Error('缺少作品ID');
  }

  await db.collection('lock_report').add({
    data: {
      postId,
      openid: OPENID,
      reason,
      createTime: db.serverDate()
    }
  });

  return {
    success: true
  };
};
