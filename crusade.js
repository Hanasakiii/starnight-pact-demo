// 绯色后宫 · 星夜契约 —— 原型主线：三人小队巨幅立绘多目标回合制打怪升级、20人五属性抽卡、战损爆衣奥义、三阶亲密养成与立项评审台
;(() => {
  'use strict'

  const CRUSADE_KEY = 'starnight.scarlet.crusade.v1'

  const ELEM_META = {
    月: { color: '#c99eff', icon: '🌙', bg: '#4b2570' },
    水: { color: '#7ce8ff', icon: '💧', bg: '#1b4d6e' },
    风: { color: '#8ef5c8', icon: '🍃', bg: '#1c5948' },
    火: { color: '#ff8e7a', icon: '🔥', bg: '#6e202b' },
    光: { color: '#ffe38e', icon: '✦', bg: '#6b4f1d' },
  }

  // 对应 weapon.js 8 套 60fps Canvas 矢量刀光与粒子爆发特效色系
  const FX_BY_ID = {
    1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 7: 7, 8: 8,
    9: 6, 10: 5, 11: 8, 12: 8, 13: 5, 14: 2, 15: 6, 16: 7,
    17: 1, 18: 3, 19: 2, 20: 4,
  }

  // 20 位成年女性伙伴完整 RPG 数值、属性、职能、三技能、第二形态闺房 CG 与爆衣奥义台词
  const ROSTER = [
    {
      id: 1, title: '月影', name: '紫弦', rank: 'SSR', element: '月', role: '强袭', job: '星月弓姬',
      hpBase: 920, atkBase: 245, spd: 118, stripArt: 'boudoir1.webp',
      basic: { name: '星矢连射', desc: '射出月华箭矢造成 100% 月属性伤害，恢复 1 点战技点。' },
      skill: { name: '弦月穿心', kind: 'single', mult: 1.95, vuln: 2, desc: '狙击选中敌方造成 195% 月属性重创，并附加 2 回合【破绽】（受伤 +25%）。' },
      ult: { name: '绯月绝恋 · 终焉一矢', kind: 'single', mult: 3.05, desc: '满绯欲解放裸背星纱，主目标 305% 暴击月光箭雨并溅射全场、击碎 2 层护盾！' },
      whisper: '「弓弦替团长拉满了……瞄准它的弱点射穿之后，今晚露台的紫纱随你解开。」',
      hitLine: '「唔嗯……肩带被震松了……别盯着人家看，下一箭一定讨回来！」',
      cutinLine: '「身体烫得拉不住弓弦了……团长，把积攒的绯欲全部射进去吧♥！」',
      boudoirLine: '「裸背的系带已经落在你掌心了……今夜不看星图，只许看着我亲。」',
    },
    {
      id: 2, title: '碧海', name: '璃歌', rank: 'SSR', element: '水', role: '治愈', job: '潮汐祭司',
      hpBase: 1080, atkBase: 195, spd: 108, stripArt: 'boudoir2.webp',
      basic: { name: '潮音水弹', desc: '凝结潮汐水珠造成 100% 水属性伤害，恢复 1 点战技点。' },
      skill: { name: '圣泉甘露', kind: 'heal', mult: 1.45, desc: '召唤温暖私汤泉涌，为全体出战姐妹恢复 145% 攻击 +18% 上限生命值。' },
      ult: { name: '沧海春宵 · 湿身圣咏', kind: 'healAttack', mult: 2.15, desc: '珍珠微纱尽湿，席卷敌阵造成 215% 水属性冲击并为全队大幅回血与赋盾！' },
      whisper: '「受伤了就缩进我怀里……祭司的圣泉和身子，整晚都替团长温着。」',
      hitLine: '「呀啊……白纱被溅湿贴在胸口了……心跳好快……」',
      cutinLine: '「泉水把全身都浸热了……团长抱紧我，一起迎接这阵潮涌吧♥！」',
      boudoirLine: '「水珠顺着锁骨滑进去了……这池烛光私汤，今晚只陪你一个人泡到天亮。」',
    },
    {
      id: 3, title: '白狐', name: '绯雪', rank: 'SSR', element: '风', role: '破盾', job: '九尾灵枪',
      hpBase: 960, atkBase: 238, spd: 124, stripArt: 'boudoir3.webp',
      basic: { name: '灵狐掠影', desc: '轻盈突刺造成 100% 风属性伤害，恢复 1 点战技点。' },
      skill: { name: '千樱破甲枪', kind: 'break', mult: 1.75, desc: '旋转红线银枪造成 175% 风属性伤害，无视属性直接击碎 2 层弱点护盾！' },
      ult: { name: '九尾迷情 · 红绡乱舞', kind: 'single', mult: 2.95, desc: '褪去巫女外褂解放九尾妖力，造成 295% 毁灭连击并提升自身攻击 25%！' },
      whisper: '「腰窝的金铃一晃就响～团长下令吧，狐狸替你把它的护甲挑开！」',
      hitLine: '「呜喵！外褂滑下来了……不许趁战斗偷瞄狐狸的红蕾丝啦！」',
      cutinLine: '「九条尾巴都热得竖起来了……看招！打赢这场就钻进团长被窝领赏♥！」',
      boudoirLine: '「红线和金铃都缠在你手腕上了……今晚狐狸的耳朵和尾巴根，任凭团长欺负。」',
    },
    {
      id: 4, title: '赤龙', name: '焰姬', rank: 'UR', element: '火', role: '强袭', job: '赤龙女王',
      hpBase: 1180, atkBase: 285, spd: 115, stripArt: 'boudoir4.webp',
      basic: { name: '龙炎吐息', desc: '挥洒灼热龙焰造成 105% 火属性伤害，恢复 1 点战技点。' },
      skill: { name: '黑曜焚城', kind: 'aoe', mult: 2.05, vuln: 2, desc: '倾泻王权龙火横扫敌方全体造成 205% 火属性爆发，并灼烧软化护甲 2 回合！' },
      ult: { name: '赤龙天陨 · 龙榻臣服', kind: 'aoe', mult: 3.35, desc: 'UR 女皇龙榻金身解放，轰出 335% 焚天真火横扫全场并击碎 3 层弱点护盾！' },
      whisper: '「本王亲自替你压阵，区区孽畜也敢挡路？打完早点回寝宫侍奉本王。」',
      hitLine: '「啧……黑丝腿环被蹭乱了，竟敢惹火本王！」',
      cutinLine: '「龙火把胸口烧得滚烫……睁大眼看着，这一击连同本王的炽热一并赐予你♥！」',
      boudoirLine: '「王冠早卸了，黑丝长腿也缠在你腰上了……天亮之前不准下本王的龙榻。」',
    },
    {
      id: 5, title: '绯红', name: '绛雪', rank: 'SR', element: '火', role: '强袭', job: '绯焰女帝',
      hpBase: 900, atkBase: 222, spd: 111,
      basic: { name: '红莲火扇', desc: '扇出绯红火羽造成 100% 火属性伤害，恢复 1 点战技点。' },
      skill: { name: '迷情焰舞', kind: 'aoe', mult: 1.65, desc: '贴身旋舞引爆全场火印，对敌方全体造成 165% 火属性群伤！' },
      ult: { name: '绯焰焚宵 · 艳帝盛装', kind: 'single', mult: 2.75, desc: '吊带红裙烈焰绽放，造成 275% 火属性爆发并击碎 2 层护盾！' },
      whisper: '「红雾漫上来的时候，记得牵紧本帝的手哦。」',
      hitLine: '「嗯哼……吊带袜扣子差点崩开，好险……」',
      cutinLine: '「热得受不了了……让这团欲火把它们统统烧成灰烬♥！」',
      boudoirLine: '「欠你的那支贴身脱衣舞，今晚关起门跳到你满意为止。」',
    },
    {
      id: 6, title: '紫月', name: '瑶光', rank: 'SR', element: '月', role: '破盾', job: '月影魔女',
      hpBase: 890, atkBase: 218, spd: 114,
      basic: { name: '紫晶星芒', desc: '折射紫月魔弹造成 100% 月属性伤害，恢复 1 点战技点。' },
      skill: { name: '月镜碎甲', kind: 'break', mult: 1.7, vuln: 2, desc: '降下紫月重力场造成 170% 月属性伤害，击碎 2 层护盾并附加破绽。' },
      ult: { name: '暗夜星暴 · 魔女沉沦', kind: 'single', mult: 2.72, desc: '半透紫纱魔力暴走，倾泻 272% 月属性奥义重击！' },
      whisper: '「魔镜里照出的可不是怪物……是团长刚才偷瞄我胸口的眼神哦。」',
      hitLine: '「呀……薄纱袖口被扯开了……」',
      cutinLine: '「魔力在血管里发烫……替人家接住这发禁忌星暴♥！」',
      boudoirLine: '「白丝长腿都盘在你膝上了……今晚教教魔女什么叫真正的快乐好不好？」',
    },
    {
      id: 7, title: '翡翠', name: '夜莺', rank: 'SR', element: '风', role: '破盾', job: '翡翠影刃',
      hpBase: 870, atkBase: 228, spd: 128,
      basic: { name: '疾风割裂', desc: '瞬身挥刃造成 100% 风属性伤害，恢复 1 点战技点。' },
      skill: { name: '影袭破绽', kind: 'break', mult: 1.76, desc: '绕至死角刺击造成 176% 风属性伤害，直接削去 2 层弱点护盾！' },
      ult: { name: '翠影绝杀 · 贴身暗香', kind: 'single', mult: 2.8, desc: '黑丝影刃极速连斩，造成 280% 风属性致命暴击！' },
      whisper: '「影子已经贴到它背后了……只要团长一声令下。」',
      hitLine: '「唔……皮带勒进大腿肉里了……」',
      cutinLine: '「呼吸乱成这样还怎么潜行……一鼓作气解决它，回去让你抱紧♥！」',
      boudoirLine: '「匕首卸在枕边了……今晚不巡夜，就贴在你胸口睡一整晚。」',
    },
    {
      id: 8, title: '圣辉', name: '艾琳', rank: 'SR', element: '光', role: '守护', job: '圣光女骑士',
      hpBase: 1220, atkBase: 185, spd: 102,
      basic: { name: '圣剑斩击', desc: '挥动圣光长剑造成 100% 光属性伤害，恢复 1 点战技点。' },
      skill: { name: '圣誓白丝壁垒', kind: 'shield', mult: 1.55, desc: '展开圣洁光翼，为全队附加相当于 155% 攻击 +15% 生命的坚固护盾！' },
      ult: { name: '破戒圣裁 · 骑士献身', kind: 'shieldAttack', mult: 2.35, desc: '轰出 235% 光属性裁决之剑，同时为全队刷新高额圣光护盾！' },
      whisper: '「纯白胸甲底下只穿了团长送的丝绸衬裙……无论什么攻击我都会挡在你身前！」',
      hitLine: '「啊……铠甲系带松了……女骑士绝不会后退半步！」',
      cutinLine: '「连圣光都变得这么羞人滚烫……为了团长，艾琳甘愿献出一切♥！」',
      boudoirLine: '「盔甲全都卸下来了……只剩这双白丝长袜，今晚任凭团长发落。」',
    },
    {
      id: 9, title: '魅夜', name: '莉莉丝', rank: 'UR', element: '月', role: '强袭', job: '深渊魅魔夜皇',
      hpBase: 1150, atkBase: 292, spd: 122, stripArt: 'boudoir9.webp',
      basic: { name: '魅尾鞭挞', desc: '心形魔尾抽击造成 105% 月属性伤害，恢复 1 点战技点。' },
      skill: { name: '摄魂榨取', kind: 'drain', mult: 2.0, desc: '魅惑侵蚀敌方造成 200% 月属性伤害，并将伤害的 35% 转化为全队生命！' },
      ult: { name: '深渊春梦 · 夜皇骑乘', kind: 'aoe', mult: 3.4, desc: 'UR 魅魔紫纱真身解放，席卷敌阵 340% 毁灭暴击并为全队灌注 +30% 绯欲！' },
      whisper: '「尾巴尖已经缠住团长的腰了哦……快下令吧，早点打完早点回寝宫喂饱我♥」',
      hitLine: '「唔嗯♥ 这种程度的小刺激，只会让魅魔越来越兴奋呢～」',
      cutinLine: '「哈啊……浑身都在发烫发颤……把你的精气连同灵魂统统献给本皇吧♥！」',
      boudoirLine: '「居然把魅魔夜皇宠到腿软求饶……今晚整座深渊王座，本皇亲自骑乘侍寝。」',
    },
    {
      id: 10, title: '血月', name: '瑟琳娜', rank: 'UR', element: '火', role: '强袭', job: '绯红伯爵夫人',
      hpBase: 1140, atkBase: 288, spd: 116, stripArt: 'boudoir10.webp',
      basic: { name: '猩红酒刃', desc: '晃动红酒化刃造成 105% 火属性伤害，恢复 1 点战技点。' },
      skill: { name: '鲜血盛宴', kind: 'drain', mult: 1.98, vuln: 2, desc: '撕裂敌方造成 198% 火属性伤害，附加 2 回合破绽并汲取生命恢复全队。' },
      ult: { name: '血月赐爵 · 绯红初拥', kind: 'aoe', mult: 3.32, desc: '高开叉红丝绒绽放血月领域，横扫全场造成 332% 火属性致命斩杀！' },
      whisper: '「高脚杯里晃着的是红酒还是你的心跳？打赢这场，把脖子凑过来让本夫人尝一口。」',
      hitLine: '「嘶……红酒洒进乳沟里了，连吊带都湿透了……」',
      cutinLine: '「多么甜美的躁动……在本夫人的裙摆下化作灰烬吧♥！」',
      boudoirLine: '「胸口的酒痕还没干呢……还不快低头替本夫人一寸寸舔干净？」',
    },
    {
      id: 11, title: '堕天', name: '米迦勒', rank: 'UR', element: '光', role: '治愈', job: '失乐园炽天使',
      hpBase: 1260, atkBase: 265, spd: 114, stripArt: 'boudoir11.webp',
      basic: { name: '圣羽光辉', desc: '挥洒金羽造成 105% 光属性伤害，恢复 1 点战技点。' },
      skill: { name: '圣堕恩典', kind: 'heal', mult: 1.65, buffAtk: true, desc: '张开六翼圣光，为全队恢复 165% 攻击 +22% 生命并赋予攻击增幅！' },
      ult: { name: '失乐园神迹 · 折翼沉沦', kind: 'healAttack', mult: 2.65, desc: '纯白婚纱束衣解放，轰出 265% 炽天圣焰破盾并令全队满溢回春！' },
      whisper: '「纯白羽翼一碰到团长的手就烫得发抖……今晚带我一起堕落好不好？」',
      hitLine: '「啊……光环歪了，白纱胸衣裂开了一道口子……」',
      cutinLine: '「神明已经闭上眼了……抱紧我，见证天使为你堕落的极乐神迹♥！」',
      boudoirLine: '「光环掉在枕头边了……教教什么都不懂的天使，什么叫人间欢愉吧……」',
    },
    {
      id: 12, title: '金蔷薇', name: '薇薇安', rank: 'SSR', element: '光', role: '守护', job: '皇家女仆长',
      hpBase: 1160, atkBase: 205, spd: 109,
      basic: { name: '银盘飞刃', desc: '优雅挥击造成 100% 光属性伤害，恢复 1 点战技点。' },
      skill: { name: '贴身侍奉礼仪', kind: 'shield', mult: 1.5, buffAtk: true, desc: '奉上皇家红茶，为全队张开 150% 护盾并提升全队攻击力 20%！' },
      ult: { name: '女仆长的秘密特训', kind: 'shieldAttack', mult: 2.5, desc: '掀起蕾丝围裙释放 250% 光属性华丽连击，并为全队补充厚实护盾！' },
      whisper: '「热茶、薰香和暖床都备妥了……主人若想先品尝女仆长，随时可以摇铃。」',
      hitLine: '「呀……蕾丝围裙被扯乱了，有失女仆体统……」',
      cutinLine: '「弄脏主人的视线不可饶恕……请欣赏女仆长毫无保留的贴身侍奉♥！」',
      boudoirLine: '「白丝吊带还留着为你沏茶时的余温……今晚女仆长跪在床边听候差遣。」',
    },
    {
      id: 13, title: '幻纱', name: '莎乐美', rank: 'SSR', element: '火', role: '破盾', job: '砂海魅舞娘',
      hpBase: 940, atkBase: 242, spd: 125,
      basic: { name: '金铃旋舞', desc: '腰链飞旋造成 100% 火属性伤害，恢复 1 点战技点。' },
      skill: { name: '七重幻纱破', kind: 'break', mult: 1.8, vuln: 2, desc: '魅惑贴身热舞造成 180% 火属性伤害，击碎 2 层护盾并令敌方酥麻破防！' },
      ult: { name: '砂海极乐 · 面纱滑落', kind: 'single', mult: 2.92, desc: '褪下面纱释放 292% 火属性狂热舞步，瞬间榨干敌方防线！' },
      whisper: '「赢下一场，腰上的金链就由团长亲手解开一圈哦～」',
      hitLine: '「唔……金鳞胸衣勒得好紧，汗都流进肚脐了……」',
      cutinLine: '「面纱滑下来了……看着我的眼睛，沉溺在这支极乐艳舞里吧♥！」',
      boudoirLine: '「跳得浑身香汗淋漓……还不快抱我去波斯软毯上好好疼爱？」',
    },
    {
      id: 14, title: '霜华', name: '雪乃', rank: 'SSR', element: '水', role: '守护', job: '冰泉雪巫女',
      hpBase: 1120, atkBase: 215, spd: 106,
      basic: { name: '冰晶折扇', desc: '挥扇凝冰造成 100% 水属性伤害，恢复 1 点战技点。' },
      skill: { name: '雪夜私汤结界', kind: 'shield', mult: 1.52, desc: '唤起雾气缭绕的冰泉护幕，为全队提供 152% 护盾并减免来袭伤害。' },
      ult: { name: '破戒吹雪 · 湿羽抱拥', kind: 'shieldAttack', mult: 2.55, desc: '滑落白羽织释放 255% 极寒风暴，击碎 2 层护盾并庇护全军！' },
      whisper: '「羽织湿透贴在身上好凉……打完这场，躲进团长怀里捂热好不好？」',
      hitLine: '「呀啊……冰纱领口敞到胸口下面了……」',
      cutinLine: '「冰雪全被你的体温融化了……巫女今晚彻底破戒了♥！」',
      boudoirLine: '「雪夜私汤冒着热气呢……过来替我解开湿透的腰带，陪你泡到天明。」',
    },
    {
      id: 15, title: '冥蝶', name: '椿', rank: 'SSR', element: '月', role: '治愈', job: '彼岸大花魁',
      hpBase: 1090, atkBase: 212, spd: 107,
      basic: { name: '紫烟迷蝶', desc: '轻吐烟圈化蝶造成 100% 月属性伤害，恢复 1 点战技点。' },
      skill: { name: '红绡催情香', kind: 'heal', mult: 1.48, buffAtk: true, desc: '点燃花魁秘香，恢复全队 148% 生命并为全队注入 +20% 绯欲值！' },
      ult: { name: '彼岸春宵 · 花魁膝枕', kind: 'healAttack', mult: 2.38, desc: '黑纱和服半褪，造成 238% 月属性魅惑冲击并大幅治愈全队！' },
      whisper: '「烟管里的催情香才燃了一半……枕在姐姐软绵绵的大腿上歇会儿？」',
      hitLine: '「呼……发簪晃松了，胸口衣襟都散开了呢……」',
      cutinLine: '「良宵苦短，奴家这就用红绡帐里的秘术送它上路♥！」',
      boudoirLine: '「发簪散了一枕头……不愧是奴家看中的冤家，今晚红绡帐里不醉不归。」',
    },
    {
      id: 16, title: '怒涛', name: '卡琳娜', rank: 'SSR', element: '风', role: '强袭', job: '绯海女船长',
      hpBase: 1040, atkBase: 246, spd: 117,
      basic: { name: '海盗火铳', desc: '拔枪轰击造成 100% 风属性伤害，恢复 1 点战技点。' },
      skill: { name: '狂澜登舷斩', kind: 'aoe', mult: 1.72, buffAtk: true, desc: '率队排炮齐射对敌方全体造成 172% 风属性群伤，并振奋全队攻击力 20%！' },
      ult: { name: '怒涛舰炮 · 船长室征服', kind: 'single', mult: 2.98, desc: '敞开船长红袍齐射 298% 狂风炮火，瞬间轰碎敌军甲胄！' },
      whisper: '「战利品归你，船长室的大床也归你！跟老娘并肩大干一场吧！」',
      hitLine: '「啧！紧身皮束衣都被划开一道缝！」',
      cutinLine: '「全舰主炮对准核心——打赢这场回船长室喝交杯酒♥！」',
      boudoirLine: '「输给你的雄风了……船长帽归你戴，今晚这具身子归你掌舵！」',
    },
    {
      id: 17, title: '夜影', name: '罗莎', rank: 'SR', element: '月', role: '破盾', job: '假面女密探',
      hpBase: 880, atkBase: 224, spd: 129,
      basic: { name: '暗香飞针', desc: '射出淬毒银针造成 100% 月属性伤害，恢复 1 点战技点。' },
      skill: { name: '蕾丝绞杀索', kind: 'break', mult: 1.74, vuln: 2, desc: '贴身缠绕造成 174% 月属性伤害，击碎 2 层护盾并暴露敌方弱点。' },
      ult: { name: '假面卸落 · 密探臣服', kind: 'single', mult: 2.76, desc: '黑蕾丝紧身衣极速突刺，造成 276% 月属性致命一击！' },
      whisper: '「紧身衣拉链卡在胸口了……打完这场帮我拉下来好不好？」',
      hitLine: '「唔……蕾丝眼罩歪了……」',
      cutinLine: '「底牌和弱点全看穿了——一击贯穿它♥！」',
      boudoirLine: '「既然摘下了密探的假面，团长可要一辈子贴身收留我了。」',
    },
    {
      id: 18, title: '双生', name: '琥珀', rank: 'SR', element: '风', role: '强袭', job: '金铃猫舞娘',
      hpBase: 890, atkBase: 220, spd: 126,
      basic: { name: '猫爪挠击', desc: '灵巧飞扑造成 100% 风属性伤害，恢复 1 点战技点。' },
      skill: { name: '金铃急旋', kind: 'single', mult: 1.85, desc: '摇响颈间金铃连续抓击，造成 185% 风属性高暴击伤害！' },
      ult: { name: '猫娘发情夜 · 狂乱抓击', kind: 'single', mult: 2.74, desc: '金纱飞扬疾风乱舞，造成 274% 风属性爆发连打！' },
      whisper: '「喵呜～团长摸摸我的猫耳朵，人家打怪会更卖力哦！」',
      hitLine: '「喵啊！肚皮上的金链晃得好痒！」',
      cutinLine: '「浑身热得直打呼噜喵……看琥珀把坏家伙抓成碎片♥！」',
      boudoirLine: '「肚皮都翻给团长揉了喵……今晚就蜷在你怀里睡，不准推开我！」',
    },
    {
      id: 19, title: '星纱', name: '露娜', rank: 'SR', element: '水', role: '治愈', job: '幻镜占星师',
      hpBase: 980, atkBase: 192, spd: 110,
      basic: { name: '星盘水光', desc: '引动星露造成 100% 水属性伤害，恢复 1 点战技点。' },
      skill: { name: '星辉霁月露', kind: 'heal', mult: 1.4, desc: '降下清澈星露，恢复全队 140% 攻击 +16% 生命并抚平伤痛。' },
      ult: { name: '命定侍寝夜 · 星河倾泻', kind: 'healAttack', mult: 2.25, desc: '高开叉星纱飞舞，造成 225% 水属性星河冲击并治愈全军！' },
      whisper: '「星盘算出今晚宜讨伐、更宜侍寝……薄纱底下我可什么都没穿哦。」',
      hitLine: '「呀……高开叉裙摆被风吹起来了……」',
      cutinLine: '「群星都在见证我们的契约……化作星河淹没它吧♥！」',
      boudoirLine: '「占卜早就告诉我今晚会彻底属于你……快掀开星纱进来吧。」',
    },
    {
      id: 20, title: '绯羽', name: '克洛伊', rank: 'SR', element: '火', role: '破盾', job: '丝巾怪盗娘',
      hpBase: 900, atkBase: 225, spd: 123,
      basic: { name: '绯羽飞牌', desc: '掷出火焰塔罗造成 100% 火属性伤害，恢复 1 点战技点。' },
      skill: { name: '偷香盗甲术', kind: 'break', mult: 1.78, buffAtk: true, desc: '华丽掠过敌身造成 178% 火属性伤害，窃取 2 层护盾并鼓舞全队！' },
      ult: { name: '怪盗预告函 · 偷心礼花', kind: 'single', mult: 2.78, desc: '燕尾礼服之下黑丝闪耀，引爆 278% 绚烂火焰礼花！' },
      whisper: '「怪盗今晚先替团长偷走魔物的核心，回房再偷走你的心～」',
      hitLine: '「唔嗯……束腰马甲扣子松了一颗！」',
      cutinLine: '「华丽谢幕的时间到啦——连同你的视线一起夺走♥！」',
      boudoirLine: '「失手被团长抓个正着……丝巾给你，今晚怪盗甘愿被你绑在床头。」',
    },
  ].map((h) => ({ ...h, full: h.title + '·' + h.name, fxId: FX_BY_ID[h.id] || 1 }))

  // 12 关主线打怪升级：双目标前排护卫+首领编队、7 套私密闺房褪衣 CG + 5 段实机动态 MP4 剧情视频节点
  const STAGES = [
    {
      id: 1, code: '1-1', chapter: 1, chapterName: '第一章 · 星港裂隙',
      name: '裂隙噬魂魔蛾', bg: 'view1.webp', foeId: 1,
      hp: 1550, atk: 125, toughness: 2, weak: ['月', '水', '风'],
      recLv: 1, rewardTickets: 2, xp: 110,
      desc: '游荡在观星台裂隙外的嗜香魔蛾，命中月/水/风弱点可瞬间击破护盾使其眩晕。',
      unlockNote: '首战直升 Lv.2 · 赠契约信 ×2 + 催情香 ×2',
    },
    {
      id: 2, code: '1-2', chapter: 1, chapterName: '第一章 · 星港裂隙',
      name: '深海触手晶兽', bg: 'view2.webp', foeId: 10,
      vanguard: { name: '潮汐触手幼体', foeId: 6 },
      hp: 2350, atk: 148, toughness: 3, weak: ['风', '月', '火'],
      recLv: 2, rewardTickets: 2, xp: 135,
      desc: '双目标协同战！可点击敌方切换集火前排幼体，或直接用破盾战技打断主怪蓄力！',
      unlockOutfit: { heroId: 3, art: 'boudoir3.webp', title: '白狐·绯雪「红绡蕾丝金铃」私密装扮' },
      unlockNote: '解锁服装 CG：绯雪「红绡蕾丝金铃」',
    },
    {
      id: 3, code: '1-3', chapter: 1, chapterName: '第一章 · 星港裂隙', isBoss: true,
      name: '【首领】翡翠魅影翼魔', bg: 'view3.webp', foeId: 15,
      vanguard: { name: '翡翠护翼魔侍', foeId: 12 },
      hp: 3600, atk: 175, toughness: 3, weak: ['月', '火', '光'],
      recLv: 3, rewardTickets: 6, xp: 190,
      desc: '第一章关底首领！蓄满 100% 绯欲槽释放全屏爆衣必杀技，一举横扫护卫与翼魔核心！',
      unlockVideo: { key: 'v1', file: 'story0.mp4', heroId: 1, title: '《星夜初契 · 露台解纱》实机剧情短片', caption: '首战告捷的星夜露台，紫弦卸下弓弦贴入你怀中，夜风吹开颈后暗扣……' },
      unlockNote: '触发剧情视频《星夜初契》+ 契约信 ×6',
    },
    {
      id: 4, code: '2-1', chapter: 2, chapterName: '第二章 · 绯雾私汤',
      name: '紫月窥视魔眼', bg: 'view4.webp', foeId: 20,
      vanguard: { name: '迷雾噬梦水母', foeId: 14 },
      hp: 4300, atk: 198, toughness: 3, weak: ['风', '光', '水'],
      recLv: 4, rewardTickets: 2, xp: 200,
      desc: '潜伏在温泉雾气中的魔眼与水母编队，会释放精神扫射，注意让璃歌或露娜及时治疗。',
      unlockNote: '角色升级提速 · 赠契约信 ×2 + 催情香 ×2',
    },
    {
      id: 5, code: '2-2', chapter: 2, chapterName: '第二章 · 绯雾私汤',
      name: '失控圣铠魔卫', bg: 'view5.webp', foeId: 25,
      vanguard: { name: '断剑魔甲哨兵', foeId: 18 },
      hp: 5300, atk: 220, toughness: 4, weak: ['水', '火', '月'],
      recLv: 5, rewardTickets: 3, xp: 230,
      desc: '双盾重甲编队，用破盾角色击碎护盾或用焰姬群攻龙火同时灼烧双敌！',
      unlockOutfit: { heroId: 2, art: 'boudoir2.webp', title: '碧海·璃歌「烛光湿身微纱」私密装扮' },
      unlockNote: '解锁服装 CG：璃歌「烛光湿身微纱」',
    },
    {
      id: 6, code: '2-3', chapter: 2, chapterName: '第二章 · 绯雾私汤', isBoss: true,
      name: '【首领】冰泉妖巫 · 雪乃魅影', bg: 'view6.webp', foeId: 10, bossHeroId: 14,
      vanguard: { name: '寒泉护法晶兽', foeId: 8 },
      hp: 6800, atk: 245, toughness: 4, weak: ['火', '风', '月'],
      recLv: 6, rewardTickets: 5, xp: 280, giftHero: 14,
      desc: '被绯雾侵蚀心智的雪巫女首领！破防或压低血线可击溃其衣襟，获胜结契 SSR 雪乃！',
      unlockVideo: { key: 'v2', file: 'after2.mp4', heroId: 2, title: '《潮汐私汤 · 湿身共浴》动态剧情视频', caption: '热气氤氲的私汤池畔，湿透的珍珠白纱紧贴酥胸，璃歌羞红着脸牵住你的手指……' },
      unlockNote: '结契 SSR 雪乃 + 触发视频《潮汐私汤》',
    },
    {
      id: 7, code: '3-1', chapter: 3, chapterName: '第三章 · 红绡魔堡',
      name: '绯红狂热蝶群', bg: 'view7.webp', foeId: 5,
      vanguard: { name: '催情毒粉夜蛾', foeId: 4 },
      hp: 7800, atk: 270, toughness: 3, weak: ['水', '光', '月'],
      recLv: 8, rewardTickets: 3, xp: 300,
      desc: '散布催情花粉的魔蝶双群，受击会令女主娇喘加速蓄满绯欲，反手用奥义清场！',
      unlockNote: '高额经验 +300 · 赠契约信 ×3 + 催情香 ×2',
    },
    {
      id: 8, code: '3-2', chapter: 3, chapterName: '第三章 · 红绡魔堡',
      name: '暗夜重装审判者', bg: 'view8.webp', foeId: 25,
      vanguard: { name: '红绡铁卫魔像', foeId: 22 },
      hp: 9200, atk: 295, toughness: 4, weak: ['月', '火', '风'],
      recLv: 9, rewardTickets: 3, xp: 340,
      desc: '镇守古堡长廊的重甲双卫，提前开启艾琳或薇薇安的全队护盾可无伤接下重劈。',
      unlockOutfit: { heroId: 1, art: 'boudoir1.webp', title: '月影·紫弦「裸背蕾丝晚礼」私密装扮' },
      unlockNote: '解锁服装 CG：紫弦「裸背蕾丝晚礼」',
    },
    {
      id: 9, code: '3-3', chapter: 3, chapterName: '第三章 · 红绡魔堡', isBoss: true,
      name: '【首领】血月盛宴 · 瑟琳娜伯爵', bg: 'view9.webp', foeId: 30, bossHeroId: 10,
      vanguard: { name: '猩红夜蝠眷属', foeId: 19 },
      hp: 11800, atk: 325, toughness: 4, weak: ['光', '水', '月'],
      recLv: 11, rewardTickets: 6, xp: 420,
      desc: 'UR 血月伯爵夫人亲自迎战！击破护盾可令女伯爵现场战损褪衣显露红酒蕾丝真容！',
      unlockOutfit: { heroId: 10, art: 'boudoir10.webp', title: '血月·瑟琳娜「红酒蕾丝吊带」UR 闺房装扮' },
      unlockVideo: { key: 'v3', file: 'after3.mp4', heroId: 3, title: '《红绡铃音 · 彻夜缠绵》动态剧情视频', caption: '古堡红烛摇曳，绯雪滑落半边黑金花嫁外衣，系着金铃的红线在指间轻轻绷紧……' },
      unlockNote: '解锁瑟琳娜 UR 闺房装 + 视频《红绡铃音》',
    },
    {
      id: 10, code: '4-1', chapter: 4, chapterName: '第四章 · 绯夜王座',
      name: '黑曜烬火孽龙', bg: 'view8.webp', foeId: 30,
      vanguard: { name: '熔岩龙鳞战卫', foeId: 27 },
      hp: 13800, atk: 355, toughness: 4, weak: ['水', '月', '光'],
      recLv: 12, rewardTickets: 4, xp: 450,
      desc: '盘踞王座阶梯的成年魔龙与战卫，获胜解锁赤龙女王·焰姬专属黑金蕾丝龙榻装！',
      unlockOutfit: { heroId: 4, art: 'boudoir4.webp', title: '赤龙·焰姬「龙榻黑金蕾丝」UR 闺房装扮' },
      unlockNote: '解锁焰姬 UR 闺房装 + 经验 +450',
    },
    {
      id: 11, code: '4-2', chapter: 4, chapterName: '第四章 · 绯夜王座', isBoss: true,
      name: '【首领】失乐园折翼 · 米迦勒', bg: 'view7.webp', foeId: 25, bossHeroId: 11,
      vanguard: { name: '失乐园堕羽卫', foeId: 24 },
      hp: 16500, atk: 385, toughness: 5, weak: ['月', '火', '风'],
      recLv: 14, rewardTickets: 5, xp: 520,
      desc: '圣洁与情欲交织的六翼炽天使首领，击溃护盾见证天使纯白婚纱束衣破戒沉沦！',
      unlockOutfit: { heroId: 11, art: 'boudoir11.webp', title: '堕天·米迦勒「纯白破戒婚纱」UR 闺房装扮' },
      unlockVideo: { key: 'v4', file: 'story1.mp4', heroId: 2, title: '《神殿圣咏 · 破戒良宵》动态剧情视频', caption: '圣殿帷幕落下，褪去庄严圣衣的少女在月光下向你敞开怀抱……' },
      unlockNote: '解锁米迦勒 UR 闺房装 + 视频《神殿圣咏》',
    },
    {
      id: 12, code: '4-3', chapter: 4, chapterName: '第四章 · 绯夜王座', isBoss: true,
      name: '【终章首领】深渊魅魔夜皇 · 莉莉丝', bg: 'view9.webp', foeId: 30, bossHeroId: 9,
      vanguard: { name: '深渊孽龙亲卫', foeId: 29 },
      hp: 21000, atk: 420, toughness: 5, weak: ['光', '火', '风', '水'],
      recLv: 16, rewardTickets: 10, xp: 680,
      desc: '统御深渊魅魔与孽龙的终章女皇！击破她的防线令魅魔夜皇褪衣臣服、彻夜侍寝！',
      unlockOutfit: { heroId: 9, art: 'boudoir9.webp', title: '魅夜·莉莉丝「深渊魅紫束衣」UR 闺房装扮' },
      unlockVideo: { key: 'v5', file: 'after1.mp4', heroId: 1, title: '《绯月王座 · 群芳侍寝》终章庆典视频', caption: '深渊裂隙平息，群芳齐聚绯月寝宫，漫长而滚烫的庆功良宵才刚刚揭幕……' },
      unlockNote: '解锁莉莉丝 UR 闺房装 + 终章十连与侍寝视频',
    },
  ]

  function heroById(id) {
    return ROSTER.find((h) => h.id === Number(id)) || null
  }
  function stageById(id) {
    return STAGES.find((s) => s.id === Number(id)) || STAGES[0]
  }

  // 每位角色在达到三阶好感(♥20)或通关对应首领后，均可鉴赏专属侍寝动态视频节点
  function videoStageForHero(heroId) {
    const direct = STAGES.find((s) => s.unlockVideo?.heroId === heroId)
    if (direct) return direct
    const map = {
      4: 12, 9: 12, 10: 9, 11: 11, 12: 11, 13: 9, 14: 6, 15: 9,
      16: 3, 17: 3, 18: 9, 19: 6, 20: 12, 5: 9, 6: 3, 7: 3, 8: 11,
    }
    return stageById(map[heroId] || 3)
  }

  function levelStats(hero, lv) {
    const L = Math.max(1, lv || 1)
    const maxHp = Math.round(hero.hpBase * (1 + (L - 1) * 0.145))
    const atk = Math.round(hero.atkBase * (1 + (L - 1) * 0.135))
    const power = Math.round(maxHp * 0.34 + atk * 3.9 + hero.spd * 2)
    return { lv: L, maxHp, atk, spd: hero.spd, power }
  }

  function freshState() {
    return {
      v: 1,
      owned: [3, 8, 12],
      copies: {},
      xp: {},
      bonds: {},
      draws: 0,
      srStreak: 0,
      noUR: 0,
      commanderXp: 0,
      squad: [1, 3, 2],
      cleared: [],
      outfits: [],
      videos: [],
      gifts: 3, // 初始附赠 3 瓶【催情绯香】，可在后宫图鉴直接喂养冲刺三阶好感！
      wearStrip: [], // 开启「常驻褪衣出战」的角色 ID 列表
    }
  }

  function loadState(storage = globalThis.localStorage) {
    const base = freshState()
    try {
      const raw = storage?.getItem?.(CRUSADE_KEY)
      if (!raw) return base
      const p = JSON.parse(raw)
      if (!p || typeof p !== 'object') return base
      return {
        ...base,
        owned: Array.isArray(p.owned)
          ? [...new Set([...base.owned, ...p.owned.filter((n) => Number.isInteger(n) && n >= 1 && n <= 20)])]
          : base.owned,
        copies: p.copies && typeof p.copies === 'object' ? { ...p.copies } : {},
        xp: p.xp && typeof p.xp === 'object' ? { ...p.xp } : {},
        bonds: p.bonds && typeof p.bonds === 'object' ? { ...p.bonds } : {},
        draws: Number.isInteger(p.draws) && p.draws >= 0 ? p.draws : 0,
        srStreak: Number.isInteger(p.srStreak) && p.srStreak >= 0 ? p.srStreak : 0,
        noUR: Number.isInteger(p.noUR) && p.noUR >= 0 ? p.noUR : 0,
        commanderXp: Number.isInteger(p.commanderXp) && p.commanderXp >= 0 ? p.commanderXp : 0,
        squad: Array.isArray(p.squad) ? p.squad.filter((n) => Number.isInteger(n) && n >= 1 && n <= 20).slice(0, 3) : base.squad,
        cleared: Array.isArray(p.cleared) ? [...new Set(p.cleared.filter((n) => Number.isInteger(n) && n >= 1 && n <= 12))] : [],
        outfits: Array.isArray(p.outfits) ? [...new Set(p.outfits.filter((s) => typeof s === 'string'))] : [],
        videos: Array.isArray(p.videos) ? [...new Set(p.videos.filter((s) => typeof s === 'string'))] : [],
        gifts: Number.isInteger(p.gifts) && p.gifts >= 0 ? p.gifts : base.gifts,
        wearStrip: Array.isArray(p.wearStrip) ? [...new Set(p.wearStrip.filter((n) => Number.isInteger(n) && n >= 1 && n <= 20))] : [],
      }
    } catch {
      return base
    }
  }

  function saveState(cs, storage = globalThis.localStorage) {
    try {
      storage?.setItem?.(CRUSADE_KEY, JSON.stringify(cs))
    } catch {}
  }

  function resetState(storage = globalThis.localStorage) {
    try {
      storage?.removeItem?.(CRUSADE_KEY)
    } catch {}
  }

  function allOwnedIds(st, cs) {
    const mainOwned = Array.isArray(st?.pool?.owned) ? st.pool.owned : [1, 2]
    return [...new Set([...mainOwned, ...(cs?.owned || [])])].filter((id) => id >= 1 && id <= 20).sort((a, b) => a - b)
  }

  function heroTotalXp(st, cs, id) {
    if (id <= 8) {
      return (st?.xp?.[id] || 0) + (cs?.xp?.[id] || 0) + 30 * (st?.pool?.copies?.[id] || 0) + 50 * (cs?.copies?.[id] || 0)
    }
    return (cs?.xp?.[id] || 0) + 50 * (cs?.copies?.[id] || 0)
  }

  function heroLevel(st, cs, id) {
    return Math.min(30, 1 + Math.floor(heroTotalXp(st, cs, id) / 100))
  }

  function commanderLevel(cs) {
    return Math.min(30, 1 + Math.floor((cs?.commanderXp || 0) / 150))
  }

  function heroBond(st, cs, id) {
    return (id <= 8 ? st?.bonds?.[id] || 0 : 0) + (cs?.bonds?.[id] || 0)
  }

  function addHeroProgress(st, cs, id, addXp, addBond) {
    if (id <= 8) {
      if (st?.xp && addXp > 0) st.xp[id] = (st.xp[id] || 0) + addXp
      if (st?.bonds && addBond > 0) st.bonds[id] = (st.bonds[id] || 0) + addBond
    } else {
      if (addXp > 0) cs.xp[id] = (cs.xp[id] || 0) + addXp
      if (addBond > 0) cs.bonds[id] = (cs.bonds[id] || 0) + addBond
    }
  }

  function isStripUnlocked(st, cs, hero) {
    if (!hero) return false
    const bond = heroBond(st, cs, hero.id)
    if (bond >= 10) return true
    if (hero.stripArt && cs.outfits.includes(hero.stripArt)) return true
    return false
  }

  // 赠送【催情绯香】提升 +5 好感度与 +35 经验，并在达到 10 好感时自动解锁闺房褪衣 CG
  function giftIncense(st, cs, heroId) {
    const h = heroById(heroId)
    if (!h) return { ok: false, reason: '未找到该角色' }
    if ((cs.gifts || 0) < 1) return { ok: false, reason: '催情绯香不足，通关任意主线讨伐即可掉落！' }
    if (!allOwnedIds(st, cs).includes(h.id)) return { ok: false, reason: '请先在召唤或关卡中结契该伙伴' }
    cs.gifts--
    addHeroProgress(st, cs, h.id, 35, 5)
    const bond = heroBond(st, cs, h.id)
    let newlyUnlockedArt = null
    if (bond >= 10 && h.stripArt && !cs.outfits.includes(h.stripArt)) {
      cs.outfits.push(h.stripArt)
      newlyUnlockedArt = h.stripArt
    }
    const vStage = videoStageForHero(h.id)
    let newlyUnlockedVideo = null
    if (bond >= 20 && vStage?.unlockVideo && !cs.videos.includes(vStage.unlockVideo.key)) {
      cs.videos.push(vStage.unlockVideo.key)
      newlyUnlockedVideo = vStage.unlockVideo
    }
    return { ok: true, bond, newlyUnlockedArt, newlyUnlockedVideo }
  }

  // WebAudio 零外部依赖合成：暧昧双段低频心跳 + 吐息柔风（受主档静音开关控制）
  let hbCtx = null
  function playHeartbeat(st, intense = false) {
    if (st?.music === false) return
    const AC = globalThis.AudioContext || globalThis.webkitAudioContext
    if (!AC) return
    try {
      hbCtx ??= new AC()
      if (hbCtx.state === 'suspended') hbCtx.resume().catch(() => {})
      const now = hbCtx.currentTime
      const vol = Math.min(0.45, (st?.sound?.effects ?? 0.65) * (intense ? 0.55 : 0.36))
      const beats = intense ? [0, 0.14, 0.52, 0.66] : [0, 0.15]
      beats.forEach((offset, idx) => {
        const osc = hbCtx.createOscillator()
        const gain = hbCtx.createGain()
        osc.type = 'sine'
        const startF = idx % 2 === 0 ? 68 : 56
        osc.frequency.setValueAtTime(startF, now + offset)
        osc.frequency.exponentialRampToValueAtTime(32, now + offset + 0.13)
        gain.gain.setValueAtTime(0.001, now + offset)
        gain.gain.linearRampToValueAtTime(vol * (idx % 2 === 0 ? 1 : 0.78), now + offset + 0.022)
        gain.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.15)
        osc.connect(gain)
        gain.connect(hbCtx.destination)
        osc.start(now + offset)
        osc.stop(now + offset + 0.16)
      })
    } catch {}
  }

  function normalizeSquad(st, cs) {
    const owned = allOwnedIds(st, cs)
    const clean = []
    for (const id of cs.squad || []) {
      if (owned.includes(id) && !clean.includes(id)) clean.push(id)
    }
    for (const id of owned) {
      if (clean.length >= 3) break
      if (!clean.includes(id)) clean.push(id)
    }
    cs.squad = clean.slice(0, 3)
    return cs.squad
  }

  function autoBestSquad(st, cs) {
    const owned = allOwnedIds(st, cs).map((id) => {
      const h = heroById(id)
      const stats = levelStats(h, heroLevel(st, cs, id))
      return { h, power: stats.power + (h.rank === 'UR' ? 350 : h.rank === 'SSR' ? 160 : 0) }
    })
    owned.sort((a, b) => b.power - a.power)
    const sustain = owned.find((x) => x.h.role === '治愈' || x.h.role === '守护')
    const picked = []
    if (sustain) picked.push(sustain.h.id)
    for (const item of owned) {
      if (picked.length >= 3) break
      if (!picked.includes(item.h.id)) picked.push(item.h.id)
    }
    cs.squad = picked
    return cs.squad
  }

  // 20 人五属性扩充抽卡（共享主档 st.pool.tickets，严格不触碰 st.pool.copies 保证 Archive.pack 100% 兼容！）
  function summonExpanded(st, cs, count, rng = Math.random, trial = false) {
    if (!Number.isInteger(count) || count < 1) return []
    if (!trial && (st.pool.tickets || 0) < count) return []
    const poolUR = [4, 9, 10, 11]
    const poolSSR = [1, 2, 3, 12, 13, 14, 15, 16]
    const poolSR = [5, 6, 7, 8, 17, 18, 19, 20]
    const results = []
    for (let i = 0; i < count; i++) {
      let rank = 'SR'
      const noUR = trial ? i % 20 : cs.noUR
      const srStreak = trial ? i % 10 : cs.srStreak
      const r = rng() * 100
      if (noUR >= 19 || r < 6) rank = 'UR'
      else if (srStreak >= 9 || r < 38) rank = 'SSR'
      const bucket = rank === 'UR' ? poolUR : rank === 'SSR' ? poolSSR : poolSR
      const ownedNow = allOwnedIds(st, cs)
      const unowned = bucket.filter((id) => !ownedNow.includes(id))
      const pickPool = unowned.length && rng() < 0.75 ? unowned : bucket
      const id = pickPool[Math.floor(rng() * pickPool.length)]
      const isNew = !ownedNow.includes(id)
      if (!trial) {
        st.pool.tickets--
        cs.draws++
        cs.noUR = rank === 'UR' ? 0 : cs.noUR + 1
        cs.srStreak = rank === 'SR' ? cs.srStreak + 1 : 0
        if (id <= 8) {
          if (!st.pool.owned.includes(id)) st.pool.owned.push(id)
          else {
            cs.copies[id] = (cs.copies[id] || 0) + 1
            addHeroProgress(st, cs, id, 50, 1)
          }
        } else {
          if (!cs.owned.includes(id)) cs.owned.push(id)
          else {
            cs.copies[id] = (cs.copies[id] || 0) + 1
            addHeroProgress(st, cs, id, 50, 1)
          }
        }
      }
      results.push({ hero: heroById(id), isNew })
    }
    return results
  }

  // ================== 正统三人小队 VS 多目标编队回合制打怪引擎 ==================
  const ENEMY_INTENTS = [
    { key: 'strike', label: '裂爪重击（单体高伤）', mult: 1.02, aoe: false },
    { key: 'aoe', label: '绯雾冲击（全体扫射）', mult: 0.72, aoe: true },
    { key: 'heavy', label: '魔核狂暴（强力蓄击）', mult: 1.26, aoe: false },
  ]

  function syncTarget(b) {
    if (!b.enemies?.length) return
    if (b.enemies[b.targetIdx] && b.enemies[b.targetIdx].hp > 0) return
    const aliveIdx = b.enemies.findIndex((e) => e.hp > 0)
    b.targetIdx = aliveIdx >= 0 ? aliveIdx : b.enemies.length - 1
  }

  function selectTarget(b, idx) {
    if (!b || !b.enemies?.[idx] || b.enemies[idx].hp <= 0) return false
    b.targetIdx = idx
    return true
  }

  function createBattle({ squadIds, stage, levelFn, prechargeLust = false }) {
    const allies = squadIds.map((id) => {
      const h = heroById(id) || ROSTER[0]
      const stObj = levelStats(h, levelFn(h.id))
      return {
        id: h.id,
        hero: h,
        lv: stObj.lv,
        hp: stObj.maxHp,
        maxHp: stObj.maxHp,
        atk: stObj.atk,
        spd: stObj.spd,
        shield: 0,
        lust: prechargeLust ? 100 : 50,
        atkBuff: 0,
        damaged: false,
        jiggle: false,
        moan: null,
        acted: false,
        alive: true,
        popup: null,
      }
    })
    const bossHero = stage.bossHeroId ? heroById(stage.bossHeroId) : null
    const enemies = []
    if (stage.vanguard) {
      const vHp = Math.round(stage.hp * 0.32)
      const vTough = Math.max(2, stage.toughness - 1)
      enemies.push({
        slot: 'vanguard',
        roleTag: '前排护卫',
        name: stage.vanguard.name,
        foeId: stage.vanguard.foeId,
        bossHero: null,
        hp: vHp,
        maxHp: vHp,
        atk: Math.round(stage.atk * 0.38),
        toughness: vTough,
        maxToughness: vTough,
        weak: stage.weak.slice(0, 2),
        broken: false,
        stripped: false,
        vuln: 0,
        intentIdx: 0,
        intent: ENEMY_INTENTS[0],
        popup: null,
        moan: null,
      })
      const bHp = Math.round(stage.hp * 0.74)
      enemies.push({
        slot: 'leader',
        roleTag: stage.isBoss ? '首领核心' : '后排主怪',
        name: stage.name,
        foeId: stage.foeId,
        bossHero,
        hp: bHp,
        maxHp: bHp,
        atk: Math.round(stage.atk * 0.72),
        toughness: stage.toughness,
        maxToughness: stage.toughness,
        weak: stage.weak,
        broken: false,
        stripped: false,
        vuln: 0,
        intentIdx: 1,
        intent: ENEMY_INTENTS[1],
        popup: null,
        moan: null,
      })
    } else {
      enemies.push({
        slot: 'leader',
        roleTag: '裂隙魔物',
        name: stage.name,
        foeId: stage.foeId,
        bossHero,
        hp: stage.hp,
        maxHp: stage.hp,
        atk: stage.atk,
        toughness: stage.toughness,
        maxToughness: stage.toughness,
        weak: stage.weak,
        broken: false,
        stripped: false,
        vuln: 0,
        intentIdx: 0,
        intent: ENEMY_INTENTS[0],
        popup: null,
        moan: null,
      })
    }

    const b = {
      stage,
      bossHero,
      round: 1,
      sp: prechargeLust ? 5 : 3,
      maxSp: 5,
      activeIdx: 0,
      targetIdx: enemies.length - 1, // 默认锁定主力/首领，玩家可随时点击前排护卫切换集火！
      phase: 'play',
      shake: false,
      log: [
        enemies.length > 1
          ? `遭遇【${stage.vanguard.name} + ${stage.name}】双目标阵线！点击敌方切换集火目标，或用群攻/奥义一网打尽！`
          : `遭遇 ${stage.name}！命中【${stage.weak.join('/')}】弱点可击破护盾使其眩晕增伤！`,
      ],
      cutin: null,
      allies,
      enemies,
    }
    Object.defineProperty(b, 'enemy', {
      enumerable: true,
      get() {
        return b.enemies[b.targetIdx] || b.enemies[0]
      },
    })
    return b
  }

  function clearPopups(b) {
    b.shake = false
    for (const e of b.enemies) {
      e.popup = null
      e.moan = null
    }
    for (const a of b.allies) {
      a.popup = null
      a.jiggle = false
      a.moan = null
    }
  }

  function dealEnemyDamage(b, actor, rawMult, extraBreak = 0, ignoreWeak = false, explicitEnemy = null) {
    syncTarget(b)
    const e = explicitEnemy || b.enemy
    if (!e || e.hp <= 0) return { dmg: 0, brokeNow: false, crit: false }
    const isWeak = ignoreWeak || e.weak.includes(actor.hero.element)
    const atkVal = actor.atk * (1 + (actor.atkBuff > 0 ? 0.22 : 0))
    const weakMult = e.weak.includes(actor.hero.element) ? 1.32 : 1.0
    const breakMult = e.broken ? 1.5 : 1.0
    const vulnMult = e.vuln > 0 ? 1.25 : 1.0
    let dmg = Math.max(1, Math.round(atkVal * rawMult * weakMult * breakMult * vulnMult))

    let brokeNow = false
    if (!e.broken && (isWeak || extraBreak > 0)) {
      const shred = (e.weak.includes(actor.hero.element) ? 1 : 0) + extraBreak
      if (shred > 0) {
        e.toughness = Math.max(0, e.toughness - shred)
        if (e.toughness === 0) {
          e.broken = true
          brokeNow = true
          dmg += Math.round(actor.atk * 0.95)
        }
      }
    }
    e.hp = Math.max(0, e.hp - dmg)
    const crit = brokeNow || rawMult >= 2.0 || e.weak.includes(actor.hero.element)
    e.popup = {
      text: `${brokeNow ? '💥破防! ' : e.weak.includes(actor.hero.element) ? '弱点! ' : ''}-${dmg}`,
      crit,
    }
    if (brokeNow) {
      b.shake = true
      b.log.unshift(`💥 弱点击破 BREAK！「${e.name}」陷入眩晕且受伤提升 50%！`)
    }
    // 堕落女皇 Boss 被破盾或压低至 55% 血线以下时触发战损褪衣娇喘！
    if (e.bossHero && (brokeNow || (e.hp > 0 && e.hp / e.maxHp <= 0.55))) {
      if (!e.stripped) {
        e.stripped = true
        e.moan = e.bossHero.hitLine
        b.log.unshift(`♥ 战损褪衣！「${e.bossHero.full}」护甲碎裂显露绯红媚态：${e.bossHero.hitLine}`)
      } else if (brokeNow) {
        e.moan = e.bossHero.hitLine
      }
    }
    syncTarget(b)
    return { dmg, brokeNow, crit }
  }

  function runEnemyTurn(b) {
    if (b.enemies.every((e) => e.hp <= 0)) {
      b.phase = 'win'
      return
    }
    for (const e of b.enemies) {
      if (e.hp <= 0) continue
      if (e.broken) {
        e.broken = false
        e.toughness = e.maxToughness
        b.log.unshift(`「${e.name}」因护盾破碎眩晕，本回合无法行动，护盾重新凝聚！`)
      } else {
        const intent = e.intent
        const living = b.allies.filter((a) => a.alive)
        if (living.length) {
          const targets = intent.aoe
            ? living
            : [
                [...living].sort((x, y) => (y.hero.role === '守护' ? 1 : 0) - (x.hero.role === '守护' ? 1 : 0) || y.hp - x.hp)[0],
              ]
          let totalHit = 0
          for (const t of targets) {
            let incoming = Math.max(16, Math.round(e.atk * intent.mult))
            if (t.shield > 0) {
              const absorbed = Math.min(t.shield, incoming)
              t.shield -= absorbed
              incoming -= absorbed
            }
            t.hp = Math.max(0, t.hp - incoming)
            totalHit += incoming
            t.lust = Math.min(100, t.lust + 18)
            if (incoming > 0) {
              t.jiggle = true
              if (t.alive) t.moan = t.hero.hitLine
            }
            if (t.hp > 0 && (t.hp / t.maxHp < 0.68 || t.lust >= 85)) t.damaged = true
            t.popup = { text: incoming > 0 ? `-${incoming}` : '格挡!', hurt: incoming > 0 }
            if (t.hp <= 0) {
              t.alive = false
              t.acted = true
            }
          }
          const victim = targets[0]
          b.log.unshift(
            `「${e.name}」施放【${intent.label.split('（')[0]}】${intent.aoe ? '扫射全队' : '击中' + victim.hero.name}（-${totalHit}）！${victim.alive ? victim.hero.hitLine : ''}`,
          )
        }
        e.intentIdx = (e.intentIdx + 1) % ENEMY_INTENTS.length
        e.intent = ENEMY_INTENTS[e.intentIdx]
      }
      if (e.vuln > 0) e.vuln--
    }

    const livingAfter = b.allies.filter((a) => a.alive)
    if (!livingAfter.length) {
      b.phase = 'lose'
      b.log.unshift('小队力竭撤退……提升角色等级或编入治愈/守护伙伴再来讨伐吧！')
      return
    }
    b.round++
    for (const a of b.allies) {
      a.acted = !a.alive
      if (a.atkBuff > 0) a.atkBuff--
    }
    b.activeIdx = b.allies.findIndex((a) => a.alive)
  }

  function act(b, moveType) {
    if (b.phase !== 'play') return { ok: false, reason: '战斗已结束' }
    const actor = b.allies[b.activeIdx]
    if (!actor || !actor.alive) return { ok: false, reason: '当前角色无法行动' }

    if (moveType === 'skill' && b.sp < 1) return { ok: false, reason: '战技点不足，请先用普攻积攒战技点' }
    if (moveType === 'ult' && actor.lust < 100) return { ok: false, reason: '绯欲值未满 100%' }

    clearPopups(b)
    syncTarget(b)
    b.cutin = null
    const h = actor.hero
    const primaryTargetIdx = b.targetIdx
    let fxScope = 'enemy'

    if (moveType === 'basic') {
      b.sp = Math.min(b.maxSp, b.sp + 1)
      actor.lust = Math.min(100, actor.lust + 28)
      const { dmg, crit } = dealEnemyDamage(b, actor, 1.0, 0)
      if (crit) b.shake = true
      b.log.unshift(`${h.full}施展【${h.basic.name}】，造成 ${dmg} 点${h.element}属性伤害（战技点 +1）！`)
    } else if (moveType === 'skill') {
      b.sp = Math.max(0, b.sp - 1)
      actor.lust = Math.min(100, actor.lust + 42)
      const sk = h.skill
      if (sk.kind === 'heal') {
        fxScope = 'allies'
        const healAmt = Math.round(actor.atk * sk.mult + actor.maxHp * 0.16)
        for (const a of b.allies) {
          if (!a.alive) continue
          a.hp = Math.min(a.maxHp, a.hp + healAmt)
          if (sk.buffAtk) {
            a.atkBuff = 2
            a.lust = Math.min(100, a.lust + 20)
          }
          a.popup = { text: `+${healAmt}`, heal: true }
        }
        b.log.unshift(`${h.full}吟唱【${sk.name}】，全队恢复 ${healAmt} 点生命！`)
      } else if (sk.kind === 'shield') {
        fxScope = 'allies'
        const shAmt = Math.round(actor.atk * sk.mult + actor.maxHp * 0.14)
        for (const a of b.allies) {
          if (!a.alive) continue
          a.shield += shAmt
          if (sk.buffAtk) a.atkBuff = 2
          a.popup = { text: `护盾+${shAmt}`, heal: true }
        }
        b.log.unshift(`${h.full}展开【${sk.name}】，为全队披上 ${shAmt} 点护盾！`)
      } else if (sk.kind === 'drain') {
        const targetRef = b.enemy
        const { dmg } = dealEnemyDamage(b, actor, sk.mult, 1, false, targetRef)
        if (sk.vuln && targetRef) targetRef.vuln = Math.max(targetRef.vuln, sk.vuln)
        const drainHeal = Math.round(dmg * 0.35)
        for (const a of b.allies) {
          if (!a.alive) continue
          a.hp = Math.min(a.maxHp, a.hp + drainHeal)
          a.popup = { text: `+${drainHeal}`, heal: true }
        }
        b.shake = true
        b.log.unshift(`${h.full}发动【${sk.name}】，狂吸 ${dmg} 点伤害并为全队回血 +${drainHeal}！`)
      } else if (sk.kind === 'aoe') {
        fxScope = 'all-enemies'
        if (sk.buffAtk) for (const a of b.allies) if (a.alive) a.atkBuff = 2
        let totalDmg = 0
        for (const foe of b.enemies) {
          if (foe.hp <= 0) continue
          const { dmg } = dealEnemyDamage(b, actor, sk.mult, 1, false, foe)
          if (sk.vuln) foe.vuln = Math.max(foe.vuln, sk.vuln)
          totalDmg += dmg
        }
        b.shake = true
        b.log.unshift(`${h.full}施放群攻战技【${sk.name}】，横扫敌阵共造成 ${totalDmg} 点伤害！`)
      } else {
        const extraBrk = sk.kind === 'break' ? 2 : 1
        if (sk.buffAtk) for (const a of b.allies) if (a.alive) a.atkBuff = 2
        const targetRef = b.enemy
        const { dmg } = dealEnemyDamage(b, actor, sk.mult, extraBrk, sk.kind === 'break', targetRef)
        if (sk.vuln && targetRef) targetRef.vuln = Math.max(targetRef.vuln, sk.vuln)
        b.shake = true
        b.log.unshift(`${h.full}施放战技【${sk.name}】，重创敌方 ${dmg} 点伤害！`)
      }
    } else if (moveType === 'ult') {
      fxScope = 'all-enemies'
      b.shake = true
      actor.lust = 0
      actor.damaged = true
      actor.jiggle = true
      actor.moan = h.cutinLine
      actor.atkBuff = 2
      const ul = h.ult
      b.cutin = {
        hero: h,
        skillName: ul.name,
        line: h.cutinLine,
      }
      const primaryRef = b.enemy
      const splashAll = (mainMult, mainBreak, splashFactor = 0.6) => {
        let sum = 0
        for (const foe of b.enemies) {
          if (foe.hp <= 0) continue
          const isMain = foe === primaryRef || ul.kind === 'aoe'
          const { dmg } = dealEnemyDamage(b, actor, isMain ? mainMult : mainMult * splashFactor, isMain ? mainBreak : 1, true, foe)
          sum += dmg
        }
        return sum
      }
      if (ul.kind === 'healAttack') {
        const totalDmg = splashAll(ul.mult, 2, 0.65)
        const healAmt = Math.round(actor.atk * 1.45 + actor.maxHp * 0.22)
        for (const a of b.allies) {
          if (!a.alive) continue
          a.hp = Math.min(a.maxHp, a.hp + healAmt)
          a.shield += Math.round(healAmt * 0.4)
          a.popup = { text: `+${healAmt}`, heal: true }
        }
        b.log.unshift(`♥ 绯欲奥义【${ul.name}】！${h.full}轰出 ${totalDmg} 点伤害并令全队满溢回春！`)
      } else if (ul.kind === 'shieldAttack') {
        const totalDmg = splashAll(ul.mult, 2, 0.65)
        const shAmt = Math.round(actor.atk * 1.6 + actor.maxHp * 0.18)
        for (const a of b.allies) {
          if (!a.alive) continue
          a.shield += shAmt
          a.popup = { text: `护盾+${shAmt}`, heal: true }
        }
        b.log.unshift(`♥ 绯欲奥义【${ul.name}】！${h.full}造成 ${totalDmg} 点暴击并刷新全队圣盾！`)
      } else {
        const totalDmg = splashAll(ul.mult, h.rank === 'UR' ? 3 : 2, 0.6)
        if (h.id === 9) {
          for (const a of b.allies) if (a.alive && a.id !== h.id) a.lust = Math.min(100, a.lust + 30)
        }
        b.log.unshift(`♥ 绯欲爆衣奥义【${ul.name}】！${h.full}倾泻 ${totalDmg} 点毁灭暴击！`)
      }
    }

    const fx = { fxId: h.fxId, scope: fxScope, targetIdx: primaryTargetIdx, shake: b.shake }

    if (b.enemies.every((e) => e.hp <= 0)) {
      b.phase = 'win'
      b.log.unshift(`✦ 讨伐凯旋！「${b.stage.name}」敌阵已被彻底击溃！`)
      return { ok: true, cutin: b.cutin, fx }
    }

    actor.acted = true
    const nextIdx = b.allies.findIndex((a, idx) => idx > b.activeIdx && a.alive && !a.acted)
    if (nextIdx >= 0) {
      b.activeIdx = nextIdx
    } else {
      const anyUnacted = b.allies.findIndex((a) => a.alive && !a.acted)
      if (anyUnacted >= 0) b.activeIdx = anyUnacted
      else runEnemyTurn(b)
    }
    return { ok: true, cutin: b.cutin, fx }
  }

  function autoPickMove(b) {
    const actor = b.allies[b.activeIdx]
    if (!actor || !actor.alive) return 'basic'
    // 智能集火：优先清掉残血护卫减少敌方出手频次，或锁定弱点目标
    const livingEnemies = b.enemies.map((e, i) => ({ e, i })).filter((x) => x.e.hp > 0)
    if (livingEnemies.length > 1) {
      const lowVanguard = livingEnemies.find((x) => x.e.slot === 'vanguard' && x.e.hp <= actor.atk * 2.2)
      if (lowVanguard) b.targetIdx = lowVanguard.i
      else {
        const weakTarget = livingEnemies.find((x) => !x.e.broken && x.e.weak.includes(actor.hero.element))
        if (weakTarget) b.targetIdx = weakTarget.i
      }
    }
    if (actor.lust >= 100) return 'ult'
    if (b.sp >= 1) {
      const sk = actor.hero.skill
      const hurtAlly = b.allies.some((a) => a.alive && a.hp / a.maxHp < 0.65)
      if (sk.kind === 'heal' && hurtAlly) return 'skill'
      if (sk.kind === 'shield' && b.allies.every((a) => a.shield < 80)) return 'skill'
      if (sk.kind === 'aoe' && livingEnemies.length > 1) return 'skill'
      if (sk.kind !== 'heal' && sk.kind !== 'shield' && (b.sp >= 2 || b.enemy.weak.includes(actor.hero.element) || sk.kind === 'break')) {
        return 'skill'
      }
    }
    return 'basic'
  }

  // 三部位敏感揉捏台词（好感 ≥ 3 解锁微醺深触进阶台词！）
  function touchLineFor(hero, zone, bond = 0) {
    const z = zone === 'chest' ? 0 : zone === 'waist' ? 1 : 2
    if (bond >= 3) {
      const deepMap = {
        1: [
          '「哈啊……晶扣已经被团长揉开了，紫纱滑下来了啦……今晚随你怎么亲♥」',
          '「手掌贴在裸背上好烫……腰都软得站不住了，快抱我去露台软榻♥」',
          '「白丝都被你摩挲得湿热了……双腿缠紧你了哦，今晚不许拔出来♥」',
        ],
        2: [
          '「唔嗯♥ 隔着湿透的白纱含住那里的话……祭司真的要彻底坏掉了……」',
          '「珍珠腰链断在团长手里了……整具身子都在为你发烫发抖♥」',
          '「私汤水声都盖不住人家的喘息了……把腿分开些，离团长再近一点♥」',
        ],
        3: [
          '「喵呜♥ 红蕾丝扣子被团长挑开啦，心跳快得尾巴都缠紧你小腿了～」',
          '「别一直挠腰窝和尾巴根嘛……狐狸浑身酥麻得快化成一滩水了♥」',
          '「黑丝吊带都滑到大腿根了……今晚让狐狸坐在团长身上领赏好不好♥」',
        ],
        4: [
          '「唔……竟敢把赤龙女王揉到喘不上气……今晚龙榻上本王定要骑到你求饶♥」',
          '「金链都系在你手腕上了，掌心再往下滑一点……本王准你放肆到底♥」',
          '「黑丝腿环都被你褪到脚踝了……还不快压上来侍奉本王♥！」',
        ],
      }
      if (deepMap[hero.id]) return deepMap[hero.id][z]
      return [
        `「哈啊♥ ${hero.name}胸口的蕾丝都被团长揉开了……烫得受不了，今晚彻底交给你♥」`,
        `「唔嗯……被团长搂紧纤腰一蹭，${hero.name}双腿都软得站不住了♥」`,
        `「丝袜大腿根最敏感了啦……${hero.name}今晚彻夜缠在团长腰上侍寝好不好♥」`,
      ][z]
    }
    const map = {
      1: [
        '「唔嗯……刚打完仗胸口还在起伏呢，别隔着紫纱揉那枚晶扣……」',
        '「裸背的系带都被你勾开了……团长手心这么烫，今晚不许走。」',
        '「白丝大腿还热乎乎的……喜欢的话，今晚盘在你腰上好不好♥」',
      ],
      2: [
        '「呀……水珠还挂在胸口呢，被团长一按，整个人都化掉了……」',
        '「腰上的珍珠链一碰就发颤……祭司今晚彻底破戒侍奉你……」',
        '「湿滑的大腿夹紧你的手了哦……今晚私汤里随你摆布♥」',
      ],
      3: [
        '「呜喵！红蕾丝胸衣太薄了，指尖蹭得狐狸浑身发软～」',
        '「腰窝的金铃被团长拨响啦！尾巴根一阵阵发麻……」',
        '「吊带黑丝边缘最敏感了……今晚狐狸用双腿缠着你领赏♥」',
      ],
      4: [
        '「哼，敢揉赤龙女王的胸衣？今晚龙榻上不把你榨干可不算完……」',
        '「掌心还挺烫……再往本王腰下寸许试试，今晚别想出这扇门。」',
        '「眼神都黏在本王的黑丝长腿上了？过来，亲自替本王一寸寸褪下来♥」',
      ],
    }
    if (map[hero.id]) return map[hero.id][z]
    return [
      `「唔嗯……${hero.name}胸口的衣襟都被团长揉乱了，心跳快得停不下来……」`,
      `「呀……手指贴在${hero.name}纤腰上好烫，今晚关起门任凭团长抱紧疼爱♥」`,
      `「丝袜大腿被摩挲得直发颤……${hero.name}今晚只能乖乖留下来侍寝了♥」`,
    ][z]
  }

  // ================== 部门立项评审一键验收控制台 ==================
  function applyReviewAction(actionKey, st, cs) {
    if (actionKey === 'gift-pulls') {
      st.pool.tickets = (st.pool.tickets || 0) + 50
      cs.gifts = (cs.gifts || 0) + 20
      saveState(cs)
      return { tab: 'gacha', msg: '✦ 已注入 +50 封契约信与 +20 瓶催情绯香！' }
    }
    if (actionKey === 'boss-burst') {
      for (const id of [4, 3, 11]) {
        if (id <= 8 && !st.pool.owned.includes(id)) st.pool.owned.push(id)
        else if (id > 8 && !cs.owned.includes(id)) cs.owned.push(id)
        while (heroLevel(st, cs, id) < 12) addHeroProgress(st, cs, id, 100, 1)
      }
      cs.squad = [4, 3, 11]
      for (let sid = 1; sid <= 8; sid++) if (!cs.cleared.includes(sid)) cs.cleared.push(sid)
      saveState(cs)
      return { tab: 'battle', bootAction: 'bossBurst', msg: '🔥 已满绯欲直入 3-3 血月女伯爵双目标 Boss 战！点击下方粉色奥义卡即刻释放全屏爆衣必杀！' }
    }
    if (actionKey === 'unlock-all') {
      for (let id = 1; id <= 20; id++) {
        if (id <= 8) {
          if (!st.pool.owned.includes(id)) st.pool.owned.push(id)
        } else if (!cs.owned.includes(id)) {
          cs.owned.push(id)
        }
        while (heroLevel(st, cs, id) < 15) addHeroProgress(st, cs, id, 100, 0)
        while (heroBond(st, cs, id) < 22) addHeroProgress(st, cs, id, 0, 5)
      }
      cs.commanderXp = Math.max(cs.commanderXp, 2400)
      cs.cleared = STAGES.map((s) => s.id)
      cs.outfits = ['boudoir1.webp', 'boudoir2.webp', 'boudoir3.webp', 'boudoir4.webp', 'boudoir9.webp', 'boudoir10.webp', 'boudoir11.webp']
      cs.videos = ['v1', 'v2', 'v3', 'v4', 'v5']
      cs.gifts = Math.max(cs.gifts || 0, 25)
      st.pool.tickets = Math.max(st.pool.tickets || 0, 30)
      autoBestSquad(st, cs)
      saveState(cs)
      return { tab: 'harem', msg: '♥ 已一键解锁全 20 位五属性群芳、7 套闺房褪衣 CG 与 5 段实机动态剧情视频！' }
    }
    return null
  }

  function openReviewConsole(opts) {
    const { st, dialog, save, sfx, toast, goCrusade, goStudio, refreshHome } = opts
    const cs = loadState()
    const ownedCount = allOwnedIds(st, cs).length
    const html = `<div class="cr-rv-console">
      <p class="cr-rv-lead">面向部门立项集中评审的快捷沙盒：无需枯燥刷关，<b>一键注入抽卡资源、直达满绯欲女皇 Boss 爆衣实战、或全解锁 20 角色闺房 CG 与动态 MP4 剧情视频节点</b>。</p>
      <div class="cr-rv-metrics">
        <span>已结契群芳 <b>${ownedCount}/20</b></span>
        <span>主线讨伐 <b>${cs.cleared.length}/12</b></span>
        <span>闺房褪衣 CG <b>${cs.outfits.length}/7</b></span>
        <span>剧情视频节点 <b>${cs.videos.length}/5</b></span>
      </div>
      <div class="cr-rv-grid">
        <button type="button" class="cr-rv-btn is-gold" data-rv="gift-pulls">
          <strong>✦ 注入 50 连抽 + 20 瓶催情绯香</strong>
          <span>立即跳转 20 人五属性卡池，验证十连 SSR 保底、20 抽 UR 女皇保底与重复转经验养成。</span>
        </button>
        <button type="button" class="cr-rv-btn is-crimson" data-rv="boss-burst">
          <strong>🔥 满绯欲直入女皇 Boss 战 (3-3)</strong>
          <span>配齐 Lv.12 双 UR 豪华小队并预充 100% 绯欲槽，零等待实测双目标集火、全屏爆衣必杀与女 Boss 战损褪衣！</span>
        </button>
        <button type="button" class="cr-rv-btn is-plum" data-rv="unlock-all">
          <strong>♥ 一键全满配解锁图鉴与 5 段视频</strong>
          <span>全 20 位角色直升 Lv.15 + 三阶好感满级，解锁全部 7 套 UR/SSR 闺房蕾丝 CG 与 5 段实机 MP4 侍寝视频！</span>
        </button>
        <button type="button" class="cr-rv-btn" data-rv="go-studio">
          <strong>👗 检阅 3D 实时光影试衣间</strong>
          <span>进入 WebGL / Godot 实时渲染 3D 试衣间，检视丝绸材质光照、镜头推拉与留影交互扩展能力。</span>
        </button>
      </div>
      <div class="cr-rv-spec">
        <div><b>① 玩法完整度</b>：五属性×四职能抽卡 → 双目标弱点破盾回合制打怪升级 → 7 套褪衣 CG + 三阶好感喂养 + 5 段 MP4 视频完整闭环（零商业化计费干扰）。</div>
        <div><b>② 交互流畅度</b>：60fps Canvas 矢量粒子打击、震屏与战损弹性乳摇娇喘、自动/2×极速战斗、五视口响应式与全键盘快捷键支持。</div>
        <div><b>③ 框架扩展性</b>：数据驱动 <code>ROSTER</code> / <code>STAGES</code> 配置表支持 AI 内容部正式素材零代码替换，<code>Archive.pack</code> 存档校验与 <code>build.mjs</code> 离线单文件秒级交付。</div>
      </div>
    </div>`
    dialog('👑 部门立项评审控制台', html, 'wide cr-review-dialog')
    const box = document.querySelector('.cr-rv-console')
    if (!box) return
    box.onclick = (e) => {
      const btn = e.target.closest('[data-rv]')
      if (!btn) return
      const key = btn.dataset.rv
      if (key === 'go-studio') {
        sfx?.('magic')
        goStudio?.()
        return
      }
      const res = applyReviewAction(key, st, cs)
      if (!res) return
      save?.()
      refreshHome?.()
      sfx?.('UR')
      goCrusade?.(res.tab, res.bootAction || null)
      toast?.(res.msg)
    }
  }

  // ================== 界面渲染与交互控制器 ==================
  function mount(el, ctx) {
    const { st, asset, save, sfx, toast, initialTab = 'stages', bootAction = null } = ctx
    const cs = loadState()
    normalizeSquad(st, cs)
    saveState(cs)

    let tab = initialTab
    let battle = null
    let autoMode = false
    let fastMode = false
    let autoTimer = null
    let cutinTimer = null
    let shakeTimer = null
    let activeCutin = null
    let activeVideoModal = null
    let victoryReport = null
    let pullResults = null
    let inspectedHeroId = cs.squad[0] || 1
    let haremStripped = false
    let haremTouchQuote = ''
    let roleFilter = 'all'

    const root = document.createElement('section')
    root.className = 'cr-root'
    el.replaceChildren(root)

    const artOf = (id, stripped = false) => {
      const h = heroById(id)
      if (stripped && h?.stripArt) return asset(h.stripArt)
      return asset('asset' + id + '.webp')
    }
    const wearsStripInField = (id) => {
      const h = heroById(id)
      return !!(h?.stripArt && (cs.wearStrip.includes(id) || cs.outfits.includes(h.stripArt)))
    }
    const frameOf = (rank) => asset('edge-' + (rank || 'sr').toLowerCase() + '.webp')

    function persistBoth() {
      saveState(cs)
      save?.()
    }

    function squadPower() {
      return cs.squad.reduce((sum, id) => {
        const h = heroById(id)
        return sum + (h ? levelStats(h, heroLevel(st, cs, id)).power : 0)
      }, 0)
    }

    function startStage(stageId, prechargeLust = false) {
      clearTimeout(autoTimer)
      clearTimeout(cutinTimer)
      const stage = stageById(stageId)
      normalizeSquad(st, cs)
      battle = createBattle({
        squadIds: cs.squad,
        stage,
        levelFn: (id) => heroLevel(st, cs, id),
        prechargeLust,
      })
      activeCutin = null
      victoryReport = null
      tab = 'battle'
      sfx?.('magic')
      render()
      scheduleAutoIfNeeded()
    }

    function triggerBattleVisualFx(fx) {
      if (!fx) return
      if (ctx.weaponFx) {
        if (fx.scope === 'allies') {
          const cards = root.querySelectorAll('.cr-ally-unit')
          const mid = cards[Math.min(1, cards.length - 1)]
          if (mid) {
            const r = mid.getBoundingClientRect()
            ctx.weaponFx(fx.fxId, r.left + r.width / 2, r.top + r.height * 0.45)
          }
        } else if (fx.scope === 'all-enemies') {
          const nodes = root.querySelectorAll('.cr-enemy-card')
          if (nodes.length) {
            nodes.forEach((n, idx) => {
              const r = n.getBoundingClientRect()
              setTimeout(() => ctx.weaponFx(fx.fxId, r.left + r.width / 2, r.top + r.height * 0.48), idx * 95)
            })
          }
        } else {
          const node = root.querySelector(`.cr-enemy-card[data-eidx="${fx.targetIdx}"]`) || root.querySelector('.cr-enemy-card')
          if (node) {
            const r = node.getBoundingClientRect()
            ctx.weaponFx(fx.fxId, r.left + r.width / 2, r.top + r.height * 0.48)
          }
        }
      }
      if (fx.shake) {
        const screenEl = root.querySelector('.cr-battle-screen')
        if (screenEl) {
          screenEl.classList.remove('is-shaking')
          void screenEl.offsetWidth
          screenEl.classList.add('is-shaking')
          clearTimeout(shakeTimer)
          shakeTimer = setTimeout(() => screenEl.classList.remove('is-shaking'), 360)
        }
      }
    }

    function settleVictory() {
      if (!battle || battle.phase !== 'win' || victoryReport) return
      const stg = battle.stage
      const first = !cs.cleared.includes(stg.id)
      const tickets = first ? stg.rewardTickets : 1
      const gainXp = first ? stg.xp : Math.round(stg.xp * 0.45)
      const gainBond = first ? 3 : 1
      const gainGifts = stg.isBoss ? (first ? 3 : 1) : (first ? 2 : 1)

      const oldCmdLv = commanderLevel(cs)
      cs.commanderXp += gainXp
      cs.gifts = (cs.gifts || 0) + gainGifts

      const levelUps = []
      for (const a of battle.allies) {
        const beforeLv = heroLevel(st, cs, a.id)
        addHeroProgress(st, cs, a.id, gainXp, gainBond)
        const afterLv = heroLevel(st, cs, a.id)
        const afterStats = levelStats(a.hero, afterLv)
        levelUps.push({
          hero: a.hero,
          beforeLv,
          afterLv,
          leveled: afterLv > beforeLv,
          hp: afterStats.maxHp,
          atk: afterStats.atk,
        })
      }

      if (first) cs.cleared.push(stg.id)
      st.pool.tickets = (st.pool.tickets || 0) + tickets

      let unlockedOutfit = null
      if (stg.unlockOutfit && !cs.outfits.includes(stg.unlockOutfit.art)) {
        cs.outfits.push(stg.unlockOutfit.art)
        unlockedOutfit = stg.unlockOutfit
      }
      let unlockedVideo = null
      if (stg.unlockVideo) {
        if (!cs.videos.includes(stg.unlockVideo.key)) cs.videos.push(stg.unlockVideo.key)
        unlockedVideo = stg.unlockVideo
      }
      let giftedHero = null
      if (first && stg.giftHero && !allOwnedIds(st, cs).includes(stg.giftHero)) {
        cs.owned.push(stg.giftHero)
        giftedHero = heroById(stg.giftHero)
      }

      persistBoth()
      ctx.refreshBar?.()
      sfx?.('win')

      victoryReport = {
        first,
        tickets,
        gainXp,
        gainGifts,
        oldCmdLv,
        newCmdLv: commanderLevel(cs),
        levelUps,
        unlockedOutfit,
        unlockedVideo,
        giftedHero,
      }
    }

    function performPlayerMove(moveType) {
      if (!battle || battle.phase !== 'play' || activeCutin) return
      const res = act(battle, moveType)
      if (!res.ok) {
        toast?.(res.reason)
        return
      }
      if (res.cutin) {
        activeCutin = res.cutin
        sfx?.('UR')
        playHeartbeat(st, true)
        render()
        triggerBattleVisualFx(res.fx)
        cutinTimer = setTimeout(() => {
          activeCutin = null
          if (battle?.phase === 'win') settleVictory()
          render()
          scheduleAutoIfNeeded()
        }, fastMode ? 650 : 1280)
        return
      }
      sfx?.(moveType === 'skill' ? 'magic' : 'hit')
      if (battle.phase === 'win') settleVictory()
      render()
      triggerBattleVisualFx(res.fx)
      scheduleAutoIfNeeded()
    }

    function scheduleAutoIfNeeded() {
      clearTimeout(autoTimer)
      if (!autoMode || tab !== 'battle' || !battle || battle.phase !== 'play' || activeCutin) return
      autoTimer = setTimeout(() => {
        if (!autoMode || tab !== 'battle' || !battle || battle.phase !== 'play' || activeCutin) return
        const pick = autoPickMove(battle)
        performPlayerMove(pick)
      }, fastMode ? 360 : 680)
    }

    function renderVideoOverlay() {
      if (!activeVideoModal) return ''
      return `<div class="cr-video-modal" role="dialog" aria-label="${activeVideoModal.title}">
        <div class="cr-vm-box">
          <div class="cr-vm-head">
            <div><small>♥ 剧情视频节点已触发</small><h3>${activeVideoModal.title}</h3></div>
            <button type="button" class="ctl gold" data-cr="close-video">完成鉴赏 ×</button>
          </div>
          <div class="cr-vm-stage">
            <video src="${asset(activeVideoModal.file)}" controls autoplay playsinline ${st.music ? '' : 'muted'}></video>
          </div>
          <p class="cr-vm-caption">${activeVideoModal.caption}</p>
        </div>
      </div>`
    }

    function renderStages() {
      const cmdLv = commanderLevel(cs)
      const pwr = squadPower()
      const nextStage = STAGES.find((s) => !cs.cleared.includes(s.id)) || STAGES[STAGES.length - 1]
      return `<div class="cr-hub">
        <div class="cr-proto-hero">
          <div class="cr-ph-copy">
            <small>MAIN CAMPAIGN · 20群芳抽卡 · 双目标破盾回合制打怪升级 · 7套闺房装与5段视频</small>
            <h3>团长 Lv.${cmdLv} · 率领后宫讨伐星夜裂隙</h3>
            <p>编组 <b>3 位不同属性与职能</b>的成年女伴迎战<b>前排护卫 + 堕落女皇 Boss</b>：点击敌方自由切换集火目标、击破弱点护盾触发 <b>BREAK 眩晕与女 Boss 战损褪衣</b>，攒满绯欲释放<b>全屏爆衣必杀</b>，随进度解锁 <b>7 套 UR/SSR 闺房蕾丝 CG</b>、掉落<b>催情绯香</b>并触发 <b>5 段实机动态剧情视频</b>！</p>
            <div class="cr-ph-btns">
              <button type="button" class="ctl gold" data-cr="start-stage" data-val="${nextStage.id}">⚔ 立即讨伐 ${nextStage.code} ${nextStage.name}</button>
              <button type="button" class="ctl" data-cr="tab" data-val="squad">♛ 调整三人编队（战力 ${pwr}）</button>
              <button type="button" class="ctl" data-cr="tab" data-val="gacha">✦ 群芳召唤（${st.pool.tickets} 封）</button>
            </div>
          </div>
          <div class="cr-ph-squad">
            ${cs.squad.map((id) => {
              const h = heroById(id)
              const lv = heroLevel(st, cs, id)
              return `<div class="cr-mini-pillar" data-cr="inspect-hero" data-val="${id}">
                <img src="${artOf(id, wearsStripInField(id))}" alt="${h.name}">
                <span><i>${ELEM_META[h.element].icon} ${h.role}</i><b>${h.name} Lv.${lv}</b></span>
              </div>`
            }).join('')}
          </div>
        </div>

        <div class="cr-milestone-bar">
          <span>✦ 进度解锁总览（CG ${cs.outfits.length}/7 · 视频 ${cs.videos.length}/5）：</span>
          <em class="${cs.outfits.includes('boudoir3.webp') ? 'done' : ''}">👗 1-2 绯雪红蕾丝</em>
          <em class="${cs.videos.includes('v1') ? 'done' : ''}">🎬 1-3 露台视频</em>
          <em class="${cs.outfits.includes('boudoir2.webp') ? 'done' : ''}">👗 2-2 璃歌湿纱</em>
          <em class="${cs.videos.includes('v2') ? 'done' : ''}">🎬 2-3 雪乃+私汤视频</em>
          <em class="${cs.outfits.includes('boudoir1.webp') ? 'done' : ''}">👗 3-2 紫弦裸背</em>
          <em class="${cs.outfits.includes('boudoir10.webp') ? 'done' : ''}">👗🎬 3-3 瑟琳娜UR装+视频</em>
          <em class="${cs.outfits.includes('boudoir4.webp') ? 'done' : ''}">👗 4-1 焰姬UR龙榻装</em>
          <em class="${cs.outfits.includes('boudoir11.webp') ? 'done' : ''}">👗🎬 4-2 米迦勒UR婚纱+视频</em>
          <em class="${cs.outfits.includes('boudoir9.webp') ? 'done' : ''}">👗🎬 4-3 莉莉丝UR魅魔装+终章视频</em>
        </div>

        <div class="cr-stage-grid">
          ${STAGES.map((s) => {
            const won = cs.cleared.includes(s.id)
            const locked = s.id > 1 && !cs.cleared.includes(s.id - 1) && !won
            const bossH = s.bossHeroId ? heroById(s.bossHeroId) : null
            const previewSrc = bossH ? artOf(bossH.id, won && !!bossH.stripArt) : asset('form' + s.foeId + '.webp')
            return `<article class="cr-stage-card ${s.isBoss ? 'is-boss' : ''} ${won ? 'is-won' : ''} ${locked ? 'is-locked' : ''}">
              <div class="cr-sc-art ${bossH ? 'is-hero-boss' : 'is-monster'}">
                <img src="${previewSrc}" alt="${s.name}">
                <span class="cr-sc-code">${s.code} ${s.isBoss ? '· 首领' : s.vanguard ? '· 双敌' : ''}</span>
                ${won ? '<em class="cr-sc-cleared">✓ 已讨伐</em>' : ''}
              </div>
              <div class="cr-sc-body">
                <small>${s.chapterName} · 推荐 Lv.${s.recLv}${s.vanguard ? ` · 护卫：${s.vanguard.name}` : ''}</small>
                <strong>${s.name}</strong>
                <div class="cr-weak-row">弱点破防：${s.weak.map((w) => `<span style="--ec:${ELEM_META[w].color}">${ELEM_META[w].icon}${w}</span>`).join('')}</div>
                <p>${s.desc}</p>
                <div class="cr-unlock-pill">${s.unlockVideo ? '🎬 ' : s.unlockOutfit ? '👗 ' : '✦ '}${s.unlockNote}</div>
                <div class="cr-sc-foot">
                  ${s.unlockVideo && won ? `<button type="button" class="ctl" data-cr="replay-video" data-val="${s.id}">▶ 回看视频</button>` : `<span>经验 +${s.xp}</span>`}
                  <button type="button" class="ctl gold" data-cr="start-stage" data-val="${s.id}" ${locked ? 'disabled' : ''}>${locked ? '需通关上一关' : won ? '再次讨伐' : '⚔ 出击讨伐'}</button>
                </div>
              </div>
            </article>`
          }).join('')}
        </div>
      </div>`
    }

    function renderBattle() {
      const b = battle
      const actor = b.allies[b.activeIdx] || b.allies[0]
      const focusedEnemy = b.enemy

      let climaxModal = ''
      if (b.phase === 'win' && victoryReport) {
        const vr = victoryReport
        climaxModal = `<div class="cr-result-overlay is-win">
          <div class="cr-res-card">
            <div class="cr-res-head">
              <small>VICTORY · 讨伐凯旋 & 角色升级</small>
              <h3>✦ 成功击溃「${b.stage.name}」</h3>
              <p>团长 <b>Lv.${vr.oldCmdLv} → Lv.${vr.newCmdLv}</b>　|　契约信 <b>+${vr.tickets} 封</b>　|　催情绯香 <b>+${vr.gainGifts} 瓶</b>　|　全队经验 <b>+${vr.gainXp}</b></p>
            </div>
            <div class="cr-lvup-grid">
              ${vr.levelUps.map((u) => `<div class="cr-lv-card ${u.leveled ? 'is-up' : ''}">
                <img src="${artOf(u.hero.id, wearsStripInField(u.hero.id))}" alt="${u.hero.name}">
                <div>
                  <b>${u.hero.full} ${u.leveled ? '<em>Lv.UP!</em>' : ''}</b>
                  <span>Lv.${u.beforeLv} → <b>Lv.${u.afterLv}</b></span>
                  <small>生命 ${u.hp} · 攻击 ${u.atk}</small>
                </div>
              </div>`).join('')}
            </div>
            ${vr.giftedHero ? `<div class="cr-unlock-banner is-gift">
              <img src="${artOf(vr.giftedHero.id)}" alt="">
              <div><b>✦ 解除魅咒 · 新伙伴加入后宫！</b><p>已成功结契「${vr.giftedHero.rank} · ${vr.giftedHero.full}（${vr.giftedHero.element}系${vr.giftedHero.role}）」！</p></div>
            </div>` : ''}
            ${vr.unlockedOutfit ? `<div class="cr-unlock-banner is-outfit">
              <img src="${asset(vr.unlockedOutfit.art)}" alt="">
              <div><b>👗 随进度解锁全新私密闺房 CG！</b><p>已解锁【${vr.unlockedOutfit.title}】，可设为常驻褪衣出战或在图鉴揉捏鉴赏！</p></div>
              <button type="button" class="ctl gold" data-cr="inspect-stripped" data-val="${vr.unlockedOutfit.heroId}">♥ 立即触碰鉴赏</button>
            </div>` : ''}
            ${vr.unlockedVideo ? `<div class="cr-unlock-banner is-video">
              <img src="${artOf(vr.unlockedVideo.heroId, true)}" alt="">
              <div><b>🎬 触发关键剧情动态视频节点！</b><p>${vr.unlockedVideo.title} —— ${vr.unlockedVideo.caption}</p></div>
              <button type="button" class="ctl gold" data-cr="play-unlocked-video" data-val="${b.stage.id}">▶ 立即播放剧情视频</button>
            </div>` : ''}
            <div class="cr-res-btns">
              ${b.stage.id < STAGES.length ? `<button type="button" class="ctl gold" data-cr="start-stage" data-val="${b.stage.id + 1}">⚔ 继续讨伐下一关 (${STAGES[b.stage.id].code}) →</button>` : ''}
              <button type="button" class="ctl" data-cr="start-stage" data-val="${b.stage.id}">再次挑战练级</button>
              <button type="button" class="ctl" data-cr="tab" data-val="harem">喂养催情香 (${cs.gifts}瓶)</button>
              <button type="button" class="ctl" data-cr="tab" data-val="gacha">前往召唤 (${st.pool.tickets}封)</button>
              <button type="button" class="ctl" data-cr="tab" data-val="stages">返回章节地图</button>
            </div>
          </div>
        </div>`
      } else if (b.phase === 'lose') {
        climaxModal = `<div class="cr-result-overlay is-lose">
          <div class="cr-res-card">
            <div class="cr-res-head">
              <small>DEFEAT · 战损撤退</small>
              <h3>小队暂时撤回寝宫休整</h3>
              <p>建议前往「出战编队」编入治愈/守护伙伴，或先挑战前一关刷取经验升级后再战！</p>
            </div>
            <div class="cr-res-btns">
              <button type="button" class="ctl gold" data-cr="start-stage" data-val="${b.stage.id}">重新挑战本关</button>
              <button type="button" class="ctl" data-cr="tab" data-val="squad">调整出战编队</button>
              <button type="button" class="ctl" data-cr="tab" data-val="stages">返回章节地图</button>
            </div>
          </div>
        </div>`
      }

      const cutinOverlay = activeCutin
        ? `<div class="cr-cutin-overlay">
            <div class="cr-cutin-flash"></div>
            <div class="cr-cutin-card">
              <img src="${artOf(activeCutin.hero.id, true)}" alt="${activeCutin.hero.full}">
              <div class="cr-cutin-copy">
                <span>♥ 绯欲解放 · 羞耻爆衣奥义 ♥</span>
                <h2>${activeCutin.hero.full} · ${activeCutin.skillName}</h2>
                <p>${activeCutin.line}</p>
              </div>
            </div>
          </div>`
        : ''

      return `<div class="cr-battle-screen" style="--arena-bg:url('${asset(b.stage.bg)}')">
        <div class="cr-arena-backdrop" aria-hidden="true"></div>

        <!-- 顶部回合信息与自动/倍速开关 -->
        <header class="cr-btop">
          <div class="cr-bstage">
            <strong>${b.stage.code} · ${b.stage.name}</strong>
            <span>第 <b>${b.round}</b> 回合 · 当前锁定：【<b>${focusedEnemy.name}</b>】 · ${b.log[0] || ''}</span>
          </div>
          <div class="cr-btools">
            <button type="button" class="cr-pill ${autoMode ? 'on' : ''}" data-cr="toggle-auto" aria-pressed="${autoMode}">⚡ ${autoMode ? '自动战斗中' : '自动战斗'}</button>
            <button type="button" class="cr-pill ${fastMode ? 'on' : ''}" data-cr="toggle-fast" aria-pressed="${fastMode}">⏩ ${fastMode ? '2× 极速' : '1× 常速'}</button>
            <button type="button" class="cr-pill" data-cr="tab" data-val="stages">撤退选关</button>
          </div>
        </header>

        <!-- 主战场舞台：左三人巨幅全身性感立绘动态站场 VS 右多目标前排护卫+堕落女皇 Boss -->
        <div class="cr-stage-arena">
          <div class="cr-squad-formation" role="group" aria-label="我方出战三人小队">
            ${b.allies.map((a, idx) => {
              const isAct = b.phase === 'play' && idx === b.activeIdx && a.alive
              const useStrip = (cs.wearStrip.includes(a.id) || a.damaged || a.lust >= 90) && !!a.hero.stripArt
              const hpW = Math.round((a.hp / a.maxHp) * 100)
              return `<div class="cr-ally-unit ${isAct ? 'is-active' : ''} ${!a.alive ? 'is-ko' : ''} ${a.damaged ? 'is-blush' : ''} ${a.jiggle ? 'is-jiggling' : ''} ${a.lust >= 100 ? 'is-lust-max' : ''}" style="--ec:${ELEM_META[a.hero.element].color}">
                <div class="cr-unit-art">
                  <img src="${artOf(a.id, useStrip)}" alt="${a.hero.full}">
                  <img class="cr-unit-frame" src="${frameOf(a.hero.rank)}" alt="" aria-hidden="true">
                  <span class="cr-unit-elem">${ELEM_META[a.hero.element].icon} ${a.hero.role} · Lv.${a.lv}</span>
                  ${(a.damaged || cs.wearStrip.includes(a.id)) && a.alive ? `<em class="cr-blush-tag">♥ ${useStrip ? '褪衣微醺' : '战损微醺'}</em>` : ''}
                  ${a.lust >= 100 && a.alive ? '<em class="cr-ult-ready-tag">✦ 奥义就绪!</em>' : ''}
                  ${a.moan && a.alive ? `<div class="cr-moan-bubble">${a.moan}</div>` : ''}
                  ${a.popup ? `<b class="cr-float-num ${a.popup.heal ? 'is-heal' : 'is-hurt'}">${a.popup.text}</b>` : ''}
                </div>
                <div class="cr-unit-bars">
                  <div class="cr-uname"><b>${a.hero.name}</b><span>${a.hp}/${a.maxHp}${a.shield ? ` (+${a.shield}盾)` : ''}</span></div>
                  <div class="cr-hbar"><i style="width:${hpW}%"></i>${a.shield ? `<u style="width:${Math.min(100, Math.round((a.shield / a.maxHp) * 100))}%"></u>` : ''}</div>
                  <div class="cr-lbar"><i style="width:${a.lust}%"></i><span>♥ 绯欲 ${a.lust}%</span></div>
                </div>
              </div>`
            }).join('')}
          </div>

          <div class="cr-enemy-zone ${b.enemies.length > 1 ? 'is-multi' : 'is-single'}" role="group" aria-label="敌方目标阵线（点击切换集火目标）">
            ${b.enemies.map((foe, eIdx) => {
              const isTargeted = eIdx === b.targetIdx && foe.hp > 0
              const dead = foe.hp <= 0
              const hpPct = Math.max(0, Math.min(100, Math.round((foe.hp / foe.maxHp) * 100)))
              const bossStripped = foe.bossHero && (foe.stripped || foe.broken || hpPct <= 55)
              return `<div class="cr-enemy-card ${foe.slot === 'leader' ? 'is-leader' : 'is-vanguard'} ${isTargeted ? 'is-targeted' : ''} ${foe.broken ? 'is-broken' : ''} ${bossStripped ? 'is-boss-stripped' : ''} ${dead ? 'is-dead' : ''}" data-cr="target-enemy" data-val="${eIdx}" data-eidx="${eIdx}" role="button" tabindex="${dead ? -1 : 0}" aria-pressed="${isTargeted}" aria-label="锁定目标 ${foe.name}">
                <div class="cr-boss-hud">
                  <div class="cr-bh-top">
                    <strong><i>${isTargeted ? '🎯 集火' : foe.roleTag}</i> ${foe.name}</strong>
                    <span>${dead ? '已击溃' : `HP ${foe.hp}/${foe.maxHp} (${hpPct}%)`}</span>
                  </div>
                  <div class="cr-boss-hp"><i style="width:${hpPct}%"></i></div>
                  <div class="cr-boss-sub">
                    <div class="cr-tough-chips">
                      <span>${dead ? '✓ 击破' : foe.broken ? '💥 破防眩晕 (受伤×1.5)' : `护盾 ${foe.toughness}/${foe.maxToughness}`}</span>
                      ${foe.weak.map((w) => `<em style="--ec:${ELEM_META[w].color}">${ELEM_META[w].icon}${w}</em>`).join('')}
                    </div>
                    ${!dead ? `<span class="cr-intent-tag">${foe.broken ? '💫 眩晕停动' : '⚠️ ' + foe.intent.label.split('（')[0]}</span>` : ''}
                  </div>
                </div>
                <div class="cr-foe-stage">
                  ${foe.bossHero ? `<div class="cr-corrupt-queen ${bossStripped ? 'is-stripped' : ''}">
                    <img src="${artOf(foe.bossHero.id, bossStripped)}" alt="${foe.bossHero.full}">
                    <div class="cr-minion-sprite" style="--foe:url('${asset('foe' + foe.foeId + '.webp')}')"></div>
                    ${bossStripped && !dead ? '<em class="cr-boss-blush-tag">♥ 破防褪衣</em>' : ''}
                  </div>` : `<div class="cr-monster-sprite" style="--foe:url('${asset('foe' + foe.foeId + '.webp')}')"></div>`}
                  ${foe.moan && !dead ? `<div class="cr-moan-bubble is-boss-moan">${foe.moan}</div>` : ''}
                  ${foe.popup ? `<b class="cr-float-num is-enemy-hit ${foe.popup.crit ? 'is-crit' : ''}">${foe.popup.text}</b>` : ''}
                </div>
              </div>`
            }).join('')}
          </div>
        </div>

        <!-- 底部回合指令操作席：当前行动女主挑逗语音 + 战技点 + 三大技能卡（普攻 / 战技 / 绯欲爆衣奥义） -->
        <footer class="cr-command-dock">
          <div class="cr-cmd-actor">
            <img src="${artOf(actor.id, (actor.damaged || cs.wearStrip.includes(actor.id)) && !!actor.hero.stripArt)}" alt="${actor.hero.name}">
            <div>
              <div class="cr-sp-row">
                <strong>轮到「${actor.hero.full}」行动</strong>
                <span class="cr-sp-gems" title="普攻恢复 1 点战技点，战技消耗 1 点">战技点：${Array.from({ length: b.maxSp }, (_, i) => `<i class="${i < b.sp ? 'on' : ''}">✦</i>`).join('')} (${b.sp}/${b.maxSp})</span>
              </div>
              <p>${actor.hero.whisper}</p>
            </div>
          </div>

          <div class="cr-skill-cards" role="group" aria-label="技能指令">
            <button type="button" class="cr-sk-btn is-basic" data-cr="move" data-val="basic" ${b.phase !== 'play' || activeCutin ? 'disabled' : ''}>
              <div class="cr-sk-top"><b>⚔ ${actor.hero.basic.name}</b><em>战技点 +1</em></div>
              <p>${actor.hero.basic.desc}</p>
              <small>快捷键 1 · 绯欲 +28%</small>
            </button>

            <button type="button" class="cr-sk-btn is-skill" data-cr="move" data-val="skill" ${b.phase !== 'play' || b.sp < 1 || activeCutin ? 'disabled' : ''}>
              <div class="cr-sk-top"><b>✦ ${actor.hero.skill.name}</b><em>消耗 1 ✦</em></div>
              <p>${actor.hero.skill.desc}</p>
              <small>快捷键 2 · ${actor.hero.skill.kind === 'aoe' ? '横扫双敌' : '绯欲 +42%'}</small>
            </button>

            <button type="button" class="cr-sk-btn is-ult ${actor.lust >= 100 ? 'is-ready' : ''}" data-cr="move" data-val="ult" ${b.phase !== 'play' || actor.lust < 100 || activeCutin ? 'disabled' : ''}>
              <div class="cr-sk-top"><b>♥ ${actor.hero.ult.name}</b><em>${actor.lust >= 100 ? '可释放!' : `绯欲 ${actor.lust}%`}</em></div>
              <p>${actor.hero.ult.desc}</p>
              <small>快捷键 3 · 全屏爆衣必杀特写</small>
            </button>
          </div>
        </footer>

        ${cutinOverlay}
        ${climaxModal}
      </div>`
    }

    function renderSquad() {
      const owned = new Set(allOwnedIds(st, cs))
      const inSquad = new Set(cs.squad)
      const list = ROSTER.filter((h) => owned.has(h.id) && (roleFilter === 'all' || h.role === roleFilter))
      return `<div class="cr-hub">
        <div class="cr-squad-showcase">
          <div class="cr-sq-header">
            <div>
              <small>SQUAD FORMATION · 战前配队与一键养成升级</small>
              <h3>出战三人小队（总战力 <b>${squadPower()}</b>）</h3>
              <p>建议搭配<b>「1 强袭群攻/单体 + 1 破盾刺客 + 1 治愈或守护」</b>，兼顾双目标清场效率与持久生存！点击下方已拥有角色即可替换上阵。</p>
            </div>
            <div class="cr-sq-actions">
              <button type="button" class="ctl" data-cr="auto-squad">✦ 一键最优编队</button>
              <button type="button" class="ctl gold" data-cr="tab" data-val="stages">保存并前往讨伐 →</button>
            </div>
          </div>

          <div class="cr-sq-slots">
            ${cs.squad.map((id, i) => {
              const h = heroById(id)
              const lv = heroLevel(st, cs, id)
              const stObj = levelStats(h, lv)
              return `<div class="cr-slot-pillar">
                <div class="cr-sp-pic">
                  <img src="${artOf(id, wearsStripInField(id))}" alt="${h.full}">
                  <span class="cr-sp-pos">${['一号位 · 先锋', '二号位 · 中坚', '三号位 · 压阵'][i]}</span>
                </div>
                <div class="cr-sp-meta">
                  <strong>${h.rank} · ${h.full} <em>Lv.${lv}</em></strong>
                  <span>${ELEM_META[h.element].icon}${h.element}系${h.role} · 生命 ${stObj.maxHp} · 攻击 ${stObj.atk}</span>
                  <small>战技【${h.skill.name}】 / 奥义【${h.ult.name}】</small>
                  <div class="cr-sp-btns">
                    <button type="button" class="ctl" data-cr="train-up" data-val="${h.id}" ${st.pool.tickets < 1 ? 'disabled' : ''} title="消耗 1 封契约信特训直升 1 级">特训升级 (1信)</button>
                    <button type="button" class="ctl" data-cr="inspect-hero" data-val="${h.id}">私密喂养</button>
                  </div>
                </div>
              </div>`
            }).join('')}
          </div>
        </div>

        <div class="cr-filter-bar">
          ${[['all', '全部已拥有伙伴'], ['强袭', '🔥 强袭主力输出'], ['破盾', '⚡ 极速弱点破盾'], ['守护', '🛡️ 护盾前排守护'], ['治愈', '💧 全体治疗续航']].map(([k, label]) =>
            `<button type="button" class="${roleFilter === k ? 'on' : ''}" data-cr="filter" data-val="${k}">${label}</button>`).join('')}
        </div>

        <div class="cr-roster-cards">
          ${list.map((h) => {
            const on = inSquad.has(h.id)
            const lv = heroLevel(st, cs, h.id)
            const stObj = levelStats(h, lv)
            return `<button type="button" class="cr-rcard ${on ? 'in-squad' : ''}" data-cr="toggle-squad" data-val="${h.id}">
              <img src="${artOf(h.id, wearsStripInField(h.id))}" alt="${h.name}">
              <div class="cr-rc-info">
                <strong>${h.rank} · ${h.full} <small>Lv.${lv}</small></strong>
                <span>${ELEM_META[h.element].icon}${h.element} · ${h.role} · 战力 ${stObj.power}</span>
                <p>战技：${h.skill.name} — ${h.skill.desc}</p>
              </div>
              <i class="cr-rc-tag">${on ? '出战中 ✓' : '点击上阵'}</i>
            </button>`
          }).join('')}
        </div>
      </div>`
    }

    function renderGacha() {
      const owned = allOwnedIds(st, cs)
      const urLeft = Math.max(1, 20 - cs.noUR)
      return `<div class="cr-hub">
        <div class="cr-gacha-stage">
          <div class="cr-ur-showcase">
            ${[4, 9, 10, 11].map((id) => {
              const h = heroById(id)
              return `<div class="cr-ur-pillar" data-cr="inspect-hero" data-val="${id}">
                <img src="${artOf(id, wearsStripInField(id))}" alt="${h.name}">
                <span><i>UR · ${ELEM_META[h.element].icon}${h.role}</i><b>${h.full}</b><small>${h.ult.name}</small></span>
              </div>`
            }).join('')}
          </div>
          <div class="cr-gacha-panel">
            <small>FATE SUMMON · 五属性 × 四大战斗职能 · 二十群芳全收录</small>
            <h3>绯月契约 · 二十人盛装召唤</h3>
            <p>抽取不同属性（<b>月 / 水 / 风 / 火 / 光</b>）与技能职能（<b>强袭 / 破盾 / 守护 / 治愈</b>）的成年女性角色组建最强后宫小队！四位 UR 女皇均配备<b>专属第二形态闺房蕾丝 CG</b>；十连必出 SSR 或 UR，再抽 <b>${urLeft}</b> 次必出 UR 女皇！</p>
            <div class="cr-ticket-bar">持有契约信：<b>${st.pool.tickets}</b> 封　|　催情绯香：<b>${cs.gifts}</b> 瓶　|　已结契：<b>${owned.length} / 20</b></div>
            <div class="cr-draw-btns">
              <button type="button" class="ctl" data-cr="pull" data-val="1" ${st.pool.tickets < 1 ? 'disabled' : ''}>单次召唤 (1封)</button>
              <button type="button" class="ctl gold" data-cr="pull" data-val="10" ${st.pool.tickets < 10 ? 'disabled' : ''}>十连契约召唤 (10封)</button>
              <button type="button" class="ctl" data-cr="pull-trial">免费十连试抽</button>
            </div>
            ${pullResults ? `<div class="cr-pull-results">
              <h4>${pullResults.trial ? '试抽预览（不消耗契约信）' : '✦ 召唤缔结结果'}</h4>
              <div class="cr-pull-grid">
                ${pullResults.list.map(({ hero, isNew }) => `<button type="button" class="cr-pcard rank-${hero.rank.toLowerCase()}" data-cr="inspect-hero" data-val="${hero.id}">
                  <img src="${artOf(hero.id)}" alt="${hero.name}">
                  <i>${hero.rank}</i>
                  ${isNew ? '<em>NEW</em>' : '<small>经验+50</small>'}
                  <b>${ELEM_META[hero.element].icon}${hero.name}</b>
                </button>`).join('')}
              </div>
            </div>` : ''}
          </div>
        </div>
      </div>`
    }

    function renderHarem() {
      const owned = new Set(allOwnedIds(st, cs))
      const h = heroById(inspectedHeroId) || ROSTER[0]
      const isOwned = owned.has(h.id)
      const lv = heroLevel(st, cs, h.id)
      const stObj = levelStats(h, lv)
      const bond = heroBond(st, cs, h.id)
      const tier1 = bond >= 3
      const tier2 = isStripUnlocked(st, cs, h)
      const videoStage = videoStageForHero(h.id)
      const tier3 = bond >= 20 || (videoStage?.unlockVideo && cs.videos.includes(videoStage.unlockVideo.key))
      const showStrip = h.stripArt && haremStripped
      const permanentStrip = cs.wearStrip.includes(h.id)

      return `<div class="cr-hub">
        <div class="cr-harem-detail">
          <div class="cr-hd-art ${showStrip ? 'is-strip' : ''}">
            <img src="${artOf(h.id, showStrip)}" alt="${h.full}">
            <span class="cr-hd-rank">${h.rank} · ${ELEM_META[h.element].icon}${h.element}</span>
            ${h.stripArt ? `<button type="button" class="cr-pose-btn" data-cr="toggle-strip">${showStrip ? '✦ 切回战斗盛装' : tier2 ? '♥ 切换闺房褪衣CG' : '♥ 试览闺房褪衣CG'}</button>` : ''}
          </div>
          <div class="cr-hd-info">
            <small>${h.job} · ${h.role}职能 · 速度 ${stObj.spd} · 综合战力 ${stObj.power} · 持有催情绯香 <b>${cs.gifts}</b> 瓶</small>
            <h3>${h.full} <em>${isOwned ? `Lv.${lv} · 生命 ${stObj.maxHp} · 攻击 ${stObj.atk} · 好感 ♥ ${bond}` : '尚未邂逅'}</em></h3>

            <!-- 三阶亲密关系解锁进度条 -->
            <div class="cr-intimacy-ladder" role="group" aria-label="三阶亲密解锁进度">
              <div class="cr-tier-chip ${tier1 ? 'is-on' : ''}">
                <b>${tier1 ? '✓' : '🔒'} 一阶 · 微醺深触 (♥3)</b>
                <span>解锁露骨深触喘息台词</span>
              </div>
              <div class="cr-tier-chip ${tier2 ? 'is-on' : ''}">
                <b>${tier2 ? '✓' : '🔒'} 二阶 · 褪衣常驻 (♥10)</b>
                <span>${h.stripArt ? '解锁闺房CG并可穿进战场' : '解锁战场常驻绯红微醺态'}</span>
              </div>
              <div class="cr-tier-chip ${tier3 ? 'is-on' : ''}">
                <b>${tier3 ? '✓' : '🔒'} 三阶 · 侍寝终章 (♥20)</b>
                <span>解锁专属动态 MP4 侍寝视频</span>
              </div>
            </div>

            <div class="cr-hd-skills">
              <div><b>⚔ 普攻【${h.basic.name}】</b>${h.basic.desc}</div>
              <div><b>✦ 战技【${h.skill.name}】</b>${h.skill.desc}</div>
              <div><b>♥ 爆衣奥义【${h.ult.name}】</b>${h.ult.desc}</div>
            </div>
            <blockquote class="cr-hd-quote">
              <span>${haremTouchQuote ? (tier1 ? '♥ 微醺深触娇喘反馈' : '♥ 敏感部位揉捏反馈') : '出战挑逗私语'}</span>
              <p>${haremTouchQuote || h.whisper}</p>
            </blockquote>
            <blockquote class="cr-hd-quote is-boudoir">
              <span>♥ 闺房侍寝夜话</span>
              <p>${h.boudoirLine}</p>
            </blockquote>
            <div class="cr-hd-actions">
              <button type="button" class="ctl gold" data-cr="touch-hero" data-val="${h.id}:chest">♥ 轻揉酥胸</button>
              <button type="button" class="ctl gold" data-cr="touch-hero" data-val="${h.id}:waist">♥ 抚弄纤腰</button>
              <button type="button" class="ctl gold" data-cr="touch-hero" data-val="${h.id}:legs">♥ 摩挲丝袜</button>
              <button type="button" class="ctl" data-cr="gift-incense" data-val="${h.id}" ${!isOwned || cs.gifts < 1 ? 'disabled' : ''}>🎁 赠催情绯香 (+5♥ · 余${cs.gifts})</button>
              ${h.stripArt && tier2 ? `<button type="button" class="ctl ${permanentStrip ? 'gold' : ''}" data-cr="toggle-wear-strip" data-val="${h.id}">👗 ${permanentStrip ? '已设常驻褪衣出战 ✓' : '设为常驻褪衣出战'}</button>` : ''}
              ${videoStage ? `<button type="button" class="ctl ${tier3 ? 'gold' : ''}" data-cr="play-hero-video" data-val="${h.id}">${tier3 ? '🎬 播放侍寝剧情视频' : '🎬 视频需♥20或通关解锁'}</button>` : ''}
              ${h.id <= 4 ? `<button type="button" class="ctl" data-cr="jump-date" data-val="${h.id}">进入互动约会</button>` : ''}
            </div>
          </div>
        </div>

        <div class="cr-roster-rail" role="group" aria-label="二十群芳名录">
          ${ROSTER.map((item) => {
            const got = owned.has(item.id)
            return `<button type="button" class="cr-rthumb ${item.id === h.id ? 'on' : ''} ${got ? '' : 'locked'}" data-cr="select-harem" data-val="${item.id}">
              <img src="${artOf(item.id, wearsStripInField(item.id))}" alt="${item.name}">
              <i>${item.rank}</i>
              <b>${item.name}</b>
            </button>`
          }).join('')}
        </div>
      </div>`
    }

    function render() {
      root.innerHTML = `
        <div class="cr-subnav" role="tablist" aria-label="主线讨伐导航">
          <button type="button" class="${tab === 'stages' ? 'on' : ''}" data-cr="tab" data-val="stages">⚔ 主线讨伐 (${cs.cleared.length}/12)</button>
          ${battle ? `<button type="button" class="${tab === 'battle' ? 'on' : ''}" data-cr="tab" data-val="battle">🔥 激战中 (${battle.stage.code})</button>` : ''}
          <button type="button" class="${tab === 'squad' ? 'on' : ''}" data-cr="tab" data-val="squad">♛ 出战编队 (战力 ${squadPower()})</button>
          <button type="button" class="${tab === 'gacha' ? 'on' : ''}" data-cr="tab" data-val="gacha">✦ 二十群芳召唤 (${st.pool.tickets}封)</button>
          <button type="button" class="${tab === 'harem' ? 'on' : ''}" data-cr="tab" data-val="harem">♥ 后宫图鉴与喂养 (${allOwnedIds(st, cs).length}/20 · 香${cs.gifts})</button>
        </div>
        <div class="cr-body">
          ${tab === 'battle' && battle ? renderBattle() : tab === 'squad' ? renderSquad() : tab === 'gacha' ? renderGacha() : tab === 'harem' ? renderHarem() : renderStages()}
        </div>
        ${renderVideoOverlay()}`
    }

    root.onclick = (e) => {
      const btn = e.target.closest('[data-cr]')
      if (!btn || btn.disabled) return
      const actKey = btn.dataset.cr
      const val = btn.dataset.val

      if (actKey === 'tab') {
        tab = val
        if (tab !== 'battle') clearTimeout(autoTimer)
        sfx?.('tap')
        render()
        scheduleAutoIfNeeded()
        return
      }
      if (actKey === 'start-stage') {
        startStage(Number(val))
        return
      }
      if (actKey === 'target-enemy') {
        if (!battle || battle.phase !== 'play') return
        if (selectTarget(battle, Number(val))) {
          sfx?.('tap')
          render()
        }
        return
      }
      if (actKey === 'move') {
        if (autoMode) autoMode = false
        performPlayerMove(val)
        return
      }
      if (actKey === 'toggle-auto') {
        autoMode = !autoMode
        sfx?.('tap')
        render()
        scheduleAutoIfNeeded()
        return
      }
      if (actKey === 'toggle-fast') {
        fastMode = !fastMode
        sfx?.('tap')
        render()
        return
      }
      if (actKey === 'play-unlocked-video' || actKey === 'replay-video') {
        const stg = stageById(Number(val))
        if (stg?.unlockVideo) {
          activeVideoModal = stg.unlockVideo
          sfx?.('magic')
          render()
        }
        return
      }
      if (actKey === 'play-hero-video') {
        const hid = Number(val)
        const h = heroById(hid)
        const vStage = videoStageForHero(hid)
        const bond = heroBond(st, cs, hid)
        const unlocked = bond >= 20 || (vStage?.unlockVideo && cs.videos.includes(vStage.unlockVideo.key))
        if (!unlocked) {
          toast?.(`赠送催情绯香将「${h?.name || ''}」好感升至 ♥20，或通关 ${vStage?.code} 首领即可解锁该侍寝视频！`)
          return
        }
        if (vStage?.unlockVideo) {
          activeVideoModal = vStage.unlockVideo
          playHeartbeat(st, true)
          sfx?.('magic')
          render()
        }
        return
      }
      if (actKey === 'close-video') {
        activeVideoModal = null
        render()
        return
      }
      if (actKey === 'inspect-stripped') {
        inspectedHeroId = Number(val)
        haremStripped = true
        haremTouchQuote = ''
        tab = 'harem'
        playHeartbeat(st, false)
        sfx?.('magic')
        render()
        return
      }
      if (actKey === 'gift-incense') {
        const hid = Number(val)
        const res = giftIncense(st, cs, hid)
        if (!res.ok) return toast?.(res.reason)
        const h = heroById(hid)
        if (res.newlyUnlockedArt) haremStripped = true
        haremTouchQuote = touchLineFor(h, 'chest', res.bond)
        persistBoth()
        playHeartbeat(st, true)
        sfx?.('UR')
        const extraMsg = res.newlyUnlockedVideo
          ? ` · 解锁三阶侍寝视频！`
          : res.newlyUnlockedArt
            ? ` · 解锁二阶闺房褪衣 CG！`
            : ''
        toast?.(`🎁 ${h.full}吸入催情绯香双颊绯红（好感 +5 → ♥${res.bond}${extraMsg}）`)
        render()
        return
      }
      if (actKey === 'toggle-wear-strip') {
        const hid = Number(val)
        const idx = cs.wearStrip.indexOf(hid)
        if (idx >= 0) cs.wearStrip.splice(idx, 1)
        else {
          cs.wearStrip.push(hid)
          haremStripped = true
        }
        saveState(cs)
        playHeartbeat(st, false)
        sfx?.('magic')
        toast?.(cs.wearStrip.includes(hid) ? '已开启常驻闺房褪衣出战！' : '已切回常规盛装出战')
        render()
        return
      }
      if (actKey === 'auto-squad') {
        autoBestSquad(st, cs)
        saveState(cs)
        sfx?.('magic')
        toast?.('已按战力与续航自动配置最强三人后宫编队！')
        render()
        return
      }
      if (actKey === 'train-up') {
        const hid = Number(val)
        if ((st.pool.tickets || 0) < 1) return toast?.('契约信不足')
        st.pool.tickets--
        addHeroProgress(st, cs, hid, 100, 2)
        persistBoth()
        ctx.refreshBar?.()
        sfx?.('win')
        toast?.(`✦ ${heroById(hid).full}特训升至 Lv.${heroLevel(st, cs, hid)}，生命与攻击大幅提升！`)
        render()
        return
      }
      if (actKey === 'filter') {
        roleFilter = val
        render()
        return
      }
      if (actKey === 'toggle-squad') {
        const hid = Number(val)
        const idx = cs.squad.indexOf(hid)
        if (idx >= 0) {
          if (cs.squad.length <= 1) return toast?.('至少需要保留 1 位伙伴出战')
          cs.squad.splice(idx, 1)
        } else {
          if (cs.squad.length >= 3) cs.squad.shift()
          cs.squad.push(hid)
        }
        saveState(cs)
        sfx?.('tap')
        render()
        return
      }
      if (actKey === 'pull' || actKey === 'pull-trial') {
        const trial = actKey === 'pull-trial'
        const n = trial ? 10 : Number(val)
        const list = summonExpanded(st, cs, n, Math.random, trial)
        if (!list.length) return toast?.('契约信不足，推进主线讨伐或打开右上评审台即可获取契约信！')
        pullResults = { trial, list }
        if (!trial) {
          normalizeSquad(st, cs)
          persistBoth()
          ctx.refreshBar?.()
        }
        const best = list.some((x) => x.hero.rank === 'UR') ? 'UR' : list.some((x) => x.hero.rank === 'SSR') ? 'SSR' : 'SR'
        sfx?.(best)
        render()
        return
      }
      if (actKey === 'inspect-hero' || actKey === 'select-harem') {
        inspectedHeroId = Number(val)
        haremStripped = wearsStripInField(inspectedHeroId)
        haremTouchQuote = ''
        tab = 'harem'
        sfx?.('tap')
        render()
        return
      }
      if (actKey === 'toggle-strip') {
        haremStripped = !haremStripped
        playHeartbeat(st, false)
        sfx?.('magic')
        render()
        return
      }
      if (actKey === 'touch-hero') {
        const [rawId, zone = 'chest'] = String(val).split(':')
        const h = heroById(Number(rawId))
        if (!h) return
        if (allOwnedIds(st, cs).includes(h.id)) {
          addHeroProgress(st, cs, h.id, 0, 1)
          const nowBond = heroBond(st, cs, h.id)
          if (nowBond >= 10 && h.stripArt && !cs.outfits.includes(h.stripArt)) {
            cs.outfits.push(h.stripArt)
          }
          persistBoth()
        }
        const bondNow = heroBond(st, cs, h.id)
        haremTouchQuote = touchLineFor(h, zone, bondNow)
        if (h.stripArt && zone === 'chest') haremStripped = true
        playHeartbeat(st, zone === 'chest')
        sfx?.('magic')
        toast?.(`${h.name}脸颊绯红（好感 +1 → ♥${bondNow}）：${haremTouchQuote}`)
        render()
        root.querySelector('.cr-hd-art img')?.animate?.([{ transform: 'scale(1.04) translateY(-2px)' }, { transform: 'scale(1)' }], { duration: 360 })
        return
      }
      if (actKey === 'jump-date') {
        const hid = Number(val)
        if (hid === 4 && window.G?.queenDate) window.G.queenDate()
        else if (hid <= 3 && window.G?.date) window.G.date(hid, window.Wardrobe?.current?.(st, hid) || 'night')
        return
      }
    }

    const onKey = (e) => {
      if (document.querySelector('dialog[open]') || e.altKey || e.ctrlKey || e.metaKey || e.repeat) return
      if (activeVideoModal && e.key === 'Escape') {
        e.preventDefault()
        e.stopPropagation()
        activeVideoModal = null
        render()
        return
      }
      if (tab !== 'battle' || !battle || battle.phase !== 'play' || activeCutin) return
      if (e.key === '1') {
        e.preventDefault()
        performPlayerMove('basic')
      } else if (e.key === '2') {
        e.preventDefault()
        performPlayerMove('skill')
      } else if (e.key === '3') {
        e.preventDefault()
        performPlayerMove('ult')
      } else if (e.key === 'Tab' && battle.enemies.length > 1) {
        e.preventDefault()
        const nextT = (battle.targetIdx + 1) % battle.enemies.length
        if (selectTarget(battle, nextT)) render()
      } else if (e.key.toLowerCase() === 'a') {
        e.preventDefault()
        autoMode = !autoMode
        render()
        scheduleAutoIfNeeded()
      }
    }
    document.addEventListener('keydown', onKey, true)

    if (bootAction === 'bossBurst') {
      startStage(9, true)
    } else {
      render()
    }

    return () => {
      clearTimeout(autoTimer)
      clearTimeout(cutinTimer)
      clearTimeout(shakeTimer)
      document.removeEventListener('keydown', onKey, true)
      root.remove()
    }
  }

  window.StarCrusade = {
    ROSTER,
    STAGES,
    ELEM_META,
    heroById,
    stageById,
    videoStageForHero,
    levelStats,
    loadState,
    saveState,
    resetState,
    allOwnedIds,
    heroLevel,
    heroBond,
    commanderLevel,
    isStripUnlocked,
    giftIncense,
    applyReviewAction,
    openReviewConsole,
    summonExpanded,
    normalizeSquad,
    autoBestSquad,
    engine: {
      createBattle,
      selectTarget,
      act,
      autoPickMove,
    },
    mount,
  }
})()
