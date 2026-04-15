function saveHistory(history) {
  try {
    wx.setStorageSync('quizHistory', history)
    return true
  } catch (e) {
    console.error('保存历史记录失败', e)
    return false
  }
}

function getHistory() {
  try {
    return wx.getStorageSync('quizHistory') || []
  } catch (e) {
    console.error('获取历史记录失败', e)
    return []
  }
}

function clearHistory() {
  try {
    wx.removeStorageSync('quizHistory')
    return true
  } catch (e) {
    console.error('清除历史记录失败', e)
    return false
  }
}

function saveUserInfo(userInfo) {
  try {
    wx.setStorageSync('userInfo', userInfo)
    return true
  } catch (e) {
    console.error('保存用户信息失败', e)
    return false
  }
}

function getUserInfo() {
  try {
    return wx.getStorageSync('userInfo') || null
  } catch (e) {
    console.error('获取用户信息失败', e)
    return null
  }
}

function saveWrongQuestions(wrongQuestions) {
  try {
    wx.setStorageSync('wrongQuestions', wrongQuestions)
    return true
  } catch (e) {
    console.error('保存错题失败', e)
    return false
  }
}

function getWrongQuestions() {
  try {
    return wx.getStorageSync('wrongQuestions') || []
  } catch (e) {
    console.error('获取错题失败', e)
    return []
  }
}

function saveAchievements(achievements) {
  try {
    wx.setStorageSync('achievements', achievements)
    return true
  } catch (e) {
    console.error('保存成就失败', e)
    return false
  }
}

function getAchievements() {
  try {
    return wx.getStorageSync('achievements') || []
  } catch (e) {
    console.error('获取成就失败', e)
    return []
  }
}

function saveSettings(settings) {
  try {
    wx.setStorageSync('settings', settings)
    return true
  } catch (e) {
    console.error('保存设置失败', e)
    return false
  }
}

function getSettings() {
  try {
    return wx.getStorageSync('settings') || {
      soundEnabled: true,
      vibrationEnabled: true,
      autoSave: true
    }
  } catch (e) {
    console.error('获取设置失败', e)
    return {
      soundEnabled: true,
      vibrationEnabled: true,
      autoSave: true
    }
  }
}

module.exports = {
  saveHistory,
  getHistory,
  clearHistory,
  saveUserInfo,
  getUserInfo,
  saveWrongQuestions,
  getWrongQuestions,
  saveAchievements,
  getAchievements,
  saveSettings,
  getSettings
}
