App({
  globalData: {
    userInfo: null,
    currentSubject: '',
    questionCount: 10,
    difficulty: 'medium',
    questions: [],
    currentIndex: 0,
    score: 0,
    userAnswers: [],
    totalStudyTime: 0,
    totalQuestions: 0,
    correctQuestions: 0,
    studyHistory: [],
    wrongQuestions: [],
    achievements: [],
    isVip: false
  },

  onLaunch() {
    this.loadUserData()
    this.checkAchievements()
  },

  loadUserData() {
    try {
      const userInfo = wx.getStorageSync('userInfo')
      const studyHistory = wx.getStorageSync('studyHistory') || []
      const wrongQuestions = wx.getStorageSync('wrongQuestions') || []
      const achievements = wx.getStorageSync('achievements') || []
      const isVip = wx.getStorageSync('isVip') || false
      
      let totalStudyTime = 0
      let totalQuestions = 0
      let correctQuestions = 0
      
      studyHistory.forEach(record => {
        totalStudyTime += record.duration || 0
        totalQuestions += record.total || 0
        correctQuestions += record.correct || 0
      })

      this.globalData = {
        ...this.globalData,
        userInfo,
        studyHistory,
        wrongQuestions,
        achievements,
        isVip,
        totalStudyTime,
        totalQuestions,
        correctQuestions
      }
    } catch (e) {
      console.error('加载用户数据失败', e)
    }
  },

  saveStudyHistory(record) {
    const history = this.globalData.studyHistory
    history.unshift({
      ...record,
      id: Date.now(),
      date: new Date().toISOString()
    })
    this.globalData.studyHistory = history
    wx.setStorageSync('studyHistory', history)
    
    this.globalData.totalStudyTime += record.duration || 0
    this.globalData.totalQuestions += record.total || 0
    this.globalData.correctQuestions += record.correct || 0
    
    this.checkAchievements()
  },

  saveWrongQuestion(question) {
    const wrongQuestions = this.globalData.wrongQuestions
    const exists = wrongQuestions.find(q => q.question === question.question)
    if (!exists) {
      wrongQuestions.unshift({
        ...question,
        id: Date.now(),
        date: new Date().toISOString()
      })
      this.globalData.wrongQuestions = wrongQuestions
      wx.setStorageSync('wrongQuestions', wrongQuestions)
    }
  },

  removeWrongQuestion(id) {
    const wrongQuestions = this.globalData.wrongQuestions.filter(q => q.id !== id)
    this.globalData.wrongQuestions = wrongQuestions
    wx.setStorageSync('wrongQuestions', wrongQuestions)
  },

  checkAchievements() {
    const achievements = this.globalData.achievements
    const newAchievements = []

    if (!achievements.includes('first_quiz') && this.globalData.totalQuestions > 0) {
      newAchievements.push({
        id: 'first_quiz',
        name: '初次尝试',
        description: '完成第一次答题',
        icon: '🎯',
        date: new Date().toISOString()
      })
    }

    if (!achievements.find(a => a.id === 'quiz_master') && this.globalData.totalQuestions >= 100) {
      newAchievements.push({
        id: 'quiz_master',
        name: '答题达人',
        description: '累计答对100题',
        icon: '🏆',
        date: new Date().toISOString()
      })
    }

    if (!achievements.find(a => a.id === 'perfect_score') && this.globalData.correctQuestions >= 10) {
      const perfectRecords = this.globalData.studyHistory.filter(r => r.correct === r.total && r.total >= 5)
      if (perfectRecords.length > 0) {
        newAchievements.push({
          id: 'perfect_score',
          name: '完美通关',
          description: '获得一次满分',
          icon: '⭐',
          date: new Date().toISOString()
        })
      }
    }

    if (newAchievements.length > 0) {
      this.globalData.achievements = [...achievements, ...newAchievements]
      wx.setStorageSync('achievements', this.globalData.achievements)
      
      newAchievements.forEach(achievement => {
        wx.showToast({
          title: `获得成就：${achievement.name}`,
          icon: 'none',
          duration: 2000
        })
      })
    }
  },

  saveUserInfo(userInfo) {
    this.globalData.userInfo = userInfo
    wx.setStorageSync('userInfo', userInfo)
  },

  upgradeToVip() {
    this.globalData.isVip = true
    wx.setStorageSync('isVip', true)
  }
})
