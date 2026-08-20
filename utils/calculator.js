/**
 * 分数计算逻辑
 * 默认走「多维向量算分」（utils/traits.js）：把选项分值升维成向量，与称号理想向量
 * 求余弦相似度取最相似者，解决「结果集中在个别称号」的问题。
 * 兼容旧「总分区间制」：test.scoring === 'interval' 时走 min/max 区间匹配。
 * 抢红包等自定义测试通过 test.compute 自行算分，不走本模块。
 */
const traits = require('./traits.js')

function sumScore(answers) {
  let total = 0
  ;(answers || []).forEach((a) => {
    total += Number((a && a.score) || 0)
  })
  return total
}

// 按总分匹配结果区间；未命中兜底取第一个（旧区间制）
function matchResult(results, total) {
  const list = results || []
  return (
    list.find(
      (r) =>
        (r.min === undefined || total >= r.min) &&
        (r.max === undefined || total <= r.max)
    ) || list[0] || null
  )
}

// 单人测试：默认向量算分；scoring === 'interval' 时退回总分区间制
function computeSingle(test, answers) {
  if (test.scoring === 'interval') {
    const total = sumScore(answers)
    const hit = matchResult(test.results, total)
    return { scores: { total }, type: hit ? hit.type : '' }
  }
  return traits.computeVector(test, answers, {
    temperature: test.temperature || 0
  })
}

// 双人测试：关系亲密度 = 几何平均 sqrt(aTotal*bTotal)，再按理论分布分位点映射到关系档
// 旧逻辑用「总分和 aTotal+bTotal」无法区分「一方倒贴(24+0)」和「双方均衡(12+12)」，
// 两者 sum 相同却得到同一关系称号，不符合实际。几何平均同时反映「投入水平」和「平衡度」：
//   24+0 → 0（塑料） ｜ 12+12 → 12（普通）｜ 24+24 → 24（灵魂）
// compat = 双方投入度匹配度（分差越小越匹配），保持不变。
function sumPMF(k, m) {
  let pmf = new Array(m + 1).fill(1 / (m + 1))
  for (let c = 1; c < k; c++) {
    const next = new Array(pmf.length + m).fill(0)
    for (let i = 0; i < pmf.length; i++) {
      const p = pmf[i] / (m + 1)
      for (let j = 0; j <= m; j++) next[i + j] += p
    }
    pmf = next
  }
  return pmf
}

// 双人关系亲密度（几何平均）的理论分布 → 分位点映射表（缓存，避免重复枚举）
const pairMapCache = {}
function pairQuantileMap(k, m, n) {
  const key = k + '-' + m + '-' + n
  if (pairMapCache[key]) return pairMapCache[key]
  const pmf = sumPMF(k, m)
  const max = k * m
  const geo = new Array(max + 1).fill(0)
  for (let a = 0; a <= max; a++) {
    for (let b = 0; b <= max; b++) {
      geo[Math.round(Math.sqrt(a * b))] += pmf[a] * pmf[b]
    }
  }
  const map = new Array(max + 1).fill(0)
  let cdf = 0
  for (let t = 0; t <= max; t++) {
    const mid = cdf + geo[t] / 2
    map[t] = Math.max(0, Math.min(n - 1, Math.floor(mid * n)))
    cdf += geo[t]
  }
  pairMapCache[key] = map
  return map
}

function computeDouble(test, answersA, answersB) {
  const aTotal = sumScore(answersA)
  const bTotal = sumScore(answersB)
  const total = aTotal + bTotal
  // 双方单次测试的可能满分（用于归一化分差）
  const perMax = Math.max((answersA || []).length, (answersB || []).length, 1) * 3
  const compat = Math.max(0, Math.min(100, Math.round(100 * (1 - Math.abs(aTotal - bTotal) / perMax))))

  let type = ''
  if (test.scoring === 'interval') {
    // 旧区间制：总分和 + min/max 区间（显式指定时）
    const hit = matchResult(test.pairResults || test.results, total)
    type = hit ? hit.type : ''
  } else if (test.relationDims || (test.pairResults && test.pairResults[0] && test.pairResults[0].group)) {
    // CPTI 等新题库：基于双方答案的关系维度（rel）判定 19 档关系称号
    const rel = computeRelation(answersA, answersB, test.pairResults)
    type = rel.type
  } else {
    // 默认：几何平均关系亲密度 + 分位点映射（解决「倒贴≠均衡」和「关系档集中」）
    const results = test.pairResults || test.results
    const n = (results || []).length
    const intimacy = Math.round(Math.sqrt(aTotal * bTotal))
    const k = Math.max((answersA || []).length, (answersB || []).length, 1)
    const map = pairQuantileMap(k, 3, n)
    const idx = map[Math.max(0, Math.min(map.length - 1, intimacy))]
    const hit = results[idx] || results[0]
    type = hit ? hit.type : ''
  }

  // 计算双方人格维度（用于结果页单人侧展示人格数据条）
  const aVector = test.scoring === 'interval' ? null : traits.computeVector(test, answersA, { temperature: 0 })
  const bVector = test.scoring === 'interval' ? null : traits.computeVector(test, answersB, { temperature: 0 })

  return {
    scoresA: { total: aTotal },
    scoresB: { total: bTotal },
    scores: { total },
    type,
    compat,
    traitsA: aVector ? aVector.traits : {},
    traitsB: bVector ? bVector.traits : {}
  }
}

