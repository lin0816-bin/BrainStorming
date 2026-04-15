function formatTime(seconds) {
  const mins = Math.floor(seconds / 60)
  const secs = seconds % 60
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
}

function formatDate(dateString) {
  const date = new Date(dateString)
  const year = date.getFullYear()
  const month = (date.getMonth() + 1).toString().padStart(2, '0')
  const day = date.getDate().toString().padStart(2, '0')
  return `${year}-${month}-${day}`
}

function getHeroTitle(score, total) {
  const percentage = total > 0 ? (score / total) * 100 : 0
  if (percentage >= 81) return { title: '学习英雄', icon: '🦸' }
  if (percentage >= 61) return { title: '学习达人', icon: '⭐' }
  if (percentage >= 41) return { title: '知识学徒', icon: '📚' }
  return { title: '学习新手', icon: '🌱' }
}

function getRandomColor() {
  const colors = [
    '#667eea', '#764ba2', '#f093fb', '#f5576c',
    '#4facfe', '#00f2fe', '#43e97b', '#38f9d7',
    '#fa709a', '#fee140', '#a18cd1', '#fbc2eb'
  ]
  return colors[Math.floor(Math.random() * colors.length)]
}

function debounce(fn, delay = 300) {
  let timer = null
  return function(...args) {
    if (timer) clearTimeout(timer)
    timer = setTimeout(() => {
      fn.apply(this, args)
    }, delay)
  }
}

function throttle(fn, delay = 300) {
  let lastTime = 0
  return function(...args) {
    const now = Date.now()
    if (now - lastTime >= delay) {
      lastTime = now
      fn.apply(this, args)
    }
  }
}

function showToast(title, icon = 'none', duration = 2000) {
  wx.showToast({
    title,
    icon,
    duration
  })
}

function showLoading(title = '加载中...') {
  wx.showLoading({
    title,
    mask: true
  })
}

function hideLoading() {
  wx.hideLoading()
}

function showModal(title, content, options = {}) {
  return new Promise((resolve) => {
    wx.showModal({
      title,
      content,
      confirmColor: '#667eea',
      ...options,
      success: (res) => {
        resolve(res.confirm)
      }
    })
  })
}

function vibrateShort() {
  wx.vibrateShort({
    type: 'light'
  })
}

function vibrateLong() {
  wx.vibrateLong()
}

module.exports = {
  formatTime,
  formatDate,
  getHeroTitle,
  getRandomColor,
  debounce,
  throttle,
  showToast,
  showLoading,
  hideLoading,
  showModal,
  vibrateShort,
  vibrateLong
}
