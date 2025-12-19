// game.js
Page({
  data: {
    timePerWord: 30, // 每词时间（秒）
    remainingTime: 30, // 剩余时间（秒）
    formattedTime: '00:30', // 格式化后的时间显示
    score: 0, // 当前得分
    currentRound: 1, // 当前轮次
    totalRounds: 10, // 总轮次
    currentWord: '', // 当前词语
    guessedWords: [], // 猜对的词语列表
    skippedWords: [], // 跳过的词语列表
    wordList: [], // 词语列表
    gameSettings: {} // 游戏设置
  },
  
  // 页面实例属性
  timer: null,
  
  onLoad() {
    // 获取设备信息，处理刘海屏适配
    const systemInfo = wx.getSystemInfoSync();
    const statusBarHeight = systemInfo.statusBarHeight || 0;
    
    // 计算顶部边距（状态栏高度 + 额外间距）
    const topPadding = (statusBarHeight + 20) * 2; // 转换为rpx
    
    // 加载游戏设置
    const gameSettings = wx.getStorageSync('gameSettings') || {};
    
    // 设置默认游戏设置（防止无设置时出错）
    const defaultSettings = {
      gameMode: 'quick',
      wordLibrary: 'random',
      timePerWord: 30,
      soundEnabled: true
    };
    
    // 合并设置
    const finalSettings = { ...defaultSettings, ...gameSettings };
    const timePerWord = finalSettings.timePerWord;
    
    // 初始化格式化时间
    const mins = Math.floor(timePerWord / 60);
    const secs = timePerWord % 60;
    const formattedTime = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    
    this.setData({
      topPadding: topPadding,
      gameSettings: finalSettings,
      timePerWord: timePerWord,
      remainingTime: timePerWord,
      formattedTime: formattedTime
    });
    
    // 根据游戏设置控制音频播放（暂不实现）
    
    // 初始化词语列表
    this.initWordList();
    
    // 开始游戏
    this.startGame();
  },
  
  // 初始化词语列表
  initWordList() {
    // 词语库 - 匹配用户可以选择的所有分类
    const wordLibraries = {
      transport: ['飞机', '火车', '汽车', '轮船', '自行车', '摩托车', '公交车', '地铁', '火箭', '直升机'],
      animal: ['猫', '狗', '大象', '狮子', '老虎', '兔子', '熊猫', '猴子', '长颈鹿', '斑马'],
      plant: ['玫瑰', '向日葵', '草', '树', '竹子', '仙人掌', '菊花', '郁金香', '百合', '荷花'],
      food: ['苹果', '香蕉', '橙子', '蛋糕', '面包', '米饭', '面条', '汉堡', '披萨', '冰淇淋'],
      daily: ['手机', '电脑', '电视', '冰箱', '洗衣机', '空调', '床', '桌子', '椅子', '杯子'],
      random: ['飞机', '火车', '猫', '狗', '玫瑰', '苹果', '手机', '电脑', '汽车', '轮船'],
    };
    
    // 确保wordLibrary有值，默认使用random
    const selectedLibrary = this.data.gameSettings.wordLibrary || 'random';
    // 根据选择的词库获取词语
    let wordList = wordLibraries[selectedLibrary] || wordLibraries.random;
    
    // 打乱词语顺序
    wordList = this.shuffleArray(wordList);
    
    // 确保至少有一个词语
    const currentWord = wordList.length > 0 ? wordList[0] : '测试词语';
    
    this.setData({
      wordList: wordList,
      currentWord: currentWord
    });
  },
  
  // 打乱数组顺序
  shuffleArray(array) {
    const newArray = [...array];
    for (let i = newArray.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
    }
    return newArray;
  },
  
  // 开始游戏
  startGame() {
    this.startCountdown();
  },
  
  // 开始倒计时
  startCountdown() {
    const that = this;
    const timer = setInterval(() => {
      let remainingTime = that.data.remainingTime - 1;
      
      // 格式化时间
      const mins = Math.floor(remainingTime / 60);
      const secs = remainingTime % 60;
      const formattedTime = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
      
      that.setData({
        remainingTime: remainingTime,
        formattedTime: formattedTime
      });
      
      // 时间结束，切换到下一词
      if (remainingTime <= 0) {
        that.skipWord();
      }
    }, 1000);
    
    this.timer = timer;
  },
  
  // 猜对了
  guessCorrect() {
    // 计算得分（每题10分）
    const score = this.data.score + 10;
    
    // 添加到猜对列表
    const guessedWords = [...this.data.guessedWords, this.data.currentWord];
    
    this.setData({
      score: score,
      guessedWords: guessedWords
    });
    
    // 切换到下一词
    this.nextWord();
  },
  
  // 跳过词语
  skipWord() {
    // 添加到跳过列表
    const skippedWords = [...this.data.skippedWords, this.data.currentWord];
    
    this.setData({
      skippedWords: skippedWords
    });
    
    // 切换到下一词
    this.nextWord();
  },
  
  // 切换到下一词
  nextWord() {
    // 清除当前计时器
    clearInterval(this.timer);
    
    // 判断游戏是否结束
    if (this.data.currentRound >= this.data.totalRounds) {
      this.endGame();
      return;
    }
    
    // 更新轮次
    const currentRound = this.data.currentRound + 1;
    
    // 获取下一个词语
    const currentWord = this.data.wordList[currentRound - 1];
    
    // 重置时间和格式化时间
    const timePerWord = this.data.timePerWord;
    const mins = Math.floor(timePerWord / 60);
    const secs = timePerWord % 60;
    const formattedTime = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    
    this.setData({
      currentRound: currentRound,
      currentWord: currentWord,
      remainingTime: timePerWord,
      formattedTime: formattedTime
    });
    
    // 重新开始倒计时
    this.startCountdown();
  },
  
  // 游戏结束
  endGame() {
    // 清除计时器
    clearInterval(this.timer);
    
    // 停止音频播放（暂不实现）
    
    // 保存游戏结果
    const gameResult = {
      score: this.data.score,
      totalWords: this.data.totalRounds,
      guessedCount: this.data.guessedWords.length,
      guessedWords: this.data.guessedWords,
      skippedWords: this.data.skippedWords,
      gameSettings: this.data.gameSettings
    };
    
    wx.setStorageSync('gameResult', gameResult);
    
    // 跳转到结果页
    wx.redirectTo({
      url: '/pages/result/result'
    });
  },
  
  // 格式化时间显示 (MM:SS)
  formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  },
  
  onUnload() {
    // 清除计时器
    if (this.timer) {
      clearInterval(this.timer);
    }
  }
})