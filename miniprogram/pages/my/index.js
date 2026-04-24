const app = getApp();

Page({
  data: {
    userInfo: app.globalData.userInfo,
    canUseProfile: typeof wx.getUserProfile === 'function',
    entries: [
      { label: '我上传的作品', path: '/pages/my-posts/index', icon: '稿' },
      { label: '我投过的票', path: '/pages/my-votes/index', icon: '票' },
      { label: '规则说明', path: '/pages/rules/index', icon: '规' }
    ]
  },
  onShow() {
    this.setData({ userInfo: app.globalData.userInfo });
    if (this.getTabBar) {
      const tabBar = this.getTabBar();
      if (tabBar) {
        tabBar.setData({ selected: 3 });
      }
    }
  },
  getProfile() {
    wx.getUserProfile({
      desc: '用于展示头像和昵称',
      success: (res) => {
        const profile = {
          nickName: res.userInfo.nickName || app.globalData.userInfo.nickName,
          avatarUrl: res.userInfo.avatarUrl || app.globalData.userInfo.avatarUrl
        };
        app.setUserProfile(profile);
        this.setData({ userInfo: profile });
      }
    });
  },
  openEntry(event) {
    wx.navigateTo({
      url: event.currentTarget.dataset.path
    });
  }
});
