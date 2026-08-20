/**
 * 抢红包战斗风格（7 轮手速测试，无选择题）
 * 玩法：红包亮起后立刻点，按反应速度计档；提前点算失误，亮起 1 秒没点算被抢光
 * 计分：200ms ~ 1200ms 每 50ms 一档（共 21 档），最终按 7 轮「成功轮平均手速」落档，
 *       直接得出 21 档称号之一作为结果；失误 ≥3 次 → 锦鲤体质
 */

// 21 个手速挡位（从快到慢），max 为该挡最大毫秒数（200ms 内最快）
const BANDS = [
  { max: 200, key: 'b01', name: '光速大圣', emoji: '👑', en: 'LIGHTSPEED', score: 20 },
  { max: 250, key: 'b02', name: '手速之王', emoji: '👑', en: 'FLASH', score: 19 },
  { max: 300, key: 'b03', name: '闪电侠', emoji: '⚡', en: 'THUNDER', score: 18 },
  { max: 350, key: 'b04', name: '人形外挂', emoji: '🚀', en: 'CHEAT CODE', score: 17 },
  { max: 400, key: 'b05', name: '麒麟臂', emoji: '💪', en: 'IRON ARM', score: 16 },
  { max: 450, key: 'b06', name: '天选抢包人', emoji: '🎯', en: 'CHOSEN ONE', score: 15 },
  { max: 500, key: 'b07', name: '手速天花板', emoji: '🏆', en: 'CEILING BREAKER', score: 14 },
  { max: 550, key: 'b08', name: '网速刺客', emoji: '🥷', en: 'LATENCY NINJA', score: 13 },
  { max: 600, key: 'b09', name: '红包收割机', emoji: '🌾', en: 'HARVESTER', score: 12 },
  { max: 650, key: 'b10', name: '手速老司机', emoji: '🚗', en: 'VETERAN', score: 11 },
  { max: 700, key: 'b11', name: '稳健型选手', emoji: '🧘', en: 'STEADY', score: 10 },
  { max: 750, key: 'b12', name: '犹豫战士', emoji: '🤔', en: 'HESITATOR', score: 9 },
  { max: 800, key: 'b13', name: '佛系抢包人', emoji: '☁️', en: 'ZEN MASTER', score: 8 },
  { max: 850, key: 'b14', name: '慢半拍星人', emoji: '🌙', en: 'BEAT DRIFTER', score: 7 },
  { max: 900, key: 'b15', name: '老年手速', emoji: '👵', en: 'GRANDMA', score: 6 },
  { max: 950, key: 'b16', name: '意念抢包', emoji: '🧠', en: 'MIND TAP', score: 5 },
  { max: 1000, key: 'b17', name: '卡成 PPT', emoji: '📺', en: 'LAG LORD', score: 4 },
  { max: 1050, key: 'b18', name: '2G 网络用户', emoji: '📶', en: '2G LEGEND', score: 3 },
  { max: 1100, key: 'b19', name: '信号黑洞', emoji: '🕳️', en: 'BLACK HOLE', score: 2 },
  { max: 1150, key: 'b20', name: '战术性放弃', emoji: '🏳️', en: 'TACTICAL RETREAT', score: 1 },
  { max: 1200, key: 'b21', name: '压线选手', emoji: '🐢', en: 'LAST SECOND', score: 0 }
]

// 失误类称号
const MISS = {
  early: { name: '手滑大师', emoji: '🤡', score: 0 }, // 红包没亮就点
  gone: { name: '红包绝缘体', emoji: '🧊', score: 0 } // 亮起 1 秒没抢到
}

