// 首页：测试列表 + 搜索 + 分类 + Banner
const testList = require('../../data/index.js')

Page({
  data: {
    keyword: '',
    category: '全部',
    categories: ['全部', '打工人', '生活', '关系', '脑洞'],
    list: [],
    filtered: [],
    bannerUnit: '',
    tickerList: [
      '🔥 本周热门：CPTI 关系测试',
      '🐒 打工人 SBTI 上新',
      '🧧 手速挑战：抢红包',
      '✨ 每周上新 2-3 个',
      '🧠 纯属娱乐 · 请勿较真'
    ]
  },

  onLoad() {
    this.setData({
      list: testList,
      bannerUnit: (getApp().globalData.ad && getApp().globalData.ad.banner) || ''
    })
    this.applyFilter()
  },

  onShow() {
    // 自定义底部导航：标记当前 tab
    if (typeof this.getTabBar === 'function' && this.getTabBar()) {
      this.getTabBar().setData({ selected: 0 })
    }
  },

  onSearch(e) {
    this.setData({ keyword: e.detail.value })
    this.applyFilter()
  },

  onCategory(e) {
    this.setData({ category: e.currentTarget.dataset.c })
    this.applyFilter()
  },

  applyFilter() {
    const kw = this.data.keyword.trim()
    const cat = this.data.category
    const filtered = this.data.list.filter((it) => {
      if (cat !== '全部' && it.category !== cat) return false
      if (kw && it.title.indexOf(kw) === -1 && it.desc.indexOf(kw) === -1) return false
      return true
    })
    this.setData({ filtered })
  },

  onTapTest(e) {
    const item = e.detail.item
    if (!item) return
    if (item.soon) {
      wx.showToast({ title: '敬请期待，每周上新', icon: 'none' })
      return
    }
    wx.navigateTo({ url: '/pages/test/test?id=' + item.id })
  },

  onAdError() {
    // 广告加载失败静默处理
  },

  onShareAppMessage() {
    return {
      title: '🧠 脑洞测一测：20+ 离谱心理测试，测测你是什么物种',
      path: '/pages/index/index'
    }
  }
})
