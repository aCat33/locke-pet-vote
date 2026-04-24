function formatRelativeTime(input) {
  if (!input) {
    return '刚刚上传';
  }

  const date = input instanceof Date ? input : new Date(input);
  const diff = Date.now() - date.getTime();
  const hour = 60 * 60 * 1000;
  const day = 24 * hour;

  if (diff < hour) {
    const minutes = Math.max(1, Math.floor(diff / (60 * 1000)));
    return `${minutes}分钟前`;
  }

  if (diff < day) {
    return `${Math.floor(diff / hour)}小时前`;
  }

  return `${Math.floor(diff / day)}天前`;
}

function normalizePost(item) {
  const createTime = item.createTime && item.createTime.toDate ? item.createTime.toDate() : item.createTime;
  return {
    ...item,
    id: item._id,
    likeCount: item.likeCount || 0,
    timeText: formatRelativeTime(createTime),
    statusText: getStatusText(item.status)
  };
}

function getStatusText(status) {
  if (status === 1) {
    return '已通过';
  }

  if (status === 2) {
    return '未通过';
  }

  return '待审核';
}

module.exports = {
  formatRelativeTime,
  normalizePost,
  getStatusText
};
