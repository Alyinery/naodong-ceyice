/**
 * 奶茶人格测试（题库 40 题，每次随机抽 20 题）
 * 光谱：0 分 = 滴奶不沾老干部 → 90 分 = 奶茶狂热教主
 * 总分 0~90，匹配 12 档称号
 */
module.exports = {
  id: 'milktea',
  title: '奶茶人格测试',
  category: '生活',
  type: 'single',
  emoji: '🧋',
  color: '#F5DFD8',
  pickCount: 20,
  intro: '一杯奶茶，暴露你的灵魂底色。甜度、配料、点单姿势，全是性格密码。测测你的奶茶成瘾浓度到第几级？每次随机抽 20 题。',
  disclaimer: '本测试纯属娱乐，结果无任何科学依据',
  questions: [
    {
      id: 1,
      text: '点奶茶，甜度选什么？',
      options: [
        { text: '无糖，原汁原味', score: 0 },
        { text: '三分糖，糖分罪恶感平衡', score: 1 },
        { text: '看心情，今天高兴就全糖', score: 2 },
        { text: '全糖！不够甜怎么快乐', score: 3 }
      ]
    },
    {
      id: 2,
      text: '配料加什么？',
      options: [
        { text: '什么都不加，纯粹', score: 0 },
        { text: '就加个椰果，别太多', score: 1 },
        { text: '珍珠+椰果，标配', score: 2 },
        { text: '什么都加，珍珠椰果布丁双倍', score: 3 }
      ]
    },
    {
      id: 3,
      text: '点单时你会？',
      options: [
        { text: '点最便宜的基础款', score: 0 },
        { text: '快速算好满减和优惠券', score: 1 },
        { text: '直接点最火的招牌', score: 2 },
        { text: '自定义搭配，解锁隐藏菜单', score: 3 }
      ]
    },
    {
      id: 4,
      text: '奶茶对你意味着什么？',
      options: [
        { text: '一种普通饮品', score: 0 },
        { text: '打工人偶尔的犒劳', score: 1 },
        { text: '快乐源泉，续命神器', score: 2 },
        { text: '一门值得研究的学问', score: 3 }
      ]
    },
    {
      id: 5,
      text: '同事说「请喝奶茶」，你？',
      options: [
        { text: '不用了谢谢，我自己带了茶', score: 0 },
        { text: '客气一下然后报出三分糖', score: 1 },
        { text: '好耶！要全糖加料', score: 2 },
        { text: '可以啊，我帮你研究下哪家好喝', score: 3 }
      ]
    },
    {
      id: 6,
      text: '喝完奶茶你会？',
      options: [
        { text: '继续工作，毫无波澜', score: 0 },
        { text: '有点罪恶感，明天减肥', score: 1 },
        { text: '快乐到转圈圈', score: 2 },
        { text: '拍照发朋友圈写三百字测评', score: 3 }
      ]
    },
    {
      id: 7,
      text: '你的奶茶频率是？',
      options: [
        { text: '一个月一次，意思意思', score: 0 },
        { text: '一周两三杯，看工作压力', score: 1 },
        { text: '每天一杯，雷打不动', score: 2 },
        { text: '一天三杯，把奶茶当水喝', score: 3 }
      ]
    },
    {
      id: 8,
      text: '喝到难喝的奶茶，你？',
      options: [
        { text: '不喝了，换纯茶', score: 0 },
        { text: '内心崩溃，默默拉黑这家店', score: 1 },
        { text: '忍痛喝完，不能浪费', score: 2 },
        { text: '写篇 300 字测评发出去避雷', score: 3 }
      ]
    },
    {
      id: 9,
      text: '奶茶店出新口味，你？',
      options: [
        { text: '与我无关，我不喝奶茶', score: 0 },
        { text: '等同事测评反馈再决定', score: 1 },
        { text: '当天就去尝鲜', score: 2 },
        { text: '凌晨蹲上新，第一时间冲', score: 3 }
      ]
    },
    {
      id: 10,
      text: '你的手机里有多少奶茶店会员？',
      options: [
        { text: '0 个，我不点奶茶', score: 0 },
        { text: '1-2 个，固定的那几家', score: 1 },
        { text: '5-8 个，集邮式注册', score: 2 },
        { text: '十多个，可以开奶茶交易所了', score: 3 }
      ]
    },
    {
      id: 11,
      text: '加班到晚上九点，你？',
      options: [
        { text: '喝水，养生从加班做起', score: 0 },
        { text: '犹豫一下，还是算了', score: 1 },
        { text: '点一杯犒劳自己', score: 2 },
        { text: '不点奶茶的加班没有灵魂', score: 3 }
      ]
    },
    {
      id: 12,
      text: '奶茶和咖啡选一个？',
      options: [
        { text: '咖啡，提神是刚需', score: 0 },
        { text: '看情况，早上咖啡下午奶茶', score: 1 },
        { text: '奶茶，快乐大于提神', score: 2 },
        { text: '奶茶里加咖啡液，我全都要', score: 3 }
      ]
    },
    {
      id: 13,
      text: '你的体重和奶茶的关系是？',
      options: [
        { text: '无关系，我不喝', score: 0 },
        { text: '「都是水，不算热量」', score: 1 },
        { text: '「明天开始减肥」说了三年', score: 2 },
        { text: '我已经放弃计算了', score: 3 }
      ]
    },
    {
      id: 14,
      text: '朋友约你「去喝下午茶」你？',
      options: [
        { text: '去咖啡馆，喝茶', score: 0 },
        { text: '「行，你点，我随便」', score: 1 },
        { text: '「好！我要喝 XXX 家的招牌」', score: 2 },
        { text: '我直接带他们去我的隐藏菜单店', score: 3 }
      ]
    },
    {
      id: 15,
      text: '你喝奶茶的顺序是？',
      options: [
        { text: '吸管一插，喝就完了', score: 0 },
        { text: '先拍照，再喝', score: 1 },
        { text: '摇匀，小口品', score: 2 },
        { text: '先吃配料再喝奶盖最后喝茶底，讲究', score: 3 }
      ]
    },
    {
      id: 16,
      text: '看到「奶茶刺客」的新闻，你？',
      options: [
        { text: '幸好我不喝', score: 0 },
        { text: '「下次注意看价格」', score: 1 },
        { text: '「贵有贵的道理」继续喝', score: 2 },
        { text: '「为快乐买单，值！」', score: 3 }
      ]
    },
    {
      id: 17,
      text: '你的奶茶保温杯/保温袋？',
      options: [
        { text: '没有，我不喝', score: 0 },
        { text: '有保温杯，泡茶用的', score: 1 },
        { text: '有奶茶保温袋，通勤必备', score: 2 },
        { text: '冰箱里常年囤着奶茶原料', score: 3 }
      ]
    },
    {
      id: 18,
      text: '体检报告出来，医生看着你说「少喝奶茶」你？',
      options: [
        { text: '本来就不喝，问题不大', score: 0 },
        { text: '「好的医生」然后偷偷减到一周一杯', score: 1 },
        { text: '「好的」然后照喝不误', score: 2 },
        { text: '「医生，奶茶里面的茶也算茶吧」', score: 3 }
      ]
    },
    {
      id: 19,
      text: '你的梦想和奶茶有关吗？',
      options: [
        { text: '无关，我的梦想是健康的身体', score: 0 },
        { text: '「开个奶茶店」想想而已', score: 1 },
        { text: '梦想是喝遍全国所有奶茶', score: 2 },
        { text: '已经在研究自制奶茶配方了', score: 3 }
      ]
    },
    {
      id: 20,
      text: '一周不喝奶茶，你会？',
      options: [
        { text: '毫无感觉，甚至想不起来', score: 0 },
        { text: '有点想念，但能忍住', score: 1 },
        { text: '心痒难耐，第 5 天破功', score: 2 },
        { text: '第 3 天就崩溃，宣布戒断失败', score: 3 }
      ]
    },
    {
      id: 21,
      text: '你点奶茶时，糖度一般选？',
      options: [
        { text: '全糖，甜到心里才叫奶茶', score: 3 },
        { text: '七分糖，甜但留点余地', score: 2 },
        { text: '三分糖，罪恶感少一点', score: 1 },
        { text: '无糖/纯茶，糖是罪', score: 0 }
      ]
    },
    {
      id: 22,
      text: '奶茶里的「小料」，你的态度是？',
      options: [
        { text: '加爆！珍珠椰果芋圆全都要', score: 3 },
        { text: '加一两种，看心情', score: 2 },
        { text: '不加，纯茶底才纯粹', score: 1 },
        { text: '不喝奶茶，不懂小料', score: 0 }
      ]
    },
    {
      id: 23,
      text: '看到「第二杯半价」，你？',
      options: [
        { text: '毫不犹豫，一人喝两杯', score: 3 },
        { text: '拉个人拼单，不浪费', score: 2 },
        { text: '犹豫一下，还是买了', score: 1 },
        { text: '无感，我不喝奶茶', score: 0 }
      ]
    },
    {
      id: 24,
      text: '你喝奶茶的频率？',
      options: [
        { text: '一天一杯起步', score: 3 },
        { text: '一周三四杯', score: 2 },
        { text: '一周一杯，偶尔解馋', score: 1 },
        { text: '几乎不喝', score: 0 }
      ]
    },
    {
      id: 25,
      text: '喝奶茶时你最「快乐」的瞬间是？',
      options: [
        { text: '第一口，灵魂都升华了', score: 3 },
        { text: '吸到珍珠/小料的那一刻', score: 2 },
        { text: '拍照发朋友圈的时候', score: 1 },
        { text: '不喝，没有这种瞬间', score: 0 }
      ]
    },
    {
      id: 26,
      text: '奶茶店的「隐藏菜单」，你会？',
      options: [
        { text: '门儿清，还能自己 DIY 配方', score: 3 },
        { text: '听博主推荐，跟风试试', score: 2 },
        { text: '只点固定那几款，不折腾', score: 1 },
        { text: '从不进奶茶店', score: 0 }
      ]
    },
    {
      id: 27,
      text: '喝奶茶后你会有「罪恶感」吗？',
      options: [
        { text: '不会，快乐无罪', score: 3 },
        { text: '有点，但下次还喝', score: 2 },
        { text: '会，所以喝得少', score: 1 },
        { text: '不喝，没有这个纠结', score: 0 }
      ]
    },
    {
      id: 28,
      text: '你点奶茶的「选择困难」程度？',
      options: [
        { text: '从不纠结，闭眼全糖加料', score: 3 },
        { text: '纠结三分钟，最后还是老样子', score: 2 },
        { text: '看推荐，选个新品', score: 1 },
        { text: '不点奶茶，没这个烦恼', score: 0 }
      ]
    },
    {
      id: 29,
      text: '别人请你喝奶茶，你？',
      options: [
        { text: '白嫖的必须全糖加满料', score: 3 },
        { text: '开心接受，选个喜欢的', score: 2 },
        { text: '婉拒，最近控糖', score: 1 },
        { text: '婉拒，我本来就不喝', score: 0 }
      ]
    },
    {
      id: 30,
      text: '奶茶对你来说是什么？',
      options: [
        { text: '续命水，一天不喝浑身难受', score: 3 },
        { text: '快乐源泉，累的时候来一杯', score: 2 },
        { text: '偶尔的犒赏', score: 1 },
        { text: '高糖陷阱，我不碰', score: 0 }
      ]
    },
    {
      id: 31,
      text: '你会为了喝奶茶排队多久？',
      options: [
        { text: '一小时？排队是仪式感', score: 3 },
        { text: '半小时以内，再久就算了', score: 2 },
        { text: '十五分钟，懒得等', score: 1 },
        { text: '不排，不喝', score: 0 }
      ]
    },
    {
      id: 32,
      text: '你喝奶茶时最讨厌的事？',
      options: [
        { text: '珍珠吸不上来', score: 3 },
        { text: '冰太多，两口就没了', score: 2 },
        { text: '甜度点错了', score: 1 },
        { text: '不喝，无感', score: 0 }
      ]
    },
    {
      id: 33,
      text: '你的奶茶「社交属性」？',
      options: [
        { text: '下午茶拼单必有我', score: 3 },
        { text: '有人拼就一起，没人就算了', score: 2 },
        { text: '偶尔参与，不主动', score: 1 },
        { text: '从不参与奶茶局', score: 0 }
      ]
    },
    {
      id: 34,
      text: '减肥和奶茶，你选？',
      options: [
        { text: '减肥是什么？奶茶先安排', score: 3 },
        { text: '嘴上喊减肥，手很诚实地点了', score: 2 },
        { text: '控糖期，忍痛拒绝', score: 1 },
        { text: '减肥优先，奶茶绝缘', score: 0 }
      ]
    },
    {
      id: 35,
      text: '你最常点的奶茶口味是？',
      options: [
        { text: '全糖芝士奶盖，热量炸弹', score: 3 },
        { text: '半糖奶茶，经典款', score: 2 },
        { text: '无糖纯茶，养生派', score: 1 },
        { text: '不点奶茶', score: 0 }
      ]
    },
    {
      id: 36,
      text: '看到奶茶店出「新品」，你？',
      options: [
        { text: '第一时间冲去打卡', score: 3 },
        { text: '先看测评，好喝再买', score: 2 },
        { text: '等朋友反馈，不急', score: 1 },
        { text: '无所谓，不关心', score: 0 }
      ]
    },
    {
      id: 37,
      text: '你喝奶茶的「仪式感」？',
      options: [
        { text: '必须拍照+修图+发圈三连', score: 3 },
        { text: '打开一部剧，边喝边看', score: 2 },
        { text: '站着喝完就走，不讲究', score: 1 },
        { text: '不喝，没仪式', score: 0 }
      ]
    },
    {
      id: 38,
      text: '你的奶茶「戒断」记录？',
      options: [
        { text: '戒过，第 3 天就失败了', score: 3 },
        { text: '戒过一周，后来反弹', score: 2 },
        { text: '偶尔控制，效果还行', score: 1 },
        { text: '不用戒，我本就不喝', score: 0 }
      ]
    },
    {
      id: 39,
      text: '同事下午茶问「要不要来一杯」，你？',
      options: [
        { text: '「要！老样子」', score: 3 },
        { text: '「好啊，帮我点个半糖」', score: 2 },
        { text: '「不用了，谢谢」', score: 1 },
        { text: '「我不喝奶茶」', score: 0 }
      ]
    },
    {
      id: 40,
      text: '如果用奶茶形容你的人生，你希望是？',
      options: [
        { text: '全糖加满料，快乐到飞起', score: 3 },
        { text: '七分糖，甜中带一点清醒', score: 2 },
        { text: '三分糖，克制又养生', score: 1 },
        { text: '纯茶，无糖无添加', score: 0 }
      ]
    }
  ],
  results: [
    {
      type: 's01', min: 0, max: 2,
      title: '滴奶不沾仙人',
      en: 'TEA IMMORTAL',
      emoji: '🧘',
      desc: '你喝的不是茶，是仙气。奶茶店对你来说就是个路过的地方，你甚至不知道「三分糖」是什么暗号。',
      deep: '仙人提示：你不喝奶茶是对的，省下的钱和糖都够你修仙了。但偶尔来一杯全糖也不犯法，人生如茶，偶尔甜一下才回甘。'
    },
    {
      type: 's02', min: 3, max: 4,
      title: '纯茶老干部',
      en: 'PURE',
      emoji: '🍵',
      desc: '奶茶界的清流，保温杯里泡枸杞的接班人。你喝的不是茶，是健康、是通透、是对世俗甜腻的反抗。',
      deep: '老干部建议：无糖纯茶很好，但别用健康绑架同事。他们喝全糖是他们的事，你保持你的道心就行。'
    },
    {
      type: 's03', min: 5, max: 6,
      title: '被动奶茶星人',
      en: 'PASSIVE DRINKER',
      emoji: '🙂',
      desc: '自己从不主动点，但别人请客必喝。你的奶茶原则：白嫖的才是最好喝的。',
      deep: '被动星人提示：你的省钱哲学很清醒，但偶尔主动请一杯，你会发现快乐是双倍的。'
    },
    {
      type: 's04', min: 7, max: 8,
      title: '三分糖社畜',
      en: 'MODERATE',
      emoji: '🥤',
      desc: '戒不掉奶茶，又放不下罪恶感，标准的当代打工人。你的点单姿势透露着精打细算的生存智慧。',
      deep: '社畜自救：三分糖+椰果是你最后的倔强。偶尔全糖一次不会胖的，别把罪恶感也卷进奶茶里。'
    },
    {
      type: 's05', min: 9, max: 10,
      title: '奶茶气氛组成员',
      en: 'VIBE TEAM',
      emoji: '🎉',
      desc: '点单必参与，拼单必响应，但你永远只喝「随便」。你是奶茶局的气氛担当，也是永远的蹭茶达人。',
      deep: '气氛组警告：你老说「随便」，大家真的会随便给你点一杯最难喝的。学会报出你的口味，这是成年人的基本素养。'
    },
    {
      type: 's06', min: 11, max: 12,
      title: '奶茶上瘾者',
      en: 'ADDICT',
      emoji: '🥤',
      desc: '一天一杯是底线，一周不喝就心慌。你的血液里流淌着茶多酚，奶茶已经成了你的液体维生素。',
      deep: '上瘾者提示：你的身体已经习惯糖分了。试着每周留一天「戒糖日」，给胰腺放个假，它会感谢你的。'
    },
    {
      type: 's07', min: 13, max: 14,
      title: '全糖巨婴',
      en: 'SUGAR',
      emoji: '🍼',
      desc: '甜到齁才是人生，快乐第一，热量靠后。你的奶茶哲学：生活已经够苦了，凭什么还要委屈自己的舌头。',
      deep: '巨婴进化指南：试着挑战一次三分糖，你会发现世界的糖分焦虑少了一半。但明天你大概率还是会点全糖。'
    },
    {
      type: 's08', min: 15, max: 16,
      title: '奶茶品鉴师',
      en: 'CONNOISSEUR',
      emoji: '🧋',
      desc: '喝的不是奶茶，是学问。你能喝出茶底的产地和奶盖的密度，你是奶茶界的扫地僧。',
      deep: '品鉴师彩蛋：把奶茶喝成专业是种浪漫。可以考虑出一本《奶茶品鉴指南》，你将成为全平台第一个奶茶博士。'
    },
    {
      type: 's09', min: 17, max: 18,
      title: '奶茶届氪金玩家',
      en: 'WHALE',
      emoji: '💎',
      desc: '新品必尝，联名必买，会员卡堆成山。奶茶店的充值活动从不缺席，你是店家的「尊贵的黄金会员」。',
      deep: '氪金提示：你的奶茶支出已经能买一台平板了。适度消费，快乐才能长久——不然下个月只能喝白水。'
    },
    {
      type: 's10', min: 19, max: 20,
      title: '奶茶战地记者',
      en: 'REPORTER',
      emoji: '📸',
      desc: '喝之前先拍照，喝完发测评，评论区还能点评茶底。你喝的不是奶茶，是素材。',
      deep: '记者提示：你的测评已经比店家自己写的还专业了。建议开个账号，粉丝到位了奶茶自由就到位了。'
    },
    {
      type: 's11', min: 21, max: 22,
      title: '奶茶科研员',
      en: 'SCIENTIST',
      emoji: '🔬',
      desc: '你已经在研究不同茶底和奶盖的黄金配比了。别人的奶茶是饮料，你的奶茶是课题。',
      deep: '科研员彩蛋：当兴趣变成科研，快乐会打折。偶尔放下配方，闭眼随便点一杯，你会发现「随便」也很好喝。'
    },
    {
      type: 's12', min: 23, max: 24,
      title: '奶茶狂热教主',
      en: 'HIGH PRIEST',
      emoji: '🛐',
      desc: '一天三杯起步，奶茶店新品一个不落，你的血液里流淌的不是血，是奶茶。见到你，店员直接问「老样子？」',
      deep: '教主遗言：你的血糖在为你的信仰买单。教主也需要修行：一周留两天只喝白水，让身体和钱包都回个蓝。'
    }
  ]
}
