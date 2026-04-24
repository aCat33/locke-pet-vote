Component({
  data: {
    selected: 0,
    tabs: [
      { text: '炫丑榜', pagePath: '/pages/rank-ugly/index', iconText: '丑' },
      { text: '炫彩榜', pagePath: '/pages/rank-color/index', iconText: '彩' },
      { text: '上传', pagePath: '/pages/upload/index', iconText: '+' },
      { text: '我的', pagePath: '/pages/my/index', iconText: '我' }
    ]
  },
  methods: {
    switchTab(event) {
      const { path, index } = event.currentTarget.dataset;
      if (index === this.data.selected) {
        return;
      }

      wx.switchTab({ url: path });
    }
  }
});
