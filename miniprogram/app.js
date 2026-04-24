const { initCloud } = require('./utils/cloudbase');
const { getDefaultAvatar, getFallbackNickname } = require('./utils/user');

App({
  globalData: {
    cloudReady: false,
    userInfo: {
      nickName: getFallbackNickname(),
      avatarUrl: getDefaultAvatar()
    }
  },
  onLaunch() {
    initCloud();
    this.globalData.cloudReady = true;
    this.loadUserProfile();
  },
  loadUserProfile() {
    const cached = wx.getStorageSync('lock_user_profile');
    if (cached) {
      this.globalData.userInfo = cached;
    }
  },
  setUserProfile(profile) {
    this.globalData.userInfo = profile;
    wx.setStorageSync('lock_user_profile', profile);
  }
});
