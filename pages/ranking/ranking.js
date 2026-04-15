const app = getApp();
const tools = require("../../utils/tools");

Page({
  data: {
    activeTab: "total",
    rankingList: [],
    myRanking: null,
  },

  onLoad() {
    this.loadRankingData();
  },

  onPullDownRefresh() {
    this.loadRankingData();
    wx.stopPullDownRefresh();
  },

  loadRankingData() {
    const mockData = [
      { id: 1, name: "学习达人", avatar: "", score: 2890, totalQuestions: 580 },
      {
        id: 2,
        name: "知识小王子",
        avatar: "",
        score: 2650,
        totalQuestions: 520,
      },
      {
        id: 3,
        name: "答题小能手",
        avatar: "",
        score: 2480,
        totalQuestions: 490,
      },
      { id: 4, name: "学霸君", avatar: "", score: 2200, totalQuestions: 440 },
      { id: 5, name: "求知若渴", avatar: "", score: 1980, totalQuestions: 400 },
      { id: 6, name: "学习英雄", avatar: "", score: 1750, totalQuestions: 350 },
      { id: 7, name: "勇攀高峰", avatar: "", score: 1560, totalQuestions: 310 },
      { id: 8, name: "天天向上", avatar: "", score: 1380, totalQuestions: 280 },
      { id: 9, name: "学海无涯", avatar: "", score: 1200, totalQuestions: 240 },
      {
        id: 10,
        name: "书山有路",
        avatar: "",
        score: 1050,
        totalQuestions: 210,
      },
    ];

    const userInfo = app.globalData.userInfo || { nickName: "我" };
    const myScore =
      app.globalData.correctQuestions * 5 +
      Math.floor(app.globalData.totalQuestions / 10);
    const myTotalQuestions = app.globalData.totalQuestions;

    const myData = {
      id: 0,
      name: userInfo.nickName || "我",
      avatar: userInfo.avatarUrl || "",
      score: myScore,
      totalQuestions: myTotalQuestions,
    };

    const fullList = [...mockData, myData].sort((a, b) => b.score - a.score);
    const myRank = fullList.findIndex((item) => item.id === 0) + 1;

    this.setData({
      rankingList: mockData,
      myRanking: {
        ...myData,
        rank: myRank,
      },
    });
  },

  switchTab(e) {
    const tab = e.currentTarget.dataset.tab;
    this.setData({
      activeTab: tab,
    });

    wx.showLoading({ title: "加载中..." });
    setTimeout(() => {
      this.loadRankingData();
      wx.hideLoading();
    }, 500);
  },
});
