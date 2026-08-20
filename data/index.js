/**
 * 首页测试列表元数据
 * soon: true 表示"敬请期待"（每周上新补齐）
 * color: 低饱和马卡龙色（手绘风页面块）
 * 新增测试三步：1. data/xxx.js 写数据  2. data/registry.js 注册  3. 这里加一条
 */
module.exports = [
  // ============ 首版 8 个核心测试 ============
  {
    id: 'cpti',
    title: 'CPTI关系测试',
    desc: '先选关系，19 题测出你们是老夫老妻还是握草兄弟',
    emoji: '💘',
    color: '#F2D7DE',
    category: '关系',
    type: 'double',
    count: 20,
    hot: true
  },
  {
    id: 'sbti',
    title: '打工人SBTI',
    desc: '躺平还是内卷，摸鱼还是爆肝，一测便知',
    emoji: '🐒',
    color: '#F7E9D2',
    category: '打工人',
    type: 'single',
    count: 20,
    hot: true
  },
  {
    id: 'monday',
    title: '你的周一人类形态',
    desc: '周一早上的你，到底是什么生物',
    emoji: '🐋',
    color: '#D9E4F2',
    category: '打工人',
    type: 'single',
    count: 20,
    hot: true
  },
  {
    id: 'nightowl',
    title: '你的熬夜物种',
    desc: '修仙猫头鹰还是猝死仓鼠',
    emoji: '🦉',
    color: '#E3DEF4',
    category: '生活',
    type: 'single',
    count: 8
  },
  {
    id: 'milktea',
    title: '奶茶人格测试',
    desc: '全糖巨婴还是三分糖社畜',
    emoji: '🧋',
    color: '#F5DFD8',
    category: '生活',
    type: 'single',
    count: 8
  },
  {
    id: 'redpacket',
    title: '抢红包战斗风格',
    desc: '模拟抢红包，测你的真实手速',
    emoji: '🧧',
    color: '#F4E2D3',
    category: '生活',
    type: 'single',
    count: 5,
    hot: true
  },
  {
    id: 'roommate',
    title: '室友适配度',
    desc: '双人配对，测你们住一起会怎样',
    emoji: '🛏️',
    color: '#D9ECE1',
    category: '关系',
    type: 'double',
    count: 8
  },
  {
    id: 'escape',
    title: '逃荒剧本活几天',
    desc: '荒原求生，你能撑到第几天',
    emoji: '🏜️',
    color: '#DFEAF0',
    category: '脑洞',
    type: 'single',
    count: 8
  },
  // ============ 后续扩展 12 个（敬请期待） ============
  {
    id: 'workplace-slang',
    title: '职场黑话等级',
    desc: '听不懂黑话，怎么在职场混',
    emoji: '💼',
    color: '#E9E7EF',
    category: '打工人',
    type: 'single',
    soon: true
  },
  {
    id: 'team-building',
    title: '你的团建隐藏角色',
    desc: '躲厕所社恐还是抢麦麦霸',
    emoji: '🎤',
    color: '#F2D7DE',
    category: '打工人',
    type: 'single',
    soon: true
  },
  {
    id: 'workplace-outfit',
    title: '你适合哪种职场穿搭',
    desc: '格子衫程序员还是睡衣居家型',
    emoji: '👔',
    color: '#E9E7EF',
    category: '打工人',
    type: 'single',
    soon: true
  },
  {
    id: 'takeout',
    title: '外卖点单人格',
    desc: '凑满减天才还是极简主义',
    emoji: '🍜',
    color: '#F7E9D2',
    category: '生活',
    type: 'single',
    soon: true
  },
  {
    id: 'toilet-species',
    title: '你是什么卫生间物种',
    desc: '刷手机的国王还是边唱边上的歌手',
    emoji: '🚽',
    color: '#D9ECE1',
    category: '生活',
    type: 'single',
    soon: true
  },
  {
    id: 'owner-group',
    title: '你的小区业主群人设',
    desc: '匿名举报侠还是理直气壮遛狗怪',
    emoji: '🏘️',
    color: '#E3DEF4',
    category: '生活',
    type: 'single',
    soon: true
  },
  {
    id: 'parents-chat',
    title: '你和爸妈的聊天模式',
    desc: '只回嗯嗯的敷衍大师还是秒回孝子',
    emoji: '👨‍👩‍👧',
    color: '#F5DFD8',
    category: '关系',
    type: 'single',
    soon: true
  },
  {
    id: 'group-diving',
    title: '你的群聊潜水等级',
    desc: '表情包战士还是群里的空气',
    emoji: '🤿',
    color: '#D9E4F2',
    category: '关系',
    type: 'single',
    soon: true
  },
  {
    id: 'quantum',
    title: '你和对象的量子纠缠类型',
    desc: '互相折磨型还是甜到发齁型',
    emoji: '⚛️',
    color: '#F2D7DE',
    category: '关系',
    type: 'double',
    soon: true
  },
  {
    id: 'reflex-animal',
    title: '你的反应力动物化身',
    desc: '点按钮计时，闪电貂还是树懒',
    emoji: '⚡',
    color: '#F4E2D3',
    category: '脑洞',
    type: 'single',
    soon: true
  },
  {
    id: 'looks-code',
    title: '你的颜值江湖代号',
    desc: '不扫脸，全靠脑补',
    emoji: '🪞',
    color: '#F5DFD8',
    category: '脑洞',
    type: 'single',
    soon: true
  },
  {
    id: 'voice-martial',
    title: '你的音色武林称号',
    desc: '不录音，纯靠自我认知',
    emoji: '🎙️',
    color: '#D9E4F2',
    category: '脑洞',
    type: 'single',
    soon: true
  }
]