// 每档的创意文案（desc / deep），key 对应 BANDS.key
const COPY = {
  b01: { desc: '红包刚亮你就到了，服务器都以为你开了外挂。', deep: '光速真相：你抢红包靠的不是网速，是刻在肌肉里的本能。' },
  b02: { desc: '0.1 秒出手，群友还在加载，你已经在抢下一个了。', deep: '王者忠告：手速可以快，但别抢老板的专属红包——那是他发给女朋友的。' },
  b03: { desc: '速度快到红包还没落地，就被你半空截胡。', deep: '闪电心法：你的手指和屏幕之间，只差一道闪电。' },
  b04: { desc: '手速不像人类，建议低调操作，防止被腾讯误判封号。', deep: '外挂声明：本结果由真实手速生成，绝非脚本模拟。' },
  b05: { desc: '单身多年的右手，终于在这一刻大显身手。', deep: '麒麟臂保养：少撸串，多抢包，肌肉记忆都是练出来的。' },
  b06: { desc: '不是手快，是红包认主人——你被命运选中的那一刻到了。', deep: '天选逻辑：当你足够专注，运气只是实力的影子。' },
  b07: { desc: '你的手速就是天花板本身，再往上只有飞机。', deep: '天花板说：人类反应极限约 200ms，你已经在极限边缘反复横跳。' },
  b08: { desc: 'WIFI 都追不上你的手指，延迟在你这里不存在的。', deep: '刺客守则：快不是目的，快得恰到好处才是艺术。' },
  b09: { desc: '一茬一茬的红包，一茬一茬地收，手到包来。', deep: '收割秘诀：眼里只有红包，心里没有杂念。' },
  b10: { desc: '稳稳的，很安心，抢过的包比你吃过的盐还多。', deep: '老司机经验：真正的快，是从来不抢空。' },
  b11: { desc: '不抢第一，只抢刚好能中的那一个，主打一个稳。', deep: '稳健哲学：快一时容易，稳五轮才是真本事。' },
  b12: { desc: '出手前思考了 0.5 秒，红包思考了 0.4 秒，于是你输了。', deep: '犹豫诊断：下次别想了，先抢了再说，反正手速也追不上。' },
  b13: { desc: '抢到了随缘，抢不到也随缘，红包只是生命中的过客。', deep: '佛系心法：你把红包看淡了，红包也就把你忘了。' },
  b14: { desc: '你的手和你的脑子之间，隔着一条银河。', deep: '慢半拍疗法：把手机握紧一点，再握紧一点。' },
  b15: { desc: '年轻人不讲武德，点得也太快了吧！', deep: '老年速成班：放下枸杞，先练三分钟快打，手速会回来的。' },
  b16: { desc: '你已经在心里抢到了一百个红包，但手指还没跟上。', deep: '意念练习：大脑和手指需要一次促膝长谈。' },
  b17: { desc: '别人是 60 帧，你是 0.6 帧，卡成 PPT。', deep: '卡顿修复：关掉后台，清掉缓存，下一轮再战。' },
  b18: { desc: '信号满格也救不了你的手速，这是硬件问题。', deep: '2G 预言：换台新手机，你还能再快一档。' },
  b19: { desc: '红包靠近你就消失，不是你的问题，是信号的问题。', deep: '黑洞解释：你周围 1 米内的红包，会被神秘力量吸走。' },
  b20: { desc: '这波不是抢不到，是让给兄弟们——战术性放弃。', deep: '放弃艺术：有时候躺平，也是一种策略。' },
  b21: { desc: '最后一毫秒，你的手指完成了使命，虽迟但到。', deep: '压线复盘：差一点就抢到了，差很多也是差一点。' }
}

// 自定义算分：
//   1. 失误倾向判定：提前点 ≥4 次 → 抢包急先锋；被抢光 ≥4 次 → 慢动作回放（各自独立称号）
//   2. 混合失误 ≥3 次（两种都不占多数）→ 锦鲤体质（玄学）
//   3. 否则按 7 轮「成功轮」平均手速落 21 档
function compute(answers) {
  let early = 0
  let gone = 0
  let sum = 0
  let count = 0
  ;(answers || []).forEach((a) => {
    if (a.fail) {
      if (a.kind === 'early') early++
      else gone++
      return
    }
    if (typeof a.ms === 'number' && a.ms > 0) {
      sum += a.ms
      count++
    }
  })
  const fails = early + gone
  // 极端倾向：手速太快，红包没亮就点（提前手滑占多数，≥4 次）
  if (early >= 4 && early > gone) return { scores: { early, gone, fails, avg: 0 }, type: 'early' }
  // 极端倾向：手速太慢，红包被抢光才点/不点（被抢光占多数，≥4 次）
  if (gone >= 4 && gone > early) return { scores: { early, gone, fails, avg: 0 }, type: 'gone' }
  // 混合失误（提前+被抢光两种都有，且 ≥3 次）→ 锦鲤体质
  if (early > 0 && gone > 0 && fails >= 3) return { scores: { early, gone, fails, avg: 0 }, type: 'miss' }
  const avg = count > 0 ? Math.round(sum / count) : 1200
  const band = BANDS.find((b) => avg <= b.max) || BANDS[BANDS.length - 1]
  return { scores: { avg, fails }, type: band.key }
}

