const ENV_ID = 'replace-with-your-cloudbase-env-id';

function initCloud() {
  if (!wx.cloud) {
    console.warn('当前基础库不支持云开发');
    return;
  }

  wx.cloud.init({
    env: ENV_ID,
    traceUser: true
  });
}

module.exports = {
  ENV_ID,
  initCloud
};
