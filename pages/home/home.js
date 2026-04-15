const app = getApp()
const ai = require('../../utils/ai')
const tools = require('../../utils/tools')

Page({
  data: {
    userInfo: null,
    totalQuestions: 0,
    correctRate: 0,
    studyDays: 1,
    todayCount: 0,
    hotThemes: [
      { name: 'JavaScript', icon: '💻' },
      { name: '前端开发知识', icon: '🌐' },
      { name: '中国历史', icon: '📜' },
      { name: '英语单词', icon: '🔤' },
      { name: '科学常识', icon: '🔬' },
      { name: '地理知识', icon: '🌍' }
    ],
    recentHistory: [],
    newAchievements: []
  },

  onLoad() {
    this.loadData()
  },

  onShow() {
    this.loadData()
  },

  loadData() {
    const userInfo = app.globalData.userInfo
    const totalQuestions = app.globalData.totalQuestions
    const correctQuestions = app.globalData.correctQuestions
    const studyHistory = app.globalData.studyHistory
    const achievements = app.globalData.achievements

    let correctRate = 0
    if (totalQuestions > 0) {
      correctRate = Math.round((correctQuestions / totalQuestions) * 100)
    }

    const today = new Date().toDateString()
    let todayCount = 0
    for (let i = 0; i < studyHistory.length; i++) {
      const r = studyHistory[i]
      if (new Date(r.date).toDateString() === today) {
        todayCount += r.total
      }
    }

    let uniqueDays = 1
    const daySet = new Set()
    for (let i = 0; i < studyHistory.length; i++) {
      daySet.add(new Date(studyHistory[i].date).toDateString())
    }
    if (daySet.size > 0) {
      uniqueDays = daySet.size
    }

    this.setData({
      userInfo,
      totalQuestions,
      correctRate,
      studyDays: uniqueDays,
      todayCount,
      recentHistory: studyHistory.slice(0, 3).map(r => ({
        ...r,
        dateText: tools.formatDate(r.date)
      })),
      newAchievements: achievements.slice(-2).reverse()
    })
  },

  getUserInfo() {
    wx.getUserProfile({
      desc: '用于完善用户资料',
      success: (res) => {
        app.saveUserInfo(res.userInfo)
        this.setData({
          userInfo: res.userInfo
        })
        tools.showToast('登录成功！', 'success')
      },
      fail: () => {
        tools.showToast('需要授权才能享受完整功能')
      }
    })
  },

  quickStart() {
    wx.navigateTo({
      url: '/pages/theme-setting/theme-setting'
    })
  },

  goToThemeSetting() {
    wx.navigateTo({
      url: '/pages/theme-setting/theme-setting'
    })
  },

  async selectTheme(e) {
    const theme = e.currentTarget.dataset.theme
    app.globalData.currentSubject = theme
    app.globalData.questionCount = 10
    app.globalData.difficulty = 'medium'
    
    wx.showLoading({ title: '生成题目中...' })
    
    try {
      const questions = await ai.generateQuestionsByAI(theme, 10)
      app.globalData.questions = questions
      app.globalData.currentIndex = 0
      app.globalData.score = 0
      app.globalData.userAnswers = []
      
      wx.hideLoading()
      wx.navigateTo({
        url: '/pages/quiz/quiz'
      })
    } catch (error) {
      wx.hideLoading()
      tools.showToast('生成题目失败，请重试')
    }
  },

  reviewHistory(e) {
    const item = e.currentTarget.dataset.item
    tools.showToast('功能开发中...')
  },

  goToProfile() {
    wx.switchTab({
      url: '/pages/profile/profile'
    })
  },

  onShareAppMessage() {
    return {
      title: '学习英雄 - AI问答引导式学习',
      path: '/pages/home/home',
      imageUrl: '/assets/share-cover.png'
    }
  }
})
