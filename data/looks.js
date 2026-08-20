/**
 * 折纸人专属造型表（每个称号一套 look）
 * face：表情（9 种，result.wxss 与 result-canvas.js 双实现）
 *   plain 默认方眼平嘴 / zzz 困倦眯眼 / happy 弯眼笑 / star 星星眼 /
 *   shock 震惊圆眼 / flat 无语斜眼 / dark 黑眼圈 / cool 墨镜 / cry 哭
 * prop：道具 emoji（画在人物头侧/手里，白底圆徽章）
 * get(testId, type) 查不到时返回 null，调用方兜底画 plain
 */
const LOOKS = {
  // ===== 打工人 SBTI =====
  sbti: {
    s01: { face: 'zzz', prop: '🪷' },   // 终极摆烂仙人
    s02: { face: 'flat', prop: '🐒' },  // 躺平圣体
    s03: { face: 'plain', prop: '🐟' }, // 摸鱼大师
    s04: { face: 'happy', prop: '🛶' }, // 快乐划水员
    s05: { face: 'plain', prop: '🎐' }, // 随缘打工人
    s06: { face: 'plain', prop: '🐂' }, // 普通牛马
    s07: { face: 'flat', prop: '🥬' },  // 卷心菜
    s08: { face: 'star', prop: '🥇' },  // 内卷之王
    s09: { face: 'dark', prop: '🫀' },  // 爆肝战神
    s10: { face: 'plain', prop: '⚙️' }, // 工位永动机
    s11: { face: 'happy', prop: '🤝' }, // 老板心腹
    s12: { face: 'cool', prop: '🏢' }   // 究极打工人
  },

  // ===== 你的周一人类形态 =====
  monday: {
    s01: { face: 'cry', prop: '💀' },   // 周一原地去世
    s02: { face: 'flat', prop: '🐋' },  // 搁浅鲸鱼
    s03: { face: 'shock', prop: '🦖' }, // 起床气霸王龙
    s04: { face: 'flat', prop: '🐦' },  // 愤怒小鸟
    s05: { face: 'zzz', prop: '🥔' },   // 伪装沙发土豆
    s06: { face: 'plain', prop: '🐢' }, // 慢热型选手
    s07: { face: 'dark', prop: '🧟' },  // 半血复活的僵尸
    s08: { face: 'star', prop: '☕' },   // 咖啡灌体圣斗士
    s09: { face: 'happy', prop: '🧘' }, // 周一回魂大师
    s10: { face: 'star', prop: '⚡' },   // 早起打工圣体
    s11: { face: 'cool', prop: '🛡️' },  // 周一战神
    s12: { face: 'happy', prop: '🌟' }  // 周一快乐星人
  },

  // ===== 你的熬夜物种 =====
  nightowl: {
    s01: { face: 'happy', prop: '😇' },  // 早睡圣贤
    s02: { face: 'zzz', prop: '🌙' },    // 早睡叛徒
    s03: { face: 'plain', prop: '🐣' },  // 假熬夜选手
    s04: { face: 'cry', prop: '🥱' },    // 失眠小可怜
    s05: { face: 'happy', prop: '🎮' },  // 熬夜气氛组
    s06: { face: 'flat', prop: '🦇' },   // 阴阳蝙蝠
    s07: { face: 'plain', prop: '🧑‍🦲' }, // 秃头预警星人
    s08: { face: 'dark', prop: '🦉' },   // 修仙猫头鹰
    s09: { face: 'dark', prop: '💊' },   // 猝死边缘试探者
    s10: { face: 'star', prop: '⚔️' },   // 熬夜战神
    s11: { face: 'cool', prop: '🧙' },   // 修仙大能
    s12: { face: 'shock', prop: '🐲' }   // 通天熬夜老祖
  },

  // ===== 奶茶人格测试 =====
  milktea: {
    s01: { face: 'plain', prop: '🧘' },  // 滴奶不沾仙人
    s02: { face: 'plain', prop: '🍵' },  // 纯茶老干部
    s03: { face: 'flat', prop: '🙂' },   // 被动奶茶星人
    s04: { face: 'plain', prop: '🥤' },  // 三分糖社畜
    s05: { face: 'happy', prop: '🎉' },  // 奶茶气氛组成员
    s06: { face: 'happy', prop: '😋' },  // 奶茶上瘾者
    s07: { face: 'cry', prop: '🍼' },    // 全糖巨婴
    s08: { face: 'cool', prop: '🧋' },   // 奶茶品鉴师
    s09: { face: 'star', prop: '💎' },   // 奶茶届氪金玩家
    s10: { face: 'shock', prop: '📸' },  // 奶茶战地记者
    s11: { face: 'cool', prop: '🔬' },   // 奶茶科研员
    s12: { face: 'star', prop: '🛐' }    // 奶茶狂热教主
  },

  // ===== 逃荒剧本活几天 =====
  escape: {
    s01: { face: 'cry', prop: '☠️' },   // 活不过第一天
    s02: { face: 'plain', prop: '🐑' }, // 软萌拖油瓶
    s03: { face: 'happy', prop: '🧸' }, // 氛围组幸存者
    s04: { face: 'happy', prop: '🍚' }, // 蹭吃蹭喝小能手
    s05: { face: 'shock', prop: '🤹' }, // 半吊子求生者
    s06: { face: 'plain', prop: '🚶' }, // 普通路人甲
    s07: { face: 'cool', prop: '🦊' },  // 机智的生存家
    s08: { face: 'dark', prop: '🍖' },  // 队内食人花
    s09: { face: 'plain', prop: '🎒' }, // 野外老手
    s10: { face: 'cool', prop: '🗺️' },  // 荒野战术师
    s11: { face: 'star', prop: '🏕️' },  // 荒野求生王
    s12: { face: 'star', prop: '🔥' }   // 末世天选之人
  },

  // ===== CPTI 关系测试（个人 12 档） =====
  cpti: {
    s01: { face: 'plain', prop: '🌫️' }, // 云淡风轻陌生人
    s02: { face: 'flat', prop: '🧾' },   // AA 制网友
    s03: { face: 'happy', prop: '👍' },  // 点赞之交
    s04: { face: 'plain', prop: '🤝' },  // 客气同事型
    s05: { face: 'happy', prop: '💬' },  // 话痨搭子
    s06: { face: 'happy', prop: '🍜' },  // 饭搭子本搭
    s07: { face: 'flat', prop: '🗑️' },   // 吐槽树洞
    s08: { face: 'star', prop: '🦸' },   // 随叫随到侠
    s09: { face: 'happy', prop: '🫀' },  // 掏心窝子队友
    s10: { face: 'cool', prop: '🪖' },   // 生死之交
    s11: { face: 'star', prop: '💞' },   // 灵魂知己
    s12: { face: 'plain', prop: '🪞' }   // 另一个自己
  },
  // CPTI 关系档 19 个（配对方）
  cptiPair: {
    p01: { face: 'flat', prop: '👵' },  // 老夫老妻（互嫌又离不开）
    p02: { face: 'happy', prop: '🍲' }, // 妈系恋人（热汤热饭）
    p03: { face: 'plain', prop: '🍚' }, // 长期饭票（干饭人干饭魂）
    p04: { face: 'star', prop: '👑' },  // 败家小祖宗（有恃无恐）
    p05: { face: 'happy', prop: '🍭' }, // 过期小朋友（永远幼稚）
    p06: { face: 'cool', prop: '🤜' },  // 握草兄弟（铁瓷）
    p07: { face: 'happy', prop: '💅' }, // 好闺闺（无话不谈）
    p08: { face: 'happy', prop: '🫂' }, // 连体婴儿（黏到极致）
    p09: { face: 'shock', prop: '🍅' }, // 野生番茄酱（原生态酸甜）
    p10: { face: 'flat', prop: '🫏' },  // 生产队的驴（任劳任怨）
    p11: { face: 'shock', prop: '🐣' }, // 反骨呆瓜（一闹一稳）
    p12: { face: 'flat', prop: '♟️' },  // 棋逢损友（势均力敌）
    p13: { face: 'shock', prop: '⚔️' }, // 战略死敌（天天开战）
    p14: { face: 'happy', prop: '🥢' }, // 快乐搅屎棍（搞事专业户）
    p15: { face: 'flat', prop: '🧦' },  // 臭味相投（同频共振）
    p16: { face: 'zzz', prop: '💨' },   // 放屁大王（彻底不设防）
    p17: { face: 'cool', prop: '⛓️' },  // 狱友（患难之交）
    p18: { face: 'star', prop: '✨' },  // 双子星（各自闪耀）
    p19: { face: 'plain', prop: '🛋️' }  // 缓冲垫（情绪海绵）
  },

  // ===== 室友适配度（个人 12 档） =====
  roommate: {
    s01: { face: 'shock', prop: '👹' }, // 魔鬼室友
    s02: { face: 'flat', prop: '🧊' },  // 塑料室友
    s03: { face: 'plain', prop: '👻' }, // 隐形人室友
    s04: { face: 'plain', prop: '🛡️' }, // 边界感战士
    s05: { face: 'plain', prop: '🎐' }, // 随缘室友
    s06: { face: 'flat', prop: '🧾' },  // AA 制室友
    s07: { face: 'flat', prop: '😤' },  // 互怼型室友
    s08: { face: 'happy', prop: '🧺' }, // 靠谱室友
    s09: { face: 'happy', prop: '🍜' }, // 生活搭子
    s10: { face: 'cool', prop: '🧗' },  // 过命之交
    s11: { face: 'happy', prop: '😇' }, // 神仙室友
    s12: { face: 'star', prop: '🌟' }   // 室友届的绝版传说
  },
  // 室友关系档（配对方）
  roommatePair: {
    p01: { face: 'flat', prop: '🧊' },  // 塑料室友
    p02: { face: 'plain', prop: '🕊️' }, // 表面和平
    p03: { face: 'plain', prop: '🏠' }, // 普通室友
    p04: { face: 'flat', prop: '😤' },  // 互相嫌弃但离不开
    p05: { face: 'cool', prop: '🍜' },  // 过命之交
    p06: { face: 'star', prop: '💞' }   // 灵魂室友
  },

  // ===== 抢红包战斗风格 =====
  redpacket: {
    b01: { face: 'star', prop: '👑' },   // 光速大圣
    b02: { face: 'cool', prop: '👑' },   // 手速之王
    b03: { face: 'shock', prop: '⚡' },  // 闪电侠
    b04: { face: 'cool', prop: '🚀' },   // 人形外挂
    b05: { face: 'star', prop: '💪' },   // 麒麟臂
    b06: { face: 'plain', prop: '🎯' },  // 天选抢包人
    b07: { face: 'star', prop: '🏆' },   // 手速天花板
    b08: { face: 'cool', prop: '🥷' },   // 网速刺客
    b09: { face: 'happy', prop: '🌾' },  // 红包收割机
    b10: { face: 'cool', prop: '🚗' },   // 手速老司机
    b11: { face: 'plain', prop: '🧘' },  // 稳健型选手
    b12: { face: 'flat', prop: '🤔' },   // 犹豫战士
    b13: { face: 'plain', prop: '☁️' },  // 佛系抢包人
    b14: { face: 'zzz', prop: '🌙' },    // 慢半拍星人
    b15: { face: 'zzz', prop: '👵' },    // 老年手速
    b16: { face: 'plain', prop: '🧠' },  // 意念抢包
    b17: { face: 'flat', prop: '📺' },   // 卡成 PPT
    b18: { face: 'flat', prop: '📶' },   // 2G 网络用户
    b19: { face: 'shock', prop: '🕳️' },  // 信号黑洞
    b20: { face: 'plain', prop: '🏳️' },  // 战术性放弃
    b21: { face: 'zzz', prop: '🐢' },    // 压线选手
    miss: { face: 'star', prop: '🐟' },  // 锦鲤体质
    early: { face: 'shock', prop: '🐒' },// 抢包急先锋
    gone: { face: 'zzz', prop: '🐌' }    // 慢动作回放
  }
}

// 查询：双人配对方结果（type 为 p01~p06）在 xxPair 表里查
function get(testId, type) {
  if (!testId || !type) return null
  let table = LOOKS[testId]
  if (!table) return null
  if (type.indexOf('p') === 0) {
    const pairTable = LOOKS[testId + 'Pair']
    if (pairTable && pairTable[type]) return pairTable[type]
  }
  return table[type] || null
}

module.exports = { get, LOOKS }
