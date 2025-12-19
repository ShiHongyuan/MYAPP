// launch.js
Page({
  data: {
    animationData: {}
  },
  onLoad() {
    // 实现轻微上浮动画
    const animation = wx.createAnimation({
      duration: 1000,
      timingFunction: 'ease-in-out',
      delay: 0
    })
    
    animation.translateY(-20).step()
    animation.translateY(0).step({ duration: 1000 })
    
    this.setData({
      animationData: animation.export()
    })
    
    // 2秒后自动跳转到首页
    setTimeout(() => {
      wx.navigateTo({
        url: '/pages/home/home'
      })
    }, 2000)
  }
})