const cloud = require('wx-server-sdk');

cloud.init({
  env: cloud.DYNAMIC_CURRENT_ENV
});

const db = cloud.database();
const _ = db.command;

exports.main = async (event) => {
  const { postId } = event;
  const { OPENID } = cloud.getWXContext();

  if (!postId) {
    throw new Error('缺少作品ID');
  }

  return db.runTransaction(async (transaction) => {
    const postRes = await transaction.collection('lock_post').doc(postId).get();
    const post = postRes.data;

    if (!post || post.status !== 1) {
      throw new Error('作品不可投票');
    }

    const voteRes = await transaction.collection('lock_vote')
      .where({
        openid: OPENID,
        postId
      })
      .limit(1)
      .get();

    if (voteRes.data.length) {
      throw new Error('你已经投过票了');
    }

    await transaction.collection('lock_vote').add({
      data: {
        openid: OPENID,
        postId,
        voteTime: db.serverDate()
      }
    });

    await transaction.collection('lock_post').doc(postId).update({
      data: {
        likeCount: _.inc(1)
      }
    });

    return {
      success: true
    };
  });
};
