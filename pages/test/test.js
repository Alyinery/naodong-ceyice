// 做题页
// 支持三种流程：
//   1. 单人测试：简介 → 逐题作答 → 结果
//   2. 双人测试 mode=a：作答 → 生成配对码 → 结果页
//   3. 双人测试 mode=b：输入/带入配对码 → 作答 → 尝试配对 → 结果页
// 题目支持两种类型：
//   choice 单选（默认） / tap 抢红包计时（等亮起再点，提前点算失误）
const registry = require('../../data/registry.js')
const calc = require('../../utils/calculator.js')
const common = require('../../utils/common.js')
const pairCloud = require('../../utils/pair-cloud.js')

// 抢红包 21 档兜底表（与 data/redpacket.js 一致）。
// 防止数据文件被旧缓存覆盖时 bands 为空 → 每轮 0 分 → 恒为锦鲤体质。
const DEFAULT_BANDS = [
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
const DEFAULT_MISS = {
  early: { name: '手滑大师', emoji: '🤡', score: 0 },
  gone: { name: '红包绝缘体', emoji: '🧊', score: 0 }
}

// 随机抽题：Fisher-Yates 洗牌后取前 pick 道，保证每次测试题目不完全一样
function pickQuestions(test) {
  const pool = (test && test.questions) || []
  const pick = Math.min(test.pickCount || pool.length, pool.length)
  const arr = pool.slice()
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    const t = arr[i]
    arr[i] = arr[j]
    arr[j] = t
  }
  return arr.slice(0, pick)
}

// 从分类题库（test.bank）的指定关系分组抽题
function pickFromBank(test, group) {
  const bank = (test && test.bank) || {}
  const pool = bank[group] || []
  const pick = Math.min(test.pickCount || pool.length, pool.length)
  const arr = pool.slice()
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    const t = arr[i]
    arr[i] = arr[j]
    arr[j] = t
  }
  return arr.slice(0, pick)
}

// 构建做题序列：
//   分类题库（relationGate + bank）：第一题固定「你和TA是什么关系」，
//   选中后按 group 从对应分类抽题，拼成完整序列（重选关系会重建）
//   普通题库：沿用随机抽题
function buildQuestions(test, group) {
  if (test && test.relationGate && test.bank) {
    return [test.relationGate].concat(pickFromBank(test, group))
  }
  return pickQuestions(test)
}

// 分类题库的总题数（第一题关系分流 + 每类 pickCount 题）
function branchedTotal(test) {
  if (!test || !test.relationGate || !test.bank) return 0
  const n = Number(test.pickCount) || 8
  // 每类题库实际题数（取最大分组长度），避免硬编码 8：pickCount 调大后进度/总数仍正确
  let poolSize = 0
  Object.keys(test.bank).forEach((k) => {
    poolSize = Math.max(poolSize, (test.bank[k] || []).length)
  })
  return 1 + Math.min(n, poolSize || n)
}

