const cloud = require('wx-server-sdk');

cloud.init({
  env: cloud.DYNAMIC_CURRENT_ENV
});

async function safeCheckImage(fileID) {
  if (!fileID) {
    return {
      ok: false,
      errMsg: '缺少图片资源'
    };
  }

  try {
    const response = await cloud.openapi.security.imgSecCheck({
      media: {
        url: fileID
      }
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
      errMsg: error.errMsg || '图片审核未通过'
    };
  }
}

exports.main = async (event) => safeCheckImage(event.fileID);
