// prepare.js
Page({
  data: {
    countdown: 3,
    animationData: {}
  },
  
  onLoad() {
    // 开始倒计时
    this.startCountdown();
  },
  
  // 开始倒计时
  startCountdown() {
    const that = this;
    // 使用局部变量跟踪倒计时，避免依赖异步更新的data
    let currentCount = that.data.countdown;
    
    const timer = setInterval(() => {
      currentCount--;
      
      // 实现数字动态缩放效果
      const animation = wx.createAnimation({
        duration: 300,
        timingFunction: 'ease-out'
      });
      
      animation.scale(1.5).step();
      animation.scale(1).step({ duration: 700 });
      
      that.setData({
        countdown: currentCount,
        animationData: animation.export()
      });
      
      // 倒计时结束，进入游戏页面
      if (currentCount <= 0) {
        clearInterval(timer);
        that.enterGame();
      }
    }, 1000);
    
    // 保存定时器
    this.timer = timer;
  },
  
  // 跳过等待，直接进入游戏
  skipCountdown() {
    clearInterval(this.timer);
    this.enterGame();
  },
  
  // 进入游戏页面
  enterGame() {
    wx.redirectTo({
      url: '/pages/game/game'
    });
  },
  
  onUnload() {
    // 清理定时器
    if (this.timer) {
      clearInterval(this.timer);
    }
  }
})