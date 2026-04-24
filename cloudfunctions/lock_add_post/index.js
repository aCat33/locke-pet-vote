const cloud = require('wx-server-sdk');

cloud.init({
  env: cloud.DYNAMIC_CURRENT_ENV
});

const db = cloud.database();
const _ = db.command;

async function safeCheckImage(fileID) {
  try {
    await cloud.openapi.security.imgSecCheck({
      media: {
        url: fileID
      }
    });
    return { ok: true };
  } catch (error) {
    return {
      ok: error.errCode === 0,
      errMsg: error.errMsg || '图片审核未通过'
    };
  }
}

async function safeCheckText(content) {
  try {
    await cloud.openapi.security.msgSecCheck({ content });
    return { ok: true };
  } catch (error) {
    return {
      ok: error.errCode === 0,
      errMsg: error.errMsg || '文案审核未通过'
    };
  }
}

exports.main = async (event) => {
  const { image, content, type, authorNickname = '洛克游客' } = event;
  const { OPENID } = cloud.getWXContext();

  if (!image || !content || ![1, 2].includes(type)) {
    throw new Error('参数不完整');
  }

  const trimmed = String(content).trim();
  if (trimmed.length < 10 || trimmed.length > 30) {
    throw new Error('介绍文字需为10到30字');
  }

  const latestPostRes = await db.collection('lock_post')
    .where({
      openid: OPENID
    })
    .orderBy('createTime', 'desc')
    .limit(1)
    .get();

  const latestPost = latestPostRes.data[0];
  if (latestPost && latestPost.createTime) {
    const diff = Date.now() - new Date(latestPost.createTime).getTime();
    if (diff < 24 * 60 * 60 * 1000) {
      throw new Error('每24小时只能上传1张作品');
    }
  }

  const [imageCheck, textCheck] = await Promise.all([
    safeCheckImage(image),
    safeCheckText(trimmed)
  ]);

  if (!imageCheck.ok) {
    throw new Error(imageCheck.errMsg || '图片审核未通过');
  }

  if (!textCheck.ok) {
    throw new Error(textCheck.errMsg || '文案审核未通过');
  }

  const result = await db.collection('lock_post').add({
    data: {
      image,
      content: trimmed,
      type,
      likeCount: 0,
      openid: OPENID,
      status: 0,
      createTime: db.serverDate(),
      authorNickname
    }
  });

  return {
    success: true,
    id: result._id
  };
};
