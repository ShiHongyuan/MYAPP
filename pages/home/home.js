// home.js
Page({
  data: {
    gameMode: 'quick', // quick, classic, custom
    customTime: 30, // 自定义时间，默认30秒
    wordLibrary: 'random', // random, animal, plant, food, daily, transport
    soundEnabled: true,
    isNavigating: false // 防止重复点击的标志
  },
  
  // 选择游戏模式
  selectGameMode(e) {
    const mode = e.currentTarget.dataset.mode;
    this.setData({
      gameMode: mode
    });
  },
  
  // 自定义时间滑块变化
  onCustomTimeChange(e) {
    const time = e.detail.value;
    this.setData({
      customTime: time
    });
  },
  
  // 选择词库
  selectWordLibrary(e) {
    const library = e.currentTarget.dataset.library;
    this.setData({
      wordLibrary: library
    });
  },
  
  // 切换声音
  toggleSound() {
    this.setData({
      soundEnabled: !this.data.soundEnabled
    });
    // 保存声音设置到本地
    wx.setStorageSync('soundEnabled', this.data.soundEnabled);
  },
  
  // 开始游戏
  startGame() {
    // 防止重复点击
    if (this.data.isNavigating) {
      return;
    }
    
    // 设置导航中标志
    this.setData({ isNavigating: true });
    
    try {
      // 根据游戏模式确定每词时间
      let timePerWord;
      switch (this.data.gameMode) {
        case 'quick':
          timePerWord = 30; // 快速游戏：30秒/词
          break;
        case 'classic':
          timePerWord = 60; // 经典模式：60秒/词
          break;
        case 'custom':
          timePerWord = this.data.customTime; // 自定义时间
          break;
        default:
          timePerWord = 30; // 默认30秒/词
      }
      
      // 保存游戏设置
      wx.setStorageSync('gameSettings', {
        gameMode: this.data.gameMode,
        timePerWord: timePerWord,
        customTime: this.data.customTime,
        wordLibrary: this.data.wordLibrary,
        soundEnabled: this.data.soundEnabled
      });
      
      // 跳转到游戏准备页
      wx.redirectTo({
        url: '/pages/prepare/prepare',
        success: () => {
          console.log('跳转准备页成功');
        },
        fail: (error) => {
          console.error('跳转准备页失败:', error);
          // 跳转失败时重置导航标志
          this.setData({ isNavigating: false });
        },
        complete: () => {
          // 无论成功失败，导航完成后重置标志（但success后页面已跳转，当前页面的setData不会执行）
          console.log('跳转操作完成');
        }
      });
    } catch (error) {
      console.error('开始游戏过程中发生错误:', error);
      // 发生错误时重置导航标志
      this.setData({ isNavigating: false });
    }
  },
  
  onLoad() {
    // 加载保存的声音设置
    const soundEnabled = wx.getStorageSync('soundEnabled');
    if (soundEnabled !== '') {
      this.setData({
        soundEnabled: soundEnabled
      });
    }
  }
})