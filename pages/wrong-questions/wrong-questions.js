const app = getApp()
const tools = require('../../utils/tools')

Page({
  data: {
    wrongQuestions: []
  },

  onLoad() {
    this.loadWrongQuestions()
  },

  onShow() {
    this.loadWrongQuestions()
  },

  loadWrongQuestions() {
    const wrongQuestions = app.globalData.wrongQuestions || []
    this.setData({
      wrongQuestions: wrongQuestions.map(q => ({
        ...q,
        dateText: tools.formatDate(q.date)
      }))
    })
  },

  removeQuestion(e) {
    const id = e.currentTarget.dataset.id
    tools.showModal('提示', '确定要移除此错题吗？').then(confirm => {
      if (confirm) {
        app.removeWrongQuestion(id)
        this.loadWrongQuestions()
        tools.showToast('已移除', 'success')
      }
    })
  },

  reviewQuestion(e) {
    const item = e.currentTarget.dataset.item
    tools.showModal('标记已掌握', '标记后该题将从错题本移除，确定吗？').then(confirm => {
      if (confirm) {
        app.removeWrongQuestion(item.id)
        this.loadWrongQuestions()
        tools.showToast('太棒了！继续加油！', 'success')
      }
    })
  },

  startPractice() {
    if (this.data.wrongQuestions.length === 0) {
      tools.showToast('暂无可练习的错题')
      return
    }

    const questions = this.data.wrongQuestions.slice(0, 10).map(q => ({
      question: q.question,
      options: q.options,
      answer: q.answer,
      explanation: q.explanation
    }))

    app.globalData.questions = questions
    app.globalData.currentSubject = '错题练习'
    app.globalData.currentIndex = 0
    app.globalData.score = 0
    app.globalData.userAnswers = []

    wx.navigateTo({
      url: '/pages/quiz/quiz'
    })
  },

  clearAll() {
    if (this.data.wrongQuestions.length === 0) {
      return
    }

    tools.showModal('清空错题本', '确定要清空所有错题吗？此操作不可恢复。').then(confirm => {
      if (confirm) {
        this.data.wrongQuestions.forEach(q => {
          app.removeWrongQuestion(q.id)
        })
        this.loadWrongQuestions()
        tools.showToast('已清空错题本', 'success')
      }
    })
  },

  goStudy() {
    wx.switchTab({
      url: '/pages/home/home'
    })
  }
})
