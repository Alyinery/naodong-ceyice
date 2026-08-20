// 自定义底部导航：悬浮胶囊式，两个 tab（首页 / 我的）
Component({
  data: {
    selected: 0,
    list: [
      { pagePath: '/pages/index/index', text: '首页', icon: '/assets/icons/home.svg', activeIcon: '/assets/icons/home-active.svg' },
      { pagePath: '/pages/profile/profile', text: '我的', icon: '/assets/icons/user.svg', activeIcon: '/assets/icons/user-active.svg' }
    ]
  },

  methods: {
    switchTab(e) {
      const idx = e.currentTarget.dataset.index
      const item = this.data.list[idx]
      if (!item || idx === this.data.selected) return
      wx.switchTab({ url: item.pagePath })
    }
  }
})
