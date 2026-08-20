/**
 * 多维向量算分引擎（utils/traits.js）
 * —— 解决「结果集中在个别称号」+「称号独立原型」的核心算法。
 *
 * 核心思路：
 *   1) 把每个选项从「单一分值」升级为「多维倾向向量」。
 *   2) 用户做完题累加得到「总向量」，与每个称号的「理想画像 profile」求余弦相似度。
 *   3) 取最相似者（argmax，确定性）；或按温度化 softmax 抽样（可调均匀度）。
 *
 * 两种模式（自动分流）：
 *   A) 特征维度模式（test.traits 存在，如 ['投入','演技','向上']）：
 *      - 维度 = 特征名（数量少、语义清晰、彼此无顺序，适合「称号独立原型」的测试）。
 *      - 选项写稀疏 vec {特征名: 权重}（可负=反向计分），称号写 profile {特征名: 画像值}。
 *   B) 程度轴模式（test.traits 不存在，兼容旧数据）：
 *      - 维度 = 称号 type；选项只有 score(0~3) 时按 min/max 锚点自动转「高斯软独热向量」。
 *      - 也支持手写 vec/profile（key 用称号 type）。
 *
 * 均匀度旋钮 temperature：
 *   - 0         → 确定性 argmax
 *   - 0.03~0.05 → 温度化 softmax 抽样，进一步摊平，代价是轻微随机
 */
const DEFAULT_SIGMA = 0.22

// 每个称号在 [0,1] 轴上的锚点 = (min+max)/2 / maxScore
function buildAnchors(results) {
  const maxScore = Math.max.apply(null, results.map((r) => r.max || 0)) || 1
  return results.map((r) => (((r.min || 0) + (r.max || 0)) / 2) / maxScore)
}

// 标量分值(0~3) → n 维高斯软独热向量
function scalarVector(score, anchors, sigma) {
  const x = Math.max(0, Math.min(3, Number(score) || 0)) / 3
  return anchors.map((a) => Math.exp(-((x - a) * (x - a)) / (2 * sigma * sigma)))
}

// 自动生成称号理想向量：以锚点为中心的高斯软独热，再做零均值化（让余弦更关注「相对偏向」）
function buildProfiles(results, sigma) {
  const anchors = buildAnchors(results)
  const n = anchors.length
  return anchors.map((a) => {
    const p = anchors.map((aj) => Math.exp(-((aj - a) * (aj - a)) / (2 * sigma * sigma)))
    const mean = p.reduce((s, v) => s + v, 0) / n
    return p.map((v) => v - mean)
  })
}

// 余弦相似度
function cosine(a, b) {
  let dot = 0
  let na = 0
  let nb = 0
  for (let i = 0; i < a.length; i++) {
    dot += a[i] * b[i]
    na += a[i] * a[i]
    nb += b[i] * b[i]
  }
  return dot / ((Math.sqrt(na) || 1) * (Math.sqrt(nb) || 1))
}

// 决策：temperature<=0 走 argmax；否则按 softmax 概率抽样
function pick(sims, temperature) {
  if (!temperature || temperature <= 0) {
    let best = 0
    for (let i = 1; i < sims.length; i++) {
      if (sims[i] > sims[best]) best = i
    }
    return best
  }
  const exps = sims.map((s) => Math.exp(s / temperature))
  const sum = exps.reduce((a, b) => a + b, 0)
  let r = Math.random()
  let acc = 0
  for (let i = 0; i < exps.length; i++) {
    acc += exps[i] / sum
    if (r <= acc) return i
  }
  return exps.length - 1
}

/**
 * 主入口：多维向量算分
 * @param {object} test   测试数据（含 results，每项 min/max）
 * @param {Array}  answers 作答 [{score: 0..3, vec?: array|map}, ...]
 * @param {object} opts   { sigma?, temperature? }
 * @returns {{scores: {total:number, sim:number}, type: string, sim: number, sims: number[]}}
 */
