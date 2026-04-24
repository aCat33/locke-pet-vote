const { getMyPosts } = require('../../services/api');

Page({
  data: {
    list: [],
    page: 1,
    pageSize: 20,
    hasMore: true,
    loading: false
  },
  onLoad() {
    this.fetchList();
  },
  fetchList() {
    if (this.data.loading || !this.data.hasMore) {
      return;
    }

    this.setData({ loading: true });
    getMyPosts(this.data.page, this.data.pageSize)
      .then((result) => {
        this.setData({
          list: this.data.list.concat(result.list || []),
          page: this.data.page + 1,
          hasMore: !!result.hasMore,
          loading: false
        });
      })
      .catch((error) => {
        console.error(error);
        this.setData({ loading: false });
        wx.showToast({ title: '加载失败', icon: 'none' });
      });
  },
  loadMore() {
    this.fetchList();
  }
});
