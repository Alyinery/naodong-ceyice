// 一次性验证：分类题库的称号判定逻辑
const registry = require('../data/registry.js')
const calc = require('../utils/calculator.js')
const cpti = registry.cpti

// ---- 模拟作答：gate 选 group，后续 8 题按「指定维度最大」策略选 ----
// pickOpt 返回 null 表示该选项没有该维度；若整题都没有该维度，则退化为选 score 最高
function answerFor(group, pickOpt) {
  const gate = cpti.relationGate
  const gOpt = gate.options.find((o) => o.group === group)
  const ans = [{ qid: gate.id, score: gOpt.score, vec: gOpt.vec, rel: gOpt.rel, group }]
  ;(cpti.bank[group] || []).forEach((q) => {
    let best = null
    let bestV = null
    q.options.forEach((o) => {
      const v = pickOpt(o)
      if (v != null && (bestV == null || v > bestV)) {
        bestV = v
        best = o
      }
    })
    if (!best) {
      best = q.options.reduce((m, o) => (o.score > (m ? m.score : -1) ? o : m), q.options[0])
    }
    ans.push({ qid: q.id, score: best.score, vec: best.vec, rel: best.rel })
  })
  return ans
}

const maxRel = (dim) => (o) => (o.rel && o.rel[dim] != null ? o.rel[dim] : null)
const minRel = (dim) => (o) => (o.rel && o.rel[dim] != null ? -o.rel[dim] : null)

function run(name, a, b) {
  const r = calc.computeDouble(cpti, a, b)
  // computeDouble 的返回值不含 rel，这里单独取一次关系维度用于展示
  const cr = calc.computeRelation(a, b, cpti.pairResults)
  const hit = cpti.pairResults.find((x) => x.type === cr.type)
  const rel = cr.rel
  console.log(
    name.padEnd(30),
    '→',
    (hit ? hit.title : cr.type).padEnd(6),
    '| L=' + rel.L.toFixed(2),
    'C=' + rel.C.toFixed(2),
    'R=' + rel.R.toFixed(2),
    'H=' + rel.H.toFixed(2),
    'F=' + rel.F.toFixed(2),
    'A=' + rel.A.toFixed(2),
    'T=' + rel.T.toFixed(2),
    '| compat=' + r.compat
  )
  return r
}

console.log('===== 六类关系 × 双方同类 =====')
run('情侣×情侣(最甜)', answerFor('lover', maxRel('L')), answerFor('lover', maxRel('L')))
run('情侣×情侣(同好向)', answerFor('lover', maxRel('A')), answerFor('lover', maxRel('A')))
run('情侣×情侣(被宠向)', answerFor('lover', maxRel('C')), answerFor('lover', maxRel('C')))
run('情侣×情侣(照顾方)', answerFor('lover', minRel('C')), answerFor('lover', minRel('C')))
run('暧昧×暧昧', answerFor('crush', maxRel('F')), answerFor('crush', maxRel('F')))
run('好闺闺×好闺闺', answerFor('bestie', maxRel('F')), answerFor('bestie', maxRel('F')))
run('损友×损友(最损)', answerFor('frenemy', maxRel('R')), answerFor('frenemy', maxRel('R')))
run('损友×损友(搞事)', answerFor('frenemy', maxRel('A')), answerFor('frenemy', maxRel('A')))
run('普通朋友×普通朋友', answerFor('casual', minRel('L')), answerFor('casual', minRel('L')))
run('家人×家人(最上心)', answerFor('family', maxRel('H')), answerFor('family', maxRel('H')))
run('家人×家人(最唠叨)', answerFor('family', maxRel('C')), answerFor('family', maxRel('C')))

console.log('\n===== 关系不对等场景 =====')
run('情侣×普通朋友', answerFor('lover', maxRel('L')), answerFor('casual', minRel('L')))
run('损友×好闺闺', answerFor('frenemy', maxRel('R')), answerFor('bestie', maxRel('F')))