function computeVector(test, answers, opts) {
  opts = opts || {}
  const results = test.results || []
  const n = results.length
  if (!n) return { scores: { total: 0, sim: 0 }, type: '', sim: 0, sims: [] }

  const sigma = opts.sigma || DEFAULT_SIGMA
  const temperature = opts.temperature != null ? opts.temperature : test.temperature || 0

  // 维度基：有 test.traits 用特征名；否则用称号 type（程度轴模式）
  const hasTraits = !!(test.traits && test.traits.length)
  const basis = hasTraits ? test.traits : results.map((r) => r.type)
  const D = basis.length
  const indexOf = {}
  basis.forEach((k, i) => { indexOf[k] = i })

  // 累加用户总向量
  const vec = new Array(D).fill(0)
  ;(answers || []).forEach((a) => {
    if (a && Array.isArray(a.vec)) {
      for (let i = 0; i < D && i < a.vec.length; i++) vec[i] += Number(a.vec[i]) || 0
    } else if (a && a.vec && typeof a.vec === 'object') {
      for (const k in a.vec) {
        const i = indexOf[k]
        if (i !== undefined) vec[i] += Number(a.vec[k]) || 0
      }
    } else if (!hasTraits) {
      // 程度轴模式：标量分值自动转高斯软独热
      const sv = scalarVector(a && a.score, buildAnchors(results), sigma)
      for (let i = 0; i < D; i++) vec[i] += sv[i]
    }
    // 特征维度模式下选项若未写 vec，视为中性（不影响向量）
  })

  // 称号画像：特征模式必须手写 profile；程度轴模式有手写 profile 则用，否则自动生成
  const hasManualProfile = hasTraits || results.every((r) => r.profile && typeof r.profile === 'object')
  let profiles
  if (hasManualProfile) {
    profiles = results.map((r) => {
      const p = new Array(D).fill(0)
      const prof = r.profile
      if (Array.isArray(prof)) {
        for (let i = 0; i < D && i < prof.length; i++) p[i] = Number(prof[i]) || 0
      } else if (prof && typeof prof === 'object') {
        for (const k in prof) {
          const i = indexOf[k]
          if (i !== undefined) p[i] = Number(prof[k]) || 0
        }
      }
      return p
    })
  } else {
    profiles = buildProfiles(results, sigma)
  }

  // 特征模式：去选项偏置。选项向量若在某维度整体偏正/偏负（如「演技」「走心」多写正权重），
  // 会让随机作答的向量在该维度系统性偏移，导致余弦误偏向 profile 该维度偏大的称号。
  // 这里用「所有选项的平均权重」作为该维度的期望偏置，把用户向量拉回零基准——
  // 随机作答≈中性向量，只有真实倾向才会拉开方向，从而摊平分布。
  if (hasTraits) {
    const bias = new Array(D).fill(0)
    let totalOpts = 0
    // 兼容两种题库结构：
    //   旧结构 test.questions（平铺题目）
    //   分类题库 test.relationGate + test.bank（第一题分流 + 按关系分组的题目）
    const allQuestions = []
    if (test.relationGate) allQuestions.push(test.relationGate)
    if (test.bank && typeof test.bank === 'object') {
      Object.keys(test.bank).forEach((k) => {
        ;(test.bank[k] || []).forEach((q) => allQuestions.push(q))
      })
    }
    ;(test.questions || []).forEach((q) => allQuestions.push(q))
    allQuestions.forEach((q) => {
      ;(q.options || []).forEach((o) => {
        totalOpts++
        if (o && o.vec && typeof o.vec === 'object') {
          for (const k in o.vec) {
            const i = indexOf[k]
            if (i !== undefined) bias[i] += Number(o.vec[k]) || 0
          }
        }
      })
    })
    for (let i = 0; i < D; i++) bias[i] /= Math.max(1, totalOpts)
    const n = (answers || []).length
    for (let i = 0; i < D; i++) vec[i] -= bias[i] * n
  }

  const sims = profiles.map((p) => cosine(vec, p))
  const index = pick(sims, temperature)
  const hit = results[index] || results[0]
  const sim = Math.round((sims[index] + 1) / 2 * 100) // -1..1 → 0..100 置信度

  // 兼容旧字段：total 保留原始标量总分（供「X 分」展示）
  const scalarTotal = (answers || []).reduce((s, a) => s + (Number(a && a.score) || 0), 0)
  // 把原始向量打包成对象，方便结果页绘制人格数据条
  const traitMap = {}
  basis.forEach((k, i) => { traitMap[k] = Math.round((vec[i] || 0) * 10) / 10 })
  return { scores: { total: scalarTotal, sim }, type: hit.type, sim, sims, vec, basis, traits: traitMap }
}

module.exports = {
  DEFAULT_SIGMA,
  buildAnchors,
  scalarVector,
  buildProfiles,
  cosine,
  pick,
  computeVector
}
