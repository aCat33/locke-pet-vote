const cloud = require('wx-server-sdk');

cloud.init({
  env: cloud.DYNAMIC_CURRENT_ENV
});

async function safeCheckText(content) {
  if (!content) {
    return {
      ok: false,
      errMsg: '缺少文案内容'
    };
  }

  try {
    const response = await cloud.openapi.security.msgSecCheck({
      content
    });
    return {
      ok: !response || response.errCode === 0
    };
  } catch (error) {
    if (error.errCode === 0) {
      return { ok: true };
    }

    return {
      ok: false,
      errMsg: error.errMsg || '文案审核未通过'
    };
  }
}

exports.main = async (event) => safeCheckText(event.content);