Page({
  data: {
    loading: true,
    phase: 'intro', // intro | pair-input | question
    test: null,
    isDouble: false,
    mode: 'a', // 双人模式：a 发起方 / b 配对方
    pairId: '',
    inputPair: '',
    // 我的头像/昵称（配对结果会展示双方头像）
    myAvatar: '',
    myNickname: '',
    defaultAvatar: '/images/logo-home.png',
    verifying: false, // 配对码校验中
    qIndex: 0,
    question: null,
    total: 0,
    progress: 0,
    answering: false,
    // tap 计时关状态：idle | waiting | armed | result
    tapState: 'idle',
    tapTime: 0,
    tapFeedback: '',
    tapGone: false
  },

  onLoad(options) {
    const testId = (options && options.id) || ''
    const test = registry[testId]
    if (!test) {
      wx.showToast({ title: '测试不存在', icon: 'none' })
      setTimeout(() => wx.navigateBack(), 800)
      return
    }
    // 从分享卡片带入配对码
    let pairId = (options && options.pair) || ''
    const app = getApp()
    if (!pairId && app.globalData.pendingPair && app.globalData.pendingPair.testId === testId) {
      pairId = app.globalData.pendingPair.pairId
      app.globalData.pendingPair = null
    }
    let mode = 'a'
    if (test.type === 'double') {
      mode = pairId ? 'b' : (options.mode === 'b' ? 'b' : 'a')
    }
    wx.setNavigationBarTitle({ title: test.title })
    this.test = test
    this.answers = []
    // 关系分流状态（分类题库）：第一题选的关系 + 对应答案（单独存，不混入后续答案）
    this.gateAnswer = null
    this.group = ''
    // 我的头像/昵称（配对结果展示双方头像）
    const my = pairCloud.getMyProfile()
    this.setData({ myAvatar: my.avatar || '', myNickname: my.nickname || '' })
    // 分类题库：初始只有关系分流第一题，选中后再按分类抽题；普通题库：随机抽题
    this.questions = buildQuestions(test, '')
    const branched = branchedTotal(test)
    this.setData({
      loading: false,
      test,
      isDouble: test.type === 'double',
      mode,
      pairId,
      pickTotal: branched || this.questions.length,
      total: branched || this.questions.length,
      question: this.questions[0]
    })
    // 题库云同步：拉取云端权威题库（仅在简介页期间生效，失败/未部署静默降级本地）
    this.fetchCloudTest()
  },

  // ---------- 题库云同步（test-bank 云函数） ----------
  // 云端题库优先：题目/称号可能被运营更新过（如新增「非情侣」选项），
  // 本地 registry 是兜底。缓存命中（版本一致）时不再整包下发，省流量。
  fetchCloudTest() {
    const test = this.test
    if (!test || test.type !== 'double') return
    const cacheKey = 'test_bank_' + test.id
    let cached = null
    try {
      cached = wx.getStorageSync(cacheKey) || null
    } catch (e) {}
    pairCloud
      .fetchTestBank(test.id, cached && cached.version)
      .then((res) => {
        let cloudTest = null
        if (res.fresh && cached && cached.test) {
          // 云端版本与缓存一致：直接用缓存
          cloudTest = cached.test
        } else if (!res.fresh && res.test) {
          cloudTest = res.test
          try {
            wx.setStorageSync(cacheKey, { version: res.version, test: res.test })
          } catch (e) {}
        }
        if (cloudTest) {
          const isBranched = !!(cloudTest.relationGate && cloudTest.bank)
          const hasQuestions = !!(cloudTest.questions && cloudTest.questions.length)
          if (isBranched || hasQuestions) this.applyCloudTest(cloudTest)
        }
      })
      .catch(() => {})
  },

  applyCloudTest(cloudTest) {
    // 已开始答题时替换题库会导致题目与答案错位，本次不生效（下次进入生效）
    if (this.data.phase !== 'intro') return
    const old = this.test || {}
    const merged = Object.assign({}, old, {
      title: cloudTest.title || old.title,
      emoji: cloudTest.emoji || old.emoji,
      intro: cloudTest.intro || old.intro,
      disclaimer: cloudTest.disclaimer || old.disclaimer,
      pickCount: cloudTest.pickCount || old.pickCount,
      traits: cloudTest.traits || old.traits,
      questions: cloudTest.questions,
      relationGate: cloudTest.relationGate || old.relationGate,
      bank: cloudTest.bank || old.bank,
      results: cloudTest.results && cloudTest.results.length ? cloudTest.results : old.results,
      pairResults: cloudTest.pairResults && cloudTest.pairResults.length ? cloudTest.pairResults : old.pairResults
    })
    this.test = merged
    this.answers = []
    this.gateAnswer = null
    this.group = ''
    this.questions = buildQuestions(merged, '')
    const branched = branchedTotal(merged)
    wx.setNavigationBarTitle({ title: merged.title })
    this.setData({
      test: merged,
      pickTotal: branched || this.questions.length,
      total: branched || this.questions.length,
      question: this.questions[0]
    })
  },

  // ---------- 开始流程 ----------
  onStart() {
    // 双人配对方：没有配对码时先输入
    if (this.data.isDouble && this.data.mode === 'b' && !this.data.pairId) {
      this.setData({ phase: 'pair-input' })
      return
    }
    this.beginQuestions()
  },

  // ---------- 双人测试：从简介页进入「输入好友配对码」 ----------
  onPairMode() {
    this.setData({ mode: 'b', phase: 'pair-input' })
  },

  // 选择头像（微信 chooseAvatar 能力），上传云存储后存本地
  onChooseAvatar(e) {
    const tempPath = e.detail && e.detail.avatarUrl
    if (!tempPath) return
    wx.showLoading({ title: '上传头像…' })
    pairCloud
      .uploadAvatar(tempPath)
      .then((avatar) => {
        pairCloud.setMyProfile({ avatar })
        this.setData({ myAvatar: avatar || this.data.defaultAvatar })
        wx.hideLoading()
        wx.showToast({ title: '头像已设置', icon: 'success' })
      })
      .catch(() => {
        wx.hideLoading()
        wx.showToast({ title: '头像设置失败', icon: 'none' })
      })
  },

  // 昵称输入（微信 nickname 填写能力）
  onNickInput(e) {
    const nick = String(e.detail.value || '').trim().slice(0, 20)
    pairCloud.setMyProfile({ nickname: nick })
    this.setData({ myNickname: nick })
  },

  // 配对码输入：只允许大写字母和数字，且去掉易混淆字符 I/O/0/1
  onPairInput(e) {
    let val = String(e.detail.value || '').toUpperCase()
    val = val.replace(/[^A-HJ-NP-Z2-9]/g, '')
    this.setData({ inputPair: val.slice(0, 6) })
  },

  // 校验配对码格式：6 位大写字母/数字（字符集与生成端一致）
  isValidPairCode(pid) {
    return /^[A-HJ-NP-Z2-9]{6}$/.test(pid)
  },

  onPairSubmit() {
    const pid = this.data.inputPair
    if (!this.isValidPairCode(pid)) {
      wx.showToast({ title: '配对码为 6 位大写字母或数字', icon: 'none' })
      return
    }
    if (this.data.verifying) return
    this.setData({ verifying: true })
    const testId = this.test.id

    // 云端校验：不存在 → 无效配对码；已过期 / 已被使用 → 对应提示
    pairCloud
      .verifyPair(testId, pid)
      .then((res) => {
        const creator = (res && res.creator) || {}
        // 缓存对方数据（含作答），即使后续 complete 网络失败也能本地算结果
        pairCloud.saveCreator(testId, pid, creator)
        this.setData({ pairId: pid, verifying: false })
        this.beginQuestions()
      })
      .catch((err) => {
        this.setData({ verifying: false })
        const code = (err && err.code) || ''
        if (code === 'invalid') {
          wx.showToast({ title: '无效配对码，请检查后重试', icon: 'none' })
          return
        }
        if (code === 'expired') {
          wx.showModal({
            title: '配对码已过期',
            content: '配对码超过 24 小时已失效，请让好友重新发起配对',
            showCancel: false,
            confirmText: '知道了'
          })
          return
        }
        if (code === 'used') {
          wx.showModal({
            title: '配对码已被使用',
            content: '这对好友已完成配对，请使用新的配对码',
            showCancel: false,
            confirmText: '知道了'
          })
          return
        }
        // 云不可用 / 网络异常：降级为本地配对（同一台手机可配）
        const local = common.getPair(testId, pid)
        if (local) {
          pairCloud.saveCreator(testId, pid, local)
          this.setData({ pairId: pid })
          this.beginQuestions()
        } else {
          wx.showToast({ title: '配对码校验失败，请检查网络', icon: 'none' })
        }
      })
  },

  onPairBack() {
    this.setData({ phase: 'intro' })
  },

  beginQuestions() {
    this.answers = []
    this.gateAnswer = null
    this.group = ''
    this.setData({
      phase: 'question',
      qIndex: 0,
      question: this.questions[0],
      progress: 0,
      answering: false
    })
    this.prepareQuestion()
  },

  prepareQuestion() {
    const q = this.data.question
    if (q && q.type === 'tap') {
      this.startTapRound()
    }
  },

  // ---------- 普通选择题 ----------
  onChoiceTap(e) {
    if (this.data.answering) return
    const idx = e.detail.idx
    const q = this.data.question
    const option = q.options[idx]
    if (!option) return
    this.setData({ answering: true })

    // 第一题：关系分流题（选项带 group）。
    // 选中后按该关系分类重建后续题库；若此前已选过（用户从后续题返回重选），
    // 清空旧分类的答案，让后续题目整体替换，进度从第 2 题重新开始。
    if (option.group) {
      this.gateAnswer = { qid: q.id, score: option.score || 0, vec: option.vec, rel: option.rel, group: option.group }
      this.group = option.group
      this.questions = buildQuestions(this.test, option.group)
      this.answers = []
      this.nextTimer = setTimeout(() => this.nextQuestion(), 200)
      return
    }

    // score 0 必须保留数字 0（旧写法 `|| {}` 会把 0 变成空对象 → 总分 NaN → 恒掉到第一档）
    // rel 关系维度必须透传：双人称号判定（computeRelation）全靠它，缺失会导致所有配对恒落温情组
    this.answers.push({ qid: q.id, score: option.score || 0, vec: option.vec, rel: option.rel })
    this.nextTimer = setTimeout(() => this.nextQuestion(), 200)
  },

  // ---------- 抢红包计时关 ----------
  startTapRound() {
    const delay = 900 + Math.floor(Math.random() * 1500)
    if (this.tapTimer) clearTimeout(this.tapTimer)
    if (this.timeoutTimer) {
      clearTimeout(this.timeoutTimer)
      this.timeoutTimer = null
    }
    this.setData({ tapState: 'waiting', tapTime: 0, tapFeedback: '', tapGone: false })
    this.tapTimer = setTimeout(() => {
      this.setData({ tapState: 'armed', tapStart: Date.now() })
      // 红包亮起后 1 秒没抢到：算被抢光
      this.timeoutTimer = setTimeout(() => this.onTapTimeout(), 1000)
    }, delay)
  },

  onTapPress() {
    const q = this.data.question
    if (!q || q.type !== 'tap') return
    const test = this.test
    const bands = (test && test.bands) || DEFAULT_BANDS
    let band = null
    let ms = 0
    let failKind = ''
    if (this.data.tapState === 'armed') {
      if (this.timeoutTimer) {
        clearTimeout(this.timeoutTimer)
        this.timeoutTimer = null
      }
      ms = Date.now() - this.data.tapStart
      // 按 50ms 粒度命中档位（200~1200ms 共 21 档）
      band = bands.find((b) => ms <= b.max) || bands[bands.length - 1]
    } else if (this.data.tapState === 'waiting') {
      // 红包没亮就点：失误
      failKind = 'early'
      if (this.tapTimer) {
        clearTimeout(this.tapTimer)
        this.tapTimer = null
      }
    } else {
      return
    }
    const miss = (test && test.miss) || DEFAULT_MISS
    const missBand = failKind ? miss[failKind] : null
    const score = missBand ? missBand.score : (band ? band.score : 0)
    this.answers.push({ qid: q.id, score, fail: !!failKind, kind: failKind, ms })
    // 即时反馈：只显示手速毫秒数（计分仍按档位，不展示称号）
    const feedback = missBand
      ? (failKind === 'early'
          ? missBand.emoji + ' 手太快，红包还没亮！'
          : missBand.emoji + ' 慢了一步…')
      : band.emoji + ' ' + ms + 'ms'
    this.setData({ tapState: 'result', tapTime: ms, tapFeedback: feedback, tapGone: false })
    this.nextTimer = setTimeout(() => this.nextQuestion(), 900)
  },

  // 红包亮起后 1 秒没抢到：显示"红包已抢光"，按失误计分，自动跳下一题
  onTapTimeout() {
    const q = this.data.question
    if (!q || q.type !== 'tap') return
    if (this.data.tapState !== 'armed') return
    if (this.timeoutTimer) {
      clearTimeout(this.timeoutTimer)
      this.timeoutTimer = null
    }
    const miss = (this.test && this.test.miss) || DEFAULT_MISS
    const gone = miss.gone || { name: '红包绝缘体', emoji: '🧊', score: 0 }
    this.answers.push({ qid: q.id, score: gone.score, fail: true, kind: 'gone', ms: 0 })
    this.setData({ tapState: 'result', tapTime: 0, tapFeedback: '🧧 红包已抢光，慢了一步…', tapGone: true })
    this.nextTimer = setTimeout(() => this.nextQuestion(), 1200)
  },

  // ---------- 上一题 ----------
  onPrevQuestion() {
    if (this.data.qIndex <= 0) return
    // 清理计时器：tap 等待/点亮中的定时、超时、答题后自动跳题的定时
    if (this.tapTimer) {
      clearTimeout(this.tapTimer)
      this.tapTimer = null
    }
    if (this.timeoutTimer) {
      clearTimeout(this.timeoutTimer)
      this.timeoutTimer = null
    }
    if (this.nextTimer) {
      clearTimeout(this.nextTimer)
      this.nextTimer = null
    }
    // 移除当前题的答案（回到上一题后需要重新作答）
    this.answers.pop()
    const prev = this.data.qIndex - 1
    this.setData(
      {
        qIndex: prev,
        question: this.questions[prev],
        progress: Math.round((prev / this.questions.length) * 100),
        answering: false,
        tapState: 'idle',
        tapTime: 0,
        tapFeedback: '',
        tapGone: false
      },
      () => this.prepareQuestion()
    )
  },

  // ---------- 下一题 / 完成 ----------
  nextQuestion() {
    const next = this.data.qIndex + 1
    if (next >= this.questions.length) {
      this.finish()
      return
    }
    this.setData(
      {
        qIndex: next,
        question: this.questions[next],
        progress: Math.round((next / this.questions.length) * 100),
        answering: false
      },
      () => this.prepareQuestion()
    )
  },

  finish() {
    const test = this.test
    // 分类题库：第一题的关系答案（gateAnswer）并入最终答案数组，作为首个作答参与计分
    const answers = this.gateAnswer ? [this.gateAnswer].concat(this.answers) : this.answers
    const mode = this.data.mode

    if (test.type === 'double' && mode === 'a') {
      // 发起方：云端生成唯一配对码（24h 有效），失败降级本地生成
      const my = pairCloud.getMyProfile()
      wx.showLoading({ title: '生成配对码…' })
      pairCloud
        .createPair(test.id, my, answers)
        .then((res) => {
          wx.hideLoading()
          const pairId = (res && res.pairId) || common.generateId(6)
          common.savePair(test.id, pairId, { answers, ts: Date.now() })
          this.gotoResultA(test, pairId, answers)
        })
        .catch(() => {
          wx.hideLoading()
          // 云不可用降级：本地生成配对码（仅同一台手机可配对）
          const pairId = common.generateId(6)
          common.savePair(test.id, pairId, { answers, ts: Date.now() })
          this.gotoResultA(test, pairId, answers)
        })
    } else if (test.type === 'double' && mode === 'b') {
      // 配对方：对方数据在 verify 时已缓存到本地，直接算真实配对结果
      const pairId = this.data.pairId
      const creator = pairCloud.getCreator(test.id, pairId) || common.getPair(test.id, pairId)
      if (creator && creator.answers && creator.answers.length) {
        const r = calc.computeDouble(test, creator.answers, answers)
        // 兜底 r.compat 强制 0~100 整数，避免被序列化成 NaN/null
        const compatVal = Math.max(0, Math.min(100, Math.round(Number(r.compat) || 0)))
        const totalVal = (r.scores && Number(r.scores.total)) || 0
        const my = pairCloud.getMyProfile()
        // 缓存配对结果（双方头像/昵称），供结果页展示
        pairCloud.savePairResult(test.id, pairId, {
          myAvatar: my.avatar || '',
          myNick: my.nickname || '',
          friendAvatar: creator.avatar || '',
          friendNick: creator.nickname || '',
          compat: compatVal,
          type: r.type
        })
        // 通知云端配对完成：配对码失效并从数据库删除（失败则重试一次，不阻塞展示）
        const fireComplete = (retry) => {
          pairCloud.completePair(test.id, pairId, my, answers).catch(() => {
            if (retry) fireComplete(false)
          })
        }
        fireComplete(true)
        const traitsAParam = this.encodeTraits(r.traitsA)
        const traitsBParam = this.encodeTraits(r.traitsB)
        wx.redirectTo({
          url: '/pages/result/result?testId=' + test.id + '&mode=b&pairId=' + pairId + '&resultType=' + r.type + '&compat=' + compatVal + '&total=' + totalVal + (traitsAParam ? '&traitsA=' + traitsAParam : '') + (traitsBParam ? '&traitsB=' + traitsBParam : '')
        })
      } else {
        // 未找到对方数据：给出个人结果 + 提示（pairMiss）
        const personal = calc.computeSingle(test, answers)
        const t = personal.scores && personal.scores.total || 0
        const s = (personal.scores && personal.scores.sim) || 0
        const traitsParam = this.encodeTraits(personal.traits)
        wx.redirectTo({
          url: '/pages/result/result?testId=' + test.id + '&mode=b&pairId=' + pairId + '&resultType=' + personal.type + '&pairMiss=1&total=' + Number(t) + '&sim=' + Number(s) + (traitsParam ? '&traits=' + traitsParam : '')
        })
      }
    } else {
      // 支持测试自定义算分（如抢红包的 21 档手速计分）
      const r = test.compute ? test.compute(answers) : calc.computeSingle(test, answers)
      const s = (r && r.scores) || {}
      const avg = s.avg ? s.avg : ''
      const total = s.total || 0
      const sim = s.sim || 0
      const fails = s.fails || 0
      const early = s.early || 0
      const gone = s.gone || 0
      wx.redirectTo({
        url: '/pages/result/result?testId=' + test.id + '&resultType=' + r.type + '&avg=' + avg + '&fails=' + fails + '&early=' + early + '&gone=' + gone + '&total=' + total + '&sim=' + sim
      })
    }
  },

  // 把人格维度对象编码进 URL（中文 key 需要 encode）
  encodeTraits(traits) {
    if (!traits) return ''
    try {
      return encodeURIComponent(JSON.stringify(traits))
    } catch (e) {
      return ''
    }
  },

  // 发起方：计算个人结果并跳转结果页（配对码展示）
  gotoResultA(test, pairId, answers) {
    const personal = calc.computeSingle(test, answers)
    const t = (personal.scores && personal.scores.total) || 0
    const s = (personal.scores && personal.scores.sim) || 0
    const traitsParam = this.encodeTraits(personal.traits)
    wx.redirectTo({
      url: '/pages/result/result?testId=' + test.id + '&mode=a&pairId=' + pairId + '&resultType=' + personal.type + '&total=' + Number(t) + '&sim=' + Number(s) + (traitsParam ? '&traits=' + traitsParam : '')
    })
  },

  onUnload() {
    if (this.tapTimer) {
      clearTimeout(this.tapTimer)
      this.tapTimer = null
    }
    if (this.timeoutTimer) {
      clearTimeout(this.timeoutTimer)
      this.timeoutTimer = null
    }
    if (this.nextTimer) {
      clearTimeout(this.nextTimer)
      this.nextTimer = null
    }
  },

  onShareAppMessage() {
    const t = this.data.test
    let path = '/pages/test/test?id=' + (this.test ? this.test.id : '')
    let title = (t ? t.title : '脑洞测试') + '，来测测你的隐藏人格'
    // 双人配对方：如果已有配对码（从好友分享进入），分享时也带上
    if (t && t.type === 'double' && this.data.pairId) {
      path = path + '&pair=' + this.data.pairId
      title = '我正在配对「' + t.title + '」，配对码已带入，快来一起测！'
    }
    return { title, path }
  }
})
