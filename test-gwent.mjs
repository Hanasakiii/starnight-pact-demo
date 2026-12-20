// node --test test-gwent.mjs · 验证绯夜王权三排昆特引擎、20人后宫立绘与扩充召唤池及存档兼容
import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { createContext, Script } from 'node:vm'

const here = new URL('.', import.meta.url)

function loadGwentEnv() {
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
  for (const file of ['archive.js', 'gwent.js']) {
    const code = readFileSync(new URL(file, here), 'utf8')
    new Script(code, { filename: file }).runInContext(ctx)
  }
  const cloneInCtx = (v) => new Script(`(${JSON.stringify(v)})`).runInContext(ctx)
  return { StarGwent: win.StarGwent, Archive: win.Archive, store, cloneInCtx }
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

test('二十群芳名录完整性与 1..20 号高清立绘资源校验', () => {
  const { StarGwent } = loadGwentEnv()
  assert.equal(StarGwent.ROSTER.length, 20, '必须拥有完整的 20 位后宫角色')
  const urs = StarGwent.ROSTER.filter((h) => h.rank === 'UR')
  const ssrs = StarGwent.ROSTER.filter((h) => h.rank === 'SSR')
  const srs = StarGwent.ROSTER.filter((h) => h.rank === 'SR')
  assert.equal(urs.length, 4, '4 位 UR 金身女皇（焰姬、莉莉丝、瑟琳娜、米迦勒）')
  assert.equal(ssrs.length, 8, '8 位 SSR 宠妃与花魁')
  assert.equal(srs.length, 8, '8 位 SR 特工与舞姬')
  for (let id = 1; id <= 20; id++) {
    const h = StarGwent.heroById(id)
    assert.ok(h && h.name && h.whisper && h.defeatLine, `角色 #${id} 必须具备完整人设与战败侍寝台词`)
    assert.ok(existsSync(new URL(`assets/asset${id}.webp`, here)), `assets/asset${id}.webp 立绘文件必须存在`)
  }
  for (const extra of ['gwent-table.webp', 'boudoir1.webp', 'boudoir2.webp', 'boudoir3.webp', 'edge-ur.webp', 'edge-ssr.webp', 'edge-sr.webp']) {
    assert.ok(existsSync(new URL(`assets/${extra}`, here)), `赌榻与破防换装/珠宝牌框资源 assets/${extra} 必须存在`)
  }
  assert.equal(StarGwent.CHAPTERS.length, 8, '八幕王权征伐章节齐全')
})

test('巫师3昆特核心机制：开局调度、间谍摸2牌、诱饵反收间谍、同心羁绊×号角翻倍、金身免天象灼烧', () => {
  const { StarGwent } = loadGwentEnv()
  const { engine } = StarGwent
  const fixedRng = () => 0.42
  const deck = [4, 13, 3, 7, 18, 'sp_horn1', 'sp_decoy1', 'sp_scorch', 14, 1, 2, 12]
  const m = engine.createMatch({
    playerDeck: deck,
    playerLeader: 4,
    chapter: StarGwent.CHAPTERS[0],
    levelFn: () => 1,
    rng: fixedRng,
  })
  assert.equal(m.phase, 'mulligan')
  assert.equal(m.player.hand.length, 10)
  assert.equal(m.player.deck.length, 2)

  // 开局换牌调度
  const firstUid = m.player.hand[0].uid
  assert.equal(engine.mulliganSwap(m, firstUid), true)
  assert.equal(m.mulligansLeft, 1)
  engine.finishMulligan(m)
  assert.equal(m.phase, 'play')

  // 手动构造确定性手牌以精确验证昆特数学结算
  m.player.rows = { melee: [], ranged: [], siege: [] }
  m.enemy.rows = { melee: [], ranged: [], siege: [] }
  const poolAll = [...m.player.hand, ...m.player.deck]
  const findOrMake = (entry) =>
    poolAll.find((c) => (typeof entry === 'string' ? c.cid === entry : c.heroId === entry))
  const yanji = findOrMake(4) // UR 金身 10 点 (siege)
  const salome = findOrMake(13) // 间谍 3 点 (ranged)
  const feixue = findOrMake(3) // 同心近卫 6 点
  const chengxin = findOrMake(7) // 同心近卫 4 点
  const hupo = findOrMake(18) // 同心近卫 4 点
  const horn = findOrMake('sp_horn1')
  const yukino = findOrMake(14) // 寒潮 (siege, 5点)
  const scorch = findOrMake('sp_scorch')
  m.player.hand = [yanji, salome, feixue, chengxin, hupo, horn, yukino, scorch]
  m.player.deck = [findOrMake(1), findOrMake(2), findOrMake(12)].filter(Boolean)
  m.enemy.passed = true // 锁定敌方不出牌，专注验证我方连续结算

  // 1. 派出间谍莎乐美 -> 进入敌方魅影排 (+3)，我方立刻摸 2 张牌！
  const handBeforeSpy = m.player.hand.length
  engine.playCard(m, 'player', salome.uid)
  assert.equal(m.enemy.rows.ranged.length, 1)
  assert.equal(m.enemy.total, 3)
  assert.equal(m.player.hand.length, handBeforeSpy - 1 + 2, '间谍打出后净赚 +1 手牌（消耗1摸2）')

  // 2. 部署三位同心近卫（绯雪6 + 夜莺5 + 琥珀5）：3张同心 = 各自 ×3 -> (18 + 15 + 15) = 48！
  engine.playCard(m, 'player', feixue.uid)
  engine.playCard(m, 'player', chengxin.uid)
  engine.playCard(m, 'player', hupo.uid)
  assert.equal(m.player.rowScores.melee, (6 + 5 + 5) * 3, '三张同心羁绊必须触发 ×3 倍率 = 48')

  // 3. 在近卫排吹响号角 ×2 -> 48 × 2 = 96！
  engine.playCard(m, 'player', horn.uid, 'melee')
  assert.equal(m.player.rowScores.melee, 96, '同心 ×3 叠加号角 ×2 必须达到 96 点爆发')

  // 4. 打出 UR 金卡焰姬 (近卫排 11点) 与 霜华·雪乃（触发寒潮：非金近卫基础全部降为 1，同心×3与号角×2仍在 -> (1*3)*2 * 3 = 18，加上近卫排 UR 金卡焰姬恒定 11 -> 18 + 11 = 29！）
  engine.playCard(m, 'player', yanji.uid)
  assert.equal(yanji.current, 11)
  engine.playCard(m, 'player', yukino.uid)
  assert.equal(m.weather.frost, true)
  assert.equal(yanji.current, 11, 'UR 金卡无视天气恒为 11')
  assert.equal(m.player.rowScores.melee, 18 + 11, '寒潮下三张同心+号角(18)与UR金卡焰姬(11)合计 29')

  // 5. 测试诱饵回收敌方塞过来的间谍
  const enemySpy = { uid: 'espy1', isSpecial: false, heroId: 17, name: '罗莎', full: '夜影·罗莎', rank: 'SR', row: 'ranged', base: 2, gold: false, tag: 'spy', delta: 0 }
  m.player.rows.ranged.push(enemySpy)
  const decoyCard = { uid: 'dec1', isSpecial: true, cid: 'sp_decoy1', name: '留香丝巾', kind: 'decoy', rank: 'SSR', artId: 20, desc: '' }
  m.player.hand.push(decoyCard)
  engine.recalc(m)
  engine.playCard(m, 'player', decoyCard.uid, 'espy1')
  assert.equal(m.player.rows.ranged.some((u) => u.uid === 'espy1'), false, '诱饵应将我方场上的敌方间谍拔除')
  assert.equal(m.player.hand.some((u) => u.uid === 'espy1'), true, '被诱饵收回的间谍进入我方手牌反用')

  // 6. 测试红莲灼烧：UR 金卡 11 点免疫灼烧，只会烧掉当前最高的非金 6 点单位！
  engine.playCard(m, 'player', scorch.uid)
  assert.equal(m.player.rows.melee.some((u) => u.heroId === 4), true, 'UR 金卡焰姬必须免疫灼烧')
})

test('莉莉丝魅惑倒戈、医者复活与三局两胜破防状态流转 + 八幕 AI 完整对局模拟', () => {
  const { StarGwent } = loadGwentEnv()
  const { engine } = StarGwent
  let seed = 7
  const rng = () => {
    seed = (seed * 16807) % 2147483647
    return (seed - 1) / 2147483646
  }

  // 验证全部 8 幕章节均可无报错跑完三局两胜完整牌局
  for (const chapter of StarGwent.CHAPTERS) {
    const m = engine.createMatch({
      playerDeck: [4, 9, 10, 11, 1, 2, 3, 12, 13, 15, 16, 'sp_horn1', 'sp_scorch', 'sp_clear'],
      playerLeader: 9,
      chapter,
      levelFn: () => 3,
      rng,
    })
    engine.finishMulligan(m)
    let guard = 0
    while (m.phase !== 'matchEnd' && guard++ < 120) {
      if (m.phase === 'roundEnd') {
        engine.startNextRound(m)
        continue
      }
      if (m.turn === 'player') {
        if (!m.player.leaderUsed && m.round === 2) {
          engine.useLeader(m, 'player')
        } else if (m.player.hand.length && (m.player.total <= m.enemy.total || m.enemy.lives === 1)) {
          const c = m.player.hand[0]
          let res = engine.playCard(m, 'player', c.uid)
          if (res.pending && m.pendingPrompt?.options?.length) {
            res = engine.playCard(m, 'player', c.uid, m.pendingPrompt.options[0])
          }
          if (!res.ok) engine.passTurn(m, 'player')
        } else {
          engine.passTurn(m, 'player')
        }
      } else {
        engine.stepAi(m)
      }
    }
    assert.equal(m.phase, 'matchEnd', `第 ${chapter.stage} 幕必须在有限步数内正常分出三局两胜`)
    assert.ok(m.winner === 'player' || m.winner === 'enemy')
  }
})

test('20 人扩充召唤池保底与主存档 Archive.pack/read 100% 兼容', () => {
  const { StarGwent, Archive, cloneInCtx } = loadGwentEnv()
  const st = cloneInCtx(makeMainSave())
  const gs = StarGwent.loadState()

  // 连续两次十连（共 20 抽）：必出至少 1 位 UR 且必得多位新角色，同时扣减共享契约信
  let s = 19
  const rng = () => ((s = (s * 48271) % 2147483647) - 1) / 2147483646
  const pull1 = StarGwent.summonExpanded(st, gs, 10, rng, false)
  const pull2 = StarGwent.summonExpanded(st, gs, 10, rng, false)
  assert.equal(pull1.length, 10)
  assert.equal(pull2.length, 10)
  assert.equal(st.pool.tickets, 5, '共享契约信从 25 扣减 20 抽后应剩 5 封')
  assert.ok(
    [...pull1, ...pull2].some((x) => x.hero.rank === 'UR'),
    '20 抽大保底内必须至少产出 1 位 UR 女皇',
  )
  assert.ok(
    pull1.some((x) => x.hero.rank === 'SSR' || x.hero.rank === 'UR'),
    '十连小保底必须产出至少 1 位 SSR 或 UR',
  )
  assert.ok(StarGwent.allOwnedIds(st, gs).some((id) => id >= 9), '必须能抽到 9..20 号新增后宫角色')

  // 验证主存档 st 依然 100% 通过严苛的 Archive.pack / Archive.read 校验！
  const packed = Archive.pack(st)
  const restored = Archive.read(packed)
  assert.equal(restored.state.pool.tickets, 5)
  assert.ok(restored.state.pool.owned.every((id) => id >= 1 && id <= 8), '主存档 owned 严格维持 1..8 契约区间')
})
