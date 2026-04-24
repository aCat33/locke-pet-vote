const DEFAULT_AVATAR = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="128" height="128"><rect width="128" height="128" rx="64" fill="%236B5BED"/><circle cx="64" cy="50" r="24" fill="%23ffffff" fill-opacity="0.88"/><path d="M28 108c6-18 21-30 36-30s30 12 36 30" fill="%23ffffff" fill-opacity="0.88"/></svg>';

function getDefaultAvatar() {
  return DEFAULT_AVATAR;
}

function getFallbackNickname() {
  return '洛克游客';
}

module.exports = {
  getDefaultAvatar,
  getFallbackNickname
};
