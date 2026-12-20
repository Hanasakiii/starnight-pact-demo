// node --test test-crusade.mjs · 验证原型主线多目标回合制打怪升级、女皇战损褪衣、爆衣奥义、20角色五属性抽卡、三阶亲密喂养与立项评审台闭环
import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { createContext, Script } from 'node:vm'

const here = new URL('.', import.meta.url)

function loadCrusadeEnv() {
  const store = new Map()
  const localStorage = {
    getItem: (k) => (store.has(k) ? store.get(k) : null),
    setItem: (k, v) => store.set(k, String(v)),
    removeItem: (k) => store.delete(k),
  }
  const win = { localStorage }
  win.window = win
  win.globalThis = win
  const ctx = createContext(win)
  for (const file of ['archive.js', 'crusade.js']) {
    const code = readFileSync(new URL(file, here), 'utf8')
    new Script(code, { filename: file }).runInContext(ctx)
  }
  const cloneInCtx = (v) => new Script(`(${JSON.stringify(v)})`).runInContext(ctx)
  return { StarCrusade: win.StarCrusade, Archive: win.Archive, store, cloneInCtx }
}

function makeMainSave() {
  return {
    v: 2,
    featured: 1,
    quiet: false,
    music: true,
    sound: { music: 0.55, effects: 0.68 },
    pool: {
      tickets: 25,
      draws: 0,
      srStreak: 0,
      noUR: 0,
      owned: [1, 2, 5, 6],
      copies: {},
      rates: { UR: 5, SSR: 25, SR: 70 },
      history: [],
      quick: false,
    },
    xp: { 1: 120, 2: 60 },
    bonds: { 1: 4, 2: 2 },
    trained: {},
    runs: {},
    visits: {},
    endings: {},
    dawns: {},
    moves: {},
    battles: {},
    viewed: {},
    outfits: {},
    letters: {},
    lastNote: {},
  }
}

test('20 位五属性成年伙伴、7 套 UR/SSR 闺房褪衣 CG 与 12 关多目标/动态视频资源完整性校验', () => {
  const { StarCrusade } = loadCrusadeEnv()
  assert.equal(StarCrusade.ROSTER.length, 20, '必须拥有完整的 20 位后宫角色')
  assert.equal(StarCrusade.STAGES.length, 12, '必须拥有 4 章 × 3 关 = 12 关打怪升级主线')

  const elems = new Set(StarCrusade.ROSTER.map((h) => h.element))
  const roles = new Set(StarCrusade.ROSTER.map((h) => h.role))
  assert.deepEqual([...elems].sort(), ['光', '水', '火', '风', '月'].sort())
  assert.deepEqual([...roles].sort(), ['强袭', '破盾', '守护', '治愈'].sort())

  let stripRosterCount = 0
  for (let id = 1; id <= 20; id++) {
    const h = StarCrusade.heroById(id)
    assert.ok(h && h.basic?.name && h.skill?.name && h.ult?.name && h.cutinLine && h.fxId >= 1 && h.fxId <= 8)
    assert.ok(existsSync(new URL(`assets/asset${id}.webp`, here)), `assets/asset${id}.webp 必须存在`)
    if (h.stripArt) {
      stripRosterCount++
      assert.ok(existsSync(new URL(`assets/${h.stripArt}`, here)), `第二形态闺房立绘 assets/${h.stripArt} 必须存在`)
    }
  }
  assert.equal(stripRosterCount, 7, '3 位核心 SSR + 4 位 UR 女皇共计 7 套专属闺房褪衣 CG')

  let outfitNodes = 0
  let videoNodes = 0
  for (const s of StarCrusade.STAGES) {
    assert.ok(existsSync(new URL(`assets/${s.bg}`, here)), `战场背景 ${s.bg} 必须存在`)
    assert.ok(existsSync(new URL(`assets/foe${s.foeId}.webp`, here)), `动态怪物精灵表 foe${s.foeId}.webp 必须存在`)
    assert.ok(existsSync(new URL(`assets/form${s.foeId}.webp`, here)), `怪物立绘 form${s.foeId}.webp 必须存在`)
    if (s.vanguard) {
      assert.ok(existsSync(new URL(`assets/foe${s.vanguard.foeId}.webp`, here)), `前排护卫精灵表 foe${s.vanguard.foeId}.webp 必须存在`)
    }
    if (s.unlockOutfit) {
      outfitNodes++
      assert.ok(existsSync(new URL(`assets/${s.unlockOutfit.art}`, here)), `解锁装扮 ${s.unlockOutfit.art} 必须存在`)
    }
    if (s.unlockVideo) {
      videoNodes++
      assert.ok(existsSync(new URL(`assets/${s.unlockVideo.file}`, here)), `剧情视频 ${s.unlockVideo.file} 必须存在`)
    }
  }
  assert.equal(outfitNodes, 7, '7 处随进度解锁私密闺房装扮节点')
  assert.equal(videoNodes, 5, '5 处随进度触发实机 MP4 剧情视频节点')
})