// ---------- 关系称号判定（19 档，基于双方答案的 rel 维度） ----------
// 维度（选项 rel 字段，稀疏对象，每题 -3~+3 或 0~3）：
//   L 恋爱度（+恋人化 / -损友化）  C 照顾向（+被宠 / -付出方）
//   R 互怼度  H 患难度  F 倾诉度  A 同好度  G 互补度
// 归一化：所有维度除以作答总题数（双方合并），T 再归一化到 0~1
// 分区：恋人组 / 半恋人组 / 温情组 / 损友组，组内按特征维度细分（见规则注释）
function computeRelation(answersA, answersB, pairResults) {
  const all = (answersA || []).concat(answersB || [])
  const n = Math.max(all.length, 1)
  const avg = (key) => {
    let s = 0
    all.forEach((a) => {
      const r = (a && a.rel) || {}
      s += Number(r[key]) || 0
    })
    return s / n
  }
  const L = avg('L')
  const C = avg('C')
  const R = avg('R')
  const H = avg('H')
  const F = avg('F')
  const A = avg('A')
  const G = avg('G')
  const T = all.reduce((s, a) => s + (Number(a && a.score) || 0), 0) / (n * 3)

  let type
  if (L >= 0.55) {
    // 恋人组：像情侣
    if (C <= -0.5) type = 'p02' // 妈系恋人（我是照顾方）
    else if (C >= 0.5) type = 'p04' // 败家小祖宗（我是被宠方）
    else if (T >= 0.78) type = 'p08' // 连体婴儿（粘到极致）
    else if (A >= 0.45) type = 'p18' // 双子星（各自闪耀互相成就）
    else type = 'p01' // 老夫老妻（默契稳定）
  } else if (L >= 0.15) {
    // 半恋人组：有点恋人味
    if (C >= 0.5) type = 'p05' // 过期小朋友（被当小孩宠）
    else if (C <= -0.5) type = 'p03' // 长期饭票（我是饭票/照顾方）
    else type = 'p09' // 野生番茄酱（粘人但野生）
  } else if (L >= -0.15) {
    // 温情组：中性温暖
    if (H >= 0.45) type = 'p17' // 狱友（一起扛过事）
    else if (A >= 0.45) type = 'p15' // 臭味相投（兴趣一致）
    else if (F >= 0.55) type = 'p19' // 缓冲垫（情绪缓冲）
    else type = 'p16' // 放屁大王（熟到没形象）
  } else {
    // 损友组：兄弟/互怼向
    if (C <= -0.45) type = 'p10' // 生产队的驴（任劳任怨被使唤）
    else if (R >= 0.65) type = 'p13' // 战略死敌（天天开战）
    else if (A >= 0.45 && R >= 0.35) type = 'p14' // 快乐搅屎棍（一起搞事）
    else if (G >= 0.45) type = 'p11' // 反骨呆瓜（一个闹一个稳）
    else if (F >= 0.45) type = 'p07' // 好闺闺（闺蜜式分享）
    else if (R >= 0.4) type = 'p12' // 棋逢损友（势均力敌互损）
    else type = 'p06' // 握草兄弟（铁兄弟）
  }
  const hit = (pairResults || []).find((r) => r.type === type) || (pairResults || [])[0] || {}
  return {
    type,
    title: hit.title || '',
    group: hit.group || '',
    rel: { L, C, R, H, F, A, G, T }
  }
}

module.exports = { sumScore, matchResult, computeSingle, computeDouble, computeRelation, sumPMF, pairQuantileMap }
