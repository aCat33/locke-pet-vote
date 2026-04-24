const { getRankList, likePost } = require('../services/api');

function createRankPage(type, pageTitle) {
  return {
    data: {
      type,
      pageTitle,
      currentMode: 'rank',
      modes: [
        { key: 'rank', label: '总榜' },
        { key: 'latest', label: '最新上传' }
      ],
      list: [],
      page: 1,
      pageSize: 30,
      hasMore: true,
      loading: false,
      errorMessage: ''
    },
    onLoad() {
      this.refreshList();
    },
    onShow() {
      if (this.getTabBar) {
        const tabBar = this.getTabBar();
        if (tabBar) {
          tabBar.setData({ selected: type === 1 ? 0 : 1 });
        }
      }
    },
    onPullDownRefresh() {
      this.refreshList().finally(() => wx.stopPullDownRefresh());
    },
    refreshList() {
      this.setData({
        page: 1,
        list: [],
        hasMore: true,
        errorMessage: ''
      });
      return this.fetchList();
    },
    fetchList() {
      if (this.data.loading || !this.data.hasMore) {
        return Promise.resolve();
      }

      this.setData({ loading: true });
      return getRankList(this.data.type, this.data.currentMode, this.data.page, this.data.pageSize)
        .then((result) => {
          const incoming = (result.list || []).map((item) => ({
            ...item,
            typeLabel: this.data.type === 1 ? '炫丑大赛' : '炫彩榜'
          }));
          this.setData({
            list: this.data.list.concat(incoming),
            page: this.data.page + 1,
            hasMore: !!result.hasMore,
            loading: false
          });
        })
        .catch((error) => {
          console.error(error);
          this.setData({
            loading: false,
            errorMessage: '榜单加载失败，请稍后重试'
          });
        });
    },
    loadMore() {
      this.fetchList();
    },
    onSwitchMode(event) {
      const { mode } = event.currentTarget.dataset;
      if (mode === this.data.currentMode) {
        return;
      }

      this.setData({ currentMode: mode });
      this.refreshList();
    },
    onLike(event) {
      const { id, index } = event.currentTarget.dataset;
      const current = this.data.list[index];
      if (!current || current.hasLiked) {
        return;
      }

      likePost(id)
        .then(() => {
          const key = `list[${index}]`;
          this.setData({
            [`${key}.hasLiked`]: true,
            [`${key}.likeCount`]: current.likeCount + 1
          });
          wx.showToast({ title: '投票成功', icon: 'success' });
        })
        .catch((error) => {
          console.error(error);
          wx.showToast({ title: error.message || '投票失败', icon: 'none' });
        });
    },
    openDetail(event) {
      const { id } = event.currentTarget.dataset;
      wx.navigateTo({
        url: `/pages/detail/index?id=${id}`
      });
    }
  };
}

module.exports = {
  createRankPage
};
