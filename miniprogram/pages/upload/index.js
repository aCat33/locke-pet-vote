const app = getApp();
const { addPost } = require('../../services/api');
const { ENV_ID } = require('../../utils/cloudbase');

Page({
  data: {
    typeOptions: [
      { label: '炫丑大赛', value: 1 },
      { label: '炫彩榜', value: 2 }
    ],
    selectedType: 0,
    imagePath: '',
    cloudFileId: '',
    content: '',
    contentLength: 0,
    submitting: false,
    canSubmit: false
  },
  onShow() {
    if (this.getTabBar) {
      const tabBar = this.getTabBar();
      if (tabBar) {
        tabBar.setData({ selected: 2 });
      }
    }
  },
  selectType(event) {
    this.setData({ selectedType: event.currentTarget.dataset.value }, this.updateCanSubmit);
  },
  chooseImage() {
    wx.chooseMedia({
      count: 1,
      mediaType: ['image'],
      sourceType: ['album', 'camera'],
      success: (res) => {
        const file = res.tempFiles[0];
        this.setData({
          imagePath: file.tempFilePath,
          cloudFileId: ''
        }, this.updateCanSubmit);
      }
    });
  },
  onContentInput(event) {
    const content = (event.detail.value || '').trimStart();
    this.setData({
      content,
      contentLength: content.length
    }, this.updateCanSubmit);
  },
  updateCanSubmit() {
    const contentLength = this.data.content.trim().length;
    this.setData({
      canSubmit: !!this.data.imagePath && !!this.data.selectedType && contentLength >= 10 && contentLength <= 30
    });
  },
  ensureImageUploaded() {
    if (this.data.cloudFileId) {
      return Promise.resolve(this.data.cloudFileId);
    }

    const extension = this.data.imagePath.split('.').pop() || 'jpg';
    const cloudPath = `lock-posts/${Date.now()}-${Math.random().toString(16).slice(2)}.${extension}`;
    return wx.cloud.uploadFile({
      cloudPath,
      filePath: this.data.imagePath,
      config: {
        env: ENV_ID
      }
    }).then((res) => {
      this.setData({ cloudFileId: res.fileID });
      return res.fileID;
    });
  },
  submitPost() {
    const content = this.data.content.trim();
    if (!this.data.canSubmit || this.data.submitting) {
      return;
    }

    this.setData({ submitting: true });
    this.ensureImageUploaded()
      .then((fileId) => addPost({
        image: fileId,
        content,
        type: this.data.selectedType,
        authorNickname: app.globalData.userInfo.nickName
      }))
      .then(() => {
        wx.showToast({
          title: '已提交审核',
          icon: 'success'
        });
        this.setData({
          selectedType: 0,
          imagePath: '',
          cloudFileId: '',
          content: '',
          contentLength: 0,
          submitting: false,
          canSubmit: false
        });
      })
      .catch((error) => {
        console.error(error);
        this.setData({ submitting: false });
        wx.showToast({
          title: error.message || '提交失败',
          icon: 'none'
        });
      });
  }
});
