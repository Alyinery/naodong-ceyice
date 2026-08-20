// 全局隐私授权弹窗：微信隐私接口（chooseAvatar 等）触发 onNeedPrivacyAuthorization 时弹出
Component({
  data: {
    show: false
  },

  lifetimes: {
    attached() {
      const app = getApp()
      if (app) app.privacyPopup = this
      // 组件挂载晚于授权触发时，处理暂存的 resolve
      if (app && app.globalData && app.globalData.pendingPrivacyResolve) {
        const resolve = app.globalData.pendingPrivacyResolve
        app.globalData.pendingPrivacyResolve = null
        this.show(resolve)
      }
    },
    detached() {
      const app = getApp()
      if (app && app.privacyPopup === this) app.privacyPopup = null
    }
  },

  methods: {
    show(resolve) {
      this._resolve = resolve
      this.setData({ show: true })
    },

    noop() {},

    // 用户点击「同意」（open-type=agreePrivacyAuthorization），微信自动完成授权
    onAgree() {
      this._resolve = null
      this.setData({ show: false })
    },

    // 用户点击「不同意」
    onDisagree() {
      if (this._resolve) {
        this._resolve({ event: 'disagree' })
        this._resolve = null
      }
      this.setData({ show: false })
    }
  }
})
