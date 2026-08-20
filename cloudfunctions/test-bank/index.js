/**
 * test-bank 云函数：题库云同步
 *
 * actions:
 *   seed - 把内置题库写入云 tests 集合（幂等 upsert，doc _id = testId）
 *         建议在部署后手动调用一次；之后每次更新题库版本后重新调用
 *   get  - 按 testId 返回权威题库；前端带 clientVersion 时若一致只返回版本号，
 *         省流量（题库 ~47KB，缓存命中后不再整包下发）
 *
 * 数据模型（tests 集合，doc _id = testId）：
 *   { _id, version, title, type, pickCount, traits, intro, disclaimer,
 *     relationGate, bank, questions, results, pairResults, updatedAt }
 *   说明：新题库为「关系分类」结构（relationGate 第一题分流 + bank 分类题库），
 *         questions 为旧结构兼容字段，二选一即可。
 *
 * 注意：题库源 = data/cpti.js，由生成脚本同步为本目录 bank.js。
 *       修改题库必须：改 data/cpti.js → 重新生成 bank.js（version+1）→ 重新部署
 *       并在 test-bank 目录执行 npm install（安装 wx-server-sdk）。
 */
const cloud = require('wx-server-sdk')
cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV })

const db = cloud.database()
const tests = db.collection('tests')
const BANK = require('./bank.js')

function ok(data) {
  return Object.assign({ ok: true }, data || {})
}
function fail(code, message) {
  return { ok: false, code, message }
}

exports.main = async (event) => {
  const { action } = event

  try {
    // ---------------- seed：题库写入云数据库 ----------------
    if (action === 'seed') {
      const bank = event.bank || BANK
      const isBranched = !!(bank && bank.relationGate && bank.bank)
      const hasQuestions = !!(bank && bank.questions && bank.questions.length)
      if (!bank || !bank.id || (!isBranched && !hasQuestions)) {
        return fail('bad_params', '题库数据不完整')
      }
      const doc = {
        version: Number(bank.version) || 1,
        title: bank.title || '',
        category: bank.category || '',
        type: bank.type || '',
        emoji: bank.emoji || '',
        color: bank.color || '',
        pickCount: bank.pickCount || (hasQuestions ? bank.questions.length : 8),
        traits: bank.traits || [],
        intro: bank.intro || '',
        disclaimer: bank.disclaimer || '',
        relationGate: bank.relationGate || null,
        bank: bank.bank || null,
        questions: bank.questions || [],
        results: bank.results || [],
        pairResults: bank.pairResults || [],
        updatedAt: db.serverDate()
      }
      await tests.doc(bank.id).set({ data: doc })
      return ok({ testId: bank.id, version: doc.version, seeded: true })

    // ---------------- get：前端拉取权威题库 ----------------
    } else if (action === 'get') {
      const { testId, clientVersion } = event
      if (!testId) return fail('bad_params', '缺少 testId')
      let res = null
      try {
        res = await tests.doc(testId).get()
      } catch (e) {
        return fail('not_found', '题库未上云，请先执行 seed')
      }
      const doc = res.data
      if (!doc) return fail('not_found', '题库未上云，请先执行 seed')
      // 客户端版本一致：只回版本号，省流量
      if (clientVersion && Number(clientVersion) === Number(doc.version)) {
        return ok({ version: doc.version, fresh: true })
      }
      return ok({ version: doc.version, fresh: false, test: doc })

    } else {
      return fail('unknown_action', '未知操作')
    }
  } catch (e) {
    return fail('error', (e && e.message) || '服务异常')
  }
}
