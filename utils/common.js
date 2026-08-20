/**
 * 通用工具函数
 */
const PAIR_PREFIX = 'pair_'

// 生成不含易混淆字符的随机配对码（A-Z、2-9）
function generateId(len = 6) {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
  let id = ''
  for (let i = 0; i < len; i++) {
    id += chars[Math.floor(Math.random() * chars.length)]
  }
  return id
}

// 保存双人配对数据（本地存储；跨设备需云开发）
function savePair(testId, pairId, data) {
  wx.setStorageSync(PAIR_PREFIX + testId + '_' + pairId, data)
}

// 读取双人配对数据
function getPair(testId, pairId) {
  try {
    return wx.getStorageSync(PAIR_PREFIX + testId + '_' + pairId) || null
  } catch (e) {
    return null
  }
}

// 复制文本到剪贴板
function copyText(text) {
  return new Promise((resolve) => {
    wx.setClipboardData({
      data: text,
      success: () => resolve(true),
      fail: () => resolve(false)
    })
  })
}

// 十六进制颜色 → RGB
function hexToRgb(hex) {
  const h = String(hex || '').replace('#', '').trim()
  const full = h.length === 3 ? h.split('').map((c) => c + c).join('') : h
  const n = parseInt(full, 16)
  if (isNaN(n)) return { r: 0, g: 0, b: 0 }
  return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 }
}

// RGB → 十六进制
function rgbToHex(r, g, b) {
  const c = (x) => Math.max(0, Math.min(255, Math.round(x))).toString(16).padStart(2, '0')
  return '#' + c(r) + c(g) + c(b)
}

// 颜色明暗调整：amount 为正变亮（趋向白），为负变暗（趋向黑），范围 -100~100
function shade(hex, amount) {
  const { r, g, b } = hexToRgb(hex)
  const p = Math.max(-100, Math.min(100, amount)) / 100
  const t = p >= 0 ? 255 : 0
  const a = Math.abs(p)
  return rgbToHex(r + (t - r) * a, g + (t - g) * a, b + (t - b) * a)
}

// 低多边形人物配色：由主题色派生 6 档明暗
function palette(hex) {
  return {
    light: shade(hex, 20),
    medium: shade(hex, 6),
    base: hex,
    dark: shade(hex, -14),
    deep: shade(hex, -40),
    ink: shade(hex, -52)
  }
}

module.exports = { generateId, savePair, getPair, copyText, hexToRgb, rgbToHex, shade, palette }