console.log('\n===== 单人测（个人 12 档） =====')
const norm = answerFor('casual', minRel('L'))
const single = calc.computeSingle(cpti, norm)
const hs = cpti.results.find((x) => x.type === single.type)
console.log('普通朋友·最疏远 →', single.type, hs ? hs.title : '?', '| traits:', JSON.stringify(single.traits))
const sweet = answerFor('lover', maxRel('L'))
const single2 = calc.computeSingle(cpti, sweet)
const hs2 = cpti.results.find((x) => x.type === single2.type)
console.log('情侣·最投入 →', single2.type, hs2 ? hs2.title : '?', '| traits:', JSON.stringify(single2.traits))

console.log('\n===== 19 档可达性（定向构造 rel 数组） =====')
const mk = (rel, score) => ({ qid: 0, score: score || 3, vec: {}, rel })
const mkPair = (relA, relB, scoreA, scoreB) => {
  const a = Array.from({ length: 9 }, () => mk(relA, scoreA))
  const b = Array.from({ length: 9 }, () => mk(relB, scoreB))
  return calc.computeRelation(a, b, cpti.pairResults)
}
const cases = [
  ['p01 老夫老妻', { L: 1, C: 0 }, { L: 1, C: 0 }, 2, 2],
  ['p02 妈系恋人', { L: 1, C: -1 }, { L: 1, C: -1 }, 2, 2],
  ['p03 长期饭票', { L: 0.4, C: -1 }, { L: 0.4, C: -1 }, 2, 2],
  ['p04 败家小祖宗', { L: 1, C: 1 }, { L: 1, C: 1 }, 2, 2],
  ['p05 过期小朋友', { L: 0.4, C: 1 }, { L: 0.4, C: 1 }, 2, 2],
  ['p06 握草兄弟', { L: -0.6 }, { L: -0.6 }, 1, 1],
  ['p07 好闺闺', { L: -0.4, F: 1 }, { L: -0.4, F: 1 }, 2, 2],
  ['p08 连体婴儿', { L: 1, C: 0 }, { L: 1, C: 0 }, 3, 3],
  ['p09 野生番茄酱', { L: 0.4, C: 0 }, { L: 0.4, C: 0 }, 2, 2],
  ['p10 生产队的驴', { L: -0.6, C: -1 }, { L: -0.6, C: -1 }, 1, 1],
  ['p11 反骨呆瓜', { L: -0.6, G: 1 }, { L: -0.6, G: 1 }, 1, 1],
  ['p12 棋逢损友', { L: -0.6, R: 0.5 }, { L: -0.6, R: 0.5 }, 1, 1],
  ['p13 战略死敌', { L: -0.6, R: 1 }, { L: -0.6, R: 1 }, 1, 1],
  ['p14 快乐搅屎棍', { L: -0.6, A: 0.6, R: 0.5 }, { L: -0.6, A: 0.6, R: 0.5 }, 1, 1],
  ['p15 臭味相投', { L: 0, A: 0.6 }, { L: 0, A: 0.6 }, 2, 2],
  ['p16 放屁大王', { L: 0 }, { L: 0 }, 2, 2],
  ['p17 狱友', { L: 0, H: 0.6 }, { L: 0, H: 0.6 }, 2, 2],
  ['p18 双子星', { L: 1, A: 0.6 }, { L: 1, A: 0.6 }, 2, 2],
  ['p19 缓冲垫', { L: 0, F: 0.8 }, { L: 0, F: 0.8 }, 2, 2]
]
let pass = 0
cases.forEach(([name, ra, rb, sa, sb]) => {
  const want = name.split(' ')[0]
  const r = mkPair(ra, rb, sa, sb)
  const ok = r.type === want
  if (ok) pass++
  console.log(name.padEnd(14), ok ? '✅' : '❌ → ' + r.type)
})
console.log('可达性:', pass + '/19')
