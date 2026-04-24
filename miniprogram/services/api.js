const { normalizePost } = require('../utils/format');

function callFunction(name, data) {
  return wx.cloud.callFunction({
    name,
    data
  }).then((res) => res.result || {});
}

function getRankList(type, mode, page, pageSize) {
  const fnName = mode === 'latest' ? 'lock_get_latest' : 'lock_get_rank';
  return callFunction(fnName, { type, page, pageSize }).then((result) => ({
    ...result,
    list: (result.list || []).map(normalizePost)
  }));
}

function getPostDetail(id) {
  return callFunction('lock_get_rank', {
    detailId: id
  }).then((result) => ({
    ...result,
    item: result.item ? normalizePost(result.item) : null
  }));
}

function likePost(postId) {
  return callFunction('lock_like', { postId });
}

function addPost(payload) {
  return callFunction('lock_add_post', payload);
}

function getMyPosts(page, pageSize) {
  return callFunction('lock_my_posts', { page, pageSize }).then((result) => ({
    ...result,
    list: (result.list || []).map(normalizePost)
  }));
}

function getMyVotes(page, pageSize) {
  return callFunction('lock_my_votes', { page, pageSize }).then((result) => ({
    ...result,
    list: (result.list || []).map(normalizePost)
  }));
}

function reportPost(postId) {
  return callFunction('lock_report', { postId });
}

module.exports = {
  addPost,
  getMyPosts,
  getMyVotes,
  getPostDetail,
  getRankList,
  likePost,
  reportPost
};
