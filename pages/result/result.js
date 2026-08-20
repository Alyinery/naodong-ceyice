// 结果页（核心分享页）
// 支持：单人结果 / 双人发起方（展示配对码）/ 双人配对方（匹配度或未匹配提示）
// 功能：深度解读（激励视频解锁）、Canvas 海报保存、分享、重新测试
const registry = require('../../data/registry.js')
const common = require('../../utils/common.js')
const ad = require('../../utils/ad.js')
const recordsApi = require('../../utils/records.js')
const looks = require('../../data/looks.js')
const pairCloud = require('../../utils/pair-cloud.js')

Page({
  data: {
    test: null,
    result: null,
    resultType: '',
    mode: 'a',
    pairId: '',
    compat: 0,
    pairMiss: false,
    pairOk: false, // 双人配对成功（展示双方头像，隐藏配对码）
    partner: null, // { myAvatar, myNick, friendAvatar, friendNick }
    unlocked: false,
    deepText: '',
    posterFooter: '',
    leaving: false
  },

  onLoad(options) {
    const testId = (options && options.testId) || ''
    const test = registry[testId]
    if (!test) {
      wx.showToast({ title: '测试不存在', icon: 'none' })
      setTimeout(() => wx.navigateBack(), 800)
      return
    }
    const resultType = (options && options.resultType) || ''
    const mode = (options && options.mode) || 'a'
    const pairMiss = (options && options.pairMiss) === '1'
    // 结果查找：
    // - 双人配对方且配对成功：从 pairResults（关系档）按类型精确查找
    // - 其他情况（单人 / 发起方 / 配对方未匹配到数据 pairMiss）：
    //   一律从 results（个人称号）里查找，绝不兜底到 pairResults[0]
    //   否则 B 侧一旦跨设备找不到配对数据，就会恒显示第一档关系称号「塑料认证」
    let result = null
    if (mode === 'b' && !pairMiss && test.pairResults && test.pairResults.length) {
      result = test.pairResults.find((r) => r.type === resultType)
    }
    if (!result) {
      result = test.results.find((r) => r.type === resultType) || test.results[0]
    }

    // ---------- 抢红包失误统计（early/gone/fails 由答题页传入真实次数） ----------
    const qEarly = parseInt((options && options.early) || '0', 10)
    const qGone = parseInt((options && options.gone) || '0', 10)
    const qFails = parseInt((options && options.fails) || '0', 10)
    const totalRounds = test.questions ? test.questions.length : 0
    const success = totalRounds > 0 ? Math.max(0, totalRounds - qFails) : 0
    const hasStats = totalRounds > 0 && qFails > 0

    // 极端失误结果：desc 按真实轮次动态生成（不再写死「5 轮」「5 次」）
    if ((resultType === 'early' || resultType === 'gone') && hasStats) {
      result = Object.assign({}, result, {
        desc:
          resultType === 'early'
            ? '红包还没亮，你的手指已经就位。' + totalRounds + ' 轮里你提前手滑 ' + qEarly + ' 次、被抢光 ' + qGone + ' 次、成功抢到 ' + success + ' 次——手比脑子快，急先锋当之无愧。'
            : '红包亮起的那一刻，你的世界开始慢放。' + totalRounds + ' 轮里你被抢光 ' + qGone + ' 次、提前手滑 ' + qEarly + ' 次、成功抢到 ' + success + ' 次——手速还在路上，红包已经凉透。'
      })
    }

    // 轮次分布明细：展示真实统计（如「成功 1 轮 · 提前手滑 2 轮 · 被抢光 2 轮」）
    let failStats = ''
    if (hasStats) {
      const parts = []
      if (success > 0) parts.push('✅ 成功 ' + success + ' 轮')
      if (qEarly > 0) parts.push('⚡ 提前手滑 ' + qEarly + ' 轮')
      if (qGone > 0) parts.push('🧊 被抢光 ' + qGone + ' 轮')
      failStats = '本轮记录：' + parts.join(' · ')
    }

    const pairId = (options && options.pairId) || ''
    // 双人配对成功：读取本地缓存的双方头像/昵称（test 页 complete 时写入）
    const pairOk = mode === 'b' && !pairMiss
    const partner = pairOk ? pairCloud.getPairResult(testId, pairId) || null : null

    // ---------- 人格数据维度条（单人 / pairMiss 时展示；抢红包测试不展示） ----------
    let dimensionBars = []
    if (!(test.bands && test.bands.length) && !pairOk) {
      const traitsRaw = (options && options.traits) || ''
      try {
        const traitsObj = JSON.parse(decodeURIComponent(traitsRaw))
        if (traitsObj && typeof traitsObj === 'object') {
          const values = Object.values(traitsObj).map((v) => Math.abs(Number(v) || 0))
          const max = Math.max(1, ...values)
          dimensionBars = Object.keys(traitsObj).map((name) => {
            const value = Number(traitsObj[name]) || 0
            const percent = Math.max(0, Math.min(100, Math.round((value / max) * 50 + 50)))
            // 进度条从 50% 基准点向左右延伸
            const left = Math.min(50, percent)
            const width = Math.abs(percent - 50)
            return { name, value, percent, left: left + '%', width: width + '%' }
          })
        }
      } catch (e) {}
    }
    const showDimensions = dimensionBars.length > 0
    // compat / total 从 URL 参数读：始终强制兜底为 0~100 的整数，
    // 避免 parseInt('') / 'undefined' / NaN 进入 data 后被序列化为 null
    const compatParam = (options && options.compat)
    const compatNum = parseInt(compatParam == null ? '0' : String(compatParam), 10)
    const compatSafe = !isNaN(compatNum) ? Math.max(0, Math.min(100, compatNum)) : 0
    const totalParam = (options && options.total)
    const totalNum = parseInt(totalParam == null ? '0' : String(totalParam), 10)
    const totalSafe = !isNaN(totalNum) ? totalNum : 0
    const simParam = (options && options.sim)
    const simNum = parseInt(simParam == null ? '0' : String(simParam), 10)
    const simSafe = !isNaN(simNum) ? simNum : 0
    wx.setNavigationBarTitle({ title: test.title + ' · 结果' })

    // 专属造型（data/looks.js）：每个称号一套「表情 + 道具」，找不到则默认脸
    const look = looks.get(test.id, result.type) || { face: 'plain', prop: '' }
    result = Object.assign({}, result, { look })

    // 低多边形人物配色（由测试主题色派生 6 档明暗）
    const c = common.palette(test.color)

    // 长标题拆分为「主标题：副标题」，例如「躺平圣体：上班像吗喽，下班像尤物」
    const displayTitle = this.splitTitle(result.title)

    // ---------- 全称号光谱榜 ----------
    // 抢红包：test.bands（21 档 ms）；选择题测试：results 带 min/max（12 档分数）；双人配对方：pairResults（关系档）
    const isSpeedTest = !!(test.bands && test.bands.length)
    let bandSource = null
    if (isSpeedTest) {
      // 抢红包：毫秒档位
      bandSource = (test.bands || []).map((b, i) => {
        const prev = test.bands[i - 1]
        return {
          key: b.key,
          name: b.name,
          emoji: b.emoji,
          max: b.max,
          rank: i + 1,
          range: i === 0 ? '≤' + b.max + 'ms' : (prev.max + 1) + '~' + b.max + 'ms',
          isCurrent: b.key === resultType
        }
      })
    } else if (mode === 'b' && !pairMiss && test.pairResults && test.pairResults.length) {
      // 双人配对方：展示关系光谱（称号无高低之分，不展示分数区间）
      bandSource = test.pairResults.map((r, i) => {
        return {
          key: r.type,
          name: r.title,
          emoji: r.emoji,
          rank: i + 1,
          isCurrent: r.type === resultType
        }
      })
    } else if (test.results && test.results[0] && test.results[0].min !== undefined) {
      // 普通选择题测试：12 档个人称号（称号无高低之分，不展示分数区间）
      bandSource = test.results.map((r, i) => {
        return {
          key: r.type,
          name: r.title,
          emoji: r.emoji,
          rank: i + 1,
          isCurrent: r.type === resultType
        }
      })
    }
    const bands = bandSource || []
    const currentBand = bands.find((b) => b.isCurrent) || null
    const isMissResult = resultType === 'miss'
    // 刻度尺（仅抢红包 ms 制显示）
    const rulerVisible = isSpeedTest && currentBand && !isMissResult
    // 段位榜「不在榜上」的说明文案（miss / early / gone 各自不同，次数按真实数据）
    let rankNote = '隐藏段位：不在手速榜中，属于玄学外挂'
    if (resultType === 'early') {
      rankNote = '提前手滑 ' + qEarly + ' 轮（≥4 触发急先锋）· 被抢光 ' + qGone + ' 轮 · 成功 ' + success + ' 轮'
    } else if (resultType === 'gone') {
      rankNote = '被抢光 ' + qGone + ' 轮（≥4 触发慢动作）· 提前手滑 ' + qEarly + ' 轮 · 成功 ' + success + ' 轮'
    } else if (resultType === 'miss' && hasStats) {
      rankNote = '提前手滑 ' + qEarly + ' 轮 · 被抢光 ' + qGone + ' 轮 · 成功 ' + success + ' 轮 · 混合失误，玄学发配'
    }
    // 刻度尺位置：左端 200ms（最快）→ 右端 1200ms（最慢）
    const rulerPos = currentBand
      ? Math.max(0, Math.min(100, ((currentBand.max - 200) / 1000) * 100))
      : 0
    const avgMs = parseInt((options && options.avg) || '0', 10)

    this.setData({
      test,
      result,
      displayTitle,
      resultType,
      mode,
      pairId,
      compat: compatSafe,
      total: totalSafe,
      sim: simSafe,
      pairMiss,
      pairOk,
      partner,
      deepText: result.deep || '',
      posterFooter: pairOk ? '' : (pairId ? '配对码 ' + pairId : ''),
      c,
      bandList: bands,
      currentBand,
      bandRank: currentBand ? currentBand.rank : 0,
      bandTotal: bands.length,
      rulerPos,
      isSpeedTest,
      rulerVisible,
      isMissResult,
      rankNote,
      failStats,
      avgMs: avgMs > 0 ? avgMs : 0,
      dimensionBars,
      showDimensions
    })

    // ---------- 保存测试记录（供「我的」页展示） ----------
    // 从「我的」页点击记录跳转来查看时，不重复写入记录，避免记录排序变化
    const isFromRecord = (options && options.from) === 'record'
    if (!isFromRecord) {
    const compatV = compatSafe
    const totalV = totalSafe
    const simV = simSafe
    let scoreText = ''
    if (mode === 'b' && !pairMiss) {
      // 双人配对成功：展示关系匹配度
      scoreText = compatV ? '匹配度 ' + compatV + '%' : '关系结果'
    } else if (isSpeedTest) {
      // 抢红包：展示平均手速或失误特质
      if (resultType === 'early') scoreText = '提前手滑达人'
      else if (resultType === 'gone') scoreText = '被抢光体质'
      else if (resultType === 'miss') scoreText = '玄学抢包'
      else scoreText = avgMs > 0 ? avgMs + 'ms' : ''
    } else if (test.traits && test.traits.length) {
      // 多维画像测试：展示相似度（而非单轴总分）
      scoreText = simV > 0 ? '相似度 ' + simV + '%' : ''
    } else {
      // 普通选择题：展示总分
      scoreText = !isNaN(totalV)
        ? totalV + ' 分'
        : result && result.min !== undefined
          ? result.min + '~' + result.max + ' 分'
          : ''
    }
    recordsApi.addRecord({
      testId: test.id,
      testTitle: test.title,
      testEmoji: test.emoji || '🧠',
      color: test.color || '#F7E9D2',
      resultType,
      resultTitle: result.title,
      resultEmoji: result.emoji || '',
      scoreText,
      total: isNaN(totalV) ? null : totalV,
      mode,
      compat: compatV,
      avgMs: avgMs > 0 ? avgMs : 0,
      fails: qFails,
      early: qEarly,
      gone: qGone,
      pairMiss,
      pairId: (options && options.pairId) || '',
      ts: Date.now()
    })
    }
  },

  splitTitle(title) {
    if (!title) return { hasSub: false, main: '', sub: '' }
    const idx = title.indexOf('：')
    if (idx > 0 && idx < title.length - 1) {
      return { hasSub: true, main: title.slice(0, idx), sub: title.slice(idx + 1) }
    }
    return { hasSub: false, main: title, sub: '' }
  },

  // ---------- 双人：复制配对码 ----------
  onCopyPair() {
    common.copyText(this.data.pairId).then(() => {
      wx.showToast({ title: '配对码已复制', icon: 'success' })
    })
  },

  // ---------- 双人：输入好友配对码 ----------
  onInputPair() {
    this.setData({ leaving: true })
    wx.redirectTo({ url: '/pages/test/test?id=' + this.data.test.id + '&mode=b' })
  },

  // ---------- 深度解读（激励视频解锁） ----------
  onUnlock() {
    ad.showRewardedAd(() => {
      this.setData({ unlocked: true })
      wx.showToast({ title: '解锁成功', icon: 'success' })
    })
  },

  // ---------- 保存海报 ----------
  onSavePoster() {
    const comp = this.selectComponent('#poster')
    if (comp && typeof comp.onSave === 'function') {
      comp.onSave()
    } else {
      wx.showToast({ title: '海报组件未就绪', icon: 'none' })
    }
  },

  // ---------- 重新测试 / 返回首页 ----------
  onRetry() {
    this.setData({ leaving: true })
    wx.redirectTo({ url: '/pages/test/test?id=' + this.data.test.id })
  },

  onBackHome() {
    this.setData({ leaving: true })
    wx.reLaunch({ url: '/pages/index/index' })
  },

  // ---------- 分享 ----------
  onShareAppMessage() {
    const d = this.data
    let path = '/pages/test/test?id=' + d.test.id
    let title = '我测出了「' + d.result.title + '」' + d.result.emoji + '，你也来试试！'
    if (d.test.type === 'double' && d.pairId && !d.pairOk) {
      // 双人发起方/未配对完成：分享卡片自动带上配对码，好友点击即进入配对方
      path = path + '&pair=' + d.pairId
      title = '我完成了「' + d.test.title + '」，配对码已带入，快来配对测测你们的默契度！'
    } else if (d.test.type === 'double' && d.pairOk) {
      // 配对已完成：配对码已失效，分享不再带码，展示双方配对结果
      const partner = d.partner || {}
      title = '我们配出了「' + d.result.title + '」' + d.result.emoji + '，默契度 ' + (d.compat || 0) + '%！'
    }
    return {
      title,
      path
    }
  },

  onUnload() {
    // 离开结果页时触发插屏广告（非强制；回测试页/首页时不打扰）
    if (this.data.leaving) return
    const adI = ad.createInterstitial()
    if (adI) {
      adI.show().catch(() => {})
    }
  }
})
