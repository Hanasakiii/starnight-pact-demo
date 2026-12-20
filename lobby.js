// The harbor is a single selection surface. The campaign slots still belong to main.js.
;(() => {
  const crest = `<svg class="port-crest" viewBox="-42 -42 84 84" fill="none" aria-hidden="true">
    <path fill="#fff6db" d="M19-27A31 31 0 1 0 31 10A28 28 0 1 1 19-27Z"/>
    <circle r="34" stroke="#fae4be" stroke-dasharray="1 5"/><path d="M-39 0H39M0-40V40M-19 19L20-19" stroke="#fff1d4" stroke-width=".8"/>
    <path fill="currentColor" d="M0-38C4-10 9-4 32 0C10 3 4 9 0 34C-4 10-11 4-32 0C-10-3-3-10 0-38Z"/>
    <path d="M-21-21Q0-17 0 0Q-16 2-21-21M21-21Q0-17 0 0Q16 2 21-21M-17 18Q-13 3 0 0Q-1 16-17 18M17 18Q13 3 0 0Q1 16 17 18" fill="#ffe2ae" stroke="#fff5d4"/>
    <path d="M0-14L9 0L0 14L-9 0Z" fill="#b62d48" stroke="#8a3247"/><path fill="#fffadc" d="M0-8L2-2L7 0L2 2L0 8L-2 2L-7 0L-2-2Z"/>
    <path fill="#fff3c6" d="M26-32l2 6 6 2-6 2-2 6-2-6-6-2 6-2Z"/></svg>`
  const emblem = (key)=>`<svg class="oath-emblem" aria-hidden="true" viewBox="0 0 72 72" fill="none">
    <path d="M36 1L44 10L58 14L62 28L71 36L62 44L58 58L44 62L36 71L28 62L14 58L10 44L1 36L10 28L14 14L28 10Z" fill="var(--stone)" stroke="currentColor"/>
    <circle cx="36" cy="36" r="24" stroke="currentColor" opacity=".5"/>
    <circle cx="36" cy="36" r="26" stroke="currentColor" stroke-dasharray="1 4"/>
    ${key==='story'?`<g transform="rotate(-13 36 36)"><path d="M16 25H55V50H16Z" fill="#ffe4b0" stroke="#ba8c58"/><path fill="#fff3d9" stroke="#d3a16d" d="M16 25L35 40L55 25Z M16 50L31 36L35 40L40 36L55 50Z"/>
    <circle cx="35" cy="38" r="7" fill="#9a2239" stroke="#ffe3a4"/><path d="M35 33L36 37L40 38L36 39L35 43L34 39L30 38L34 37Z" fill="#ffda93"/></g>
    <path fill="#fff8dc" stroke="#ad774d" stroke-width=".6" d="M42 45Q46 19 69 5L66 17L58 21L64 20L59 29L50 32L55 32L45 40Z"/><path stroke="#c89d63" d="M40 50L65 11"/>`:key==='heart'?`
    <path d="M36 53C10 36 17 18 29 22Q34 23 36 28Q43 16 52 25C61 36 44 47 36 53Z" fill="#f59b9f" stroke="#ffe7c2" stroke-width="2"/>
    <path d="M37 30Q38 36 45 37Q38 38 37 45Q36 38 29 37Q36 36 37 30M40 19Q43 26 50 27Q43 28 40 35Q39 28 32 27Q39 26 40 19" fill="#fff7db"/>`:`
    <path d="M44 17A19 19 0 1 0 55 39A16 16 0 0 1 44 17" fill="#ffeac7"/>
    <path d="M45 18Q46 29 57 30Q46 31 45 42Q43 31 33 30Q43 29 45 18Z" fill="#fff"/>
    <path d="M12 52Q28 48 53 23M16 57Q35 52 61 22" stroke="currentColor" stroke-width="1"/>`}
    <path fill="currentColor" d="M0 36L6 33L9 36L6 39ZM72 36L66 33L63 36L66 39Z"/>
    </svg>`
  const arrow = '<svg aria-hidden="true" class="az-arrow" width="28" height="14" viewBox="0 0 28 14"><path d="M0 7H25L18 2M25 7L18 12" fill="none" stroke="currentColor"/><path fill="currentColor" d="M11 7L15 4L19 7L15 10Z"/></svg>'
  const talks = {
    1: [
      ['今晚没有箭，我想看看，', '你会抱多久。'],
      ['你来的时候，', '星星正好亮了。'],
      ['别碰弓弦，', '牵我的手就好。'],
    ],
    2: [
      ['今晚，让我坐在台下，', '听你唱一次。'],
      ['还记得那首歌吗？', '我只哼给你听过。'],
      ['海风有点凉。', '再靠近我一点吧。'],
    ],
    3: [
      ['没有这根红线，', '你还会跟我走吗？'],
      ['我的尾巴？', '只许摸一下哦。'],
      ['祭典的第一朵烟花，', '想跟你一起看。'],
    ],
  }
  const elements = ['', 'moon', 'water', 'wind']
  const navItems = [
    ['cards', '契约召唤'],
    ['team', '伙伴图鉴'],
    ['blade', '武器试炼'],
    ['fitting','3D 试衣间'],
    ['book', '回忆长廊'],
  ]
  function header(n, sound, settings, stamp, ledger, pin, rehearsal=false) {
    const pending = ledger ? ledger.ready + ledger.pending : 0
    const badge = ledger?.pin ? `<img class="port-pin" src="${pin}" alt="${ledger.girls[ledger.pin - 1].title}">` : icon('book', 21)
    const logTitle = !pending ? '星港手账' : `星港手账 · ${ledger.ready} 项可领取 · ${ledger.pending} 封待回复`
    return `<div class="port-head">
    ${rehearsal?'<button class="port-logo rv-logo" onclick="G.showcase()" aria-label="返回星港试演">'+crest+'<div>试演中<small>切 换 场 景</small></div></button>':
      '<div class="port-logo">'+crest+'<div>绯色后宫<small>星 夜 契 约</small></div></div>'}
    <div class="port-tools">
    <button class="port-log round" aria-label="${logTitle}" title="${logTitle}" onclick="G.logbook()">${badge}<span>手账</span>${pending ? `<i>${pending}</i>` : ''}</button>
    <button class="port-ticket" aria-label="契约信 ${n}，前往召唤" title="契约信 · 前往召唤" onclick="G.summon()">${stamp ? `<img src="${stamp}" alt="">` : icon('ticket',25)}<b>${n}</b>${icon('plus', 16)}</button>
    <span id="audio">${sound}</span>${settings}</div></div>`
  }
  function backdrop(asset, id, key) {
    return Wardrobe.scenery(asset, id, key)
  }
  function nightLink(st, id, album = false) {
    const entry = window.Afterhours?.progress(st, id)
    if (!entry) return ''
    if (!album) return `<button class="az-route az-night" data-port="after">${emblem('moon')}<span><b>${entry.running?'继续夜游':'夜游邀约'}</b><small>${entry.title} · ${entry.seen}/${entry.total}</small></span>${arrow}</button>`
    const { seen, total, title, running } = entry
    return `<button class="night-link" ${album ? 'onclick="G.afterhours(' + id + ')"' : 'data-port="after"'}>
      ${icon('moon', 17)}<b>${running ? '继续夜游' : '夜游邀约'}</b><span>${title}</span>
      <small>${seen} / ${total}</small>${icon('next', 15)}</button>`
  }
  function progress(st) {
    const p = st.campaign
    if (p?.battle) return '继续战斗'
    if (p?.cleared === 30) return '全章通关'
    const n = p?.cleared || 0
    return '下一关 ' + (Math.floor(n / 5) + 1) + '-' + (1 + n % 5)
  }
  function mount(app, ctx) {
    const { mains, asset, level, shown, st, save, sfx } = ctx
    let active = mains.find((p) => p.id === st.featured) || mains[0],
      line = 0
    const running = (id) => st.runs[id] && st.runs[id].phase !== 'end'
    const verb = (id) => (running(id) ? '继续邀约' : shown(id) ? '再次邀约' : '主线邀约')
    const choices = mains
      .map(
        (
          p,
        ) => `<button class="port-person" data-girl="${p.id}" aria-label="选择${p.name}" aria-pressed="${p === active}">
      <span>${Wardrobe.picture(asset, p.id, 'field', 'thumb')}</span><b>${p.name}</b>${running(p.id) ? '<i></i>' : ''}
     </button>`,
      )
      .join('')
    app.innerHTML = `<div class="port">
      <div class="port-stage"></div>
      <button class="port-character" data-port="talk" title="交谈"></button>
      <div class="port-choices" role="group" aria-label="切换角色">${choices}</div>
      <button class="port-zoom" aria-label="欣赏原画" data-port="zoom" title="欣赏原画">${icon('full', 21)}</button>
      <section class="az-bio">
        <div class="port-copy"></div>
        <button class="port-line" data-port="talk" aria-live="polite"></button>
      </section>
      <section class="port-side" aria-label="邀约">
       <button class="az-route az-main" data-port="go">${emblem('story')}<span class="port-start"></span>${arrow}</button>
       <button class="az-route az-date" data-port="date">${emblem('heart')}<span class="date-start"></span>${arrow}</button>
       <div class="port-night"></div>
      </section>
      <section class="az-rack" hidden>
        <div class="az-racktitle">今夜装扮 <small class="attire-count"></small><button data-port="rack" aria-label="关闭装扮">${icon('close',17)}</button></div>
        <div class="port-outfits" role="group" aria-label="选择服装"></div>
      </section>
      <nav class="port-foot" aria-label="大厅菜单">${navItems.map(([k, title]) => {
        const dot = (k === 'cards' && st.pool.tickets) ||
          (k === 'blade' && st.pool.owned?.some((u) => !st.trained?.[u])) ||
          (k === 'book' && st.campaign && ((window.Campaign?.homeward?.list?.(st) || []).some((s) => s.open && !s.read) || (window.Campaign?.keepsake?.all?.(st.campaign) || []).some((s) => s.open && !s.replies.length)))
        return `<button data-port="${k}"><span class="port-badge">${harborGlyph(k)}${dot ? '<i></i>' : ''}</span>${title}</button>`
      }).join('')}
       <button data-port="frontier" class="az-expedition"><img src="${asset('isle'+ Math.min(6,1+Math.floor((st.campaign?.cleared||0)/5))+'.webp')}" alt="">
        <span class="az-star">${harborGlyph('frontier')}</span>
        <span class="az-gate"><b>星夜远征</b><small>${progress(st)}</small></span>${arrow}
       </button>
      </nav>
    </div>`
    const root = app.querySelector('.port')
    const q = (s) => root.querySelector(s)
    const now = () => Wardrobe.current(st, active.id)
    let live
    function speak() {
      const { id, name } = active
      const trace = (window.Afterhours?.keepsakes(st, id) || []).find(item => item.latest)
      const texts = [window.StarRuntime?.returning?.greeting(st,id),trace?.line, Wardrobe.catalog[id][now()].lead, ...talks[id].map((a) => a.join(''))].filter(Boolean)
      q('.port-line').innerHTML = `<span>「${texts[line % texts.length]}」</span><b>···</b>`
      q('.port-line').title = '与' + name + '交谈'
    }
    function update() {
      const { id, name, chapter, job } = active
      ctx.musicTheme?.(id)
      const key = now(),
        look = Wardrobe.catalog[id][key]
      root.dataset.scene = String(id)
      root.dataset.look = key
      root
        .querySelectorAll('[data-girl]')
        .forEach((b) => b.setAttribute('aria-pressed', String(Number(b.dataset.girl) === id)))
      live?.dispose()
      q('.port-stage').innerHTML = backdrop(asset, id, key)
      q('.port-character').setAttribute('aria-label', '与' + name + '交谈')
      q('.port-copy').innerHTML = `<div class="port-job"><i>SSR</i><b></b>${icon(elements[id], 20)}${job}</div>
        <div class="az-name"><h1>${name}</h1>
        <button data-port="more" title="角色资料" aria-label="查看${name}的资料，好感度${st.bonds[id] || 0}">Lv.${level(id)} <i></i> ${icon('heart', 16)} ${st.bonds[id] || 0} ${icon('next', 14)}</button>
        <button data-port="rack" class="az-wear" aria-expanded="${!q('.az-rack').hidden}" title="${look.name}">${icon('coat',18)}换装</button></div>`
      q('.port-night').innerHTML = nightLink(st, id)
      speak()
      live = window.Companion?.mount(root, { asset, id, key, name, sfx, scope: 'home', otherwise: actions.talk })
      const keys = Wardrobe.keys(id)
      q('.attire-count').textContent =
        keys.filter((k) => Wardrobe.available(st, id, k)).length + ' / ' + keys.length
      q('.port-outfits').innerHTML = keys
        .map((k) => {
          const suit = Wardrobe.catalog[id][k],
            unlocked = Wardrobe.available(st, id, k)
          return `<button data-dress="${k}" class="${unlocked ? '' : 'sealed'}" aria-pressed="${k === key}" title="${unlocked ? suit.name : '紫弦主线战首胜解锁'}">
         <span>${Wardrobe.picture(asset, id, k, 'thumb')}</span><b>${suit.name}</b>
         ${!unlocked ? icon('lock', 16) : k === key ? icon('check', 16) : ''}</button>`
        })
        .join('')
      q('.date-start').innerHTML =
        `<b>私密邀约</b><small>${look.location}　·　私笺 ${Wardrobe.count(st, id, key)}/2</small>`
      q('.port-start').innerHTML = `<b>${verb(id)}</b><small>${chapter}</small>`
      q('[data-port="go"]').setAttribute('aria-label', name + ' · ' + verb(id) + ' · ' + chapter)
    }
    function pick(p) {
      if (!p || p === active) return
      active = p
      line = 0
      st.featured = p.id
      save()
      update()
    }
    function step(n) {
      pick(mains[(mains.indexOf(active) + n + mains.length) % mains.length])
    }
    function rack(open) {
      q('.az-rack').hidden=!open
      q('.az-wear').setAttribute('aria-expanded',String(open))
    }
    function key(e) {
      if(e.key==='Escape' && !q('.az-rack').hidden && !document.querySelector('dialog[open]')){
        rack(false)
        q('.az-wear').focus()
        return
      }
      if (e.target.closest?.('.star-stage,input,textarea,select') || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey || e.repeat || document.querySelector('dialog[open]'))
        return
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        e.preventDefault()
        step(e.key === 'ArrowLeft' ? -1 : 1)
        if (e.target.closest?.('[data-girl]')) q('[data-girl="' + active.id + '"]')?.focus?.({ preventScroll: true })
      } else if (/^[1-3]$/.test(e.key)) {
        e.preventDefault()
        pick(mains[+e.key - 1])
        if (e.target.closest?.('[data-girl]')) q('[data-girl="' + active.id + '"]')?.focus?.({ preventScroll: true })
      } else if (e.key === ' ' && !e.target.matches?.('button:focus-visible')) {
        e.preventDefault()
        actions.talk()
      } else if (/^[Cc]$/.test(e.key)) {
        e.preventDefault()
        actions.rack()
      } else if (/^[Jj]$/.test(e.key) && window.G?.logbook) {
        e.preventDefault()
        G.logbook()
      }
    }
    const actions = {
      talk() {
        line++
        speak()
        live?.say(q('.port-line span').textContent)
        sfx('page')
      },
      rack: () => rack(q('.az-rack').hidden),
      go: () => G.start(active.id),
      after: () => G.afterhours(active.id),
      frontier: () => G.frontier(),
      date: () => G.date(active.id, now()),
      zoom: () => G.art(active.id),
      more: () => G.info(active.id),
      fitting: () => G.dressing(),
      blade: () => G.practice(active.id),
      book: () => G.memories(active.id),
      cards: () => G.summon(),
      team: () => G.gallery(),
    }
    root.onclick = (e) => {
      const b = e.target.closest('button')
      if (!b) { if(!q('.az-rack').hidden)rack(false);return }
      const { girl, dress, port } = b.dataset
      if (!dress && port!=='rack' && !q('.az-rack').hidden) rack(false)
      if (girl) return pick(mains.find((p) => p.id === Number(girl)))
      if (dress) {
        if (!G.wear(active.id, dress)) return
        line = 0
        update()
        rack(false)
        if(e.detail===0)q('.az-wear').focus()
      } else actions[port]?.()
    }
    let touch
    root.addEventListener('touchstart', (e) => (touch = e.touches.length === 1 && !e.target.closest('.star-stage,.port-side,.port-choices,nav') ? e.touches[0] : null), {
      passive: true,
    })
    root.addEventListener(
      'touchend',
      (e) => {
        if (!touch) return
        const t = e.changedTouches[0],
          dx = t.clientX - touch.clientX,
          dy = t.clientY - touch.clientY
        touch = null
        if (Math.abs(dx) > 54 && Math.abs(dx) > 1.5 * Math.abs(dy)) step(dx > 0 ? -1 : 1)
      },
      { passive: true },
    )
    document.addEventListener('keydown', key)
    update()
    return () => {
      live?.dispose()
      document.removeEventListener('keydown', key)
    }
  }
  window.Lobby = { header, mount, backdrop, nightLink }
})()