// 由档位生成 21 个结果 + 锦鲤体质（共 22 个）
const results = BANDS.map((b) => ({
  type: b.key,
  title: b.name,
  en: b.en,
  emoji: b.emoji,
  desc: (COPY[b.key] && COPY[b.key].desc) || '手速决定命运，抢红包见真章。',
  deep: (COPY[b.key] && COPY[b.key].deep) || '手速可以练，运气看天命。'
}))

results.push({
  type: 'miss',
  title: '锦鲤体质',
  en: 'KOI',
  emoji: '🐟',
  desc: '手速一般，但大包总往你手里跑，属于玄学范畴。你抢红包靠的不是实力，是命运。',
  deep: '锦鲤彩蛋：你最近的运气正盛，建议顺手买张彩票试试。别告诉别人是我说的。'
})

// 极端失误专属称号：手速太快（红包没亮就点）
results.push({
  type: 'early',
  title: '抢包急先锋',
  en: 'RUSH HOUR',
  emoji: '🐒',
  desc: '红包还没亮，你的手指已经就位。别人在抢红包，你在抢空气——手永远比脑子快一步，红包看到你都吓得不敢亮。',
  deep: '急先锋真相：抢红包最大的敌人不是网速，是你那根永远比脑子快一步的食指。下次先深呼吸，等红包亮 0.1 秒再出手。'
})

// 极端失误专属称号：手速太慢（红包被抢光才点/不点）
results.push({
  type: 'gone',
  title: '慢动作回放',
  en: 'SLOW-MO',
  emoji: '🐌',
  desc: '红包亮起的那一刻，你的世界开始慢放。等你的手指反应过来，红包早已凉透——手速还在路上，红包已经进了别人的口袋。',
  deep: '慢动作诊断：不是手机卡，是你大脑还在加载缓存。加载完一抬头，红包已经进了别人的口袋。下次看到「抢！」直接点，别犹豫。'
})

module.exports = {
  id: 'redpacket',
  title: '抢红包战斗风格',
  category: '生活',
  type: 'single',
  tapOnly: true,
  emoji: '🧧',
  color: '#F4E2D3',
  intro: '红包雷达已启动。连续 7 轮红包，亮起后立刻点！按平均手速揭晓本命称号（21 档）。提前点算失误、1 秒没点算被抢光——失误太多也有专属称号：太快出【抢包急先锋】，太慢出【慢动作回放】，两种都占才发配锦鲤体质。',
  disclaimer: '本测试纯属娱乐，结果无任何科学依据',
  bands: BANDS,
  miss: MISS,
  compute,
  questions: [
    {
      id: 1,
      type: 'tap',
      text: '第 1 轮：老板发红包了！',
      hint: '等红包亮起再点，提前点算失误'
    },
    {
      id: 2,
      type: 'tap',
      text: '第 2 轮：群里又炸了！',
      hint: '红包随时亮起，盯紧屏幕'
    },
    {
      id: 3,
      type: 'tap',
      text: '第 3 轮：专属红包来了！',
      hint: '红包亮起立刻出手，别犹豫'
    },
    {
      id: 4,
      type: 'tap',
      text: '第 4 轮：闺蜜群大包！',
      hint: '稳住手速，别提前下手'
    },
    {
      id: 5,
      type: 'tap',
      text: '第 5 轮：决战紫禁之巅！',
      hint: '越到后面手越抖，稳住'
    },
    {
      id: 6,
      type: 'tap',
      text: '第 6 轮：家族群血战！',
      hint: '长辈的手速不可小觑，别轻敌'
    },
    {
      id: 7,
      type: 'tap',
      text: '第 7 轮：终极天命红包！',
      hint: '最后一轮，手速决定命运'
    }
  ],
  results
}
