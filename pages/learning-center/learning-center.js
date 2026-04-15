const app = getApp();
const tools = require("../../utils/tools");

Page({
  data: {
    studyHistory: [],
    recentHistory: [],
    achievements: [],
    recentAchievements: [],
    wrongQuestions: [],
    studyDays: 0,
  },

  onLoad() {
    this.loadData();
  },

  onShow() {
    this.loadData();
  },

  loadData() {
    const studyHistory = app.globalData.studyHistory || [];
    const achievements = app.globalData.achievements || [];
    const wrongQuestions = app.globalData.wrongQuestions || [];

    const daySet = new Set()
    for (let i = 0; i < studyHistory.length; i++) {
      daySet.add(new Date(studyHistory[i].date).toDateString())
    }
    const uniqueDays = daySet.size

    const recentHistory = []
    for (let i = 0; i < studyHistory.length && i < 5; i++) {
      const r = studyHistory[i]
      let percent = 0
      if (r.total > 0) {
        percent = Math.round((r.correct / r.total) * 100)
      }
      recentHistory.push({
        ...r,
        dateText: tools.formatDate(r.date),
        durationText: tools.formatTime(r.duration || 0),
        percent: percent
      })
    }
    
    let recentAchievements = []
    for (let i = achievements.length - 1; i >= 0 && recentAchievements.length < 4; i--) {
      recentAchievements.push(achievements[i])
    }

    this.setData({
      studyHistory,
      recentHistory,
      achievements,
      recentAchievements,
      wrongQuestions,
      studyDays: uniqueDays,
    });
  },

  viewHistory() {
    this.viewAllHistory();
  },

  viewAllHistory() {
    tools.showToast("学习记录功能开发中...");
  },

  viewAchievements() {
    this.viewAllAchievements();
  },

  viewAllAchievements() {
    tools.showToast("成就系统开发中...");
  },

  viewWrongQuestions() {
    wx.navigateTo({
      url: "/pages/wrong-questions/wrong-questions",
    });
  },

  viewReport() {
    tools.showToast("学习报告功能开发中...");
  },

  startPractice() {
    wx.switchTab({
      url: "/pages/home/home",
    });
  },

  shareApp() {
    wx.showShareMenu({
      withShareTicket: true,
    });
  },

  onShareAppMessage() {
    return {
      title: "学习英雄 - AI问答引导式学习",
      path: "/pages/home/home",
      imageUrl: "/assets/share-cover.png",
    };
  },
});
