/**
 * pair 云函数：双人配对（真实跨设备）
 *
 * actions:
 *   create   - 发起方完成作答：生成唯一配对码（24h 有效），A 的数据写入 pairs 集合
 *   verify   - 配对方输入配对码：校验「存在 / 未过期 / 未被使用」，返回 A 的数据
 *   complete - 配对方完成作答：双方配对成功，删除配对码记录（失效，可重新分配）
 *   cleanup  - 清理所有已过期的配对记录（可配定时触发器调用）
 *
 * 数据模型（pairs 集合，_id 即配对码）：
 *   { _id, testId, status: 'open', creator: { openid, nickname, avatar, answers }, createdAt, expiresAt }
 */
const cloud = require('wx-server-sdk')
cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV })

const db = cloud.database()
const pairs = db.collection('pairs')

const CODE_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789' // 去掉易混淆的 I/O/0/1
const TTL_MS = 24 * 60 * 60 * 1000 // 配对码 24 小时有效
const CLEAN_LIMIT = 20 // 每次最多清理 20 条过期记录

function genCode(len) {
  let id = ''
  for (let i = 0; i < len; i++) {
    id += CODE_CHARS[Math.floor(Math.random() * CODE_CHARS.length)]
  }
  return id
}

function ok(data) {
  return Object.assign({ ok: true }, data || {})
}
function fail(code, message) {
  return { ok: false, code, message }
}

function sanitizeProfile(profile) {
  const p = profile || {}
  return {
    nickname: String(p.nickname || '').slice(0, 20),
    avatar: String(p.avatar || '')
  }
}

// 删除过期的配对记录（单次最多 CLEAN_LIMIT 条，避免长时间占用）
async function cleanExpired() {
  try {
    const now = new Date()
    const res = await pairs
      .where({ status: 'open', expiresAt: db.command.lt(now) })
      .limit(CLEAN_LIMIT)
      .get()
    for (const doc of res.data) {
      await pairs.doc(doc._id).remove().catch(() => {})
    }
  } catch (e) {
    // 清理失败不影响主流程
  }
}

exports.main = async (event) => {
  const { action } = event
  const openid = cloud.getWXContext().OPENID

  try {
    // ---------------- create：发起方生成配对码 ----------------
    if (action === 'create') {
      const { testId, answers } = event
      if (!testId || !Array.isArray(answers) || !answers.length) {
        return fail('bad_params', '参数不完整')
      }
      const profile = sanitizeProfile(event.profile)
      await cleanExpired()

      // 生成唯一配对码：_id 冲突自动换码重试（配对码失效删除后即可重新分配）
      let pairId = ''
      for (let i = 0; i < 5; i++) {
        const candidate = genCode(6)
        try {
          await pairs.add({
            data: {
              _id: candidate,
              testId,
              status: 'open',
              creator: {
                openid,
                nickname: profile.nickname,
                avatar: profile.avatar,
                answers: answers || []
              },
              createdAt: new Date(),
              expiresAt: new Date(Date.now() + TTL_MS)
            }
          })
          pairId = candidate
          break
        } catch (e) {
          // 该配对码已被占用（未删除的旧记录），继续换码
        }
      }
      if (!pairId) return fail('retry', '配对码生成失败，请重试')
      return ok({ pairId })

    // ---------------- verify：配对方校验配对码 ----------------
    } else if (action === 'verify') {
      const { testId, pairId } = event
      if (!testId || !pairId) return fail('bad_params', '参数不完整')

      let doc = null
      try {
        const res = await pairs.doc(pairId).get()
        doc = res.data
      } catch (e) {
        return fail('invalid', '配对码不存在')
      }
      if (doc.testId !== testId) return fail('invalid', '配对码不存在')
      if (doc.status !== 'open') return fail('used', '该配对码已被使用')
      if (doc.expiresAt && new Date(doc.expiresAt).getTime() < Date.now()) {
        // 已过期：顺手删除，让配对码可重新分配
        await pairs.doc(pairId).remove().catch(() => {})
        return fail('expired', '配对码已过期')
      }
      return ok({
        creator: {
          nickname: doc.creator.nickname || '',
          avatar: doc.creator.avatar || '',
          answers: doc.creator.answers || []
        }
      })

    // ---------------- complete：配对完成，配对码失效 ----------------
    } else if (action === 'complete') {
      const { testId, pairId } = event
      if (!testId || !pairId) return fail('bad_params', '参数不完整')
      const profile = sanitizeProfile(event.profile)

      let doc = null
      try {
        const res = await pairs.doc(pairId).get()
        doc = res.data
      } catch (e) {
        return fail('invalid', '配对码不存在')
      }
      if (doc.testId !== testId) return fail('invalid', '配对码不存在')
      if (doc.status !== 'open') return fail('used', '该配对码已被使用')
      if (doc.expiresAt && new Date(doc.expiresAt).getTime() < Date.now()) {
        await pairs.doc(pairId).remove().catch(() => {})
        return fail('expired', '配对码已过期')
      }

      // 配对完成：返回双方信息给配对方展示，然后删除配对码记录（失效、可重新分配）
      const creator = {
        nickname: doc.creator.nickname || '',
        avatar: doc.creator.avatar || '',
        answers: doc.creator.answers || []
      }
      await pairs.doc(pairId).remove()
      return ok({
        creator,
        partner: { nickname: profile.nickname, avatar: profile.avatar }
      })

    // ---------------- cleanup：清理过期记录 ----------------
    } else if (action === 'cleanup') {
      await cleanExpired()
      return ok({ cleaned: true })

    } else {
      return fail('unknown_action', '未知操作')
    }
  } catch (e) {
    return fail('error', (e && e.message) || '服务异常')
  }
}
