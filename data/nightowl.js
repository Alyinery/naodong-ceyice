/**
 * 你的熬夜物种（题库 40 题，每次随机抽 20 题）
 * 光谱：0 分 = 十点入睡乖宝宝 → 90 分 = 修仙界天花板
 * 总分 0~90，匹配 12 档称号
 */
module.exports = {
  id: 'nightowl',
  title: '你的熬夜物种',
  category: '生活',
  type: 'single',
  emoji: '🦉',
  color: '#E3DEF4',
  pickCount: 20,
  intro: '凌晨一点，你还没睡？先别急着睡，测测你的修仙浓度到了第几层。每次随机抽 20 道题，熬夜等级全看天意。',
  disclaimer: '本测试纯属娱乐，结果无任何科学依据',
  questions: [
    {
      id: 1,
      text: '现在凌晨一点，你在？',
      options: [
        { text: '已经睡得像头猪', score: 0 },
        { text: '睡了又醒，醒了又睡', score: 1 },
        { text: '刷手机刷到停不下来', score: 2 },
        { text: '加班赶 DDL，心跳加速', score: 3 }
      ]
    },
    {
      id: 2,
      text: '你为什么熬夜？',
      options: [
        { text: '我不熬夜，谢谢', score: 0 },
        { text: '白天睡多了，晚上精神', score: 1 },
        { text: '不为什么，就是睡不着', score: 2 },
        { text: '活没干完，不敢睡', score: 3 }
      ]
    },
    {
      id: 3,
      text: '熬夜时的你是什么状态？',
      options: [
        { text: '不存在这种场景', score: 0 },
        { text: '时睡时醒，梦游一般', score: 1 },
        { text: '越熬越精神，灵感爆发', score: 2 },
        { text: '一边困到流泪一边坚持', score: 3 }
      ]
    },
    {
      id: 4,
      text: '第二天上班的你？',
      options: [
        { text: '神采奕奕，昨晚睡得好', score: 0 },
        { text: '白天疯狂补觉，晚上继续精神', score: 1 },
        { text: '全靠咖啡吊命，但精神还行', score: 2 },
        { text: '脸色发青，同事以为我病了', score: 3 }
      ]
    },
    {
      id: 5,
      text: '凌晨三点突然饿了，你？',
      options: [
        { text: '我在做梦吗？不，我已经睡了', score: 0 },
        { text: '纠结十分钟，然后还是睡了', score: 1 },
        { text: '点外卖，反正睡不着', score: 2 },
        { text: '吃泡面，吃完继续干活', score: 3 }
      ]
    },
    {
      id: 6,
      text: '你的黑眼圈现在是什么状态？',
      options: [
        { text: '什么黑眼圈？我早睡早起', score: 0 },
        { text: '时有时无，全看睡眠质量', score: 1 },
        { text: '熬出来的勋章，不遮', score: 2 },
        { text: '三层遮瑕都盖不住', score: 3 }
      ]
    },
    {
      id: 7,
      text: '凌晨 2 点的朋友圈，你刷到谁？',
      options: [
        { text: '没人发，大家都睡了（包括我）', score: 0 },
        { text: '一两句「睡不着」的emo', score: 1 },
        { text: '全是和你一样的夜猫子', score: 2 },
        { text: '你刚发完加班照，配文「天亮了」', score: 3 }
      ]
    },
    {
      id: 8,
      text: '你的手机屏幕使用时间，凌晨占比？',
      options: [
        { text: '0%，手机在床头充电呢', score: 0 },
        { text: '偶尔失眠刷一会儿', score: 1 },
        { text: '固定有 2-3 小时的夜间战绩', score: 2 },
        { text: '夜间使用时间比白天还长', score: 3 }
      ]
    },
    {
      id: 9,
      text: '凌晨 4 点你被蚊子咬醒，你？',
      options: [
        { text: '翻个身继续睡，蚊子你随意', score: 0 },
        { text: '醒来骂两句，又睡过去', score: 1 },
        { text: '开灯找蚊子，顺便刷会儿手机', score: 2 },
        { text: '正好！起来把没写完的方案写完', score: 3 }
      ]
    },
    {
      id: 10,
      text: '「早点睡」这句话，你？',
      options: [
        { text: '说到做到，十点准时关机', score: 0 },
        { text: '说了，然后真的睡了（偶尔）', score: 1 },
        { text: '说了，然后凌晨两点还在说', score: 2 },
        { text: '说「再刷十分钟」说了八遍', score: 3 }
      ]
    },
    {
      id: 11,
      text: '你的入睡仪式是？',
      options: [
        { text: '刷牙洗脸，躺下闭眼，没了', score: 0 },
        { text: '冥想十分钟，助眠音乐走起', score: 1 },
        { text: '刷到手机砸脸才睡', score: 2 },
        { text: '「再看一集」「再打一局」「再……」', score: 3 }
      ]
    },
    {
      id: 12,
      text: '你见过凌晨几点的天空？',
      options: [
        { text: '早上的，因为我早起', score: 0 },
        { text: '见过一两点，偶尔失眠', score: 1 },
        { text: '三四点的夜景是常客', score: 2 },
        { text: '我是太阳，我见证了自己升起', score: 3 }
      ]
    },
    {
      id: 13,
      text: '熬夜后你的心脏什么感觉？',
      options: [
        { text: '没感觉，因为我没熬夜', score: 0 },
        { text: '偶尔有点慌，立马躺平', score: 1 },
        { text: '怦怦跳，但我选择无视', score: 2 },
        { text: '它已经学会自己打拍子了', score: 3 }
      ]
    },
    {
      id: 14,
      text: '睡前最后一件事是？',
      options: [
        { text: '关灯，晚安', score: 0 },
        { text: '定好闹钟，设置勿扰', score: 1 },
        { text: '再刷一遍所有 app 的小红点', score: 2 },
        { text: '给明天的自己发条加油信息', score: 3 }
      ]
    },
    {
      id: 15,
      text: '你的生物钟是？',
      options: [
        { text: '标准北京时间，日出而作', score: 0 },
        { text: '偶尔紊乱，总体正常', score: 1 },
        { text: '白天是行尸走肉，晚上是精神小伙', score: 2 },
        { text: '完全按美国时间运行，白天开会像梦游', score: 3 }
      ]
    },
    {
      id: 16,
      text: '深夜 12 点你收到消息「在吗」，你？',
      options: [
        { text: '明天再回，睡了', score: 0 },
        { text: '回一句「在，怎么啦」然后继续睡', score: 1 },
        { text: '秒回，并且开始深夜热聊', score: 2 },
        { text: '秒回，然后聊到凌晨三点', score: 3 }
      ]
    },
    {
      id: 17,
      text: '你的床头柜上有什么？',
      options: [
        { text: '水杯、眼镜、一本书', score: 0 },
        { text: '眼罩、耳塞、褪黑素', score: 1 },
        { text: '手机、充电宝、零食', score: 2 },
        { text: '笔记本电脑、咖啡、速效救心丸', score: 3 }
      ]
    },
    {
      id: 18,
      text: '白天有人跟你说「昨晚睡得好晚」你？',
      options: [
        { text: '「没有啊，我十点就睡了」', score: 0 },
        { text: '「昨天是个意外」', score: 1 },
        { text: '「你怎么知道？」笑而不语', score: 2 },
        { text: '「是啊，修仙之人不讲时辰」', score: 3 }
      ]
    },
    {
      id: 19,
      text: '你最晚的一次熬夜到几点？',
      options: [
        { text: '没熬过，我是养生党', score: 0 },
        { text: '一两点，极限了', score: 1 },
        { text: '三四点，天都亮了', score: 2 },
        { text: '通宵，然后直接看日出上班', score: 3 }
      ]
    },
    {
      id: 20,
      text: '关于「猝死」这个词，你？',
      options: [
        { text: '离我远点，我早睡早起', score: 0 },
        { text: '偶尔害怕，然后按时睡觉', score: 1 },
        { text: '怕，但手机比命重要', score: 2 },
        { text: '「没事，我命硬」说完继续熬', score: 3 }
      ]
    },
    {
      id: 21,
      text: '凌晨一点你还没睡，是因为？',
      options: [
        { text: '手机太好玩了，根本停不下来', score: 3 },
        { text: '加班/赶作业，被逼的', score: 2 },
        { text: '失眠，翻来覆去睡不着', score: 1 },
        { text: '我已经睡了，这是梦游', score: 0 }
      ]
    },
    {
      id: 22,
      text: '熬夜刷手机，你一般在刷什么？',
      options: [
        { text: '短视频，一条接一条', score: 3 },
        { text: '小说/漫画，停不下来', score: 2 },
        { text: '聊天，跟人扯淡', score: 1 },
        { text: '不刷，我早睡了', score: 0 }
      ]
    },
    {
      id: 23,
      text: '「再刷十分钟就睡」，结果？',
      options: [
        { text: '十分钟变成了两小时', score: 3 },
        { text: '半小时后强行关机', score: 2 },
        { text: '说到做到，十分钟就睡', score: 1 },
        { text: '我从不说这种话，说睡就睡', score: 0 }
      ]
    },
    {
      id: 24,
      text: '熬夜时饿了，你会？',
      options: [
        { text: '点外卖，越夜越饿', score: 3 },
        { text: '翻冰箱，有啥吃啥', score: 2 },
        { text: '喝水扛过去', score: 1 },
        { text: '不熬夜，没这个烦恼', score: 0 }
      ]
    },
    {
      id: 25,
      text: '熬夜后的第二天，你的状态是？',
      options: [
        { text: '行尸走肉，全靠咖啡续命', score: 3 },
        { text: '困成狗，但能硬撑', score: 2 },
        { text: '稍微有点累，还行', score: 1 },
        { text: '早睡早起，没有后遗症', score: 0 }
      ]
    },
    {
      id: 26,
      text: '你觉得自己熬夜的「正当理由」是？',
      options: [
        { text: '白天不是我的，夜晚才是', score: 3 },
        { text: '只有晚上才有灵感/自由', score: 2 },
        { text: '偶尔有正事才熬', score: 1 },
        { text: '没有正当理由，我从不熬', score: 0 }
      ]
    },
    {
      id: 27,
      text: '看到「熬夜猝死」的新闻，你？',
      options: [
        { text: '怕了，但当晚继续熬', score: 3 },
        { text: '慌一下，然后假装没看到', score: 2 },
        { text: '认真反思，今晚早点睡', score: 1 },
        { text: '从来不怕，我作息健康', score: 0 }
      ]
    },
    {
      id: 28,
      text: '你的黑眼圈/眼袋程度？',
      options: [
        { text: '熊猫本猫，遮瑕都盖不住', score: 3 },
        { text: '挺明显的，但还能看', score: 2 },
        { text: '轻微，偶尔才有', score: 1 },
        { text: '没有，皮肤状态满分', score: 0 }
      ]
    },
    {
      id: 29,
      text: '熬夜时你妈/对象催你睡觉，你？',
      options: [
        { text: '「好的」然后继续熬', score: 3 },
        { text: '「再五分钟」循环播放', score: 2 },
        { text: '听话，乖乖去睡', score: 1 },
        { text: '不用催，我早就睡了', score: 0 }
      ]
    },
    {
      id: 30,
      text: '你的「睡眠自由」是什么时候？',
      options: [
        { text: '深夜，全世界都睡了才属于我', score: 3 },
        { text: '周末，能睡到自然醒', score: 2 },
        { text: '每天固定时间，规律作息', score: 1 },
        { text: '不需要自由，我困了就睡', score: 0 }
      ]
    },
    {
      id: 31,
      text: '凌晨三点的你，一般在干嘛？',
      options: [
        { text: '刷剧/打游戏/冲浪', score: 3 },
        { text: '赶 ddl，肝到飞起', score: 2 },
        { text: '偶尔醒来上个厕所', score: 1 },
        { text: '深度睡眠中，勿扰', score: 0 }
      ]
    },
    {
      id: 32,
      text: '熬夜对你来说像什么？',
      options: [
        { text: '快乐源泉，熬夜一时爽', score: 3 },
        { text: '戒不掉的瘾，又爱又恨', score: 2 },
        { text: '偶尔的小放纵', score: 1 },
        { text: '毒药，我碰都不碰', score: 0 }
      ]
    },
    {
      id: 33,
      text: '你早上起床的难度系数？',
      options: [
        { text: '五星，没有五个闹钟起不来', score: 3 },
        { text: '三星，赖床十分钟', score: 2 },
        { text: '一星，闹钟一响就起', score: 1 },
        { text: '零星，自然醒', score: 0 }
      ]
    },
    {
      id: 34,
      text: '你熬夜时最爱喝什么？',
      options: [
        { text: '快乐水/奶茶，越喝越精神', score: 3 },
        { text: '咖啡/浓茶，续命', score: 2 },
        { text: '白水，健康点', score: 1 },
        { text: '不熬夜，白天才喝东西', score: 0 }
      ]
    },
    {
      id: 35,
      text: '你的发量现状？',
      options: [
        { text: '岌岌可危，一薅一把', score: 3 },
        { text: '在减少了，有点慌', score: 2 },
        { text: '还算茂密，扛得住', score: 1 },
        { text: '浓密得很，熬夜绝缘体', score: 0 }
      ]
    },
    {
      id: 36,
      text: '熬夜后你会怎么「补救」？',
      options: [
        { text: '不补救，继续熬', score: 3 },
        { text: '第二天狂灌咖啡/茶', score: 2 },
        { text: '中午补个觉', score: 1 },
        { text: '不需要补救，从不熬夜', score: 0 }
      ]
    },
    {
      id: 37,
      text: '你身边熬夜最狠的人是谁？',
      options: [
        { text: '就是我自己，无人能敌', score: 3 },
        { text: '我那帮狐朋狗友', score: 2 },
        { text: '同事/室友，但我不熬', score: 1 },
        { text: '没有，我圈子都早睡', score: 0 }
      ]
    },
    {
      id: 38,
      text: '如果给你一个「强制早睡」按钮，你？',
      options: [
        { text: '按不动，我会抵抗到底', score: 3 },
        { text: '犹豫半天，还是没按', score: 2 },
        { text: '会按，但我需要它提醒', score: 1 },
        { text: '不需要，我本来就早睡', score: 0 }
      ]
    },
    {
      id: 39,
      text: '你熬夜的「快乐阈值」是？',
      options: [
        { text: '越夜越快乐，凌晨是巅峰', score: 3 },
        { text: '熬夜一时爽，事后火葬场', score: 2 },
        { text: '偶尔熬一下还行', score: 1 },
        { text: '熬夜没有快乐，早睡才有', score: 0 }
      ]
    },
    {
      id: 40,
      text: '你的「熬夜宣言」最接近哪句？',
      options: [
        { text: '「我的夜晚，我做主」', score: 3 },
        { text: '「熬最晚的夜，敷最贵的面膜」', score: 2 },
        { text: '「今晚一定早睡」', score: 1 },
        { text: '「十点睡，养生」', score: 0 }
      ]
    }
  ],
  results: [
    {
      type: 's01', min: 0, max: 2,
      title: '早睡圣贤',
      en: 'EARLY SLEEPER',
      emoji: '😇',
      desc: '十点熄灯，十点半入梦，你的睡眠质量让全修仙界羡慕嫉妒恨。你混在熬夜圈，纯属卧底。',
      deep: '圣贤建议：继续保持，顺便给身边的修仙党科普一下「睡眠是免费的美容院」。你已经是朋友圈里的养生天花板。'
    },
    {
      type: 's02', min: 3, max: 4,
      title: '早睡叛徒',
      en: 'SLEEPER',
      emoji: '🌙',
      desc: '混在熬夜圈里，实际十点就睡着的卧底。你的存在就是用来气那些修仙党的。',
      deep: '叛徒提示：你简直是熬夜圈的一股清流。继续保持，顺便劝劝身边那只猫头鹰，功德无量。'
    },
    {
      type: 's03', min: 5, max: 6,
      title: '假熬夜选手',
      en: 'FAKE OWL',
      emoji: '🐣',
      desc: '嘴上喊着「修仙」，实际十二点就困得睁不开眼。你的熬夜是薛定谔的熬夜：说熬了，其实睡了。',
      deep: '假选手提示：别逞强了，困了就睡。你的身体诚实得很，比你的嘴诚实多了。'
    },
    {
      type: 's04', min: 7, max: 8,
      title: '失眠小可怜',
      en: 'INSOMNIAC',
      emoji: '🥱',
      desc: '想睡睡不着，睡着睡不香。你熬夜不是因为不想睡，是因为睡不着——这比熬夜更折磨人。',
      deep: '可怜人自救：睡前别刷手机，试试泡脚+听白噪音。失眠是焦虑的投影，白天的烦恼放下，晚上才能睡着。'
    },
    {
      type: 's05', min: 9, max: 10,
      title: '熬夜气氛组',
      en: 'NIGHT VIBE',
      emoji: '🎮',
      desc: '不熬到一两点浑身难受，熬完又后悔。你是熬夜界的「嘴硬选手」：一边说再也不熬了，一边天天熬。',
      deep: '气氛组警告：你的身体在记账，熬夜的利息早晚要还。试着用「提前一小时睡」替代「再刷一小时」，会舒服很多。'
    },
    {
      type: 's06', min: 11, max: 12,
      title: '阴阳蝙蝠',
      en: 'BAT',
      emoji: '🦇',
      desc: '白天是行尸走肉，晚上是精神小伙。你的生物钟和正常人完全反着来，白天开会像在梦游。',
      deep: '蝙蝠提示：黑白颠倒不可怕，可怕的是作息不稳定。试着每天固定睡觉时间，让蝙蝠变回燕子。'
    },
    {
      type: 's07', min: 13, max: 14,
      title: '秃头预警星人',
      en: 'BALD ALERT',
      emoji: '🧑‍🦲',
      desc: '熬夜熬得发际线已经开始撤退，你却还在「最后一集」。你的头发在替你承受一切。',
      deep: '预警通知：每根掉落的头发都是熬夜的账单。趁发际线还在，赶紧睡觉——晚了就只能植发了。'
    },
    {
      type: 's08', min: 15, max: 16,
      title: '修仙猫头鹰',
      en: 'NIGHT OWL',
      emoji: '🦉',
      desc: '凌晨三点是你的主场，白天是你的中场休息。你熬夜不是因为有事，是因为不甘心这一天就这么结束。',
      deep: '修仙提示：凌晨的灵感是透支换来的。试着把「再刷十分钟」换成「明早起来再刷」，你会发现白天也很快乐。'
    },
    {
      type: 's09', min: 17, max: 18,
      title: '猝死边缘试探者',
      en: 'EDGE TESTER',
      emoji: '💊',
      desc: '一边担心猝死，一边继续熬夜。你的人生格言：怕死但不怕困，养生和作死反复横跳。',
      deep: '试探者警告：你的心脏已经开始抗议了。今晚强制关机，天塌下来明天再说——你的命比 DDL 值钱。'
    },
    {
      type: 's10', min: 19, max: 20,
      title: '熬夜战神',
      en: 'NIGHT WARRIOR',
      emoji: '⚔️',
      desc: '连续三天凌晨三点睡，白天还能神采奕奕。你的身体是异次元构造，黑眼圈是你的战妆。',
      deep: '战神忠告：你是稀有体质，但稀有不等于不死。给身体放个假，让黑眼圈也休个年假。'
    },
    {
      type: 's11', min: 21, max: 22,
      title: '修仙大能',
      en: 'IMMORTAL',
      emoji: '🧙',
      desc: '凌晨四点对你来说只是「傍晚」，你的作息已经进入仙界时间。凡人还在睡觉，你已经完成了今日份修行。',
      deep: '大能提示：修仙修的是境界，不是命。你的境界已经够了，命还差一点——补觉吧，仙人也需要回蓝。'
    },
    {
      type: 's12', min: 23, max: 24,
      title: '通天熬夜老祖',
      en: 'NIGHT ANCESTOR',
      emoji: '🐲',
      desc: '你见过凌晨每个小时的天，通宵对你来说就像喝水。你的生物钟已经超越了地球自转，属于星际时区。',
      deep: '老祖遗言：你不是熬夜，你是「跨时空修行」。但老祖也提醒你，肉身是修行之本，再不睡，你的元神就要先飞升了。'
    }
  ]
}
