const app = getApp()
const tools = require('../../utils/tools')

Page({
  data: {
    score: 0,
    total: 0,
    percent: 0,
    duration: 0,
    durationText: '00:00',
    heroInfo: { title: '学习新手', icon: '🌱' },
    subject: '',
    reviewList: []
  },

  onLoad() {
    this.initResult()
  },

  initResult() {
    const score = app.globalData.score
    const total = app.globalData.questions.length
    const percent = total > 0 ? Math.round((score / total) * 100) : 0
    const heroInfo = tools.getHeroTitle(score, total)
    const subject = app.globalData.currentSubject
    const questions = app.globalData.questions
    const userAnswers = app.globalData.userAnswers || []

    const lastHistory = app.globalData.studyHistory[0]
    const duration = lastHistory?.duration || 0

    const reviewList = questions.map((q, index) => {
      const answer = userAnswers.find(a => a.questionIndex === index)
      return {
        question: q.question,
        isCorrect: answer?.isCorrect ?? false,
        answerIndex: q.answer,
        correctAnswer: q.options[q.answer],
        explanation: q.explanation,
        expanded: false
      }
    })

    this.setData({
      score,
      total,
      percent,
      duration,
      durationText: tools.formatTime(duration),
      heroInfo,
      subject,
      reviewList
    })
  },

  toggleExpand(e) {
    const index = e.currentTarget.dataset.index
    const key = `reviewList[${index}].expanded`
    this.setData({
      [key]: !this.data.reviewList[index].expanded
    })
  },

  tryAgain() {
    const subject = this.data.subject
    const questionCount = this.data.total
    const ai = require('../../utils/ai')
    
    wx.showLoading({ title: '生成题目中...' })
    
    const questions = ai.generateQuestions(subject, questionCount)
    app.globalData.questions = questions
    app.globalData.currentIndex = 0
    app.globalData.score = 0
    app.globalData.userAnswers = []
    
    setTimeout(() => {
      wx.hideLoading()
      wx.redirectTo({
        url: '/pages/quiz/quiz'
      })
    }, 500)
  },

  changeTheme() {
    wx.reLaunch({
      url: '/pages/home/home'
    })
  },

  onShareAppMessage() {
    return {
      title: `我在学习英雄获得了「${this.data.heroInfo.title}」称号！得分：${this.data.score}/${this.data.total}`,
      path: '/pages/home/home',
      imageUrl: '/assets/share-cover.png'
    }
  }
})
