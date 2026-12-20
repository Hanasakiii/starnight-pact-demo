// node --test test-crusade.mjs · 验证原型主线三人小队回合制打怪升级、爆衣奥义、20角色五属性抽卡与服装/视频节点闭环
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

test('20 位五属性成年伙伴与 12 关服装/动态视频资源完整性校验', () => {
  const { StarCrusade } = loadCrusadeEnv()
  assert.equal(StarCrusade.ROSTER.length, 20, '必须拥有完整的 20 位后宫角色')
  assert.equal(StarCrusade.STAGES.length, 12, '必须拥有 4 章 × 3 关 = 12 关打怪升级主线')

  const elems = new Set(StarCrusade.ROSTER.map((h) => h.element))
  const roles = new Set(StarCrusade.ROSTER.map((h) => h.role))
  assert.deepEqual([...elems].sort(), ['光', '水', '火', '风', '月'].sort())
  assert.deepEqual([...roles].sort(), ['强袭', '破盾', '守护', '治愈'].sort())

  for (let id = 1; id <= 20; id++) {
    const h = StarCrusade.heroById(id)
    assert.ok(h && h.basic?.name && h.skill?.name && h.ult?.name && h.cutinLine)
    assert.ok(existsSync(new URL(`assets/asset${id}.webp`, here)), `assets/asset${id}.webp 必须存在`)
  }

  // 验证关卡挂载的私密服装 CG 与实机 MP4 剧情视频全部存在
  let outfitNodes = 0
  let videoNodes = 0
  for (const s of StarCrusade.STAGES) {
    assert.ok(existsSync(new URL(`assets/${s.bg}`, here)), `战场背景 ${s.bg} 必须存在`)
    assert.ok(existsSync(new URL(`assets/foe${s.foeId}.webp`, here)), `动态怪物精灵表 foe${s.foeId}.webp 必须存在`)
    assert.ok(existsSync(new URL(`assets/form${s.foeId}.webp`, here)), `怪物立绘 form${s.foeId}.webp 必须存在`)
    if (s.unlockOutfit) {
      outfitNodes++
      assert.ok(existsSync(new URL(`assets/${s.unlockOutfit.art}`, here)), `解锁装扮 ${s.unlockOutfit.art} 必须存在`)
    }
    if (s.unlockVideo) {
      videoNodes++
      assert.ok(existsSync(new URL(`assets/${s.unlockVideo.file}`, here)), `剧情视频 ${s.unlockVideo.file} 必须存在`)
    }
  }
  assert.equal(outfitNodes, 3, '3 处随进度解锁私密装扮节点')
  assert.equal(videoNodes, 5, '5 处随进度触发实机 MP4 剧情视频节点')
})

test('三人小队回合制战斗机制：战技点循环、弱点破盾眩晕 (Break)、全队治疗护盾与绯欲爆衣奥义', () => {
  const { StarCrusade } = loadCrusadeEnv()
  const { engine } = StarCrusade
  const stage = StarCrusade.stageById(2) // 1-2 深海触手晶兽 (toughness: 3, weak: 风/月/火)
  const b = engine.createBattle({
    squadIds: [3, 1, 2], // 绯雪(风/破盾)、紫弦(月/强袭)、璃歌(水/治愈)
    stage,
    levelFn: () => 3,
  })
  assert.equal(b.allies.length, 3)
  assert.equal(b.sp, 3)

  // 1. 绯雪施放破盾战技【千樱破甲枪】-> 消耗 1 SP，风系命中弱点(1) + 破盾战技(2) = 直接打碎 3 层护盾触发 BREAK!
  const r1 = engine.act(b, 'skill')
  assert.equal(r1.ok, true)
  assert.equal(b.sp, 2)
  assert.equal(b.enemy.toughness, 0)
  assert.equal(b.enemy.broken, true, '护盾归零必须触发弱点破防眩晕状态')

  // 2. 紫弦普通攻击 -> 恢复 1 SP，享受破防 1.5 倍增伤
  const hpBefore = b.enemy.hp
  engine.act(b, 'basic')
  assert.equal(b.sp, 3)
  assert.ok(b.enemy.hp < hpBefore)

  // 3. 璃歌满绯欲测试爆衣奥义 -> 触发全屏 Cut-in 并治疗全队 + 进入微醺破衣态
  b.allies[2].hp = 400
  b.allies[2].lust = 100
  const r3 = engine.act(b, 'ult')
  assert.equal(r3.ok, true)
  assert.ok(r3.cutin && r3.cutin.hero.id === 2, '满绯欲释放奥义必须返回爆衣特写 Cut-in 数据')
  assert.equal(b.allies[2].damaged, true, '释放爆衣奥义后进入微醺战损态')
  assert.ok(b.allies[2].hp > 400, '璃歌奥义必须同时恢复生命')
})

test('全 12 关自动战斗模拟与等级成长数值曲线验证', () => {
  const { StarCrusade } = loadCrusadeEnv()
  const { engine } = StarCrusade

  // 验证升级实打实涨生命与攻击
  const h1 = StarCrusade.heroById(1)
  const lv1 = StarCrusade.levelStats(h1, 1)
  const lv10 = StarCrusade.levelStats(h1, 10)
  assert.ok(lv10.maxHp > lv1.maxHp * 2 && lv10.atk > lv1.atk * 2, '角色升级必须显著提升生命与攻击力')

  // 使用对应推荐等级的常规小队自动打通全部 12 关
  for (const stage of StarCrusade.STAGES) {
    const b = engine.createBattle({
      squadIds: [4, 3, 11], // 焰姬(强袭) + 绯雪(破盾) + 米迦勒(治愈)
      stage,
      levelFn: () => stage.recLv + 1,
    })
    let guard = 0
    while (b.phase === 'play' && guard++ < 80) {
      const move = engine.autoPickMove(b)
      const res = engine.act(b, move)
      assert.equal(res.ok, true)
    }
    assert.equal(b.phase, 'win', `关卡 ${stage.code} (${stage.name}) 在推荐等级下自动战斗应稳定通关`)
  }
})

test('20 人扩充抽卡保底与主存档 Archive.pack/read 100% 兼容', () => {
  const { StarCrusade, Archive, cloneInCtx } = loadCrusadeEnv()
  const st = cloneInCtx(makeMainSave())
  const cs = StarCrusade.loadState()

  let s = 23
  const rng = () => ((s = (s * 48271) % 2147483647) - 1) / 2147483646
  const p1 = StarCrusade.summonExpanded(st, cs, 10, rng, false)
  const p2 = StarCrusade.summonExpanded(st, cs, 10, rng, false)
  assert.equal(p1.length, 10)
  assert.equal(p2.length, 10)
  assert.equal(st.pool.tickets, 5)
  assert.ok([...p1, ...p2].some((x) => x.hero.rank === 'UR'), '20 抽必出 UR 女皇')
  assert.ok(p1.some((x) => x.hero.rank !== 'SR'), '十连必出 SSR 或 UR')

  const packed = Archive.pack(st)
  const restored = Archive.read(packed)
  assert.equal(restored.state.pool.tickets, 5)
})
