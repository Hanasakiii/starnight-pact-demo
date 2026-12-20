// 绯夜王权 · 后宫昆特牌局 + 20位群芳扩充角色池与闺房战利系统
// 独立持久化于 starnight.scarlet.gwent.v1，与主档契约信(st.pool.tickets)和初始8角色等级/好感双向互通，零破坏 Archive.read。
;(() => {
  'use strict'
  const GWENT_KEY = 'starnight.scarlet.gwent.v1'
  const ROW_KEYS = ['melee', 'ranged', 'siege']
  const ROW_META = {
    melee: { name: '近卫排', sub: '贴身肉搏', weather: 'frost', wName: '刺骨寒潮', icon: 'blade' },
    ranged: { name: '魅影排', sub: '远程撩拨', weather: 'fog', wName: '迷情绯雾', icon: 'eye' },
    siege: { name: '秘仪排', sub: '禁术轰击', weather: 'storm', wName: '暗夜星暴', icon: 'star' },
  }

  // 全部 20 位成人向女主定义（1..8 为原班女主昆特化，9..20 为新增 12 位群芳女主）
  const ROSTER = [
    {
      id: 1, title: '月影', name: '紫弦', rank: 'SSR', element: '月', job: '星月弓姬',
      row: 'ranged', base: 8, gold: false, tag: 'snipe',
      abilityName: '弦月穿心', ability: '登场：狙击敌方战力最高的一张非金单位，使其战力 -5（降至0则击溃退场）。',
      leaderName: '弦月齐射', leaderDesc: '主动：使我方「魅影排」本局开启 ×2 号角翻倍。',
      whisper: '「弓弦替你拉满了……赢下这一局，今晚我的紫色肩带由你亲手挑开。」',
      defeatLine: '「连最后一支箭都被你看穿了……过来吧，今晚北塔露台整夜不锁门。」',
    },
    {
      id: 2, title: '碧海', name: '璃歌', rank: 'SSR', element: '水', job: '潮汐祭司',
      row: 'siege', base: 7, gold: false, tag: 'rally',
      abilityName: '潮歌祈福', ability: '登场：驱散所在排负面天象，并使同排所有友方单位战力 +2。',
      leaderName: '潮汐圣咏', leaderDesc: '主动：清除全场负面天象，并使我方全体非金单位 +1 战力。',
      whisper: '「泉水把纱衣都浸湿了……你每赢一局，我就往你怀里再贴近一寸。」',
      defeatLine: '「输给你了……心跳得好快，今晚就在盐泉池边抱紧我到天亮吧。」',
    },
    {
      id: 3, title: '白狐', name: '绯雪', rank: 'SSR', element: '风', job: '九尾灵枪',
      row: 'melee', base: 6, gold: false, tag: 'bond',
      abilityName: '红线同心', ability: '同心羁绊：与同排其他【同心羁绊】姐妹并肩时，彼此基础战力成倍激增（×N）！',
      leaderName: '千樱迷阵', leaderDesc: '主动：从牌库抽取 1 张牌，并使我方「近卫排」全体非金单位 +2。',
      whisper: '「红线系在我腰窝的金铃上……牌桌上赢了我，尾巴尖到耳朵都随你揉。」',
      defeatLine: '「唔……底牌都被你摸光了！坏心眼，今晚狐狸只好乖乖钻进你被窝赔罪啦。」',
    },
    {
      id: 4, title: '赤龙', name: '焰姬', rank: 'UR', element: '火', job: '赤龙女王',
      row: 'melee', base: 11, gold: true, tag: 'dragonfire',
      abilityName: '赤龙天陨', ability: '金身免控 · 登场：向敌方单位最多的一排倾泻龙火，使该排所有非金敌军 -3 战力。',
      leaderName: '赤龙焚城', leaderDesc: '主动：焚毁敌方场上战力最高的 1 张非金单位，并使我方近卫排非金友军 +1。',
      whisper: '「本王亲自替你坐镇牌桌……敢输给外面的女人，今晚回寝宫有你好受的。」',
      defeatLine: '「呵……居然连本王的底牌都能压制？王冠卸给你了，今晚龙榻上随你放肆。」',
    },
    {
      id: 5, title: '绯红', name: '绛雪', rank: 'SR', element: '火', job: '绯焰女帝',
      row: 'siege', base: 5, gold: false, tag: 'fog',
      abilityName: '迷情绯雾', ability: '天象：降下【绯雾】笼罩双方「魅影排」，使全场非金远程单位基础战力压制为 1。',
      whisper: '「红雾漫上来的时候，谁也看不清我们在桌下偷偷牵着的手……」',
      defeatLine: '「火印还没引爆就输给你了……欠你的那支贴身舞，今晚关起门慢慢跳。」',
    },
    {
      id: 6, title: '紫月', name: '瑶光', rank: 'SR', element: '月', job: '月影魔女',
      row: 'siege', base: 5, gold: false, tag: 'storm',
      abilityName: '暗夜星暴', ability: '天象：降下【星暴】笼罩双方「秘仪排」，使全场非金秘仪单位基础战力压制为 1。',
      whisper: '「月镜里照出的可不是牌面……是你刚才偷瞄我裙摆的眼神哦。」',
      defeatLine: '「镜子都碎了……今晚别看星图了，低头看看脸色发烫的我好不好？」',
    },
    {
      id: 7, title: '翡翠', name: '夜莺', rank: 'SR', element: '风', job: '翡翠影刃',
      row: 'melee', base: 5, gold: false, tag: 'bond',
      abilityName: '双刃同心', ability: '同心羁绊：与同排【同心羁绊】姐妹（绯雪/琥珀）同在时，彼此基础战力翻倍！',
      whisper: '「影子已经贴到你膝盖上了……要我潜去对面偷看她的底牌吗？」',
      defeatLine: '「匕首归鞘了……房顶太凉，今晚借你的胸口给我靠一整夜。」',
    },
    {
      id: 8, title: '圣辉', name: '艾琳', rank: 'SR', element: '光', job: '圣光骑士',
      row: 'melee', base: 6, gold: false, tag: 'morale',
      abilityName: '圣誓鼓舞', ability: '光环：在场时使所在排除自身外的所有非金友军 +1 战力。',
      whisper: '「盔甲底下只穿了你送的丝绸衬裙……打赢这场再替我解开好不好？」',
      defeatLine: '「连圣剑都护不住防线了……骑士今晚卸甲投降，任凭团长发落。」',
    },
    // ===== 新增 12 位成人向扩充角色（9..20） =====
    {
      id: 9, title: '魅夜', name: '莉莉丝', rank: 'UR', element: '月', job: '深渊魅魔夜皇',
      row: 'ranged', base: 10, gold: true, tag: 'charm',
      abilityName: '摄魂倒戈', ability: '金身免控 · 登场：魅惑敌方战力最高的一张非金单位（≤9点），直接拉拢至我方同排！',
      leaderName: '魅夜迷香', leaderDesc: '主动：立即从牌库抽 1 张牌，并令双方「魅影排」笼罩【迷情绯雾】。',
      whisper: '「尾巴尖已经缠住你的腰了哦……赢一局亲一下，输一局我可要直接骑上来。」',
      defeatLine: '「唔嗯……居然把魅魔逼到腿软求饶……今晚整座深渊寝宫，本皇亲自侍寝。」',
    },
    {
      id: 10, title: '血月', name: '瑟琳娜', rank: 'UR', element: '火', job: '绯红伯爵夫人',
      row: 'siege', base: 11, gold: true, tag: 'nobleScorch',
      abilityName: '鲜血盛宴', ability: '金身免控 · 登场：直接焚毁敌方场上战力最高的 1 张非金单位（≥6点）！',
      leaderName: '血月赐爵', leaderDesc: '主动：使我方「秘仪排」本局开启 ×2 侍寝号角翻倍！',
      whisper: '「高脚杯里晃着的是红酒，还是你的心跳？把脖子凑过来让本夫人尝一口。」',
      defeatLine: '「酒杯都洒在胸口了……还不快过来替本夫人擦干净？今晚古堡归你做主。」',
    },
    {
      id: 11, title: '堕天', name: '米迦勒', rank: 'UR', element: '光', job: '失乐园炽天使',
      row: 'melee', base: 11, gold: true, tag: 'seraphMedic',
      abilityName: '圣堕恩典', ability: '金身免控 · 登场：从我方弃牌堆复活战力最高的 1 位退场非金伙伴并触发其战吼！',
      leaderName: '失乐园神迹', leaderDesc: '主动：驱散全场所有负面天象，并从弃牌堆唤回 1 位非金伙伴登场。',
      whisper: '「纯白羽翼一碰到你的手掌就烫得发抖……今晚带我一起堕落到底吧。」',
      defeatLine: '「光环掉在枕边了……别管神明了，抱紧我，教教天使什么叫人间欢愉……」',
    },
    {
      id: 12, title: '金蔷薇', name: '薇薇安', rank: 'SSR', element: '光', job: '皇家女仆长',
      row: 'melee', base: 5, gold: false, tag: 'horn',
      abilityName: '贴身侍奉', ability: '号角：登场时开启本排【侍寝号角】，使所在排所有非金友军总战力 ×2 翻倍！',
      whisper: '「热茶、薰香和暖床都备妥了……主人若想先品尝女仆长，随时可以摇铃。」',
      defeatLine: '「裙围都被主人弄乱了……失职的女仆长今晚留下来贴身受罚，绝不推辞。」',
    },
    {
      id: 13, title: '幻纱', name: '莎乐美', rank: 'SSR', element: '火', job: '砂海魅舞娘',
      row: 'ranged', base: 3, gold: false, tag: 'spy',
      abilityName: '迷情潜伏', ability: '间谍：潜入敌方「魅影排」（敌方 +3 点），立即从我方牌库抽取 2 张手牌！',
      whisper: '「我去对面替你跳支迷魂舞套出底牌……赢了之后，腰上的金链由你一颗颗解开。」',
      defeatLine: '「面纱都被你赢走了……跳得浑身香汗淋漓，还不抱我去帐子里歇息？」',
    },
    {
      id: 14, title: '霜华', name: '雪乃', rank: 'SSR', element: '水', job: '冰泉雪巫女',
      row: 'siege', base: 5, gold: false, tag: 'frost',
      abilityName: '刺骨寒潮', ability: '天象：降下【寒潮】冻结双方「近卫排」，使全场非金近卫基础战力压制为 1。',
      whisper: '「雪夜泡在私汤里最舒服了……羽织湿透贴在胸口好凉，替我捂热好不好？」',
      defeatLine: '「冰雪全被你的体温融化了……巫女今晚破戒，陪你泡到天明。」',
    },
    {
      id: 15, title: '冥蝶', name: '椿', rank: 'SSR', element: '月', job: '彼岸大花魁',
      row: 'siege', base: 6, gold: false, tag: 'medic',
      abilityName: '春宵回魂', ability: '医者：登场时从我方弃牌堆任选/唤回 1 位非金伙伴重返战场并触发其技能！',
      whisper: '「烟管里的催情香才燃了一半……枕在姐姐软绵绵的大腿上，看我替你翻盘。」',
      defeatLine: '「发簪散了一枕头……不愧是奴家看中的冤家，今晚红绡帐里不醉不归。」',
    },
    {
      id: 16, title: '怒涛', name: '卡琳娜', rank: 'SSR', element: '风', job: '绯海女船长',
      row: 'melee', base: 7, gold: false, tag: 'muster',
      abilityName: '舰队集结', ability: '集结：登场时自动从牌库拉出最多 2 位风系突袭姐妹（夜莺/琥珀/绯雪）并肩铺场！',
      whisper: '「金币归你，船长室的软床也归你！敢不敢跟老娘赌一把脱衣昆特？」',
      defeatLine: '「哈、居然把女船长赢到只剩贴身束衣……愿赌服输，船长室归你掌舵！」',
    },
    {
      id: 17, title: '夜影', name: '罗莎', rank: 'SR', element: '月', job: '假面女密探',
      row: 'melee', base: 2, gold: false, tag: 'spy',
      abilityName: '暗香窃听', ability: '间谍：潜入敌方「近卫排」（敌方 +2 点），立即从我方牌库抽取 2 张手牌！',
      whisper: '「紧身衣拉链卡在胸口了……等我偷完两张牌回来，帮我拉下来。」',
      defeatLine: '「假面被你摘下来了……既然看光了密探的真容，就只能一辈子把我留在身边了。」',
    },
    {
      id: 18, title: '双生', name: '琥珀', rank: 'SR', element: '风', job: '金铃猫舞娘',
      row: 'melee', base: 5, gold: false, tag: 'bond',
      abilityName: '猫铃同心', ability: '同心羁绊：与同排【同心羁绊】姐妹（夜莺/绯雪）同场时，双方基础战力翻倍！',
      whisper: '「喵呜～脖子上的金铃一晃就响，抱紧一点它就不响啦！」',
      defeatLine: '「肚皮都翻给你摸了喵……今晚就在你怀里蜷着睡，不准赶我下床！」',
    },
    {
      id: 19, title: '星纱', name: '露娜', rank: 'SR', element: '水', job: '幻镜占星师',
      row: 'ranged', base: 5, gold: false, tag: 'clear',
      abilityName: '星辉霁月', ability: '净化：登场时立即驱散全场所有负面天象（寒潮/绯雾/星暴），并使同排非金友军 +1。',
      whisper: '「星盘算出今晚宜侍寝、忌独眠……薄纱底下我可什么都没穿哦。」',
      defeatLine: '「占卜早就告诉我今晚会输给你……命定之人，快掀开星纱进来吧。」',
    },
    {
      id: 20, title: '绯羽', name: '克洛伊', rank: 'SR', element: '火', job: '丝巾怪盗娘',
      row: 'ranged', base: 4, gold: false, tag: 'decoyUnit',
      abilityName: '偷香换影', ability: '诱饵：登场时可将我方同排或场上 1 张非金单位（含敌方塞来的间谍！）收回手牌重用。',
      whisper: '「怪盗今晚不偷宝石，专门来偷你的心……顺便把她塞过来的间谍拐回咱们手里～」',
      defeatLine: '「失手被你抓个正着……手铐给你，今晚怪盗小姐甘愿被你锁在床头。」',
    },
  ].map((h) => ({ ...h, full: h.title + '·' + h.name }))

  // 经典昆特战术秘牌（法术/战术卡）
  const SPECIALS = [
    {
      cid: 'sp_horn1', name: '侍寝金号角', kind: 'horn', rank: 'SSR', artId: 12,
      desc: '选择我方任意一排，开启【×2 号角】使该排所有非金女主战力翻倍！',
    },
    {
      cid: 'sp_horn2', name: '绯夜欢宴令', kind: 'horn', rank: 'SSR', artId: 4,
      desc: '选择我方任意一排，开启【×2 号角】使该排所有非金女主战力翻倍！',
    },
    {
      cid: 'sp_scorch', name: '红莲灼烧', kind: 'scorch', rank: 'UR', artId: 10,
      desc: '立即焚毁全场当前战力最高的所有非金单位（注意别烧到自己养肥的单位）！',
    },
    {
      cid: 'sp_decoy1', name: '留香丝巾', kind: 'decoy', rank: 'SSR', artId: 20,
      desc: '替换并收回我方场上任意 1 张非金单位回手（回收敌方间谍或医者战吼神技）！',
    },
    {
      cid: 'sp_decoy2', name: '替身魅影', kind: 'decoy', rank: 'SR', artId: 17,
      desc: '替换并收回我方场上任意 1 张非金单位回手，白赚卡差与二次战吼！',
    },
    {
      cid: 'sp_clear', name: '破晓晴空', kind: 'clear', rank: 'SR', artId: 19,
      desc: '立即驱散全场三排的所有负面天气灾厄（寒潮/绯雾/星暴）！',
    },
  ]

  // 八幕后宫脱衣王权征伐对手配置（含破防换装 CG 与侍寝赌注）
  const CHAPTERS = [
    {
      stage: 1, bossId: 3, stripArt: 'boudoir3.webp',
      title: '第一幕 · 九尾灵狐的红线赌衣',
      stake: '赌注：褪下巫女外褂 · 红蕾丝金铃贴身侍奉',
      reward: 3, xp: 60,
      intro: '「腰窝的金铃系在红线上……团长赢下一局，狐狸就把外褂褪下来跳给你看哦～」',
      broken: '「呀啊……外褂真的被你赢走了！不许一直盯着人家的红蕾丝胸衣看……下一局狐狸要动真格了！」',
      deck: [3, 7, 18, 8, 12, 1, 2, 19, 5, 6, 'sp_horn1', 'sp_clear'],
      leader: 3,
    },
    {
      stage: 2, bossId: 2, stripArt: 'boudoir2.webp',
      title: '第二幕 · 潮汐祭司的湿身私汤',
      stake: '赌注：珍珠微纱湿透 · 烛光浴池贴身共浴',
      reward: 3, xp: 75,
      intro: '「祭司白纱一沾水就会变得半透明……你若在牌桌上压过我，今夜私汤便随你处置。」',
      broken: '「唔……纱衣湿透贴在胸口好烫……连珍珠系带都松了，团长眼神太犯规了……」',
      deck: [2, 14, 19, 1, 8, 12, 13, 6, 7, 18, 'sp_horn1', 'sp_clear'],
      leader: 2,
    },
    {
      stage: 3, bossId: 1, stripArt: 'boudoir1.webp', giftHero: 17,
      title: '第三幕 · 观星露台的紫纱解扣（首胜赠密探罗莎）',
      stake: '赌注：裸背蕾丝长裙 · 露台月下彻夜缠绵',
      reward: 3, xp: 85,
      intro: '「露台夜风凉，这袭紫纱只靠颈后一枚暗扣挂着……赢了我，便由你亲手解开。」',
      broken: '「嗯哼……后背的缎带滑开了……被你算准卡差逼到这一步，腿都有点站不稳了……」',
      deck: [1, 13, 17, 20, 8, 12, 5, 6, 7, 18, 'sp_decoy1', 'sp_horn1'],
      leader: 1,
    },
    {
      stage: 4, bossId: 5,
      title: '第四幕 · 绯焰女帝的吊带丝袜赌局',
      stake: '赌注：黑丝吊带腿环 · 卸冠贴身热舞',
      reward: 3, xp: 95,
      intro: '「红雾漫上来的时候，本帝的黑丝长腿可就踩到你膝盖上了……接得住我的魅影攻势吗？」',
      broken: '「嘶……吊带袜扣子崩开了一颗……好狠的让局，居然把本帝逼得浑身发烫！」',
      deck: [5, 16, 3, 7, 18, 12, 13, 1, 8, 20, 'sp_horn1', 'sp_horn2'],
      leader: 3,
    },
    {
      stage: 5, bossId: 15, giftHero: 13,
      title: '第五幕 · 彼岸花魁的红绡催情帐（首胜赠舞娘莎乐美）',
      stake: '赌注：滑肩黑纱胸衣 · 红绡帐软腿膝枕',
      reward: 4, xp: 110,
      intro: '「烟管里的催情香才燃了一半……退场的妹妹们都能被奴家唤回来，你撑得住第二轮吗？」',
      broken: '「呼……和服领口滑到胸口了……你这欲擒故纵的骗牌，比催情香还磨人……」',
      deck: [15, 13, 17, 1, 2, 6, 8, 12, 20, 3, 'sp_decoy1', 'sp_scorch', 'sp_horn1'],
      leader: 2,
    },
    {
      stage: 6, bossId: 4,
      title: '第六幕 · 赤龙女王的龙榻锁腕赌约',
      stake: '赌注：卸下王冠披风 · 龙榻黑丝缠腰侍寝',
      reward: 4, xp: 125,
      intro: '「本王的赤龙金身不惧风霜与灼烧！敢上这张赌榻，输了今晚就跪下来替本王褪黑丝。」',
      broken: '「啧……王冠都歪了，龙火把身子烧得滚烫……再敢压本王一头，今晚把你榨干在龙榻上！」',
      deck: [4, 11, 15, 12, 8, 2, 19, 3, 7, 18, 13, 'sp_horn1', 'sp_decoy1'],
      leader: 4,
    },
    {
      stage: 7, bossId: 10,
      title: '第七幕 · 血月夫人的锁骨红酒盛宴',
      stake: '赌注：高开叉红丝绒 · 锁骨红酒亲吻盛宴',
      reward: 4, xp: 140,
      intro: '「敢把战力养得太肥，本夫人的红莲灼烧可会连人带心一口吞掉哦……先喝下这杯交杯酒？」',
      broken: '「啊……红酒洒进乳沟里了……好狡猾的控分，还不快凑过来替本夫人舔干净！」',
      deck: [10, 4, 13, 17, 5, 15, 12, 1, 20, 8, 'sp_scorch', 'sp_decoy1', 'sp_horn1'],
      leader: 10,
    },
    {
      stage: 8, bossId: 9,
      title: '终幕 · 深渊魅魔夜皇的侍寝王座',
      stake: '赌注：魅魔尾巴缠腰 · 整座后宫彻夜侍奉',
      reward: 5, xp: 160,
      intro: '「连你麾下最得意的宠妃都会被本皇魅惑倒戈……赢过我，从今往后二十群芳任你翻牌侍寝！」',
      broken: '「唔嗯……尾巴根都被你攥紧了……卡差落后这么多，魅魔夜皇今晚真要被你按在赌桌上吃掉了吗……」',
      deck: [9, 10, 11, 4, 13, 17, 15, 12, 16, 3, 7, 18, 'sp_scorch', 'sp_decoy1', 'sp_horn1'],
      leader: 9,
    },
  ]

  const TONES = {
    1: '#ddc2ff', 2: '#8be8f4', 3: '#ffbcd0', 4: '#ffa892',
    5: '#ff9c97', 6: '#dabbff', 7: '#94f2cc', 8: '#ffe3a0',
    9: '#e59eff', 10: '#ff758c', 11: '#fff0a8', 12: '#ffd7ba',
    13: '#ffb07c', 14: '#a6f0ff', 15: '#ff8da6', 16: '#ff9f7f',
    17: '#c7a8ff', 18: '#ffd699', 19: '#9ad8ff', 20: '#ff9ec4',
  }

  function heroById(id) {
    return ROSTER.find((h) => h.id === Number(id)) || null
  }
  function specialById(cid) {
    return SPECIALS.find((s) => s.cid === cid) || null
  }

  function freshGwentState() {
    return {
      v: 1,
      // 初始额外赠送 3 位战术特色角色（12 女仆号角、14 雪乃寒潮、18 琥珀同心）让首局昆特牌立即拥有丰富套路！
      owned: [12, 14, 18],
      copies: {},
      xp: {},
      bonds: {},
      draws: 0,
      srStreak: 0,
      noUR: 0,
      cleared: [],
      leader: 1,
      deck: [1, 2, 12, 14, 18, 3, 5, 6, 7, 8, 'sp_horn1', 'sp_scorch', 'sp_decoy1', 'sp_clear'],
    }
  }

  function loadState(storage = globalThis.localStorage) {
    const base = freshGwentState()
    try {
      const raw = storage?.getItem?.(GWENT_KEY)
      if (!raw) return base
      const parsed = JSON.parse(raw)
      if (!parsed || typeof parsed !== 'object') return base
      return {
        ...base,
        owned: Array.isArray(parsed.owned) ? [...new Set([...base.owned, ...parsed.owned.filter((n) => Number.isInteger(n) && n >= 9 && n <= 20)])] : base.owned,
        copies: parsed.copies && typeof parsed.copies === 'object' ? { ...parsed.copies } : {},
        xp: parsed.xp && typeof parsed.xp === 'object' ? { ...parsed.xp } : {},
        bonds: parsed.bonds && typeof parsed.bonds === 'object' ? { ...parsed.bonds } : {},
        draws: Number.isInteger(parsed.draws) && parsed.draws >= 0 ? parsed.draws : 0,
        srStreak: Number.isInteger(parsed.srStreak) && parsed.srStreak >= 0 ? parsed.srStreak : 0,
        noUR: Number.isInteger(parsed.noUR) && parsed.noUR >= 0 ? parsed.noUR : 0,
        cleared: Array.isArray(parsed.cleared) ? [...new Set(parsed.cleared.filter((n) => Number.isInteger(n) && n >= 1 && n <= 8))] : [],
        leader: Number.isInteger(parsed.leader) ? parsed.leader : 1,
        deck: Array.isArray(parsed.deck) ? parsed.deck : base.deck,
      }
    } catch {
      return base
    }
  }

  function saveState(gs, storage = globalThis.localStorage) {
    try {
      storage?.setItem?.(GWENT_KEY, JSON.stringify(gs))
    } catch {}
  }

  function allOwnedIds(st, gs) {
    const mainOwned = Array.isArray(st?.pool?.owned) ? st.pool.owned : [1, 2]
    return [...new Set([...mainOwned, ...(gs?.owned || [])])].sort((a, b) => a - b)
  }

  function heroLevel(st, gs, id) {
    if (id <= 8) {
      const xp = (st?.xp?.[id] || 0) + 30 * (st?.pool?.copies?.[id] || 0)
      return 1 + Math.floor(xp / 100)
    }
    const xp = (gs?.xp?.[id] || 0) + 30 * (gs?.copies?.[id] || 0)
    return 1 + Math.floor(xp / 100)
  }

  function heroBond(st, gs, id) {
    return id <= 8 ? st?.bonds?.[id] || 0 : gs?.bonds?.[id] || 0
  }

  function addHeroReward(st, gs, id, addXp, addBond) {
    if (id <= 8) {
      if (st?.xp) st.xp[id] = (st.xp[id] || 0) + addXp
      if (st?.bonds) st.bonds[id] = (st.bonds[id] || 0) + addBond
    } else {
      gs.xp[id] = (gs.xp[id] || 0) + addXp
      gs.bonds[id] = (gs.bonds[id] || 0) + addBond
    }
  }

  // 扩充 20 人群芳召唤（消耗主档 st.pool.tickets 契约信，10连必SSR/UR，20抽必UR）
  function summonExpanded(st, gs, count, rng = Math.random, trial = false) {
    if (!Number.isInteger(count) || count < 1) return []
    if (!trial && (st.pool.tickets || 0) < count) return []
    const poolUR = [4, 9, 10, 11]
    const poolSSR = [1, 2, 3, 12, 13, 14, 15, 16]
    const poolSR = [5, 6, 7, 8, 17, 18, 19, 20]
    const results = []
    for (let i = 0; i < count; i++) {
      let rank = 'SR'
      const noUR = trial ? i % 20 : gs.noUR
      const srStreak = trial ? i % 10 : gs.srStreak
      const r = rng() * 100
      if (noUR >= 19 || r < 6) rank = 'UR'
      else if (srStreak >= 9 || r < 38) rank = 'SSR'
      const bucket = rank === 'UR' ? poolUR : rank === 'SSR' ? poolSSR : poolSR
      // 优先给予未拥有的同稀有度新女主，提升收集爽感！
      const ownedNow = allOwnedIds(st, gs)
      const unowned = bucket.filter((id) => !ownedNow.includes(id))
      const pickPool = unowned.length && rng() < 0.72 ? unowned : bucket
      const id = pickPool[Math.floor(rng() * pickPool.length)]
      const isNew = !ownedNow.includes(id)
      if (!trial) {
        st.pool.tickets--
        gs.draws++
        gs.noUR = rank === 'UR' ? 0 : gs.noUR + 1
        gs.srStreak = rank === 'SR' ? gs.srStreak + 1 : 0
        if (id <= 8) {
          if (!st.pool.owned.includes(id)) st.pool.owned.push(id)
          else {
            gs.copies[id] = (gs.copies[id] || 0) + 1
            addHeroReward(st, gs, id, 30, 1)
          }
        } else {
          if (!gs.owned.includes(id)) gs.owned.push(id)
          else {
            gs.copies[id] = (gs.copies[id] || 0) + 1
            addHeroReward(st, gs, id, 30, 1)
          }
        }
      }
      results.push({ hero: heroById(id), isNew })
    }
    return results
  }

  // 构建合法昆特牌库（至少 10 张，最多 20 张；自动过滤未拥有角色并补齐保底卡）
  function normalizeDeck(st, gs) {
    const owned = new Set(allOwnedIds(st, gs))
    const validSpecials = new Set(SPECIALS.map((s) => s.cid))
    const seen = new Set()
    const clean = []
    for (const item of gs.deck || []) {
      if (seen.has(item)) continue
      if (typeof item === 'number' && owned.has(item)) {
        seen.add(item)
        clean.push(item)
      } else if (typeof item === 'string' && validSpecials.has(item)) {
        seen.add(item)
        clean.push(item)
      }
    }
    // 若不足 12 张，自动从已拥有高稀有度角色和秘牌补足
    const candidates = [
      ...[...owned].sort((a, b) => (heroById(b)?.base || 0) - (heroById(a)?.base || 0)),
      'sp_horn1', 'sp_scorch', 'sp_decoy1', 'sp_clear',
    ]
    for (const c of candidates) {
      if (clean.length >= 12) break
      if (!seen.has(c)) {
        seen.add(c)
        clean.push(c)
      }
    }
    gs.deck = clean.slice(0, 20)
    const leaders = [4, 9, 10, 11, 1, 2, 3].filter((id) => owned.has(id))
    if (!leaders.includes(gs.leader)) gs.leader = leaders[0] || 1
    return gs.deck
  }

  function buildPresetDeck(st, gs, style) {
    const owned = new Set(allOwnedIds(st, gs))
    const has = (id) => owned.has(id)
    let want = []
    if (style === 'spy') {
      want = [9, 13, 17, 15, 20, 10, 4, 1, 2, 12, 'sp_decoy1', 'sp_decoy2', 'sp_scorch', 'sp_horn1']
    } else if (style === 'bond') {
      want = [11, 16, 3, 7, 18, 12, 8, 4, 1, 19, 'sp_horn1', 'sp_horn2', 'sp_clear']
    } else {
      want = [4, 10, 11, 9, 1, 2, 3, 12, 15, 16, 13, 14, 8, 'sp_horn1', 'sp_scorch', 'sp_decoy1']
    }
    const picked = want.filter((x) => typeof x === 'string' || has(x))
    for (const id of [...owned].sort((a, b) => (heroById(b)?.base || 0) - (heroById(a)?.base || 0))) {
      if (picked.length >= 14) break
      if (!picked.includes(id)) picked.push(id)
    }
    for (const sp of ['sp_horn1', 'sp_scorch', 'sp_decoy1', 'sp_clear']) {
      if (picked.length >= 14) break
      if (!picked.includes(sp)) picked.push(sp)
    }
    gs.deck = picked.slice(0, 18)
    const prefLeaders = style === 'spy' ? [9, 10, 4, 1] : style === 'bond' ? [11, 3, 4, 1] : [4, 10, 11, 9, 1]
    gs.leader = prefLeaders.find(has) || 1
    return gs.deck
  }

  // 将牌编码转为战局卡牌实例
  let uidSeed = 1
  function instantiateCard(entry, levelBonus = 0) {
    if (typeof entry === 'string') {
      const sp = specialById(entry)
      return {
        uid: 'c' + uidSeed++,
        isSpecial: true,
        cid: sp.cid,
        name: sp.name,
        kind: sp.kind,
        rank: sp.rank,
        artId: sp.artId,
        desc: sp.desc,
      }
    }
    const h = heroById(entry)
    return {
      uid: 'c' + uidSeed++,
      isSpecial: false,
      heroId: h.id,
      name: h.name,
      full: h.full,
      rank: h.rank,
      element: h.element,
      row: h.row,
      base: h.base + levelBonus,
      gold: h.gold,
      tag: h.tag,
      abilityName: h.abilityName,
      desc: h.ability,
      delta: 0, // 战吼加减值（不被天气重置，但不影响金卡）
    }
  }

  function shuffle(arr, rng = Math.random) {
    const a = [...arr]
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1))
      ;[a[i], a[j]] = [a[j], a[i]]
    }
    return a
  }

  // 经典巫师3昆特牌严格计分顺序：
  // 金卡恒定 = base；非金卡 = ((受天气则为1，否则base) * 同心羁绊倍数 + 同排士气鼓舞 + 自身delta) -> 最低为1 -> 若本排有号角则 ×2！
  function unitPower(unit, rowUnits, rowKey, weather, hornActive) {
    if (unit.gold) return unit.base
    const wKey = ROW_META[rowKey].weather
    const weathered = !!weather[wKey]
    let p = weathered ? 1 : unit.base
    if (unit.tag === 'bond') {
      const count = rowUnits.filter((u) => !u.gold && u.tag === 'bond').length
      if (count > 1) p *= count
    }
    const moraleCount = rowUnits.filter((u) => u.uid !== unit.uid && !u.gold && u.tag === 'morale').length
    p += moraleCount + (unit.delta || 0)
    p = Math.max(1, p)
    if (hornActive) p *= 2
    return p
  }

  function scoreSide(side, weather) {
    const rows = { melee: 0, ranged: 0, siege: 0 }
    let total = 0
    for (const r of ROW_KEYS) {
      const list = side.rows[r]
      const hasHorn = side.horns[r] || list.some((u) => !u.gold && u.tag === 'horn')
      let sum = 0
      for (const u of list) {
        u.current = unitPower(u, list, r, weather, hasHorn && u.tag !== 'horn' ? true : side.horns[r])
        // 注：若号角来自女仆长薇薇安(tag==='horn')，除她自身外同排翻倍；若来自战术金号角(side.horns[r])则全排非金翻倍！
        sum += u.current
      }
      rows[r] = sum
      total += sum
    }
    side.rowScores = rows
    side.total = total
    return total
  }

  function recalc(m) {
    scoreSide(m.player, m.weather)
    scoreSide(m.enemy, m.weather)
  }

  function createMatch({ playerDeck, playerLeader, chapter, levelFn, rng = Math.random }) {
    const pCards = shuffle(
      playerDeck.map((e) => {
        const bonus = typeof e === 'number' ? Math.min(3, Math.floor((levelFn(e) - 1) / 2)) : 0
        return instantiateCard(e, bonus)
      }),
      rng,
    )
    const eBonus = Math.floor((chapter.stage - 1) / 3)
    const eCards = shuffle(
      chapter.deck.map((e) => instantiateCard(e, typeof e === 'number' ? eBonus : 0)),
      rng,
    )
    const match = {
      chapter,
      boss: heroById(chapter.bossId),
      round: 1,
      turn: 'player',
      phase: 'mulligan', // 'mulligan' -> 'play' -> 'roundEnd' -> 'matchEnd'
      mulligansLeft: 2,
      winner: null,
      roundHistory: [],
      log: ['牌局就绪：开局可点击手牌调度最多 2 张，或直接点击「锁定手牌」开战。'],
      weather: { frost: false, fog: false, storm: false },
      pendingPrompt: null, // { type: 'horn' | 'decoy' | 'medic', card }
      bossMood: 'intro', // 'intro' | 'broken' | 'defeated' | 'smug'
      bossQuote: chapter.intro,
      rng,
      player: {
        leader: heroById(playerLeader) || heroById(1),
        leaderUsed: false,
        lives: 2,
        passed: false,
        hand: pCards.slice(0, 10),
        deck: pCards.slice(10),
        grave: [],
        rows: { melee: [], ranged: [], siege: [] },
        horns: { melee: false, ranged: false, siege: false },
        rowScores: { melee: 0, ranged: 0, siege: 0 },
        total: 0,
      },
      enemy: {
        leader: heroById(chapter.leader) || heroById(chapter.bossId),
        leaderUsed: false,
        lives: 2,
        passed: false,
        hand: eCards.slice(0, 10),
        deck: eCards.slice(10),
        grave: [],
        rows: { melee: [], ranged: [], siege: [] },
        horns: { melee: false, ranged: false, siege: false },
        rowScores: { melee: 0, ranged: 0, siege: 0 },
        total: 0,
      },
    }
    recalc(match)
    return match
  }

  function mulliganSwap(m, uid) {
    if (m.phase !== 'mulligan' || m.mulligansLeft <= 0 || !m.player.deck.length) return false
    const idx = m.player.hand.findIndex((c) => c.uid === uid)
    if (idx < 0) return false
    const old = m.player.hand[idx]
    const drawn = m.player.deck.shift()
    m.player.hand[idx] = drawn
    const insertAt = Math.floor(m.rng() * (m.player.deck.length + 1))
    m.player.deck.splice(insertAt, 0, old)
    m.mulligansLeft--
    m.log.unshift(`调度换牌：换出「${old.name}」，摸入「${drawn.name}」`)
    if (m.mulligansLeft <= 0) m.phase = 'play'
    return true
  }

  function finishMulligan(m) {
    if (m.phase === 'mulligan') m.phase = 'play'
  }

  function drawCards(side, n) {
    const drawn = []
    for (let i = 0; i < n && side.deck.length > 0; i++) {
      const c = side.deck.shift()
      side.hand.push(c)
      drawn.push(c)
    }
    return drawn
  }

  function destroyUnit(side, rowKey, uid) {
    const idx = side.rows[rowKey].findIndex((u) => u.uid === uid)
    if (idx < 0) return null
    const [removed] = side.rows[rowKey].splice(idx, 1)
    removed.delta = 0
    side.grave.push(removed)
    return removed
  }

  function scorchHighest(m, enemyOnlyForActor = null) {
    recalc(m)
    let maxP = 0
    const sides = enemyOnlyForActor ? [enemyOnlyForActor] : [m.player, m.enemy]
    for (const s of sides) {
      for (const r of ROW_KEYS) {
        for (const u of s.rows[r]) {
          if (!u.gold && u.current > maxP) maxP = u.current
        }
      }
    }
    if (maxP <= 0 || (enemyOnlyForActor && maxP < 6)) return []
    const burned = []
    for (const s of sides) {
      for (const r of ROW_KEYS) {
        const targets = s.rows[r].filter((u) => !u.gold && u.current === maxP)
        for (const t of targets) {
          destroyUnit(s, r, t.uid)
          burned.push(t.name)
          if (enemyOnlyForActor) {
            recalc(m)
            return burned
          }
        }
      }
    }
    recalc(m)
    return burned
  }

  function resolveUnitBattlecry(m, whoKey, card, targetOption = null) {
    const actor = m[whoKey]
    const opp = m[whoKey === 'player' ? 'enemy' : 'player']
    const label = whoKey === 'player' ? '我方' : m.boss.name
    switch (card.tag) {
      case 'frost':
        m.weather.frost = true
        m.log.unshift(`${label}「${card.name}」唤来【刺骨寒潮】，双方近卫排冻结！`)
        break
      case 'fog':
        m.weather.fog = true
        m.log.unshift(`${label}「${card.name}」降下【迷情绯雾】，双方魅影排视线受阻！`)
        break
      case 'storm':
        m.weather.storm = true
        m.log.unshift(`${label}「${card.name}」引动【暗夜星暴】，双方秘仪排压制！`)
        break
      case 'clear':
        m.weather = { frost: false, fog: false, storm: false }
        for (const u of actor.rows[card.row]) if (u.uid !== card.uid && !u.gold) u.delta = (u.delta || 0) + 1
        m.log.unshift(`${label}「${card.name}」驱散全场阴霾，同排友军战力 +1！`)
        break
      case 'rally': {
        const wKey = ROW_META[card.row].weather
        m.weather[wKey] = false
        for (const u of actor.rows[card.row]) if (u.uid !== card.uid && !u.gold) u.delta = (u.delta || 0) + 2
        m.log.unshift(`${label}「${card.name}」唱响潮歌，同排友军全体 +2！`)
        break
      }
      case 'snipe': {
        recalc(m)
        let best = null
        for (const r of ROW_KEYS) {
          for (const u of opp.rows[r]) {
            if (!u.gold && (!best || u.current > best.u.current)) best = { r, u }
          }
        }
        if (best) {
          best.u.delta = (best.u.delta || 0) - 5
          recalc(m)
          if (best.u.base + best.u.delta <= 0) {
            destroyUnit(opp, best.r, best.u.uid)
            m.log.unshift(`${label}「${card.name}」弦月穿心，直接射落「${best.u.name}」！`)
          } else {
            m.log.unshift(`${label}「${card.name}」精准狙击，重创「${best.u.name}」(-5)！`)
          }
        }
        break
      }
      case 'dragonfire': {
        let bestRow = 'melee', maxCount = -1
        for (const r of ROW_KEYS) {
          const cnt = opp.rows[r].filter((u) => !u.gold).length
          if (cnt > maxCount) {
            maxCount = cnt
            bestRow = r
          }
        }
        if (maxCount > 0) {
          for (const u of opp.rows[bestRow]) if (!u.gold) u.delta = (u.delta || 0) - 3
          m.log.unshift(`${label}「UR 焰姬」降下赤龙天陨，焚烧敌方${ROW_META[bestRow].name}全体 (-3)！`)
        }
        break
      }
      case 'nobleScorch': {
        const burned = scorchHighest(m, opp)
        if (burned.length) m.log.unshift(`${label}「UR 瑟琳娜」开启鲜血盛宴，焚毁敌方最强「${burned.join('、')}」！`)
        break
      }
      case 'charm': {
        recalc(m)
        let target = null
        for (const r of ROW_KEYS) {
          for (const u of opp.rows[r]) {
            if (!u.gold && u.current <= 9 && (!target || u.current > target.u.current)) target = { r, u }
          }
        }
        if (target) {
          const idx = opp.rows[target.r].findIndex((u) => u.uid === target.u.uid)
          if (idx >= 0) {
            const [stolen] = opp.rows[target.r].splice(idx, 1)
            actor.rows[stolen.row].push(stolen)
            m.log.unshift(`${label}「UR 莉莉丝」摄魂魅惑，将敌方「${stolen.name}」勾引倒戈至麾下！`)
          }
        }
        break
      }
      case 'muster': {
        const mustered = []
        for (let i = actor.deck.length - 1; i >= 0 && mustered.length < 2; i--) {
          const c = actor.deck[i]
          if (!c.isSpecial && !c.gold && (c.element === '风' || c.tag === 'bond') && c.tag !== 'spy') {
            actor.deck.splice(i, 1)
            actor.rows[c.row].push(c)
            mustered.push(c.name)
          }
        }
        if (mustered.length) m.log.unshift(`${label}「${card.name}」吹响集结哨，拉出「${mustered.join('、')}」并肩铺场！`)
        break
      }
      case 'medic':
      case 'seraphMedic': {
        const candidates = actor.grave.filter((u) => !u.isSpecial && !u.gold)
        if (candidates.length) {
          let chosen = targetOption ? candidates.find((u) => u.uid === targetOption) : null
          if (!chosen) {
            const scoreRev = (u) => (u.tag === 'spy' && m.round < 3 ? 20 : u.base)
            chosen = [...candidates].sort((a, b) => scoreRev(b) - scoreRev(a))[0]
          }
          const gIdx = actor.grave.findIndex((u) => u.uid === chosen.uid)
          if (gIdx >= 0) {
            actor.grave.splice(gIdx, 1)
            chosen.delta = 0
            if (chosen.tag === 'spy') {
              opp.rows[chosen.row].push(chosen)
              const got = drawCards(actor, 2)
              m.log.unshift(`${label}「${card.name}」复活间谍「${chosen.name}」，再抽 ${got.length} 张手牌！`)
            } else {
              actor.rows[chosen.row].push(chosen)
              m.log.unshift(`${label}「${card.name}」从弃牌堆唤回「${chosen.name}」重返战场！`)
              if (chosen.tag !== 'medic' && chosen.tag !== 'seraphMedic' && chosen.tag !== 'decoyUnit') {
                resolveUnitBattlecry(m, whoKey, chosen)
              }
            }
          }
        }
        break
      }
      case 'decoyUnit': {
        if (targetOption) {
          for (const r of ROW_KEYS) {
            const idx = actor.rows[r].findIndex((u) => u.uid === targetOption && u.uid !== card.uid && !u.gold)
            if (idx >= 0) {
              const [bounced] = actor.rows[r].splice(idx, 1)
              bounced.delta = 0
              actor.hand.push(bounced)
              m.log.unshift(`${label}「${card.name}」偷香换影，将场上「${bounced.name}」收回手牌！`)
              break
            }
          }
        }
        break
      }
      case 'horn':
        m.log.unshift(`${label}「${card.name}」贴身侍奉，使本排友军战力 ×2 翻倍！`)
        break
      default:
        break
    }
  }

  function advanceTurn(m, justActedKey) {
    recalc(m)
    const otherKey = justActedKey === 'player' ? 'enemy' : 'player'
    if (m.player.passed && m.enemy.passed) {
      settleRound(m)
      return
    }
    // 若某方手牌打光且领袖技已用，下次轮到他时若无牌可出则自动让局
    const other = m[otherKey]
    if (other.passed) {
      const self = m[justActedKey]
      if (self.hand.length === 0 && self.leaderUsed) {
        self.passed = true
        m.log.unshift(`${justActedKey === 'player' ? '我方' : m.boss.name}手牌耗尽，自动让局。`)
        settleRound(m)
        return
      }
      m.turn = justActedKey
      return
    }
    if (other.hand.length === 0 && other.leaderUsed) {
      other.passed = true
      m.log.unshift(`${otherKey === 'player' ? '我方' : m.boss.name}手牌耗尽，自动让局。`)
      if (m[justActedKey].passed) {
        settleRound(m)
        return
      }
      m.turn = justActedKey
      return
    }
    m.turn = otherKey
  }

  function playCard(m, whoKey, uid, targetOption = null) {
    if (m.phase === 'mulligan' && whoKey === 'player') finishMulligan(m)
    if (m.phase !== 'play' || m.turn !== whoKey) return { ok: false, reason: '当前非出牌时机' }
    const actor = m[whoKey]
    const opp = m[whoKey === 'player' ? 'enemy' : 'player']
    const idx = actor.hand.findIndex((c) => c.uid === uid)
    if (idx < 0) return { ok: false, reason: '未找到该手牌' }
    const card = actor.hand[idx]
    const label = whoKey === 'player' ? '我方' : m.boss.name

    // 检查是否需要交互选目标（玩家使用号角秘牌、诱饵秘牌、克洛伊、医者且存在多个候选）
    if (whoKey === 'player' && !targetOption) {
      if (card.isSpecial && card.kind === 'horn') {
        const avail = ROW_KEYS.filter((r) => !actor.horns[r])
        if (avail.length > 1) {
          m.pendingPrompt = { type: 'horn', uid: card.uid, options: avail }
          return { ok: true, pending: 'horn' }
        }
        targetOption = avail[0] || 'melee'
      } else if (card.isSpecial && card.kind === 'decoy') {
        const units = ROW_KEYS.flatMap((r) => actor.rows[r].filter((u) => !u.gold))
        if (!units.length) return { ok: false, reason: '我方场上没有可收回的非金单位' }
        if (units.length > 1) {
          m.pendingPrompt = { type: 'decoy', uid: card.uid, options: units.map((u) => u.uid) }
          return { ok: true, pending: 'decoy' }
        }
        targetOption = units[0].uid
      } else if (!card.isSpecial && card.tag === 'decoyUnit') {
        const units = ROW_KEYS.flatMap((r) => actor.rows[r].filter((u) => !u.gold))
        if (units.length >= 1) {
          m.pendingPrompt = { type: 'decoyUnit', uid: card.uid, options: units.map((u) => u.uid) }
          return { ok: true, pending: 'decoyUnit' }
        }
      } else if (!card.isSpecial && (card.tag === 'medic' || card.tag === 'seraphMedic')) {
        const revivable = actor.grave.filter((u) => !u.isSpecial && !u.gold)
        if (revivable.length > 1) {
          m.pendingPrompt = { type: 'medic', uid: card.uid, options: revivable.map((u) => u.uid) }
          return { ok: true, pending: 'medic' }
        }
      }
    }

    m.pendingPrompt = null
    actor.hand.splice(idx, 1)

    if (card.isSpecial) {
      if (card.kind === 'horn') {
        const row = ROW_KEYS.includes(targetOption) ? targetOption : 'melee'
        actor.horns[row] = true
        m.log.unshift(`${label}吹响「${card.name}」，${ROW_META[row].name}战力 ×2 翻倍！`)
      } else if (card.kind === 'scorch') {
        const burned = scorchHighest(m, null)
        m.log.unshift(
          burned.length
            ? `${label}打出「${card.name}」，烈焰焚毁全场最高战力「${burned.join('、')}」！`
            : `${label}打出「${card.name}」，场上无可焚毁的非金单位。`,
        )
      } else if (card.kind === 'decoy') {
        let bounced = null
        for (const r of ROW_KEYS) {
          const uIdx = actor.rows[r].findIndex((u) => u.uid === targetOption && !u.gold)
          if (uIdx >= 0) {
            ;[bounced] = actor.rows[r].splice(uIdx, 1)
            bounced.delta = 0
            actor.hand.push(bounced)
            break
          }
        }
        m.log.unshift(bounced ? `${label}抛出「${card.name}」，巧妙收回「${bounced.name}」！` : `${label}使用了「${card.name}」。`)
      } else if (card.kind === 'clear') {
        m.weather = { frost: false, fog: false, storm: false }
        m.log.unshift(`${label}施展「${card.name}」，全场寒潮绯雾一扫而空！`)
      }
      actor.grave.push(card)
    } else if (card.tag === 'spy') {
      opp.rows[card.row].push(card)
      const got = drawCards(actor, 2)
      m.log.unshift(`${label}派出间谍「${card.name}」潜入敌营 (+${card.base})，立刻连抽 ${got.length} 张牌！`)
    } else {
      actor.rows[card.row].push(card)
      m.log.unshift(`${label}部署「${card.full}」至${ROW_META[card.row].name}。`)
      resolveUnitBattlecry(m, whoKey, card, targetOption)
    }

    advanceTurn(m, whoKey)
    return { ok: true }
  }

  function useLeader(m, whoKey) {
    if (m.phase === 'mulligan' && whoKey === 'player') finishMulligan(m)
    if (m.phase !== 'play' || m.turn !== whoKey) return false
    const actor = m[whoKey]
    const opp = m[whoKey === 'player' ? 'enemy' : 'player']
    if (actor.leaderUsed) return false
    actor.leaderUsed = true
    const lid = actor.leader.id
    const label = whoKey === 'player' ? '我方女皇' : '敌方统帅'
    if (lid === 4) {
      scorchHighest(m, opp)
      for (const u of actor.rows.melee) if (!u.gold) u.delta = (u.delta || 0) + 1
      m.log.unshift(`${label}「焰姬」发动【赤龙焚城】，焚毁敌军主力并振奋近卫！`)
    } else if (lid === 9) {
      drawCards(actor, 1)
      m.weather.fog = true
      m.log.unshift(`${label}「莉莉丝」发动【魅夜迷香】，摸 1 张牌并降下绯雾！`)
    } else if (lid === 10) {
      actor.horns.siege = true
      m.log.unshift(`${label}「瑟琳娜」发动【血月赐爵】，秘仪排开启 ×2 号角！`)
    } else if (lid === 11) {
      m.weather = { frost: false, fog: false, storm: false }
      const rev = actor.grave.filter((u) => !u.isSpecial && !u.gold).sort((a, b) => b.base - a.base)[0]
      if (rev) {
        actor.grave.splice(actor.grave.indexOf(rev), 1)
        rev.delta = 0
        actor.rows[rev.row].push(rev)
      }
      m.log.unshift(`${label}「米迦勒」发动【失乐园神迹】，净化天象${rev ? '并唤回「' + rev.name + '」' : ''}！`)
    } else if (lid === 2) {
      m.weather = { frost: false, fog: false, storm: false }
      for (const r of ROW_KEYS) for (const u of actor.rows[r]) if (!u.gold) u.delta = (u.delta || 0) + 1
      m.log.unshift(`${label}「璃歌」发动【潮汐圣咏】，驱散天象并鼓舞全军 (+1)！`)
    } else if (lid === 3) {
      drawCards(actor, 1)
      for (const u of actor.rows.melee) if (!u.gold) u.delta = (u.delta || 0) + 2
      m.log.unshift(`${label}「绯雪」发动【千樱迷阵】，摸 1 张牌并强化近卫 (+2)！`)
    } else {
      actor.horns.ranged = true
      m.log.unshift(`${label}「${actor.leader.name}」发动【弦月齐射】，魅影排开启 ×2 号角！`)
    }
    advanceTurn(m, whoKey)
    return true
  }

  function passTurn(m, whoKey) {
    if (m.phase === 'mulligan' && whoKey === 'player') finishMulligan(m)
    if (m.phase !== 'play' || m.turn !== whoKey) return false
    m.pendingPrompt = null
    m[whoKey].passed = true
    m.log.unshift(`${whoKey === 'player' ? '我方' : m.boss.name}选择【让局 (Pass)】，锁定本局战力 ${m[whoKey].total}。`)
    advanceTurn(m, whoKey)
    return true
  }

  function settleRound(m) {
    recalc(m)
    const pScore = m.player.total
    const eScore = m.enemy.total
    let roundWinner = 'draw'
    if (pScore > eScore) {
      roundWinner = 'player'
      m.enemy.lives--
    } else if (eScore > pScore) {
      roundWinner = 'enemy'
      m.player.lives--
    } else {
      m.player.lives--
      m.enemy.lives--
    }
    m.roundHistory.push({ round: m.round, player: pScore, enemy: eScore, winner: roundWinner })

    if (m.enemy.lives <= 0 || m.player.lives <= 0) {
      m.phase = 'matchEnd'
      if (m.enemy.lives <= 0 && m.player.lives > 0) {
        m.winner = 'player'
        m.bossMood = 'defeated'
        m.bossQuote = m.boss.defeatLine
        m.log.unshift(`王权凯旋！以 ${pScore} : ${eScore} 拿下决胜局，${m.boss.full}微醺臣服！`)
      } else if (m.player.lives <= 0 && m.enemy.lives > 0) {
        m.winner = 'enemy'
        m.bossMood = 'smug'
        m.bossQuote = m.boss.whisper
        m.log.unshift(`惜败牌桌（${pScore} : ${eScore}）……调整牌组或巧用让局骗牌再来一战！`)
      } else {
        // 双方同归于尽时，总分高或玩家胜出（成人向爽感保底：平局决胜判玩家险胜！）
        m.winner = pScore >= eScore ? 'player' : 'enemy'
        m.bossMood = m.winner === 'player' ? 'defeated' : 'smug'
        m.bossQuote = m.winner === 'player' ? m.boss.defeatLine : m.boss.whisper
        m.log.unshift(`双玉俱碎决胜（${pScore} : ${eScore}）！`)
      }
      return
    }

    // 对手失去第一颗红宝石时触发「微醺衣乱破防」演出！
    if (m.enemy.lives === 1 && roundWinner === 'player') {
      m.bossMood = 'broken'
      m.bossQuote = m.chapter.broken
    }

    m.phase = 'roundEnd'
    m.nextStarter = roundWinner === 'enemy' ? 'enemy' : 'player'
  }

  function startNextRound(m) {
    if (m.phase !== 'roundEnd') return false
    for (const side of [m.player, m.enemy]) {
      for (const r of ROW_KEYS) {
        while (side.rows[r].length) {
          const u = side.rows[r].pop()
          u.delta = 0
          side.grave.push(u)
        }
        side.horns[r] = false
      }
      side.passed = false
      drawCards(side, 1) // 每新开一局双方各补 1 张牌，严格保留昆特卡差战略！
    }
    m.weather = { frost: false, fog: false, storm: false }
    m.round++
    m.phase = 'play'
    m.turn = m.nextStarter || 'player'
    recalc(m)
    m.log.unshift(`—— 第 ${m.round} 局开始（双方各摸 1 张牌） ——`)
    return true
  }

  // 昆特战术 AI：懂得第一局打间谍/回收间谍、领先时干脆让局(Dry Pass)、落后太多及时止损让局保卡差！
  function aiChoose(m) {
    if (m.phase !== 'play' || m.turn !== 'enemy') return { action: 'none' }
    recalc(m)
    const ai = m.enemy
    const pl = m.player
    const diff = ai.total - pl.total // >0 表示 AI 领先
    const mustWin = ai.lives === 1

    // 1. 玩家已让局：若 AI 已经领先（或无力追赶且非生死局），立刻让局省牌！
    if (pl.passed) {
      if (diff > 0) return { action: 'pass' }
      if (diff === 0 && ai.lives > pl.lives) return { action: 'pass' }
      if (!mustWin && -diff > 18 && ai.hand.length <= 4) return { action: 'pass' }
    }

    // 2. 第一/二局非生死局：若 AI 已大幅领先 16+ 点，或落后超过 20 点且手牌偏少，果断让局赚卡差！
    if (!mustWin && !pl.passed) {
      if (ai.lives === 2 && pl.lives === 1 && ai.roundScoresGiven === undefined && m.round === 2 && ai.total === 0 && pl.total > 0 && ai.hand.length <= pl.hand.length) {
        return { action: 'pass' }
      }
      if (diff >= 17 && ai.hand.length <= pl.hand.length) return { action: 'pass' }
      if (-diff >= 21 && ai.hand.length <= pl.hand.length + 1) return { action: 'pass' }
    }

    if (!ai.hand.length) {
      if (!ai.leaderUsed && (diff <= 0 || mustWin)) return { action: 'leader' }
      return { action: 'pass' }
    }

    // 3. 优先回收玩家塞到 AI 场上的间谍牌（诱饵神操作）
    const spyOnAiBoard = ROW_KEYS.flatMap((r) => ai.rows[r]).find((u) => !u.gold && u.tag === 'spy')
    if (spyOnAiBoard && !pl.passed) {
      const decoyCard = ai.hand.find((c) => (c.isSpecial && c.kind === 'decoy') || (!c.isSpecial && c.tag === 'decoyUnit'))
      if (decoyCard) return { action: 'play', uid: decoyCard.uid, target: spyOnAiBoard.uid }
    }

    // 4. 第一/二局且玩家未让局时，优先打出间谍牌过牌赚卡差！
    if (!pl.passed && (m.round === 1 || !mustWin || diff > 5)) {
      const spy = ai.hand.find((c) => !c.isSpecial && c.tag === 'spy')
      if (spy) return { action: 'play', uid: spy.uid }
    }

    // 5. 若全场最高非金战力在玩家方且 >= 10，果断打出红莲灼烧或瑟琳娜！
    let maxPlayerNonGold = 0, maxAiNonGold = 0
    for (const r of ROW_KEYS) {
      for (const u of pl.rows[r]) if (!u.gold && u.current > maxPlayerNonGold) maxPlayerNonGold = u.current
      for (const u of ai.rows[r]) if (!u.gold && u.current > maxAiNonGold) maxAiNonGold = u.current
    }
    if (maxPlayerNonGold >= 9) {
      const selena = ai.hand.find((c) => !c.isSpecial && c.tag === 'nobleScorch')
      if (selena) return { action: 'play', uid: selena.uid }
      if (maxPlayerNonGold > maxAiNonGold) {
        const scorch = ai.hand.find((c) => c.isSpecial && c.kind === 'scorch')
        if (scorch) return { action: 'play', uid: scorch.uid }
      }
    }

    // 6. 若 AI 某排被天气压制 >= 2 张卡，优先打晴空/露娜/璃歌
    const hurtByWeather = ROW_KEYS.some((r) => m.weather[ROW_META[r].weather] && ai.rows[r].filter((u) => !u.gold).length >= 2)
    if (hurtByWeather) {
      const clearer = ai.hand.find((c) => (c.isSpecial && c.kind === 'clear') || (!c.isSpecial && (c.tag === 'clear' || c.tag === 'rally')))
      if (clearer) return { action: 'play', uid: clearer.uid }
    }

    // 7. 若 AI 某排已有 >= 2 张非金单位且未开号角，打号角翻倍！
    for (const r of ROW_KEYS) {
      const nonGoldSum = ai.rows[r].filter((u) => !u.gold).reduce((s, u) => s + u.current, 0)
      if (!ai.horns[r] && nonGoldSum >= 10) {
        const hornSp = ai.hand.find((c) => c.isSpecial && c.kind === 'horn')
        if (hornSp) return { action: 'play', uid: hornSp.uid, target: r }
      }
    }

    // 8. 适时释放敌方领袖技
    if (!ai.leaderUsed && (mustWin || (pl.passed && diff <= 0 && diff >= -8))) {
      return { action: 'leader' }
    }

    // 9. 常规单位挑选：若玩家已让局，只交刚好能反超的最小单位省大牌；否则打医者/集结/常规单位
    const playableUnits = ai.hand.filter((c) => !c.isSpecial && c.tag !== 'spy')
    if (playableUnits.length) {
      if (pl.passed) {
        const needed = pl.total - ai.total + 1
        const sorted = [...playableUnits].sort((a, b) => a.base - b.base)
        const enough = sorted.find((u) => u.base >= needed) || sorted[sorted.length - 1]
        return { action: 'play', uid: enough.uid }
      }
      // 优先第二/三局打医者
      if (m.round >= 2 && ai.grave.some((u) => !u.isSpecial && !u.gold)) {
        const medic = playableUnits.find((u) => u.tag === 'medic' || u.tag === 'seraphMedic')
        if (medic) return { action: 'play', uid: medic.uid }
      }
      const muster = playableUnits.find((u) => u.tag === 'muster')
      if (muster) return { action: 'play', uid: muster.uid }
      // 第一局先交中等战力卡，保留 UR 金卡到决胜局
      const sorted = [...playableUnits].sort((a, b) => (mustWin ? b.base - a.base : (a.gold ? 50 : a.base) - (b.gold ? 50 : b.base)))
      return { action: 'play', uid: sorted[0].uid }
    }

    // 若只剩特殊牌或间谍牌
    if (pl.passed && diff <= 0) {
      const anyHorn = ai.hand.find((c) => c.isSpecial && c.kind === 'horn')
      const bestRow = [...ROW_KEYS].sort((a, b) => ai.rowScores[b] - ai.rowScores[a])[0]
      if (anyHorn && ai.rowScores[bestRow] > 0) return { action: 'play', uid: anyHorn.uid, target: bestRow }
    }
    return { action: 'pass' }
  }

  function stepAi(m) {
    const move = aiChoose(m)
    if (move.action === 'pass') passTurn(m, 'enemy')
    else if (move.action === 'leader') useLeader(m, 'enemy')
    else if (move.action === 'play') playCard(m, 'enemy', move.uid, move.target || null)
    return move
  }

  // ================== UI 渲染层（三栏绯纱赌榻对决台 / 20人牌组构筑 / 扩充召唤 / 全身侍寝录） ==================
  function touchLineFor(hero, zone) {
    const z = zone === 'chest' ? 0 : zone === 'waist' ? 1 : 2
    const custom = {
      1: [
        '「唔嗯……别在牌桌底下碰胸口的紫晶扣……呼吸乱了还怎么瞄准嘛……」',
        '「手指好烫……裸背的系带被你勾松了，赢下这局随你解开……」',
        '「白丝腿环勒得好紧……团长坏心眼，居然趁我思考时摸大腿内侧……」',
      ],
      2: [
        '「呀……水珠还挂在胸口呢，被你掌心一贴，浑身都软成水了……」',
        '「腰上的珍珠链一碰就响……再往肚脐下面滑，祭司真的要破戒了……」',
        '「湿透的大腿好滑吧……今晚泡在私汤里，任你抱紧慢慢揉……」',
      ],
      3: [
        '「呜喵！红蕾丝胸衣太薄了，隔着布料都能感觉到你指尖的热度……」',
        '「腰窝的金铃被你拨响啦！尾巴根一阵阵发麻，别在出牌时欺负狐狸嘛～」',
        '「吊带黑丝的边缘最敏感了……赢了这一局，狐狸用双腿缠着你赔罪好不好？」',
      ],
      4: [
        '「胆子不小，敢在赌桌上摸赤龙的胸衣？今晚不把你榨干在龙榻上可不算完……」',
        '「细腰也是你能随便搂的？哼……掌心还挺热，再贴紧半寸试试。」',
        '「眼神都黏在本王的黑丝腿环上了？赢下本王，今晚让你亲自一寸寸褪下来。」',
      ],
      9: [
        '「嗯哼♥ 魅魔的酥胸好摸吗？再揉两下，本皇可要直接跨坐到你腿上打牌了～」',
        '「尾巴尖都缠紧你手腕了……摸我的腰，不如想想怎么挡住我的摄魂倒戈？」',
        '「蕾丝吊带袜滑不滑？今晚整座深渊王座，本皇用这双腿好好伺候你♥」',
      ],
      10: [
        '「嘶……红酒刚洒进胸口就被你按住了……要用嘴替本夫人吸干净吗？」',
        '「高开叉丝绒底下可没穿多余的东西……手往腰侧滑这么深，想犯规？」',
        '「伯爵夫人的黑丝长腿只准赢家触碰……看你表现这么猛，先赏你摸一下♥」',
      ],
    }
    if (custom[hero.id]) return custom[hero.id][z]
    const generic = [
      `「唔嗯……${hero.name}胸口的衣襟都被你弄乱了，心跳快得没法看牌面了啦……」`,
      `「呀……手指贴在${hero.name}腰窝上好痒，等牌局结束再关起门任你抱紧好不好♥」`,
      `「丝袜大腿被你摩挲得直发烫……再这么撩拨下去，${hero.name}今晚只能乖乖侍寝认输了……」`,
    ]
    return generic[z]
  }

  function mount(el, ctx) {
    const { st, asset, icon, save, sfx, toast, home, initialTab = 'stages' } = ctx
    const gs = loadState()
    normalizeDeck(st, gs)
    saveState(gs)

    let tab = initialTab // 'stages' | 'table' | 'deck' | 'gacha' | 'harem'
    let selectedStage = Math.min(8, (gs.cleared.length ? Math.max(...gs.cleared) : 0) + 1)
    let match = null
    let selectedHandUid = null
    let spotlightHeroId = null
    let teaseHeat = 0
    let lastCutin = null
    let haremStripped = false
    let pullResults = null
    let inspectedHeroId = 3
    let aiTimer = null
    let cutinTimer = null
    let deckFilter = 'all'

    const root = document.createElement('section')
    root.className = 'gw-root'
    el.replaceChildren(root)

    const artOf = (id) => asset('asset' + id + '.webp')
    const stripArtOf = (id) => (id >= 1 && id <= 3 ? asset('boudoir' + id + '.webp') : artOf(id))
    const frameOf = (rank) => asset('edge-' + (rank || 'sr').toLowerCase() + '.webp')
    const gemsHtml = (lives) =>
      `<span class="gw-gems" aria-label="胜局红宝石 ${lives}/2"><i class="${lives >= 1 ? 'on' : ''}"></i><i class="${lives >= 2 ? 'on' : ''}"></i></span>`

    function persistBoth() {
      saveState(gs)
      save?.()
    }

    function flashCutin(card, side) {
      clearTimeout(cutinTimer)
      const hid = card.isSpecial ? card.artId : card.heroId
      const h = heroById(hid) || ROSTER[0]
      lastCutin = {
        side,
        artId: hid,
        name: card.full || card.name,
        badge: card.isSpecial ? '战术秘牌' : `${card.rank} · ${ROW_META[card.row].name}`,
        line: card.isSpecial ? card.desc : h.whisper,
      }
      cutinTimer = setTimeout(() => {
        lastCutin = null
        const bar = root.querySelector('.gw-cutin-float')
        if (bar) bar.classList.add('is-fade')
      }, 2400)
    }

    function launchStage(stageNum) {
      clearTimeout(aiTimer)
      const chapter = CHAPTERS.find((c) => c.stage === stageNum) || CHAPTERS[0]
      selectedStage = chapter.stage
      normalizeDeck(st, gs)
      match = createMatch({
        playerDeck: gs.deck,
        playerLeader: gs.leader,
        chapter,
        levelFn: (id) => heroLevel(st, gs, id),
      })
      selectedHandUid = match.player.hand[0]?.uid || null
      spotlightHeroId = null
      teaseHeat = 0
      lastCutin = null
      tab = 'table'
      sfx?.('magic')
      render()
    }

    function scheduleAiIfNeeded() {
      clearTimeout(aiTimer)
      if (!match || tab !== 'table') return
      if (match.phase === 'play' && match.turn === 'enemy') {
        aiTimer = setTimeout(() => {
          if (!match || match.phase !== 'play' || match.turn !== 'enemy') return
          const previewMove = aiChoose(match)
          const aiCard = previewMove.action === 'play' ? match.enemy.hand.find((c) => c.uid === previewMove.uid) : null
          const act = stepAi(match)
          if (aiCard) flashCutin(aiCard, 'enemy')
          sfx?.(act.action === 'pass' ? 'tap' : 'page')
          checkMatchRewards()
          render()
          scheduleAiIfNeeded()
        }, 620)
      }
    }

    let matchRewardSummary = ''
    function checkMatchRewards() {
      if (!match || match.phase !== 'matchEnd' || match.rewarded) return
      match.rewarded = true
      if (match.winner === 'player') {
        const stg = match.chapter.stage
        const first = !gs.cleared.includes(stg)
        const tickets = first ? match.chapter.reward : 1
        const gainXp = first ? match.chapter.xp : 25
        const gainBond = first ? 4 : 1
        if (first) gs.cleared.push(stg)
        st.pool.tickets = (st.pool.tickets || 0) + tickets
        const unitIds = gs.deck.filter((x) => typeof x === 'number')
        for (const hid of unitIds) addHeroReward(st, gs, hid, gainXp, hid === gs.leader ? gainBond + 2 : 1)
        let giftMsg = ''
        if (first && match.chapter.giftHero && !allOwnedIds(st, gs).includes(match.chapter.giftHero)) {
          gs.owned.push(match.chapter.giftHero)
          giftMsg = ` · 结契新宠妃「${heroById(match.chapter.giftHero).full}」`
        }
        persistBoth()
        sfx?.('win')
        matchRewardSummary = `${first ? '首通脱衣凯旋' : '复战征服'}：契约信 +${tickets} · 出战群芳经验 +${gainXp} · 好感 +${gainBond}${giftMsg}`
        toast?.(matchRewardSummary)
      } else {
        matchRewardSummary = '赌局惜败：用间谍赚取卡差、在对手贪牌时果断「让局 Pass」即可在决胜局令她彻底失守！'
      }
    }

    function renderCardChip(u, opts = {}) {
      const styleVars = [
        u.heroId ? `--tc:${TONES[u.heroId] || '#ffd59e'}` : '--tc:#f39ac0',
        opts.fanStyle || '',
      ].filter(Boolean).join(';')
      const frameImg = `<img class="gw-cframe" src="${frameOf(u.rank)}" alt="" aria-hidden="true">`
      if (u.isSpecial) {
        return `<button type="button" class="gw-card is-special rank-${u.rank.toLowerCase()}${opts.sel ? ' is-sel' : ''}${opts.inHand ? ' is-handcard' : ''}" style="${styleVars}" data-gw="${opts.act || 'hand'}" data-uid="${u.uid}" title="${u.name}：${u.desc}">
          <img class="gw-cart" src="${artOf(u.artId)}" alt="">
          ${frameImg}
          <em class="gw-pow sp">秘</em>
          <span class="gw-ctag">秘策</span>
          <b>${u.name}</b>
        </button>`
      }
      const p = u.current ?? u.base
      const buffed = p > u.base
      const hurt = p < u.base
      const rowBadge = u.row === 'melee' ? '近卫' : u.row === 'ranged' ? '魅影' : '秘仪'
      return `<button type="button" class="gw-card${u.gold ? ' is-gold' : ''} rank-${u.rank.toLowerCase()}${opts.sel ? ' is-sel' : ''}${opts.targetable ? ' is-target' : ''}${opts.inHand ? ' is-handcard' : ''}" style="${styleVars}" data-gw="${opts.act || 'hand'}" data-uid="${u.uid}" title="${u.full}（${ROW_META[u.row].name} · 基础${u.base}）&#10;${u.abilityName}：${u.desc}">
        <img class="gw-cart" src="${artOf(u.heroId)}" alt="">
        ${frameImg}
        <em class="gw-pow${buffed ? ' up' : hurt ? ' down' : ''}">${p}</em>
        <i class="gw-rowbadge">${u.tag === 'spy' ? '间谍' : rowBadge}</i>
        ${u.gold ? '<span class="gw-goldcrown">♛ 金身</span>' : ''}
        <b>${u.name}</b>
      </button>`
    }

    function computeRivalHeat(m) {
      if (m.winner === 'player') return 100
      const lifeLoss = (2 - m.enemy.lives) * 46
      const diffBoost = Math.max(0, Math.min(38, Math.round((m.player.total - m.enemy.total + 6) * 1.45)))
      return Math.max(8, Math.min(98, lifeLoss + diffBoost + teaseHeat))
    }

    function renderTable() {
      const m = match
      const pLead = m.player.total > m.enemy.total
      const eLead = m.enemy.total > m.player.total
      const prompt = m.pendingPrompt
      const heat = computeRivalHeat(m)
      const isStripped = heat >= 54 || m.enemy.lives <= 1 || m.winner === 'player'
      const rivalImg = isStripped && m.chapter.stripArt ? asset(m.chapter.stripArt) : artOf(m.boss.id)
      const heatLabel =
        heat >= 100 ? '♥ 彻底失守 · 今夜侍寝' :
        heat >= 72 ? '♥ 香汗淋漓 · 濒临臣服' :
        heat >= 48 ? '✦ 衣衫滑落 · 呼吸急促' : '♛ 矜持坐庄 · 唇角挑逗'

      // 左侧出牌特写主角：优先当前选中的手牌，其次棋盘点选角色，其次我方女皇统帅
      const selCard = m.player.hand.find((c) => c.uid === selectedHandUid) || m.player.hand[0] || null
      const spotHero =
        (spotlightHeroId && heroById(spotlightHeroId)) ||
        (selCard ? heroById(selCard.isSpecial ? selCard.artId : selCard.heroId) : null) ||
        m.player.leader

      const renderRow = (sideKey, rKey) => {
        const side = m[sideKey]
        const meta = ROW_META[rKey]
        const wOn = m.weather[meta.weather]
        const hOn = side.horns[rKey] || side.rows[rKey].some((u) => !u.gold && u.tag === 'horn')
        const pickRow = sideKey === 'player' && prompt?.type === 'horn' && prompt.options.includes(rKey)
        const rowEmblem = rKey === 'melee' ? '⚔' : rKey === 'ranged' ? '🏹' : '🔮'
        const unitsHtml = side.rows[rKey]
          .map((u) => {
            const targetable = sideKey === 'player' && (prompt?.type === 'decoy' || prompt?.type === 'decoyUnit') && !u.gold
            return renderCardChip(u, { act: targetable ? 'pick-target' : 'inspect-board', targetable })
          })
          .join('')
        return `<div class="gw-row ${sideKey}-row ${wOn ? 'is-weathered ' + meta.weather : ''}${pickRow ? ' is-pickrow' : ''}" ${pickRow ? `data-gw="pick-row" data-val="${rKey}"` : ''}>
          <div class="gw-rowhead">
            <strong class="${side.rowScores[rKey] > 0 ? 'has-pts' : ''}">${side.rowScores[rKey]}</strong>
            <span><i>${rowEmblem}</i>${meta.name.slice(0, 2)}</span>
            ${hOn ? '<em class="gw-horn-on" title="侍寝号角 ×2 翻倍生效中">×2</em>' : ''}
            ${wOn ? `<em class="gw-weather-on" title="${meta.wName}压制中">${meta.wName.slice(2)}</em>` : ''}
          </div>
          <div class="gw-rowcards">${unitsHtml || `<small class="gw-empty">${pickRow ? '✦ 点击此排开启 ×2 翻倍号角' : meta.sub}</small>`}</div>
        </div>`
      }

      const activeWeather = Object.entries(m.weather)
        .filter(([, v]) => v)
        .map(([k]) => ({ frost: '❄️ 寒潮(近卫=1)', fog: '🌫️ 绯雾(魅影=1)', storm: '⛈️ 星暴(秘仪=1)' }[k]))

      let modalOverlay = ''
      if (m.phase === 'mulligan') {
        modalOverlay = `<div class="gw-banner is-mulligan">
          <span><b>✦ 开局香闺调度（可换 ${m.mulligansLeft} 张）</b>：轻触下方任意手牌重抽，或直接锁定手牌揭开赌局。</span>
          <button type="button" class="ctl gold" data-gw="lock-mulligan">锁定手牌 · 揭幕开赌</button>
        </div>`
      } else if (prompt?.type === 'medic') {
        const revList = m.player.grave.filter((u) => !u.isSpecial && !u.gold)
        modalOverlay = `<div class="gw-banner is-prompt">
          <span><b>♥ 春宵回魂</b>：选择要从弃牌堆唤回赌桌的宠妃：</span>
          <div class="gw-revive-strip">${revList.map((u) => `<button type="button" class="ctl gold" data-gw="pick-target" data-uid="${u.uid}">${u.name}（${u.base}点 · ${u.abilityName}）</button>`).join('')}</div>
          <button type="button" class="ctl" data-gw="cancel-prompt">取消</button>
        </div>`
      } else if (prompt) {
        modalOverlay = `<div class="gw-banner is-prompt">
          <span><b>${prompt.type === 'horn' ? '✦ 请点击上方我方任意一排开启【×2 侍寝金号角】' : '✦ 请点击我方场上任意 1 张非金卡牌将其收回手牌'}</b></span>
          <button type="button" class="ctl" data-gw="cancel-prompt">取消</button>
        </div>`
      } else if (m.phase === 'roundEnd') {
        const last = m.roundHistory[m.roundHistory.length - 1]
        const wonR = last.winner === 'player'
        const msg = wonR
          ? `你以 ${last.player} : ${last.enemy} 拿下第 ${last.round} 局！${m.boss.name}脸颊绯红、外衣滑落，羞耻热度飙升！`
          : last.winner === 'enemy'
            ? `${m.boss.name}以 ${last.enemy} : ${last.player} 赢下第 ${last.round} 局。保留手牌卡差，下一局令她连本带利偿还！`
            : `第 ${last.round} 局 ${last.player} : ${last.enemy} 平局，双方各碎一枚红玉！`
        modalOverlay = `<div class="gw-climax-modal is-round">
          <div class="gw-cm-card">
            <img class="gw-cm-pic" src="${rivalImg}" alt="${m.boss.name}">
            <div class="gw-cm-copy">
              <small>ROUND ${last.round} · ${wonR ? '芳心失守' : '牌局中场'}</small>
              <h3>第 ${last.round} 局结算（${last.player} : ${last.enemy}）</h3>
              <p>${msg}</p>
              <blockquote>${wonR ? m.chapter.broken : m.boss.whisper}</blockquote>
              <div class="gw-end-btns">
                <button type="button" class="ctl gold" data-gw="next-round">进入第 ${m.round + 1} 局（双方各摸 1 牌）</button>
              </div>
            </div>
          </div>
        </div>`
      } else if (m.phase === 'matchEnd') {
        const win = m.winner === 'player'
        const canVideo = win && m.boss.id <= 4 && window.G?.heroVideo
        modalOverlay = `<div class="gw-climax-modal ${win ? 'is-win' : 'is-lose'}">
          <div class="gw-cm-card">
            <img class="gw-cm-pic" src="${rivalImg}" alt="${m.boss.name}">
            <div class="gw-cm-copy">
              <small>${win ? '♥ 赌衣契约达成 · 羞耻破防 100%' : '牌桌惜败 · 重整旗鼓'}</small>
              <h3>${win ? '✦ 王权征服 · ' + m.boss.full + ' 彻夜侍寝' : '惜败赌榻 · 巧用让局再战'}</h3>
              <blockquote>${win ? m.boss.defeatLine : m.boss.whisper}</blockquote>
              <p class="gw-cm-reward">${matchRewardSummary}</p>
              <div class="gw-end-btns">
                ${win && m.chapter.stage < 8 ? `<button type="button" class="ctl gold" data-gw="stage" data-val="${m.chapter.stage + 1}">下一幕脱衣赌局 →</button>` : ''}
                ${canVideo ? `<button type="button" class="ctl gold" data-gw="play-boss-video" data-val="${m.boss.id}">▶ 播放侍寝动态短片</button>` : ''}
                <button type="button" class="ctl" data-gw="tease-rival" data-val="chest">♥ 掀纱贴身抚摸</button>
                <button type="button" class="ctl ${win ? '' : 'gold'}" data-gw="stage" data-val="${m.chapter.stage}">再战本幕</button>
                <button type="button" class="ctl" data-gw="tab" data-val="harem">查看侍寝录</button>
              </div>
            </div>
          </div>
        </div>`
      }

      const handLen = m.player.hand.length
      const mid = (handLen - 1) / 2
      const handHtml = m.player.hand
        .map((c, idx) => {
          const offset = idx - mid
          const rot = (offset * (handLen > 8 ? 1.55 : 2.1)).toFixed(2)
          const lift = (Math.abs(offset) * (handLen > 8 ? 1.9 : 2.4)).toFixed(1)
          const fanStyle = `--rot:${rot}deg;--lift:${lift}px`
          return renderCardChip(c, {
            act: m.phase === 'mulligan' ? 'mulligan-card' : 'hand',
            sel: selCard?.uid === c.uid,
            inHand: true,
            fanStyle,
          })
        })
        .join('')

      return `<div class="gw-table" style="--table-bg:url('${asset('gwent-table.webp')}')">
        <!-- 左翼：我方统帅与当前选中宠妃全身性感特写席 -->
        <aside class="gw-ally-wing">
          <div class="gw-leader-box is-player ${m.turn === 'player' && m.phase === 'play' ? 'is-turn' : ''}">
            <img src="${artOf(m.player.leader.id)}" alt="">
            <div class="gw-lmeta">
              <small>我方女皇 · Lv.${heroLevel(st, gs, m.player.leader.id)}${m.player.passed ? ' · 已让局' : ''}</small>
              <b>${m.player.leader.full}</b>
              <div class="gw-lstats">${gemsHtml(m.player.lives)}<span>手牌 ${m.player.hand.length}</span><span>墓地 ${m.player.grave.length}</span></div>
            </div>
            <strong class="gw-tot ${pLead ? 'lead' : ''}">${m.player.total}</strong>
          </div>

          <div class="gw-controls">
            <button type="button" class="gw-leader-btn ${m.player.leaderUsed ? 'used' : ''}" data-gw="use-leader" ${m.player.leaderUsed || m.phase !== 'play' || m.turn !== 'player' ? 'disabled' : ''} title="${m.player.leader.leaderName}：${m.player.leader.leaderDesc}（快捷键 L）">
              <img src="${artOf(m.player.leader.id)}" alt="">
              <span><b>${m.player.leader.leaderName || '女皇秘技'}</b><small>${m.player.leaderUsed ? '已释放' : '统帅技 (L)'}</small></span>
            </button>
            <button type="button" class="gw-pass-btn" data-gw="pass" ${m.player.passed || m.phase !== 'play' || m.turn !== 'player' ? 'disabled' : ''} title="锁定本局战力并不再出牌，引诱对手多交好牌（快捷键 P）">
              <b>${m.player.passed ? '已让局' : '让局 Pass'}</b><small>诱敌骗牌 (P)</small>
            </button>
          </div>

          <div class="gw-spotlight" style="--tc:${TONES[spotHero.id] || '#f48fb8'}">
            <div class="gw-spot-art">
              <img src="${artOf(spotHero.id)}" alt="${spotHero.full}">
              <span class="gw-spot-badge">${selCard?.isSpecial ? '秘策 · ' + selCard.rank : spotHero.rank + ' · ' + ROW_META[spotHero.row].name + ' · 战力 ' + (selCard && !selCard.isSpecial ? selCard.base : spotHero.base)}</span>
            </div>
            <div class="gw-spot-info">
              <strong>${selCard ? selCard.full || selCard.name : spotHero.full}</strong>
              <p class="gw-spot-whisper">${spotHero.whisper}</p>
              <div class="gw-spot-skill">${selCard ? (selCard.abilityName ? `<b>【${selCard.abilityName}】</b>` : '') + selCard.desc : `<b>【${spotHero.abilityName}】</b>${spotHero.ability}`}</div>
              ${selCard && m.phase === 'play' ? `<button type="button" class="gw-deploy-cta" data-gw="deploy" data-uid="${selCard.uid}" ${m.turn !== 'player' || m.player.passed ? 'disabled' : ''}>✦ 翻牌宠幸 · 派遣上阵 (Enter)</button>` : ''}
            </div>
          </div>
        </aside>

        <!-- 中轴：绯纱烛光玫瑰赌桌 + 六排塔罗战阵 + 扇形大卡手牌 -->
        <div class="gw-center">
          <div class="gw-topline">
            <span class="gw-round-tag">♛ 第 <b>${m.round}</b> / 3 局 · ${m.phase === 'mulligan' ? '开局换牌' : m.turn === 'player' ? '轮到团长翻牌' : m.boss.name + '思索中…'}</span>
            <span class="gw-stake-tag">♥ ${m.chapter.stake || '胜出解锁彻夜侍寝'}</span>
            <div class="gw-weathers">${activeWeather.length ? activeWeather.map((w) => `<span>${w}</span>`).join('') : '<span class="calm">🌙 烛光良宵 · 无天象压制</span>'}</div>
          </div>

          <div class="gw-board">
            <div class="gw-table-art" aria-hidden="true"></div>
            <div class="gw-half is-enemy-half">
              ${renderRow('enemy', 'siege')}
              ${renderRow('enemy', 'ranged')}
              ${renderRow('enemy', 'melee')}
            </div>

            <div class="gw-divider">
              ${lastCutin ? `<div class="gw-cutin-float is-${lastCutin.side}">
                <img src="${artOf(lastCutin.artId)}" alt="">
                <div><b>${lastCutin.name} <small>${lastCutin.badge}</small></b><span>${lastCutin.line}</span></div>
              </div>` : `<span>✦ ${m.log[0] || ''}</span>`}
            </div>

            <div class="gw-half is-player-half">
              ${renderRow('player', 'melee')}
              ${renderRow('player', 'ranged')}
              ${renderRow('player', 'siege')}
            </div>

            ${modalOverlay}
          </div>

          <div class="gw-hand-area ${handLen >= 9 ? 'is-crowded' : ''}">
            <div class="gw-hand-fan" role="group" aria-label="我方扇形塔罗手牌">
              ${handHtml || '<span class="gw-empty-hand">本局手牌已倾数尽出，点击「让局 Pass」结算胜负</span>'}
            </div>
          </div>
        </div>

        <!-- 右翼：对手坐庄妖姬全身可触碰赌衣破防舞台 -->
        <aside class="gw-rival-wing mood-${m.bossMood} ${isStripped ? 'is-stripped' : ''}">
          <div class="gw-leader-box is-enemy ${m.turn === 'enemy' && m.phase === 'play' ? 'is-turn' : ''}">
            <img src="${artOf(m.boss.id)}" alt="">
            <div class="gw-lmeta">
              <small>坐庄妖姬 · 第 ${m.chapter.stage} 幕${m.enemy.passed ? ' · 已让局' : ''}</small>
              <b>${m.boss.full}</b>
              <div class="gw-lstats">${gemsHtml(m.enemy.lives)}<span>手牌 ${m.enemy.hand.length}</span><span>牌库 ${m.enemy.deck.length}</span></div>
            </div>
            <strong class="gw-tot ${eLead ? 'lead' : ''}">${m.enemy.total}</strong>
          </div>

          <div class="gw-heat-box">
            <div class="gw-heat-head"><span>${heatLabel}</span><b>羞耻度 ${heat}%</b></div>
            <div class="gw-heat-track"><i style="width:${heat}%"></i></div>
          </div>

          <div class="gw-rival-stage">
            <div class="gw-rival-pic">
              <img class="gw-rival-fullimg" src="${rivalImg}" alt="${m.boss.full}">
              <div class="gw-touch-zones" aria-label="牌桌撩拨对手敏感部位">
                <button type="button" class="gw-tz tz-chest" data-gw="tease-rival" data-val="chest" title="隔桌撩拨${m.boss.name}的酥胸"><span>♥ 酥胸</span></button>
                <button type="button" class="gw-tz tz-waist" data-gw="tease-rival" data-val="waist" title="轻抚${m.boss.name}的纤腰"><span>♥ 纤腰</span></button>
                <button type="button" class="gw-tz tz-legs" data-gw="tease-rival" data-val="legs" title="摩挲${m.boss.name}的丝袜美腿"><span>♥ 丝袜腿</span></button>
              </div>
              <div class="gw-tease-pills">
                <button type="button" data-gw="tease-rival" data-val="chest">♥ 撩拨酥胸</button>
                <button type="button" data-gw="tease-rival" data-val="waist">♥ 轻抚腰窝</button>
                <button type="button" data-gw="tease-rival" data-val="legs">♥ 摩挲美腿</button>
              </div>
            </div>
            <p class="gw-rival-quote">${m.bossQuote}</p>
          </div>
        </aside>
      </div>`
    }

    function renderStages() {
      const ownedCount = allOwnedIds(st, gs).length
      return `<div class="gw-hub">
        <div class="gw-hero-banner" style="--table-bg:url('${asset('gwent-table.webp')}')">
          <div>
            <small>绯纱赌榻 · 三排三局两胜 · 破防换装 CG · 牌桌实时触碰调情</small>
            <h3>绯夜王权 · 脱衣昆特赌局</h3>
            <p>烛光红酒已备，二十位群芳坐镇丝绒赌桌——用<b>潜伏间谍</b>白赚卡差、用<b>留香丝巾</b>反收敌谍、在领先时果断<b>让局 (Pass)</b>，一边隔桌撩拨她的敏感部位推高<b>羞耻破防度</b>，一边赢下她的贴身衣衫与彻夜侍寝！</p>
          </div>
          <div class="gw-quick-stats">
            <span>已收入后宫<b>${ownedCount} / 20</b></span>
            <span>出战牌组<b>${gs.deck.length} 张</b></span>
            <span>契约信<b>${st.pool.tickets} 封</b></span>
          </div>
        </div>
        <div class="gw-stage-grid">
          ${CHAPTERS.map((c) => {
            const boss = heroById(c.bossId)
            const won = gs.cleared.includes(c.stage)
            const previewArt = won && c.stripArt ? asset(c.stripArt) : artOf(boss.id)
            return `<article class="gw-stage-card ${won ? 'is-cleared' : ''}" style="--tc:${TONES[boss.id]}">
              <div class="gw-sc-art"><img src="${previewArt}" alt="${boss.name}">
                <span class="gw-sc-rank">${boss.rank} · ${boss.element}</span>
                ${won ? '<em class="gw-sc-won">♥ 已褪衣侍寝</em>' : c.stripArt ? '<em class="gw-sc-strip">✦ 破防换装CG</em>' : ''}
              </div>
              <div class="gw-sc-body">
                <h4>${c.title}</h4>
                <strong>${boss.full} <small>${boss.job}</small></strong>
                <span class="gw-sc-stake">♥ ${c.stake}</span>
                <p>${c.intro}</p>
                <div class="gw-sc-foot">
                  <small>${won ? '复战：契约信 +1 · 经验 +25' : `首胜：契约信 +${c.reward} · 经验 +${c.xp}`}</small>
                  <button type="button" class="ctl gold" data-gw="stage" data-val="${c.stage}">${won ? '重温赌局' : '掀帘入座'}</button>
                </div>
              </div>
            </article>`
          }).join('')}
        </div>
      </div>`
    }

    function renderDeckBuilder() {
      const owned = new Set(allOwnedIds(st, gs))
      const inDeck = new Set(gs.deck)
      const leaders = [4, 9, 10, 11, 1, 2, 3].filter((id) => owned.has(id))
      const units = ROSTER.filter((h) => owned.has(h.id) && (deckFilter === 'all' || h.row === deckFilter))
      const unitCount = gs.deck.filter((x) => typeof x === 'number').length
      const spCount = gs.deck.length - unitCount
      return `<div class="gw-hub gw-deck-view">
        <div class="gw-deck-top">
          <div>
            <h3>后宫牌组构筑 <small>当前 ${gs.deck.length} 张（建议 12–18 张精简牌库以提高抽到 UR 核心率）</small></h3>
            <p>已编入：<b>${unitCount}</b> 位女主 + <b>${spCount}</b> 张战术秘牌　|　角色每升 2 级额外提升昆特基础战力！</p>
          </div>
          <div class="gw-presets">
            <button type="button" class="ctl" data-gw="preset" data-val="power">一键绯焰强攻组</button>
            <button type="button" class="ctl" data-gw="preset" data-val="spy">一键魅影间谍组</button>
            <button type="button" class="ctl" data-gw="preset" data-val="bond">一键同心号角组</button>
            <button type="button" class="ctl gold" data-gw="stage" data-val="${selectedStage}">保存并开战</button>
          </div>
        </div>

        <div class="gw-leader-pick">
          <span>女皇统帅技：</span>
          ${leaders.map((id) => {
            const h = heroById(id)
            const on = gs.leader === id
            return `<button type="button" class="gw-lchip ${on ? 'on' : ''}" data-gw="set-leader" data-val="${id}">
              <img src="${artOf(id)}" alt=""><span><b>${h.rank} ${h.name} · ${h.leaderName}</b><small>${h.leaderDesc}</small></span>
            </button>`
          }).join('')}
        </div>

        <div class="gw-filter-bar">
          ${[['all', '全部已拥有女主'], ['melee', '近卫排 (肉搏/号角/同心)'], ['ranged', '魅影排 (狙击/间谍/诱饵)'], ['siege', '秘仪排 (天象/医者/灼烧)']].map(([k, label]) =>
            `<button type="button" class="${deckFilter === k ? 'on' : ''}" data-gw="filter" data-val="${k}">${label}</button>`).join('')}
        </div>

        <div class="gw-pool-grid">
          ${units.map((h) => {
            const on = inDeck.has(h.id)
            const lv = heroLevel(st, gs, h.id)
            const bonus = Math.min(3, Math.floor((lv - 1) / 2))
            return `<button type="button" class="gw-dcard ${on ? 'in-deck' : ''} ${h.gold ? 'is-gold' : ''}" data-gw="toggle-card" data-val="${h.id}">
              <img src="${artOf(h.id)}" alt="${h.name}">
              <em class="gw-pow">${h.base + bonus}</em>
              <div class="gw-dinfo">
                <strong>${h.rank} · ${h.full} <small>Lv.${lv}</small></strong>
                <span>${ROW_META[h.row].name} · ${h.abilityName}</span>
                <p>${h.ability}</p>
              </div>
              <i class="gw-check">${on ? '已入组 ✓' : '+ 编入'}</i>
            </button>`
          }).join('')}
        </div>

        <h4 class="gw-subhead">战术秘牌（点击加入或移出牌组）</h4>
        <div class="gw-pool-grid is-specials">
          ${SPECIALS.map((sp) => {
            const on = inDeck.has(sp.cid)
            return `<button type="button" class="gw-dcard is-sp ${on ? 'in-deck' : ''}" data-gw="toggle-sp" data-val="${sp.cid}">
              <img src="${artOf(sp.artId)}" alt="">
              <em class="gw-pow sp">秘</em>
              <div class="gw-dinfo">
                <strong>${sp.rank} · ${sp.name}</strong>
                <p>${sp.desc}</p>
              </div>
              <i class="gw-check">${on ? '已入组 ✓' : '+ 编入'}</i>
            </button>`
          }).join('')}
        </div>
      </div>`
    }

    function renderGacha() {
      const owned = allOwnedIds(st, gs)
      const urLeft = Math.max(1, 20 - gs.noUR)
      return `<div class="gw-hub gw-gacha-view">
        <div class="gw-gacha-stage">
          <div class="gw-gacha-visual">
            <div class="gw-ur-showcase">
              ${[9, 10, 11, 4].map((id) => {
                const h = heroById(id)
                const got = owned.includes(id)
                return `<div class="gw-ur-pillar ${got ? 'got' : ''}" data-gw="inspect-hero" data-val="${id}">
                  <img src="${artOf(id)}" alt="${h.name}">
                  <span><i>UR</i><b>${h.full}</b><small>${h.abilityName}</small></span>
                </div>`
              }).join('')}
            </div>
          </div>
          <div class="gw-gacha-panel">
            <small>契约信互通卡池 · 4 UR 女皇 + 8 SSR 宠妃 + 8 SR 侍从</small>
            <h3>绯夜群芳 · 二十人盛装召唤</h3>
            <p>UR 概率 <b>6%</b>（再抽 <b>${urLeft}</b> 次必出 UR 女皇），十连必得 SSR 或 UR，优先结契未拥有新女主！重复结契自动转化为角色等级经验，增强昆特基础战力。</p>
            <div class="gw-ticket-bar">当前持有契约信：<b>${st.pool.tickets}</b> 封　|　已收集：<b>${owned.length} / 20</b></div>
            <div class="gw-draw-btns">
              <button type="button" class="ctl" data-gw="pull" data-val="1" ${st.pool.tickets < 1 ? 'disabled' : ''}>单次寻访 (1封)</button>
              <button type="button" class="ctl gold" data-gw="pull" data-val="10" ${st.pool.tickets < 10 ? 'disabled' : ''}>十连盛装召唤 (10封)</button>
              <button type="button" class="ctl" data-gw="pull-trial">免费十连试抽</button>
            </div>
            ${pullResults ? `<div class="gw-pull-results">
              <h4>${pullResults.trial ? '试抽预览结果（不消耗契约信）' : '✦ 契约缔结结果'}</h4>
              <div class="gw-pull-grid">
                ${pullResults.list.map(({ hero, isNew }) => `<button type="button" class="gw-pcard rank-${hero.rank.toLowerCase()}" data-gw="inspect-hero" data-val="${hero.id}">
                  <img src="${artOf(hero.id)}" alt="${hero.name}">
                  <i>${hero.rank}</i>
                  ${isNew ? '<em>NEW</em>' : '<small>经验+30</small>'}
                  <b>${hero.name}</b>
                </button>`).join('')}
              </div>
            </div>` : ''}
          </div>
        </div>
      </div>`
    }

    let haremReaction = ''
    function renderHarem() {
      const owned = new Set(allOwnedIds(st, gs))
      const h = heroById(inspectedHeroId) || ROSTER[2]
      const isOwned = owned.has(h.id)
      const conquered = gs.cleared.some((s) => CHAPTERS.find((c) => c.stage === s)?.bossId === h.id) || h.id <= 4
      const lv = heroLevel(st, gs, h.id)
      const bond = heroBond(st, gs, h.id)
      const hasNightArt = h.id >= 1 && h.id <= 3
      const shownArt = hasNightArt && haremStripped ? stripArtOf(h.id) : artOf(h.id)
      return `<div class="gw-hub gw-harem-view">
        <div class="gw-harem-detail" style="--tc:${TONES[h.id]}">
          <div class="gw-hd-art ${haremStripped ? 'is-night-pose' : ''}">
            <img src="${shownArt}" alt="${h.full}">
            <span class="gw-hd-rank rank-${h.rank.toLowerCase()}">${h.rank}</span>
            ${hasNightArt ? `<button type="button" class="gw-pose-toggle" data-gw="harem-strip">${haremStripped ? '✦ 切回盛装全身' : '♥ 褪衣侍寝姿态'}</button>` : ''}
          </div>
          <div class="gw-hd-info">
            <small>${h.element}属性 · ${h.job} · ${ROW_META[h.row].name}（基础战力 ${h.base}${h.gold ? ' · 金身不朽' : ''}）</small>
            <h3>${h.full} <em>${isOwned ? 'Lv.' + lv + ' · 好感 ♥ ' + bond : '待邂逅'}</em></h3>
            <div class="gw-hd-skill"><b>【${h.abilityName}】</b>${h.ability}${h.leaderName ? `<br><b>【女皇统帅技 · ${h.leaderName}】</b>${h.leaderDesc}` : ''}</div>
            <blockquote class="gw-hd-quote">
              <span>${haremReaction ? '♥ 贴身触碰娇喘回应' : '牌桌挑逗私语'}</span>
              <p>${haremReaction || h.whisper}</p>
            </blockquote>
            <blockquote class="gw-hd-quote is-secret ${conquered || isOwned ? 'unlocked' : ''}">
              <span>${conquered || isOwned ? '♥ 闺房战败侍寝录（已解锁）' : '🔒 闺房战败侍寝录（牌桌击败或结契解锁）'}</span>
              <p>${conquered || isOwned ? h.defeatLine : '「想看她在烛光赌榻上输光底牌、羞红着脸任你摆布的模样？先在牌桌上赢过她，或用契约信将她纳入后宫吧……」'}</p>
            </blockquote>
            <div class="gw-hd-actions">
              <button type="button" class="ctl gold" data-gw="harem-touch" data-val="${h.id}:chest">♥ 轻揉酥胸</button>
              <button type="button" class="ctl gold" data-gw="harem-touch" data-val="${h.id}:waist">♥ 抚弄腰窝</button>
              <button type="button" class="ctl gold" data-gw="harem-touch" data-val="${h.id}:legs">♥ 摩挲丝袜</button>
              ${isOwned && !gs.deck.includes(h.id) ? `<button type="button" class="ctl" data-gw="toggle-card" data-val="${h.id}">+ 编入昆特牌组</button>` : ''}
              ${!isOwned ? `<button type="button" class="ctl" data-gw="tab" data-val="gacha">前往群芳召唤</button>` : ''}
              ${h.id <= 4 ? `<button type="button" class="ctl" data-gw="jump-boudoir" data-val="${h.id}">专属侍寝剧情</button>` : ''}
              ${h.id <= 4 && window.G?.heroVideo ? `<button type="button" class="ctl" data-gw="play-boss-video" data-val="${h.id}">▶ 动态视频</button>` : ''}
            </div>
          </div>
        </div>
        <div class="gw-roster-rail" role="group" aria-label="二十位群芳名录">
          ${ROSTER.map((item) => {
            const got = owned.has(item.id)
            return `<button type="button" class="gw-rthumb ${item.id === h.id ? 'on' : ''} ${got ? 'got' : 'locked'} rank-${item.rank.toLowerCase()}" data-gw="select-harem" data-val="${item.id}">
              <img src="${artOf(item.id)}" alt="${item.name}">
              <i>${item.rank}</i>
              <b>${item.name}</b>
            </button>`
          }).join('')}
        </div>
      </div>`
    }

    function render() {
      root.innerHTML = `
        <div class="gw-subnav" role="tablist" aria-label="王权昆特导航">
          <button type="button" class="${tab === 'stages' ? 'on' : ''}" data-gw="tab" data-val="stages">♛ 八幕王权征伐 (${gs.cleared.length}/8)</button>
          ${match ? `<button type="button" class="${tab === 'table' ? 'on' : ''}" data-gw="tab" data-val="table">⚔️ 进行中牌局 (第${match.round}局)</button>` : ''}
          <button type="button" class="${tab === 'deck' ? 'on' : ''}" data-gw="tab" data-val="deck">🃏 后宫牌组构筑 (${gs.deck.length})</button>
          <button type="button" class="${tab === 'gacha' ? 'on' : ''}" data-gw="tab" data-val="gacha">✦ 二十群芳召唤 (${st.pool.tickets}封)</button>
          <button type="button" class="${tab === 'harem' ? 'on' : ''}" data-gw="tab" data-val="harem">♥ 二十群芳侍寝录 (${allOwnedIds(st, gs).length}/20)</button>
        </div>
        <div class="gw-body">
          ${tab === 'table' && match ? renderTable() : tab === 'deck' ? renderDeckBuilder() : tab === 'gacha' ? renderGacha() : tab === 'harem' ? renderHarem() : renderStages()}
        </div>`
    }

    root.onmouseover = (e) => {
      if (tab !== 'table' || !match || match.phase !== 'play') return
      const cardBtn = e.target.closest('.gw-hand-fan [data-uid]')
      if (!cardBtn) return
      const hovered = match.player.hand.find((c) => c.uid === cardBtn.dataset.uid)
      if (!hovered) return
      const h = heroById(hovered.isSpecial ? hovered.artId : hovered.heroId)
      const box = root.querySelector('.gw-spotlight')
      if (!h || !box || box.dataset.previewUid === hovered.uid) return
      box.dataset.previewUid = hovered.uid
      const imgEl = box.querySelector('.gw-spot-art img')
      const badgeEl = box.querySelector('.gw-spot-badge')
      const titleEl = box.querySelector('.gw-spot-info strong')
      const whisperEl = box.querySelector('.gw-spot-whisper')
      const skillEl = box.querySelector('.gw-spot-skill')
      if (imgEl) imgEl.src = artOf(h.id)
      if (badgeEl) badgeEl.textContent = hovered.isSpecial ? '秘策 · ' + hovered.rank : `${h.rank} · ${ROW_META[h.row].name} · 战力 ${hovered.base}`
      if (titleEl) titleEl.textContent = hovered.full || hovered.name
      if (whisperEl) whisperEl.textContent = h.whisper
      if (skillEl) skillEl.innerHTML = (hovered.abilityName ? `<b>【${hovered.abilityName}】</b>` : '') + hovered.desc
    }

    root.onclick = (e) => {
      const btn = e.target.closest('[data-gw]')
      if (!btn || btn.disabled) return
      const act = btn.dataset.gw
      const val = btn.dataset.val
      const uid = btn.dataset.uid

      if (act === 'tab') {
        tab = val
        sfx?.('tap')
        render()
        scheduleAiIfNeeded()
        return
      }
      if (act === 'stage') {
        launchStage(Number(val))
        return
      }
      if (act === 'mulligan-card' && match) {
        if (mulliganSwap(match, uid)) sfx?.('page')
        render()
        return
      }
      if (act === 'lock-mulligan' && match) {
        finishMulligan(match)
        sfx?.('tap')
        render()
        return
      }
      if (act === 'hand' && match) {
        if (match.pendingPrompt) match.pendingPrompt = null
        spotlightHeroId = null
        if (selectedHandUid === uid && match.turn === 'player' && !match.player.passed) {
          const cardObj = match.player.hand.find((c) => c.uid === uid)
          const res = playCard(match, 'player', uid)
          if (!res.ok) toast?.(res.reason)
          else {
            if (!res.pending && cardObj) flashCutin(cardObj, 'player')
            selectedHandUid = match.player.hand[0]?.uid || null
            sfx?.('page')
            checkMatchRewards()
          }
        } else {
          selectedHandUid = uid
          sfx?.('tap')
        }
        render()
        scheduleAiIfNeeded()
        return
      }
      if (act === 'deploy' && match) {
        const cardObj = match.player.hand.find((c) => c.uid === uid)
        const res = playCard(match, 'player', uid)
        if (!res.ok) toast?.(res.reason)
        else {
          if (!res.pending && cardObj) flashCutin(cardObj, 'player')
          selectedHandUid = match.player.hand[0]?.uid || null
          spotlightHeroId = null
          sfx?.('page')
          checkMatchRewards()
        }
        render()
        scheduleAiIfNeeded()
        return
      }
      if (act === 'pick-row' && match?.pendingPrompt) {
        const cardObj = match.player.hand.find((c) => c.uid === match.pendingPrompt.uid)
        playCard(match, 'player', match.pendingPrompt.uid, val)
        if (cardObj) flashCutin(cardObj, 'player')
        selectedHandUid = match.player.hand[0]?.uid || null
        sfx?.('magic')
        checkMatchRewards()
        render()
        scheduleAiIfNeeded()
        return
      }
      if (act === 'pick-target' && match?.pendingPrompt) {
        const cardObj = match.player.hand.find((c) => c.uid === match.pendingPrompt.uid)
        playCard(match, 'player', match.pendingPrompt.uid, uid)
        if (cardObj) flashCutin(cardObj, 'player')
        selectedHandUid = match.player.hand[0]?.uid || null
        sfx?.('magic')
        checkMatchRewards()
        render()
        scheduleAiIfNeeded()
        return
      }
      if (act === 'inspect-board' && match) {
        const allBoard = [...ROW_KEYS.flatMap((r) => match.player.rows[r]), ...ROW_KEYS.flatMap((r) => match.enemy.rows[r])]
        const unit = allBoard.find((u) => u.uid === uid)
        if (unit) {
          spotlightHeroId = unit.heroId
          sfx?.('tap')
          toast?.(`${unit.full || unit.name}（战力 ${unit.current ?? unit.base}）· ${unit.abilityName}：${unit.desc}`)
          render()
        }
        return
      }
      if (act === 'tease-rival' && match) {
        const wasBelow = computeRivalHeat(match) < 54
        teaseHeat = Math.min(44, teaseHeat + 13)
        const line = touchLineFor(match.boss, val || 'chest')
        match.bossQuote = line
        const nowAbove = computeRivalHeat(match) >= 54
        sfx?.('magic')
        if (wasBelow && nowAbove && match.chapter.stripArt) {
          toast?.(`♥ ${match.boss.name}羞耻破防！外衫滑落露出贴身蕾丝！`)
        }
        render()
        const picEl = root.querySelector('.gw-rival-fullimg')
        picEl?.animate?.(
          [
            { transform: 'scale(1.035) translateX(-3px)', filter: 'brightness(1.16) saturate(1.18)' },
            { transform: 'scale(1.02) translateX(3px)', filter: 'brightness(1.08)' },
            { transform: 'scale(1)', filter: 'none' },
          ],
          { duration: 420 },
        )
        return
      }
      if (act === 'play-boss-video') {
        const hid = Number(val)
        if (window.G?.heroVideo) window.G.heroVideo(hid)
        return
      }
      if (act === 'cancel-prompt' && match) {
        match.pendingPrompt = null
        render()
        return
      }
      if (act === 'use-leader' && match) {
        if (useLeader(match, 'player')) {
          sfx?.('magic')
          checkMatchRewards()
          render()
          scheduleAiIfNeeded()
        }
        return
      }
      if (act === 'pass' && match) {
        if (passTurn(match, 'player')) {
          sfx?.('tap')
          checkMatchRewards()
          render()
          scheduleAiIfNeeded()
        }
        return
      }
      if (act === 'next-round' && match) {
        if (startNextRound(match)) {
          sfx?.('page')
          render()
          scheduleAiIfNeeded()
        }
        return
      }
      if (act === 'filter') {
        deckFilter = val
        render()
        return
      }
      if (act === 'set-leader') {
        gs.leader = Number(val)
        saveState(gs)
        sfx?.('tap')
        render()
        return
      }
      if (act === 'preset') {
        buildPresetDeck(st, gs, val)
        saveState(gs)
        sfx?.('magic')
        toast?.('已自动套用推荐战术牌组！')
        render()
        return
      }
      if (act === 'toggle-card') {
        const hid = Number(val)
        const idx = gs.deck.indexOf(hid)
        if (idx >= 0) {
          if (gs.deck.length <= 10) return toast?.('昆特牌组至少需要保留 10 张牌')
          gs.deck.splice(idx, 1)
        } else {
          if (gs.deck.length >= 20) return toast?.('牌组已满 20 张上限，请先移出低战力卡')
          gs.deck.push(hid)
        }
        saveState(gs)
        sfx?.('tap')
        render()
        return
      }
      if (act === 'toggle-sp') {
        const idx = gs.deck.indexOf(val)
        if (idx >= 0) {
          if (gs.deck.length <= 10) return toast?.('昆特牌组至少需要保留 10 张牌')
          gs.deck.splice(idx, 1)
        } else {
          if (gs.deck.length >= 20) return toast?.('牌组已满 20 张上限')
          gs.deck.push(val)
        }
        saveState(gs)
        sfx?.('tap')
        render()
        return
      }
      if (act === 'pull' || act === 'pull-trial') {
        const trial = act === 'pull-trial'
        const n = trial ? 10 : Number(val)
        const list = summonExpanded(st, gs, n, Math.random, trial)
        if (!list.length) return toast?.('契约信不足，去八幕王权牌桌赢取契约信吧！')
        pullResults = { trial, list }
        if (!trial) {
          normalizeDeck(st, gs)
          persistBoth()
          ctx.refreshBar?.()
        }
        const best = list.some((x) => x.hero.rank === 'UR') ? 'UR' : list.some((x) => x.hero.rank === 'SSR') ? 'SSR' : 'SR'
        sfx?.(best)
        render()
        return
      }
      if (act === 'inspect-hero' || act === 'select-harem') {
        inspectedHeroId = Number(val)
        haremReaction = ''
        haremStripped = false
        tab = 'harem'
        sfx?.('tap')
        render()
        return
      }
      if (act === 'harem-strip') {
        haremStripped = !haremStripped
        sfx?.('magic')
        render()
        return
      }
      if (act === 'harem-touch' || act === 'flirt-hero') {
        const [rawId, zone = 'chest'] = String(val || inspectedHeroId).split(':')
        const h = heroById(Number(rawId))
        if (!h) return
        if (allOwnedIds(st, gs).includes(h.id)) {
          addHeroReward(st, gs, h.id, 0, 1)
          persistBoth()
        }
        haremReaction = touchLineFor(h, zone)
        if (h.id <= 3 && zone === 'chest') haremStripped = true
        sfx?.('magic')
        toast?.(`${h.name}娇喘微颤（好感 +1）：${haremReaction}`)
        render()
        const artImg = root.querySelector('.gw-hd-art img')
        artImg?.animate?.([{ transform: 'scale(1.03)' }, { transform: 'scale(1)' }], { duration: 360 })
        return
      }
      if (act === 'jump-boudoir') {
        const hid = Number(val)
        if (hid === 4 && window.G?.queenDate) window.G.queenDate()
        else if (hid <= 3 && window.G?.date) window.G.date(hid, window.Wardrobe?.current?.(st, hid) || 'night')
        return
      }
    }

    const onKey = (e) => {
      if (document.querySelector('dialog[open]') || e.altKey || e.ctrlKey || e.metaKey || e.repeat) return
      if (tab !== 'table' || !match) return
      const k = e.key.toLowerCase()
      if (e.key === 'Escape' && match.pendingPrompt) {
        e.preventDefault()
        match.pendingPrompt = null
        render()
        return
      }
      if (match.phase === 'mulligan' && e.key === 'Enter') {
        e.preventDefault()
        finishMulligan(match)
        render()
        return
      }
      if (match.phase === 'roundEnd' && (e.key === 'Enter' || e.key === ' ')) {
        e.preventDefault()
        startNextRound(match)
        render()
        scheduleAiIfNeeded()
        return
      }
      if (match.phase !== 'play' || match.turn !== 'player' || match.player.passed) return
      if (match.pendingPrompt) {
        if (e.key === 'Enter') {
          e.preventDefault()
          playCard(match, 'player', match.pendingPrompt.uid, match.pendingPrompt.options[0])
          selectedHandUid = null
          checkMatchRewards()
          render()
          scheduleAiIfNeeded()
          return
        }
        if (/^[1-9]$/.test(k)) {
          const opt = match.pendingPrompt.options[Number(k) - 1]
          if (opt !== undefined) {
            e.preventDefault()
            playCard(match, 'player', match.pendingPrompt.uid, opt)
            selectedHandUid = null
            checkMatchRewards()
            render()
            scheduleAiIfNeeded()
            return
          }
        }
      }
      if (k === 'p') {
        e.preventDefault()
        passTurn(match, 'player')
        checkMatchRewards()
        render()
        scheduleAiIfNeeded()
      } else if (k === 'l' && !match.player.leaderUsed) {
        e.preventDefault()
        useLeader(match, 'player')
        checkMatchRewards()
        render()
        scheduleAiIfNeeded()
      } else if (/^[1-9]$/.test(k)) {
        const c = match.player.hand[Number(k) - 1]
        if (c) {
          e.preventDefault()
          selectedHandUid = c.uid
          render()
        }
      } else if (e.key === 'Enter' && !e.target?.closest?.('button')) {
        const c = match.player.hand.find((x) => x.uid === selectedHandUid) || match.player.hand[0]
        if (c) {
          e.preventDefault()
          playCard(match, 'player', c.uid)
          selectedHandUid = null
          checkMatchRewards()
          render()
          scheduleAiIfNeeded()
        }
      }
    }
    document.addEventListener('keydown', onKey)
    render()

    return () => {
      clearTimeout(aiTimer)
      clearTimeout(cutinTimer)
      document.removeEventListener('keydown', onKey)
      root.remove()
    }
  }

  function resetState() {
    try {
      localStorage.removeItem(GWENT_KEY)
    } catch {
      // ignore
    }
  }

  window.StarGwent = {
    ROSTER,
    SPECIALS,
    CHAPTERS,
    TONES,
    heroById,
    loadState,
    saveState,
    resetState,
    allOwnedIds,
    heroLevel,
    summonExpanded,
    normalizeDeck,
    buildPresetDeck,
    engine: {
      createMatch,
      mulliganSwap,
      finishMulligan,
      playCard,
      useLeader,
      passTurn,
      startNextRound,
      aiChoose,
      stepAi,
      recalc,
    },
    mount,
  }
})()
