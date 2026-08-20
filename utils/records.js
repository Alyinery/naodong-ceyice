// 测试记录模块：本地缓存读写，供结果页写入、「我的」页展示
const KEY = 'ceyice_test_records'
const MAX = 100 // 最多保留 100 条
const DEDUP_MS = 60000 // 60 秒内同一测试同一结果去重（防止结果页反复进入刷屏）

function getRecords() {
  try {
    const list = wx.getStorageSync(KEY)
    return Array.isArray(list) ? list : []
  } catch (e) {
    return []
  }
}

function save(list) {
  try {
    wx.setStorageSync(KEY, list)
  } catch (e) {
    // 存储满等情况静默处理
  }
}

// 新增记录（返回更新后的列表）
function addRecord(rec) {
  const list = getRecords()
  const ts = rec.ts || Date.now()
  const dup = list.find(
    (r) => r.testId === rec.testId && r.resultType === rec.resultType && ts - (r.ts || 0) < DEDUP_MS
  )
  if (dup) return list
  list.unshift(Object.assign({}, rec, { ts }))
  if (list.length > MAX) list.length = MAX
  save(list)
  return list
}

function clearRecords() {
  try {
    wx.removeStorageSync(KEY)
  } catch (e) {}
}

// 统计：测试次数 / 测过种类 / 今日已测
function getStats(records) {
  const list = records || getRecords()
  const kinds = new Set(list.map((r) => r.testId))
  const now = new Date()
  const today = list.filter((r) => {
    const d = new Date(r.ts || 0)
    return d.toDateString() === now.toDateString()
  }).length
  return { total: list.length, kinds: kinds.size, today }
}

module.exports = { getRecords, addRecord, clearRecords, getStats }
