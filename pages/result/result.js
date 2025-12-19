// result.js
Page({
  data: {
    score: 0,
    totalWords: 10,
    guessedCount: 0,
    guessedWords: [],
    skippedWords: [],
    gameSettings: {},
    showCongratulations: false
  },
  
  onLoad() {
    // 加载游戏结果
    const gameResult = wx.getStorageSync('gameResult');
    
    // 计算猜对率
    const correctRate = (gameResult.guessedCount / gameResult.totalWords) * 100;
    const roundedCorrectRate = Math.round(correctRate);
    
    // 如果猜对率>70%，显示祝贺动画
    const showCongratulations = correctRate > 70;
    
    this.setData({
      score: gameResult.score,
      totalWords: gameResult.totalWords,
      guessedCount: gameResult.guessedCount,
      correctRate: roundedCorrectRate,
      guessedWords: gameResult.guessedWords,
      skippedWords: gameResult.skippedWords,
      gameSettings: gameResult.gameSettings,
      showCongratulations: showCongratulations
    });
    
    // 如果需要显示祝贺动画
    if (showCongratulations) {
      this.showCongratulationsAnimation();
    }
  },
  
  // 显示祝贺动画
  showCongratulationsAnimation() {
    const animation = wx.createAnimation({
      duration: 500,
      timingFunction: 'ease-in-out'
    });
    
    animation.scale(1.2).step();
    animation.scale(1).step({ duration: 300 });
    
    this.setData({
      congratulationsAnimation: animation.export()
    });
  },
  
  // 再玩一次
  playAgain() {
    // 跳转到游戏准备页
    wx.redirectTo({
      url: '/pages/prepare/prepare'
    });
  },
  
  // 返回首页
  backToHome() {
    // 跳转到首页
    wx.redirectTo({
      url: '/pages/home/home'
    });
  },
  
  // 分享成绩
  shareResult() {
    // 这里可以实现分享功能
    wx.showToast({
      title: '分享功能开发中',
      icon: 'none'
    });
  }
})