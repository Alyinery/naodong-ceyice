/**
 * 云开发配对能力封装
 * - 云环境可用：配对码校验/配对数据全走云端（真实跨设备）
 * - 云环境不可用（未开通/未部署云函数）：自动降级为本地配对（同一台手机可配）
 *
 * 错误码：invalid（配对码不存在） / expired（已过期） / used（已被使用）
 *         CLOUD_UNAVAILABLE（云不可用） / retry（生成失败） / error（服务异常）
 */

const PROFILE_KEY = 'my_profile'
const CREATOR_PREFIX = 'pair_creator_'
const RESULT_PREFIX = 'pair_result_'

function isCloudReady() {
  const app = getApp()
  return !!(app && app.globalData && app.globalData.cloudReady && wx.cloud)
}

function call(action, data) {
  if (!isCloudReady()) {
    return Promise.reject(
      Object.assign(new Error('云开发不可用'), { code: 'CLOUD_UNAVAILABLE' })
    )
  }
  return wx.cloud
    .callFunction({ name: 'pair', data: Object.assign({ action }, data) })
    .then((res) => {
      const r = (res && res.result) || {}
      if (r.ok) return r
      return Promise.reject(
        Object.assign(new Error(r.message || r.code || 'PAIR_FAIL'), { code: r.code || 'PAIR_FAIL' })
      )
    })
    .catch((err) => {
      const e = err || {}
      if (e && e.code) return Promise.reject(e) // 业务错误（invalid/expired/used 等）
      return Promise.reject(
        Object.assign(new Error(e.errMsg || e.message || 'CLOUD_ERROR'), { code: 'CLOUD_ERROR' })
      )
    })
}

// ---------- 本地存储工具 ----------
function saveLocal(key, data) {
  try {
    wx.setStorageSync(key, data)
  } catch (e) {}
}
function getLocal(key) {
  try {
    return wx.getStorageSync(key) || null
  } catch (e) {
    return null
  }
}

// ---------- 我的头像/昵称（本地持久，跨测试复用） ----------
function getMyProfile() {
  return getLocal(PROFILE_KEY) || { nickname: '', avatar: '' }
}
function setMyProfile(profile) {
  const old = getMyProfile() || {}
  const next = Object.assign({}, old, profile)
  saveLocal(PROFILE_KEY, next)
  return next
}

// 上传头像到云存储，返回 fileID；上传失败/无云时返回本地临时路径（仅本设备可见）
function uploadAvatar(tempPath) {
  if (!tempPath) return Promise.resolve('')
  if (!isCloudReady()) return Promise.resolve(tempPath)
  const ext = (String(tempPath).match(/\.(\w+)$/) || [])[1] || 'png'
  return wx.cloud
    .uploadFile({
      cloudPath: 'avatars/' + Date.now() + '_' + Math.floor(Math.random() * 10000) + '.' + ext,
      filePath: tempPath
    })
    .then((res) => res.fileID || tempPath)
    .catch(() => tempPath)
}

// 把头像地址（fileID / 本地路径）解析成 canvas 可绘制的本地路径
function resolveImageSrc(src) {
  if (!src) return Promise.resolve('')
  if (String(src).indexOf('cloud://') === 0) {
    return new Promise((resolve) => {
      wx.getImageInfo({
        src,
        success: (r) => resolve(r.path || src),
        fail: () => resolve('')
      })
    })
  }
  return Promise.resolve(src)
}

// ---------- 云端动作 ----------
function createPair(testId, profile, answers) {
  return call('create', { testId, profile, answers })
}
function verifyPair(testId, pairId) {
  return call('verify', { testId, pairId })
}
function completePair(testId, pairId, profile, answers) {
  return call('complete', { testId, pairId, profile, answers })
}

// ---------- 题库云同步（test-bank 云函数） ----------
// 返回 { ok, version, fresh?, test? }；云不可用/未部署时 reject（前端降级本地题库）
function fetchTestBank(testId, clientVersion) {
  if (!isCloudReady()) {
    return Promise.reject(
      Object.assign(new Error('云开发不可用'), { code: 'CLOUD_UNAVAILABLE' })
    )
  }
  return wx.cloud
    .callFunction({ name: 'test-bank', data: { action: 'get', testId, clientVersion } })
    .then((res) => {
      const r = (res && res.result) || {}
      if (r.ok) return r
      return Promise.reject(
        Object.assign(new Error(r.message || r.code || 'BANK_FAIL'), { code: r.code || 'BANK_FAIL' })
      )
    })
    .catch((err) => {
      const e = err || {}
      if (e && e.code) return Promise.reject(e) // 业务错误（not_found 等）
      return Promise.reject(
        Object.assign(new Error(e.errMsg || e.message || 'CLOUD_ERROR'), { code: 'CLOUD_ERROR' })
      )
    })
}

// ---------- 本地配对数据（同设备降级 + 结果缓存） ----------
function saveCreator(testId, pairId, creator) {
  saveLocal(CREATOR_PREFIX + testId + '_' + pairId, creator)
}
function getCreator(testId, pairId) {
  return getLocal(CREATOR_PREFIX + testId + '_' + pairId)
}
function savePairResult(testId, pairId, data) {
  saveLocal(RESULT_PREFIX + testId + '_' + pairId, data)
}
function getPairResult(testId, pairId) {
  return getLocal(RESULT_PREFIX + testId + '_' + pairId)
}

module.exports = {
  isCloudReady,
  createPair,
  verifyPair,
  completePair,
  fetchTestBank,
  getMyProfile,
  setMyProfile,
  uploadAvatar,
  resolveImageSrc,
  saveCreator,
  getCreator,
  savePairResult,
  getPairResult
}
