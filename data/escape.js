/**
 * 逃荒剧本活几天（题库 40 题，每次随机抽 20 题）
 * 光谱：0 分 = 活不过第一天 → 90 分 = 荒野求生王
 * 总分 0~90，匹配 12 档称号
 */
module.exports = {
  id: 'escape',
  title: '逃荒剧本活几天',
  category: '脑洞',
  type: 'single',
  emoji: '🏜️',
  color: '#DFEAF0',
  pickCount: 20,
  intro: '假设世界突然进入逃荒剧本，你被扔进一支求生队伍。没有规则，只有活下去。你能活几天？每次随机抽 20 道题，生死全看运气。',
  disclaimer: '本测试纯属娱乐，结果无任何科学依据',
  questions: [
    {
      id: 1,
      text: '逃荒路上你带的最重要的东西是？',
      options: [
        { text: '手机和充电宝（还有电吗？）', score: 0 },
        { text: '一包辣条，精神食粮', score: 1 },
        { text: '一把菜刀，防身要紧', score: 2 },
        { text: '一包压缩饼干 + 净水片', score: 3 }
      ]
    },
    {
      id: 2,
      text: '队伍里有人受伤，你？',
      options: [
        { text: '假装没看见，先保住自己', score: 0 },
        { text: '哭天喊地博同情，让别人去救', score: 1 },
        { text: '评估他还能不能走路', score: 2 },
        { text: '背着他走，能救就救', score: 3 }
      ]
    },
    {
      id: 3,
      text: '发现一袋粮食，你会？',
      options: [
        { text: '拍照发个朋友圈先（有网吗？）', score: 0 },
        { text: '藏起来自己慢慢吃', score: 1 },
        { text: '先哭一嗓子，让大家都让着你', score: 2 },
        { text: '分给大家，一起活', score: 3 }
      ]
    },
    {
      id: 4,
      text: '遇到土匪打劫，你？',
      options: [
        { text: '乖乖交出所有东西', score: 0 },
        { text: '跪地求饶，说自己上有老下有小', score: 1 },
        { text: '趁乱跑路', score: 2 },
        { text: '抄家伙正面硬刚', score: 3 }
      ]
    },
    {
      id: 5,
      text: '你的体力如何？',
      options: [
        { text: '走两步就喘，三分钟就累', score: 0 },
        { text: '还行，但能躺着绝不坐着', score: 1 },
        { text: '一般，但饿了能吃三碗', score: 2 },
        { text: '铁人三项水平', score: 3 }
      ]
    },
    {
      id: 6,
      text: '队伍分食物，你？',
      options: [
        { text: '靠卖萌多要一份', score: 0 },
        { text: '抢最大份，先吃为敬', score: 1 },
        { text: '无所谓，反正包里还有存货', score: 2 },
        { text: '主动让给别人', score: 3 }
      ]
    },
    {
      id: 7,
      text: '你的生存技能是？',
      options: [
        { text: '会讲冷笑话活跃气氛', score: 0 },
        { text: '会记账算账，算得贼明白', score: 1 },
        { text: '会谈判，能换到物资', score: 2 },
        { text: '会钻木取火、搭帐篷、找水源', score: 3 }
      ]
    },
    {
      id: 8,
      text: '逃荒第 7 天，你？',
      options: [
        { text: '已经迷路三天，靠运气活着', score: 0 },
        { text: '靠卖惨换到三顿饭', score: 1 },
        { text: '已经吃上队友的存粮了', score: 2 },
        { text: '建了个小营地，自给自足', score: 3 }
      ]
    },
    {
      id: 9,
      text: '深夜听到狼叫，你？',
      options: [
        { text: '吓哭，抱着队友不撒手', score: 0 },
        { text: '把队友往外面推「你先去看看」', score: 1 },
        { text: '握住武器，保持警惕', score: 2 },
        { text: '冷静分析狼群动向，安排守夜', score: 3 }
      ]
    },
    {
      id: 10,
      text: '你迷路了，最可能？',
      options: [
        { text: '原地坐下开始哭', score: 0 },
        { text: '原地等人来救，喊救命', score: 1 },
        { text: '顺着水流走，碰碰运气', score: 2 },
        { text: '看星星辨方向，冷静找路', score: 3 }
      ]
    },
    {
      id: 11,
      text: '队伍里有人抢你食物，你？',
      options: [
        { text: '给他，别打架，保命要紧', score: 0 },
        { text: '哭，哭到大家帮你主持公道', score: 1 },
        { text: '抢回来，打架也要抢回来', score: 2 },
        { text: '提前布好局，让他不敢抢', score: 3 }
      ]
    },
    {
      id: 12,
      text: '你的方向感？',
      options: [
        { text: '在小区里都能迷路', score: 0 },
        { text: '跟着大部队走就对了', score: 1 },
        { text: '大致知道东南西北', score: 2 },
        { text: '天生的活体指南针', score: 3 }
      ]
    },
    {
      id: 13,
      text: '遇到一条河，你？',
      options: [
        { text: '绕路，打死不碰水', score: 0 },
        { text: '先让队友试试深浅', score: 1 },
        { text: '试探水深，找浅滩过', score: 2 },
        { text: '制作简易木筏，组织渡河', score: 3 }
      ]
    },
    {
      id: 14,
      text: '你的野外知识储备？',
      options: [
        { text: '只知道蘑菇不能乱吃（大概）', score: 0 },
        { text: '认识几种野菜，怕认错不敢吃', score: 1 },
        { text: '知道哪些果子能吃', score: 2 },
        { text: '能分辨毒物、找水源、设陷阱', score: 3 }
      ]
    },
    {
      id: 15,
      text: '队伍分裂成两派，你？',
      options: [
        { text: '哪边安全跟哪边', score: 0 },
        { text: '装可怜，两边都收留我', score: 1 },
        { text: '观察形势，再站队', score: 2 },
        { text: '出面调解，稳住队伍', score: 3 }
      ]
    },
    {
      id: 16,
      text: '你最大的逃生优势是？',
      options: [
        { text: '运气好，天上掉馅饼能砸我', score: 0 },
        { text: '长得可爱，大家愿意照顾', score: 1 },
        { text: '脑子转得快，会变通', score: 2 },
        { text: '野外生存全技能点满', score: 3 }
      ]
    },
    {
      id: 17,
      text: '天降暴雨，你？',
      options: [
        { text: '找个树洞躲起来，瑟瑟发抖', score: 0 },
        { text: '裹紧衣服，祈祷雨停', score: 1 },
        { text: '找岩壁避雨，生火烘干', score: 2 },
        { text: '趁机收集雨水，储备水源', score: 3 }
      ]
    },
    {
      id: 18,
      text: '发现一只受伤的野兔，你？',
      options: [
        { text: '不忍心，放它走（然后饿肚子）', score: 0 },
        { text: '哭了，又饿又不敢杀生', score: 1 },
        { text: '抓了，今晚加餐', score: 2 },
        { text: '抓了，还知道怎么处理最好吃', score: 3 }
      ]
    },
    {
      id: 19,
      text: '你的野外生存实战经验？',
      options: [
        { text: '0，我连露营都没去过', score: 0 },
        { text: '小时候在老家放过牛', score: 1 },
        { text: '参加过几次野外拓展', score: 2 },
        { text: '专业户外玩家，装备党+实战派', score: 3 }
      ]
    },
    {
      id: 20,
      text: '逃荒第 30 天，你还活着，靠的是？',
      options: [
        { text: '纯靠队友轮流养我', score: 0 },
        { text: '靠卖惨混口饭吃', score: 1 },
        { text: '靠头脑和谈判换了点物资', score: 2 },
        { text: '靠自己搭建的营地和小农场', score: 3 }
      ]
    },
    {
      id: 21,
      text: '逃荒第一天，你只带一样东西，选？',
      options: [
        { text: '手机，没它活不下去', score: 0 },
        { text: '一箱泡面，先吃饱再说', score: 1 },
        { text: '一把瑞士军刀，多功能', score: 2 },
        { text: '一套净水+生火装备', score: 3 }
      ]
    },
    {
      id: 22,
      text: '队伍里有人受伤了，你会？',
      options: [
        { text: '先跑，别拖累大家', score: 0 },
        { text: '在旁边看着，不敢动', score: 1 },
        { text: '帮忙简单包扎，但没把握', score: 2 },
        { text: '冷静止血，安排人轮流照顾', score: 3 }
      ]
    },
    {
      id: 23,
      text: '丧尸围过来了，你的第一反应是？',
      options: [
        { text: '腿软，原地等死', score: 0 },
        { text: '慌不择路，乱跑', score: 1 },
        { text: '跟着大部队，别掉队', score: 2 },
        { text: '观察地形，找掩体和高点', score: 3 }
      ]
    },
    {
      id: 24,
      text: '荒岛求生，你最想拥有哪个技能？',
      options: [
        { text: '演技，能骗别人替我干活', score: 0 },
        { text: '做饭，起码不饿死', score: 1 },
        { text: '游泳，能抓鱼', score: 2 },
        { text: '生火+搭庇护所', score: 3 }
      ]
    },
    {
      id: 25,
      text: '物资分配时，你主张？',
      options: [
        { text: '各凭本事，谁抢到是谁的', score: 0 },
        { text: '按人头均分，但自己多留点', score: 1 },
        { text: '均分，公平最重要', score: 2 },
        { text: '按需求分配，老弱优先', score: 3 }
      ]
    },
    {
      id: 26,
      text: '你捡到一把枪，但你从没开过，你会？',
      options: [
        { text: '藏起来，关键时刻吓人', score: 0 },
        { text: '乱开几枪试试，结果暴露位置', score: 1 },
        { text: '找会的人教我用', score: 2 },
        { text: '先检查保险，练好再用', score: 3 }
      ]
    },
    {
      id: 27,
      text: '晚上露营，你被安排守夜，你会？',
      options: [
        { text: '睡着了，啥也不知道', score: 0 },
        { text: '玩手机熬时间，困得不行', score: 1 },
        { text: '强撑着，偶尔打个盹', score: 2 },
        { text: '制定轮班表，保持警惕', score: 3 }
      ]
    },
    {
      id: 28,
      text: '队伍内讧要散伙，你？',
      options: [
        { text: '跟着顺眼的走，管他呢', score: 0 },
        { text: '站在旁边看戏', score: 1 },
        { text: '出来劝和，各退一步', score: 2 },
        { text: '稳定军心，提出共同目标', score: 3 }
      ]
    },
    {
      id: 29,
      text: '你发现一个可疑的「好心人」，你？',
      options: [
        { text: '直接跟他走，有吃的就行', score: 0 },
        { text: '半信半疑，先跟着看看', score: 1 },
        { text: '保持距离，观察他的目的', score: 2 },
        { text: '谨慎试探，确认安全再合作', score: 3 }
      ]
    },
    {
      id: 30,
      text: '逃荒时你生病发烧了，你？',
      options: [
        { text: '躺平等死，交给命运', score: 0 },
        { text: '硬扛，怕拖累队伍', score: 1 },
        { text: '找药，求队友照顾', score: 2 },
        { text: '自我隔离+吃药，避免传染', score: 3 }
      ]
    },
    {
      id: 31,
      text: '前面有条河，不知道深浅，你？',
      options: [
        { text: '直接跳，赌一把', score: 0 },
        { text: '让别人先试', score: 1 },
        { text: '扔石头测深浅，慢慢过', score: 2 },
        { text: '做简易浮筏，稳妥过河', score: 3 }
      ]
    },
    {
      id: 32,
      text: '你遇到一个落单的小孩，你？',
      options: [
        { text: '当没看见，多张嘴多份危险', score: 0 },
        { text: '犹豫要不要带，怕拖后腿', score: 1 },
        { text: '带上，但心里打鼓', score: 2 },
        { text: '带上，安排人照顾，融入队伍', score: 3 }
      ]
    },
    {
      id: 33,
      text: '你发现队友私藏粮食，你？',
      options: [
        { text: '抢过来，各凭本事', score: 0 },
        { text: '装作没看见', score: 1 },
        { text: '私下劝他交出来', score: 2 },
        { text: '召集大家定规矩，公平处理', score: 3 }
      ]
    },
    {
      id: 34,
      text: '逃荒路上手机有信号了，你？',
      options: [
        { text: '先刷朋友圈，看看别人', score: 0 },
        { text: '疯狂给家人打电话报平安', score: 1 },
        { text: '看地图，规划路线', score: 2 },
        { text: '查地图+联系救援+发求救', score: 3 }
      ]
    },
    {
      id: 35,
      text: '你只剩最后一口水，面前有个陌生人渴得快死了，你？',
      options: [
        { text: '自己喝，谁也别想', score: 0 },
        { text: '分一口，但心疼', score: 1 },
        { text: '分给他，救人要紧', score: 2 },
        { text: '分给他，并想办法找新水源', score: 3 }
      ]
    },
    {
      id: 36,
      text: '夜里听到帐篷外有动静，你？',
      options: [
        { text: '蒙头装睡，听天由命', score: 0 },
        { text: '吓到不敢动', score: 1 },
        { text: '叫醒队友一起看', score: 2 },
        { text: '轻手轻脚查看，做好防御', score: 3 }
      ]
    },
    {
      id: 37,
      text: '队伍里的「领袖」下了个错误决定，你？',
      options: [
        { text: '跟着错，不关我事', score: 0 },
        { text: '心里反对，嘴上不说', score: 1 },
        { text: '委婉提出不同意见', score: 2 },
        { text: '据理力争，用事实说服', score: 3 }
      ]
    },
    {
      id: 38,
      text: '你被安排去找食物，你？',
      options: [
        { text: '随便转转，找不到就空手回', score: 0 },
        { text: '捡点野果，先凑合', score: 1 },
        { text: '设陷阱，碰碰运气', score: 2 },
        { text: '找水源附近，设陷阱+辨认野菜', score: 3 }
      ]
    },
    {
      id: 39,
      text: '末日里你的「核心竞争力」是？',
      options: [
        { text: '脸皮厚，能蹭吃蹭喝', score: 0 },
        { text: '会聊天，能安抚情绪', score: 1 },
        { text: '有力气，能干活', score: 2 },
        { text: '有脑子，能统筹全局', score: 3 }
      ]
    },
    {
      id: 40,
      text: '逃荒第 30 天，你最可能的状态是？',
      options: [
        { text: '已经没了，别问了', score: 0 },
        { text: '苟延残喘，勉强活着', score: 1 },
        { text: '稳住了，跟着队伍走', score: 2 },
        { text: '活得好好的，还成了主心骨', score: 3 }
      ]
    }
  ],
  results: [
    {
      type: 's01', min: 0, max: 2,
      title: '活不过第一天',
      en: 'DAY ONE',
      emoji: '☠️',
      desc: '逃荒第一天，你因为把压缩饼干分给了一只松鼠而饿晕。队友含泪把你埋了，碑文写着：「人挺好的」。',
      deep: '重生指南：如果还能重来，记住三件事：水比手机重要、粮食比面子重要、松鼠比你还饿。'
    },
    {
      type: 's02', min: 3, max: 4,
      title: '软萌拖油瓶',
      en: 'BAGGAGE',
      emoji: '🐑',
      desc: '第一天就被卖了三袋米，人还帮人数钱。你活着全靠队友心软，属于队伍里的「战略性负担」。',
      deep: '拖油瓶生存指南：你最大的武器是「无害感」。记住，卖惨要适度，不然队友会先把你卖了换米。'
    },
    {
      type: 's03', min: 5, max: 6,
      title: '氛围组幸存者',
      en: 'MASCOT',
      emoji: '🧸',
      desc: '靠一张可怜脸和几个冷笑话活到第三天。你贡献不了体力，但贡献了情绪价值——全队累的时候靠你续命。',
      deep: '吉祥物彩蛋：你的价值不在体力，在情绪。危急时刻讲个笑话，能救全队的命。但也要学点真本事，笑话不能当饭吃。'
    },
    {
      type: 's04', min: 7, max: 8,
      title: '蹭吃蹭喝小能手',
      en: 'FREELOADER',
      emoji: '🍚',
      desc: '靠「哥哥姐姐分我一口」的绝活活到第五天。你的生存技能是社交，社交，还是社交。',
      deep: '蹭饭提醒：社交红利有期限，等你把队友的存粮蹭完，就该轮到你被蹭了。学个一技之长吧，哪怕只会生火。'
    },
    {
      type: 's05', min: 9, max: 10,
      title: '半吊子求生者',
      en: 'HALF-SKILLED',
      emoji: '🤹',
      desc: '懂一点野外知识，但不多。能认出几种野菜，但不敢吃；能找到水源，但分不清能不能喝。',
      deep: '半吊子警示：半懂不懂最危险——你知道的每一种「常识」都可能是错的。找队友里的大神学两招，比你自己瞎琢磨强。'
    },
    {
      type: 's06', min: 11, max: 12,
      title: '普通路人甲',
      en: 'AVERAGE JOE',
      emoji: '🚶',
      desc: '不拖后腿，也不突出，属于队伍里的「平均生存力」。活到第 15 天，主要靠没作死。',
      deep: '路人甲忠告：在逃荒剧本里，不作死就是最大的生路。继续保持稳健，别学食人花，也别学拖油瓶。'
    },
    {
      type: 's07', min: 13, max: 14,
      title: '机智的生存家',
      en: 'CLEVER',
      emoji: '🦊',
      desc: '脑子转得快，谈判换物资、观察选路线，你是队伍里的「军师型」生存者。',
      deep: '军师提示：智慧是稀缺资源，但别耍小聪明耍到队友头上。队伍散了，再聪明的军师也活不过三天。'
    },
    {
      type: 's08', min: 15, max: 16,
      title: '队内食人花',
      en: 'PREDATOR',
      emoji: '🍖',
      desc: '靠吃队友的存粮活到最后，队友都是你的储备粮。你表面笑嘻嘻，背地里盘算着每一个人的剩余价值。',
      deep: '食人花警告：你的策略很有效，但容易被打。建议学会「雨露均沾」——让每个队友都觉得你是自己人。'
    },
    {
      type: 's09', min: 17, max: 18,
      title: '野外老手',
      en: 'VETERAN',
      emoji: '🎒',
      desc: '扎营、生火、找水样样在行，队友遇到问题第一个找你。你是队伍里的「技术骨干」。',
      deep: '老手提醒：能力强的人容易被依赖成工具人。学会适度「没电」，让队友也成长一下，队伍才走得远。'
    },
    {
      type: 's10', min: 19, max: 20,
      title: '荒野战术师',
      en: 'TACTICIAN',
      emoji: '🗺️',
      desc: '你不仅自己能活，还能带别人活。规划路线、分配物资、处理矛盾，你是逃荒队伍的「大脑」。',
      deep: '战术师忠告：你的计划越完美，越要给意外留空间。逃荒不是剧本杀，意外永远是剧本的一部分。'
    },
    {
      type: 's11', min: 21, max: 22,
      title: '荒野求生王',
      en: 'SURVIVOR',
      emoji: '🏕️',
      desc: '给你一把刀，你能带全队走出荒漠。你是队伍的主心骨，也是最后那个扛起所有人的人。',
      deep: '求生王忠告：能力强是好事，但别扛太多。队伍里总有人想白嫖你的能力，学会适度「没电」。'
    },
    {
      type: 's12', min: 23, max: 24,
      title: '末世天选之人',
      en: 'CHOSEN ONE',
      emoji: '🔥',
      desc: '你不仅能活，还能活得不错——逃荒第 30 天你搭好了营地，种上了菜，还收编了三支队伍。世界末日对你来说，是创业机会。',
      deep: '天选之人（极稀有）：末世对你不是灾难，是降维打击。不过提醒你，别太得意，天选之人往往活不到大结局——因为编剧会给你加戏。'
    }
  ]
}
