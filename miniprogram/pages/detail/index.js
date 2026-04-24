const { getPostDetail, likePost, reportPost } = require('../../services/api');

Page({
  data: {
    id: '',
    item: null,
    loading: true
  },
  onLoad(options) {
    this.setData({ id: options.id || '' });
    this.loadDetail();
  },
  loadDetail() {
    this.setData({ loading: true });
    getPostDetail(this.data.id)
      .then((result) => {
        this.setData({
          item: result.item,
          loading: false
        });
      })
      .catch((error) => {
        console.error(error);
        this.setData({
          item: null,
          loading: false
        });
      });
  },
  onLike() {
    if (!this.data.item || this.data.item.hasLiked) {
      return;
    }

    likePost(this.data.id)
      .then(() => {
        this.setData({
          'item.hasLiked': true,
          'item.likeCount': this.data.item.likeCount + 1
        });
        wx.showToast({ title: '投票成功', icon: 'success' });
      })
      .catch((error) => {
        console.error(error);
        wx.showToast({ title: error.message || '投票失败', icon: 'none' });
      });
  },
  onReport() {
    reportPost(this.data.id)
      .then(() => {
        wx.showToast({ title: '已提交举报', icon: 'success' });
      })
      .catch((error) => {
        console.error(error);
        wx.showToast({ title: error.message || '举报失败', icon: 'none' });
      });
  },
  onShareAppMessage() {
    if (!this.data.item) {
      return {
        title: '快来给我投票',
        path: '/pages/rank-ugly/index'
      };
    }

    return {
      title: `${this.data.item.content}，快来给我投票`,
      path: `/pages/detail/index?id=${this.data.id}`,
      imageUrl: this.data.item.image
    };
  }
});
