// 脑洞测一测
// 云开发已接入：双人配对数据存云端（环境 cloudbase-d9gu5pfga2d4a6df2）
// 云开发不可用时自动降级为本地配对（同一台手机可配）
App({
  globalData: {
    // 流量主广告位（在 mp.weixin.qq.com 开通流量主后填入 adUnitId；留空则全部静默跳过）
    ad: {
      banner: '',      // 首页底部 Banner
      rewarded: '',    // 结果页激励视频（解锁深度解读）
      interstitial: '' // 插屏广告（离开结果页时）
    },
    // 好友通过分享卡片进入时携带的配对码 { testId, pairId }
    pendingPair: null,
    // 云开发是否可用（不可用时配对功能降级为本地模式）
    cloudReady: false
  },

  onLaunch(options) {
    this.initCloud()
    this.handleShareQuery(options)
    this.initPrivacy()
  },

  // 云开发初始化：失败静默降级，不阻塞业务
  initCloud() {
    try {
      if (wx.cloud) {
        wx.cloud.init({
          env: 'cloudbase-d9gu5pfga2d4a6df2',
          traceUser: true
        })
        this.globalData.cloudReady = true
      }
    } catch (e) {
      this.globalData.cloudReady = false
    }
  },

  onShow(options) {
    this.handleShareQuery(options)
  },

  // 双人测试：好友从分享卡片点进来，路径里带 ?id=xxx&pair=XXXXXX
  handleShareQuery(options) {
    const query = (options && options.query) || {}
    if (query.testId && query.pair) {
      this.globalData.pendingPair = { testId: query.testId, pairId: query.pair }
    }
  },

  // 隐私授权：微信隐私接口（chooseAvatar 等）触发 onNeedPrivacyAuthorization 时，
  // 通知当前已挂载的 privacy-popup 组件弹出官方授权弹窗
  initPrivacy() {
    if (wx.onNeedPrivacyAuthorization) {
      wx.onNeedPrivacyAuthorization((resolve) => {
        if (this.privacyPopup && this.privacyPopup.show) {
          this.privacyPopup.show(resolve)
        } else {
          this.globalData.pendingPrivacyResolve = resolve
        }
      })
    }
  }
})