test('多目标回合制战斗机制：集火切换、群攻清场、弱点破盾眩晕 (Break)、女皇 Boss 战损褪衣与爆衣奥义', () => {
  const { StarCrusade } = loadCrusadeEnv()
  const { engine } = StarCrusade
  const stage = StarCrusade.stageById(9) // 3-3 【首领】血月盛宴 · 瑟琳娜伯爵（前排护卫 + 后排 UR 女伯爵 Boss）
  const b = engine.createBattle({
    squadIds: [3, 4, 2], // 绯雪(风/破盾)、焰姬(火/群攻强袭)、璃歌(水/治愈)
    stage,
    levelFn: () => 11,
  })
  assert.equal(b.allies.length, 3)
  assert.equal(b.enemies.length, 2, '1-2 及之后关卡必须生成前排护卫 + 后排首领双目标编队')
  assert.equal(b.targetIdx, 1, '默认锁定后排首领核心')

  // 1. 测试手动切换集火目标到前排护卫，再切回首领
  assert.equal(engine.selectTarget(b, 0), true)
  assert.equal(b.enemy.slot, 'vanguard')
  assert.equal(engine.selectTarget(b, 1), true)
  assert.equal(b.enemy.slot, 'leader')

  // 2. 绯雪施放破盾战技 -> 直接削减首领护盾
  b.enemies[1].toughness = 2
  const r1 = engine.act(b, 'skill')
  assert.equal(r1.ok, true)
  assert.equal(b.enemies[1].toughness, 0)
  assert.equal(b.enemies[1].broken, true, '首领护盾归零触发 BREAK 眩晕')
  assert.equal(b.enemies[1].stripped, true, '女性首领破盾必须立刻触发战损褪衣态与娇喘台词')
  assert.ok(b.enemies[1].moan && b.enemies[1].moan.length > 4)

  // 3. 焰姬施放群攻战技【黑曜焚城】-> 同时重创前排护卫与后排首领！
  const vHpBefore = b.enemies[0].hp
  const lHpBefore = b.enemies[1].hp
  const r2 = engine.act(b, 'skill')
  assert.equal(r2.ok, true)
  assert.equal(r2.fx.scope, 'all-enemies')
  assert.ok(b.enemies[0].hp < vHpBefore && b.enemies[1].hp < lHpBefore, '群攻战技必须同时命中全体敌军')

  // 4. 璃歌满绯欲释放爆衣奥义 -> 返回 Cut-in、治疗全队并溅射全场敌军
  b.allies[2].hp = 400
  b.allies[2].lust = 100
  const r3 = engine.act(b, 'ult')
  assert.equal(r3.ok, true)
  assert.ok(r3.cutin && r3.cutin.hero.id === 2)
  assert.equal(b.allies[2].damaged, true)
  assert.ok(b.allies[2].hp > 400)
})

test('全 12 关多目标自动战斗模拟与等级成长数值曲线验证', () => {
  const { StarCrusade } = loadCrusadeEnv()
  const { engine } = StarCrusade

  const h1 = StarCrusade.heroById(1)
  const lv1 = StarCrusade.levelStats(h1, 1)
  const lv10 = StarCrusade.levelStats(h1, 10)
  assert.ok(lv10.maxHp > lv1.maxHp * 2 && lv10.atk > lv1.atk * 2, '角色升级必须显著提升生命与攻击力')

  for (const stage of StarCrusade.STAGES) {
    const b = engine.createBattle({
      squadIds: [4, 3, 11], // 焰姬(群攻强袭) + 绯雪(破盾) + 米迦勒(治愈)
      stage,
      levelFn: () => stage.recLv + 1,
    })
    let guard = 0
    while (b.phase === 'play' && guard++ < 95) {
      const move = engine.autoPickMove(b)
      const res = engine.act(b, move)
      assert.equal(res.ok, true)
    }
    assert.equal(b.phase, 'win', `关卡 ${stage.code} (${stage.name}) 在推荐等级下自动战斗应稳定击败全部敌军`)
    assert.ok(b.enemies.every((e) => e.hp === 0), '胜利时所有敌方单位生命值必须归零')
  }
})

test('三阶亲密催情绯香喂养、立项评审控制台一键指令与 Archive.pack 100% 存档兼容', () => {
  const { StarCrusade, Archive, cloneInCtx } = loadCrusadeEnv()
  const st = cloneInCtx(makeMainSave())
  const cs = StarCrusade.loadState()

  // 1. 抽卡保底测试
  let s = 23
  const rng = () => ((s = (s * 48271) % 2147483647) - 1) / 2147483646
  const p1 = StarCrusade.summonExpanded(st, cs, 10, rng, false)
  const p2 = StarCrusade.summonExpanded(st, cs, 10, rng, false)
  assert.equal(p1.length, 10)
  assert.equal(p2.length, 10)
  assert.ok([...p1, ...p2].some((x) => x.hero.rank === 'UR'), '20 抽必出 UR 女皇')

  // 2. 赠送催情绯香解锁二阶闺房 CG 与三阶侍寝视频
  if (!cs.owned.includes(9)) cs.owned.push(9) // UR 魅夜·莉莉丝
  cs.gifts = 5
  const g1 = StarCrusade.giftIncense(st, cs, 9)
  const g2 = StarCrusade.giftIncense(st, cs, 9)
  assert.equal(g1.ok && g2.ok, true)
  assert.equal(StarCrusade.heroBond(st, cs, 9), 10)
  assert.equal(g2.newlyUnlockedArt, 'boudoir9.webp', '好感达到 ♥10 必须自动解锁对应闺房褪衣 CG')
  StarCrusade.giftIncense(st, cs, 9)
  const g4 = StarCrusade.giftIncense(st, cs, 9)
  assert.equal(StarCrusade.heroBond(st, cs, 9), 20)
  assert.ok(g4.newlyUnlockedVideo, '好感达到 ♥20 必须自动解锁三阶侍寝视频')

  // 3. 评审台一键全满配指令后，主档 Archive.pack/read 依然 100% 严丝合缝通过校验
  const rv = StarCrusade.applyReviewAction('unlock-all', st, cs)
  assert.equal(rv.tab, 'harem')
  assert.equal(StarCrusade.allOwnedIds(st, cs).length, 20)
  assert.equal(cs.outfits.length, 7)
  assert.equal(cs.videos.length, 5)

  const packed = Archive.pack(st)
  const restored = Archive.read(packed)
  assert.equal(restored.state.pool.owned.length, 8)
})
