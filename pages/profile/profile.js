// 我的：登录（头像昵称填写能力）+ 基本信息 + 测试统计 + 测试记录
const recordsApi = require('../../utils/records.js')

const PROFILE_KEY = 'ceyice_profile'

function readProfile() {
  try {
    return wx.getStorageSync(PROFILE_KEY) || null
  } catch (e) {
    return null
  }
}

function saveProfile(p) {
  try {
    wx.setStorageSync(PROFILE_KEY, p)
  } catch (e) {}
}

const PRIVACY_TEXT = [
  '「脑洞测一测」重视你的个人信息，本政策说明我们如何处理你的信息。',
  '',
  '· 头像昵称：仅在你主动登录时填写，用于在「我的」页展示个性化信息。',
  '· 测试记录：仅保存在你的设备本地，用于历史回看，不会上传服务器；卸载后即清除。',
  '· 客服反馈：你通过「意见反馈」发送的消息，仅用于回应你的问题与建议。',
  '',
  '你可随时退出登录、清空测试记录，或删除小程序以清除全部本地数据。',
  '客服会话、云开发等能力由微信及腾讯云提供，遵循相应平台的隐私政策。',
  '本小程序内容为娱乐性质，未成年人请在监护人指导下使用。',
  '如有疑问，可通过「意见反馈」的客服会话联系我们。'
].join('\n')

const AGREEMENT_TEXT = [
  '「脑洞测一测」提供趣味心理测试，所有结果仅为娱乐与自我参考，不构成任何医疗、心理、婚恋等专业建议。',
  '',
  '· 测试结果由算法基于你的作答生成，具有娱乐性，不代表客观事实。',
  '· 登录信息仅存于本机，请妥善保管你的设备。',
  '· 小程序的界面、文案、题目与结果的知识产权归开发者所有，未经许可不得复制或商用。',
  '',
  '你不得利用本小程序从事任何违法违规、侵犯他人权益的行为。',
  '如对本协议有疑问，可通过「意见反馈」的客服会话联系我们。'
].join('\n')

function pad(n) {
  return n < 10 ? '0' + n : '' + n
}

function formatTime(ts) {
  if (!ts) return ''
  const d = new Date(ts)
  const now = new Date()
  const hm = pad(d.getHours()) + ':' + pad(d.getMinutes())
  if (d.toDateString() === now.toDateString()) return '今天 ' + hm
  const yest = new Date(now.getTime() - 86400000)
  if (d.toDateString() === yest.toDateString()) return '昨天 ' + hm
  return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()) + ' ' + hm
}

Page({
  data: {
    profile: null,
    loginDate: '',
    records: [],
    stats: { total: 0, kinds: 0, today: 0 },
    showLogin: false,
    avatarUrl: '',
    nickname: '',
    showAgreement: false,
    agreementTitle: '',
    agreementContent: ''
  },

  onShow() {
    // 自定义底部导航：标记当前 tab
    if (typeof this.getTabBar === 'function' && this.getTabBar()) {
      this.getTabBar().setData({ selected: 1 })
    }
    this.refresh()
  },

  refresh() {
    const profile = readProfile()
    const records = recordsApi.getRecords()
    const stats = recordsApi.getStats(records)
    let loginDate = ''
    if (profile && profile.loginAt) {
      const d = new Date(profile.loginAt)
      loginDate = d.getFullYear() + ' 年 ' + (d.getMonth() + 1) + ' 月 ' + d.getDate() + ' 日加入'
    }
    const list = records.map((r) => Object.assign({}, r, { timeText: formatTime(r.ts || 0) }))
    this.setData({ profile, loginDate, records: list, stats })
  },

  // ---------- 登录（微信头像昵称填写能力） ----------
  onLogin() {
    this.setData({ showLogin: true, avatarUrl: '', nickname: '' })
  },

  onCloseLogin() {
    this.setData({ showLogin: false })
  },

  noop() {},

  // ---------- 隐私政策 / 用户协议 ----------
  onOpenPrivacy() {
    this.setData({ showAgreement: true, agreementTitle: '🔒 隐私政策', agreementContent: PRIVACY_TEXT })
  },

  onOpenAgreement() {
    this.setData({ showAgreement: true, agreementTitle: '📄 用户协议', agreementContent: AGREEMENT_TEXT })
  },

  onCloseAgreement() {
    this.setData({ showAgreement: false })
  },

  onChooseAvatar(e) {
    const tempPath = (e.detail && e.detail.avatarUrl) || ''
    if (!tempPath) return
    // 临时路径转持久化（saveFileSync 存本地用户文件，防临时链接失效）
    let url = tempPath
    try {
      const fsm = wx.getFileSystemManager()
      const saved = fsm.saveFileSync(tempPath)
      if (saved) url = saved
    } catch (err) {
      // 保存失败时退回临时路径（会话内仍可用）
    }
    this.setData({ avatarUrl: url })
  },

  onNickInput(e) {
    this.setData({ nickname: e.detail.value })
  },

  onConfirmLogin() {
    const avatarUrl = this.data.avatarUrl
    const nickname = (this.data.nickname || '').trim()
    if (!avatarUrl) {
      wx.showToast({ title: '请先选择头像', icon: 'none' })
      return
    }
    if (!nickname) {
      wx.showToast({ title: '请输入昵称', icon: 'none' })
      return
    }
    const profile = { avatarUrl, nickname, loginAt: Date.now() }
    saveProfile(profile)
    this.setData({ showLogin: false, profile })
    this.refresh()
    wx.showToast({ title: '登录成功', icon: 'success' })
  },

  // ---------- 退出登录 ----------
  onLogout() {
    wx.showModal({
      title: '退出登录',
      content: '退出后仅清除登录信息，测试记录会保留。',
      confirmText: '退出',
      confirmColor: '#E06C75',
      success: (res) => {
        if (res.confirm) {
          try {
            wx.removeStorageSync(PROFILE_KEY)
          } catch (e) {}
          this.setData({ profile: null, loginDate: '' })
          wx.showToast({ title: '已退出', icon: 'none' })
        }
      }
    })
  },

  // ---------- 测试记录 ----------
  onTapRecord(e) {
    const r = e.currentTarget.dataset.record
    if (!r || !r.testId) {
      wx.showToast({ title: '记录无效', icon: 'none' })
      return
    }
    let url = '/pages/result/result?testId=' + r.testId + '&resultType=' + (r.resultType || '') + '&from=record'
    if (typeof r.total === 'number') url += '&total=' + r.total
    if (r.mode) url += '&mode=' + r.mode
    if (r.pairId) url += '&pairId=' + r.pairId
    if (r.compat) url += '&compat=' + r.compat
    if (r.avgMs) url += '&avg=' + r.avgMs
    if (r.fails) url += '&fails=' + r.fails
    if (r.early) url += '&early=' + r.early
    if (r.gone) url += '&gone=' + r.gone
    wx.navigateTo({ url, fail: () => wx.showToast({ title: '跳转失败', icon: 'none' }) })
  },

  onClearRecords() {
    const n = this.data.records.length
    if (!n) {
      wx.showToast({ title: '暂无记录', icon: 'none' })
      return
    }
    wx.showModal({
      title: '清空测试记录',
      content: '确定清空全部 ' + n + ' 条测试记录吗？此操作不可恢复。',
      confirmText: '清空',
      confirmColor: '#E06C75',
      success: (res) => {
        if (res.confirm) {
          recordsApi.clearRecords()
          this.refresh()
          wx.showToast({ title: '已清空', icon: 'success' })
        }
      }
    })
  }
})
