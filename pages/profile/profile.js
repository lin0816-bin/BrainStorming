const app = getApp();
const tools = require("../../utils/tools");

Page({
  data: {
    userInfo: null,
    userId: "Hero001",
    isVip: false,
    totalQuestions: 0,
    correctRate: 0,
    studyDays: 0,
  },

  onLoad() {
    this.loadData();
  },

  onShow() {
    this.loadData();
  },

  loadData() {
    const userInfo = app.globalData.userInfo || {};
    const isVip = app.globalData.isVip;
    const totalQuestions = app.globalData.totalQuestions;
    const correctQuestions = app.globalData.correctQuestions;
    const studyHistory = app.globalData.studyHistory || [];

    const correctRate =
      totalQuestions > 0
        ? Math.round((correctQuestions / totalQuestions) * 100)
        : 0;

    const uniqueDays =
      new Set(studyHistory.map((r) => new Date(r.date).toDateString())).size ||
      0;

    this.setData({
      userInfo,
      isVip,
      totalQuestions,
      correctRate,
      studyDays: uniqueDays,
    });
  },

  editProfile() {
    wx.getUserProfile({
      desc: "用于完善用户资料",
      success: (res) => {
        app.saveUserInfo(res.userInfo);
        this.setData({
          userInfo: res.userInfo,
        });
        tools.showToast("资料更新成功！", "success");
      },
      fail: () => {
        tools.showToast("需要授权才能更新资料");
      },
    });
  },

  upgradeVip() {
    tools.showModal("升级VIP", "VIP功能正在开发中，敬请期待！");
  },

  viewStudyReport() {
    tools.showToast("学习报告功能开发中...");
  },

  viewAchievements() {
    tools.showToast("成就系统功能开发中...");
  },

  viewWrongQuestions() {
    wx.navigateTo({
      url: "/pages/wrong-questions/wrong-questions",
    });
  },

  shareApp() {
    wx.showShareMenu({
      withShareTicket: true,
    });
  },

  feedback() {
    tools.showToast("意见反馈功能开发中...");
  },

  about() {
    tools.showModal(
      "关于学习英雄",
      "学习英雄 v1.0.0\n\nAI问答引导式学习小程序，让学习更有趣！",
    );
  },

  openSettings() {
    tools.showToast("设置功能开发中...");
  },

  onShareAppMessage() {
    return {
      title: "学习英雄 - AI问答引导式学习",
      path: "/pages/home/home",
      imageUrl: "/assets/share-cover.png",
    };
  },
});
