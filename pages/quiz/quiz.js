const app = getApp()
const tools = require('../../utils/tools')

Page({
  data: {
    subject: '',
    questions: [],
    currentIndex: 0,
    totalCount: 0,
    score: 0,
    currentQuestion: null,
    optionStatus: [],
    showExplanation: false,
    answered: false,
    progressPercent: 0,
    showTimer: true,
    timeText: '00:00',
    startTime: null,
    timer: null
  },

  onLoad() {
    this.initQuiz()
    this.startTimer()
  },

  onUnload() {
    this.stopTimer()
  },

  initQuiz() {
    const subject = app.globalData.currentSubject
    const questions = app.globalData.questions
    const currentIndex = app.globalData.currentIndex
    const score = app.globalData.score

    this.setData({
      subject,
      questions,
      currentIndex,
      totalCount: questions.length,
      score,
      currentQuestion: questions[currentIndex],
      optionStatus: [],
      showExplanation: false,
      answered: false,
      progressPercent: (currentIndex / questions.length) * 100,
      startTime: Date.now()
    })
  },

  startTimer() {
    this.setData({ startTime: Date.now() })
    this.data.timer = setInterval(() => {
      const elapsed = Math.floor((Date.now() - this.data.startTime) / 1000)
      this.setData({
        timeText: tools.formatTime(elapsed)
      })
    }, 1000)
  },

  stopTimer() {
    if (this.data.timer) {
      clearInterval(this.data.timer)
    }
  },

  selectOption(e) {
    if (this.data.answered) return

    const selectedIndex = e.currentTarget.dataset.index
    const correctIndex = this.data.currentQuestion.answer
    const optionStatus = this.data.questions.map(() => '')

    const isCorrect = selectedIndex === correctIndex

    if (isCorrect) {
      optionStatus[selectedIndex] = 'correct'
      this.setData({
        score: this.data.score + 1
      })
      tools.vibrateShort()
    } else {
      optionStatus[selectedIndex] = 'wrong'
      optionStatus[correctIndex] = 'correct'
      app.saveWrongQuestion(this.data.currentQuestion)
      tools.vibrateLong()
    }

    app.globalData.userAnswers.push({
      questionIndex: this.data.currentIndex,
      selectedIndex,
      isCorrect
    })

    this.setData({
      optionStatus,
      showExplanation: true,
      answered: true
    })

    app.globalData.score = this.data.score
  },

  goToNext() {
    const nextIndex = this.data.currentIndex + 1

    if (nextIndex >= this.data.questions.length) {
      this.finishQuiz()
      return
    }

    app.globalData.currentIndex = nextIndex
    this.setData({
      currentIndex: nextIndex,
      currentQuestion: this.data.questions[nextIndex],
      optionStatus: [],
      showExplanation: false,
      answered: false,
      progressPercent: (nextIndex / this.data.questions.length) * 100
    })
  },

  finishQuiz() {
    this.stopTimer()

    const duration = Math.floor((Date.now() - this.data.startTime) / 1000)

    app.saveStudyHistory({
      subject: this.data.subject,
      total: this.data.totalCount,
      correct: this.data.score,
      duration,
      difficulty: app.globalData.difficulty
    })

    wx.redirectTo({
      url: '/pages/result/result'
    })
  },

  get isLastQuestion() {
    return this.data.currentIndex === this.data.questions.length - 1
  }
})
