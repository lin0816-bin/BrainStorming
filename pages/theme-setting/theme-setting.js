const app = getApp()
const ai = require('../../utils/ai')
const tools = require('../../utils/tools')

Page({
  data: {
    subject: '',
    questionCount: 10,
    difficulty: 'medium',
    loading: false,
    quickThemes: ['JavaScript', '前端开发知识', '中国历史', '英语单词', '科学常识', '地理知识']
  },

  onLoad(options) {
    if (options.subject) {
      this.setData({ subject: options.subject })
    }
  },

  onSubjectInput(e) {
    this.setData({
      subject: e.detail.value
    })
  },

  selectTheme(e) {
    const theme = e.currentTarget.dataset.theme
    this.setData({
      subject: theme
    })
  },

  selectCount(e) {
    const count = parseInt(e.currentTarget.dataset.count)
    this.setData({
      questionCount: count
    })
  },

  selectDifficulty(e) {
    const difficulty = e.currentTarget.dataset.difficulty
    this.setData({
      difficulty
    })
  },

  async startQuiz() {
    if (!this.data.subject.trim()) {
      tools.showToast('请输入学习主题')
      return
    }

    this.setData({ loading: true })

    app.globalData.currentSubject = this.data.subject
    app.globalData.questionCount = this.data.questionCount
    app.globalData.difficulty = this.data.difficulty
    app.globalData.currentIndex = 0
    app.globalData.score = 0
    app.globalData.userAnswers = []

    try {
      const questions = await ai.generateQuestionsByAI(
        this.data.subject,
        this.data.questionCount,
        this.data.difficulty
      )

      app.globalData.questions = questions

      this.setData({ loading: false })
      wx.navigateTo({
        url: '/pages/quiz/quiz'
      })
    } catch (error) {
      console.error('生成题目失败:', error)
      this.setData({ loading: false })
      tools.showToast('生成题目失败，请重试')
    }
  }
})
