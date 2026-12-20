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
      ['四个人都在看你，', '今晚你的视线，想先停在谁身上？'],
    ],
    2: [
      ['今晚，让我坐在台下，', '听你唱一次。'],
      ['还记得那首歌吗？', '我只哼给你听过。'],
      ['海风有点凉。', '再靠近我一点吧。'],
      ['露台的夜风真暖……', '挨得这么近，连你的心跳都听清了。'],
    ],
    3: [
      ['没有这根红线，', '你还会跟我走吗？'],
      ['我的尾巴？', '只许摸一下哦。'],
      ['祭典的第一朵烟花，', '想跟你一起看。'],
      ['红线绕过她们几个，', '最后还是系在你手腕上啦。'],
    ],
    4: [
      ['王冠在你那儿吗？', '我在露台软榻上，今晚先别送来。'],
      ['她们三个都在看你……', '过来，先坐到本王身边。'],
      ['龙火把酒温好了，', '你敢喝我杯口这一侧吗？'],
      ['披风滑下来了？别急着替我拢，', '今夜只准你一个人看。'],
    ],
  }
  const elements = ['', 'moon', 'water', 'wind', 'fire']
  const fireSvg =
    '<svg class="i i-fire" aria-hidden="true" width="20" height="20" viewBox="0 0 32 32" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="M16 2C18 9 26 12 26 20A10 10 0 0 1 6 20C6 14 11 11 12 7C12 10 15 11 16 2ZM16 15C14 18 12 19 12 22A4 4 0 0 0 20 22C20 19 18 18 16 15Z"/></svg>'
  const tipMark =
    '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.55" aria-hidden="true"><path d="M10 12V6a1.65 1.65 0 1 0-3.3 0v8.3l-1.8-1.8c-1.65-1.5-3.3.4-2.2 2l4.8 6a3.6 3.6 0 0 0 3 1.35h6.1c1.9 0 3.4-1.8 3.5-4l.25-5.4c.03-1.9-2.95-2.1-3.38-.65v-1.4c-.2-1.9-3.05-1.76-3.38-.38v-.85c-.16-1.96-3.4-1.96-3.59.12M3.2 7.2a5.22 5.22 0 1 1 10.25-1.6M16.2 3.4h4.7M18.55 1v4.8"/></svg>'
  const spotMap = [
    [1, 'left:8%;top:14%;width:23%;height:70%;z-index:2', '44%', '90%'],
    [4, 'left:31%;top:15%;width:38%;height:71%;z-index:1', '31%', '89%'],
    [2, 'left:51%;top:14%;width:18.5%;height:53%;z-index:2', '53%', '94%'],
    [3, 'left:69.5%;top:11%;width:23.5%;height:68%;z-index:2', '48%', '94%'],
  ]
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
    const { mains, queen, asset, level, shown, st, save, sfx } = ctx
    const roster = queen ? [queen, ...mains] : mains
    const sofaOrder = queen ? [mains[0], queen, mains[1], mains[2]].filter(Boolean) : mains
    let active = mains.find((p) => p.id === st.featured) || mains[0],
      line = 0,
      ensemble = true,
      showSpots = false,
      firstPeek = true,
      peekTimer
    const running = (id) => st.runs[id] && st.runs[id].phase !== 'end'
    const verb = (id) => (running(id) ? '继续邀约' : shown(id) ? '再次邀约' : '主线邀约')
    const choices = roster
      .map((p) => {
        const isUr = p.id === 4
        const pic = isUr
          ? `<img class="thumb" src="${asset('asset4.webp')}" alt="">`
          : Wardrobe.picture(asset, p.id, 'field', 'thumb')
        return `<button class="port-person${isUr ? ' is-ur' : ''}" data-girl="${p.id}" aria-label="选择${p.rank ? p.rank + ' ' : ''}${p.name}" aria-pressed="${p === active}">
      <span>${pic}${isUr ? '<em class="ur-tag">UR</em>' : ''}</span><b>${p.name}</b>${!isUr && running(p.id) ? '<i></i>' : ''}
     </button>`
      })
      .join('')
    app.innerHTML = `<div class="port is-ensemble">
      <div class="port-stage"></div>
      <button class="port-character" data-port="talk" title="交谈"></button>
      <div class="port-hud">
        <div class="port-choices" role="group" aria-label="切换角色">${choices}</div>
        <section class="az-bio">
          <div class="port-copy"></div>
          <button class="port-line" data-port="talk" aria-live="polite"></button>
        </section>
        <section class="port-side" aria-label="邀约">
         <button class="az-route az-main" data-port="go">${emblem('story')}<span class="port-start"></span>${arrow}</button>
         <button class="az-route az-date" data-port="date">${emblem('heart')}<span class="date-start"></span>${arrow}</button>
         <div class="port-night"></div>
        </section>
        <div class="port-ctrls">
          <button class="port-view" data-port="viewmode" aria-label="切换单人立绘" aria-pressed="true" title="切换单人立绘 / 星夜合照（G）">${icon('eye', 18)}<span>单人立绘</span></button>
          <button class="ens-tip touch-tip" data-port="tips" aria-label="显示角色名牌" aria-pressed="false" title="显示或隐藏全部画中角色名牌">${tipMark}<span>互动提示</span></button>
          <button class="port-zoom" aria-label="欣赏原画" data-port="zoom" title="欣赏原画">${icon('full', 21)}</button>
        </div>
      </div>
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
    const now = () => (active.id <= 3 ? Wardrobe.current(st, active.id) : 'queen')
    let live
    function speak() {
      const { id, name } = active
      let texts
      if (id === 4) {
        texts = [window.StarRuntime?.returning?.greeting?.(st, 4), ...talks[4].map((a) => a.join(''))].filter(Boolean)
      } else {
        const trace = (window.Afterhours?.keepsakes(st, id) || []).find(item => item.latest)
        texts = [window.StarRuntime?.returning?.greeting(st,id),trace?.line, Wardrobe.catalog[id][now()].lead, ...talks[id].map((a) => a.join(''))].filter(Boolean)
      }
      q('.port-line').innerHTML = `<span>「${texts[line % texts.length]}」</span><b>···</b>`
      q('.port-line').title = '与' + name + '交谈'
    }
    function update() {
      const { id, name, chapter, job } = active
      const isUr = id === 4
      ctx.musicTheme?.(isUr ? st.featured || 1 : id)
      const key = now(),
        look = isUr ? null : Wardrobe.catalog[id][key]
      root.classList.toggle('is-ensemble', ensemble)
      root.dataset.scene = String(id)
      root.dataset.look = key
      root
        .querySelectorAll('[data-girl]')
        .forEach((b) => b.setAttribute('aria-pressed', String(Number(b.dataset.girl) === id)))
      live?.dispose()
      live = null
      q('.port-character').hidden = ensemble
      q('.ens-tip').hidden = !ensemble
      q('.ens-tip').setAttribute('aria-pressed', String(showSpots))
      q('.port-view').setAttribute('aria-pressed', String(ensemble))
      q('.port-view').innerHTML = `${icon(ensemble ? 'eye' : 'team', 18)}<span>${ensemble ? '单人立绘' : '星夜合照'}</span>`
      q('.port-view').title = ensemble ? '切换为单人立绘与触碰换装（G）' : '返回 UR+SSR 星夜群芳合照（G）'
      q('.port-view').setAttribute('aria-label', ensemble ? '切换单人立绘' : '切换星夜合照')
      if (ensemble) {
        const existingSpots = root.querySelectorAll('.ens-spot')
        if (existingSpots.length) {
          q('.ens-spots').classList.toggle('show-spots', showSpots)
          existingSpots.forEach((b) => {
            const sid = Number(b.dataset.spot)
            const p = roster.find((u) => u.id === sid)
            const sel = sid === id
            b.classList.toggle('is-active', sel)
            b.setAttribute('aria-pressed', String(sel))
            if (p) b.setAttribute('aria-label', sel ? '与' + p.name + '交谈' : '切换至' + p.name)
          })
        } else {
          const spots = spotMap
            .map(([sid, box, bx, by]) => {
              const p = roster.find((u) => u.id === sid)
              if (!p) return ''
              const ur = sid === 4,
                sel = sid === id
              return `<button class="ens-spot${ur ? ' is-ur' : ''}${sel ? ' is-active' : ''}" data-spot="${sid}" style="${box};--bx:${bx};--by:${by}" aria-label="${sel ? '与' + p.name + '交谈' : '切换至' + p.name}" aria-pressed="${sel}"><span class="ens-tag"><i>${ur ? 'UR' : 'SSR'}</i><b>${p.name}</b></span></button>`
            })
            .join('')
          q('.port-stage').innerHTML = `<div class="ens-stage"><div class="ens-glow"><img src="${asset('boudoir.webp')}" alt=""></div><div class="ens-frame"><img class="ens-photo" src="${asset('boudoir.webp')}" alt="星夜群芳合照：紫弦、焰姬、璃歌、绯雪"><div class="ens-spots${showSpots ? ' show-spots' : ''}${firstPeek ? ' peek' : ''}">${spots}</div></div><div class="velour-haze"></div></div>`
          if (firstPeek) {
            firstPeek = false
            clearTimeout(peekTimer)
            peekTimer = setTimeout(() => q('.ens-spots')?.classList.remove('peek'), 2800)
          }
        }
      } else {
        clearTimeout(peekTimer)
        if (isUr) {
          q('.port-stage').innerHTML = `<div class="velour-glow"><img src="${asset('asset4.webp')}" alt=""></div><div class="velour-paint stage-print queen-stage"><img src="${asset('asset4.webp')}" alt="${name}"></div><div class="velour-haze"></div>`
        } else {
          q('.port-stage').innerHTML = backdrop(asset, id, key)
        }
      }
      q('.port-character').setAttribute('aria-label', '与' + name + '交谈')
      q('.port-copy').innerHTML = `<div class="port-job"><i class="${isUr ? 'is-ur' : ''}">${isUr ? 'UR' : 'SSR'}</i><b></b>${isUr ? fireSvg : icon(elements[id], 20)}${job}</div>
        <div class="az-name"><h1>${name}</h1>
        <button data-port="more" title="角色资料" aria-label="查看${name}的资料，好感度${st.bonds[id] || 0}">Lv.${level(id)} <i></i> ${icon('heart', 16)} ${st.bonds[id] || 0} ${icon('next', 14)}</button>
        ${isUr
          ? `<button data-port="queenCard" class="az-wear az-queen-card" title="欣赏焰姬 3D 珍藏签绘卡">${icon('star', 16)}珍藏卡</button>`
          : `<button data-port="rack" class="az-wear" aria-expanded="${!q('.az-rack').hidden}" title="${look.name}">${icon('coat',18)}换装</button>`}</div>`
      if (isUr) {
        q('.az-rack').hidden = true
        const hasQueen = st.pool.owned?.includes(4)
        const mainTitle = hasQueen ? '赤龙同行' : '迎娶女王'
        const mainSub = hasQueen ? '携女王出征 · ' + progress(st) : '星海之誓 · UR 契约召唤'
        q('.port-start').innerHTML = `<b>${mainTitle}</b><small>${mainSub}</small>`
        q('[data-port="go"]').setAttribute('aria-label', name + ' · ' + mainTitle + ' · ' + mainSub)
        q('.date-start').innerHTML = `<b>女王私藏</b><small>夜市第七摊 · 珍藏签绘</small>`
        q('.port-night').innerHTML = `<button class="az-route az-night" data-port="after">${emblem('moon')}<span><b>赤龙试炼</b><small>龙首权杖 · ${st.trained?.[4] ? '试炼已首胜' : '首胜赠契约信'}</small></span>${arrow}</button>`
      } else {
        q('.port-night').innerHTML = nightLink(st, id)
        if (!ensemble) {
          live = window.Companion?.mount(root, { asset, id, key, name, sfx, scope: 'home', otherwise: actions.talk })
          for (const el of root.children || []) {
            if (el.classList?.contains('touch-tip')) {
              q('.port-ctrls').insertBefore(el, q('.port-zoom'))
              break
            }
          }
        }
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
      speak()
    }
    function pick(p) {
      if (!p || p === active) return
      active = p
      line = 0
      if (p.id <= 3) {
        st.featured = p.id
        save()
      }
      update()
    }
    function step(n, list = ensemble ? sofaOrder : roster) {
      const idx = list.indexOf(active)
      pick(list[((idx < 0 ? 0 : idx) + n + list.length) % list.length])
    }
    function rack(open) {
      if (active.id > 3) return
      q('.az-rack').hidden=!open
      q('.az-wear')?.setAttribute('aria-expanded',String(open))
    }
    function key(e) {
      if(e.key==='Escape' && !q('.az-rack').hidden && !document.querySelector('dialog[open]')){
        rack(false)
        q('.az-wear')?.focus?.()
        return
      }
      if (e.target.closest?.('.star-stage,input,textarea,select') || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey || e.repeat || document.querySelector('dialog[open]'))
        return
      const onRail = !!e.target.closest?.('[data-girl]')
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight' || (onRail && (e.key === 'ArrowUp' || e.key === 'ArrowDown'))) {
        e.preventDefault()
        const delta = e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 1
        step(delta, onRail ? roster : ensemble ? sofaOrder : roster)
        if (onRail) q('[data-girl="' + active.id + '"]')?.focus?.({ preventScroll: true })
        else if (e.target.closest?.('[data-spot]')) q('[data-spot="' + active.id + '"]')?.focus?.({ preventScroll: true })
      } else if (/^[1-4]$/.test(e.key)) {
        const target = +e.key === 4 ? queen : mains[+e.key - 1]
        if (!target) return
        e.preventDefault()
        pick(target)
        if (onRail) q('[data-girl="' + active.id + '"]')?.focus?.({ preventScroll: true })
      } else if (/^[Gg]$/.test(e.key)) {
        e.preventDefault()
        actions.viewmode()
      } else if (e.key === ' ' && !e.target.matches?.('button:focus-visible')) {
        e.preventDefault()
        actions.talk()
      } else if (/^[Cc]$/.test(e.key)) {
        e.preventDefault()
        if (active.id === 4) actions.queenCard()
        else actions.rack()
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
      viewmode() {
        ensemble = !ensemble
        if (ensemble && !q('.az-rack').hidden) rack(false)
        update()
      },
      tips() {
        showSpots = !showSpots
        clearTimeout(peekTimer)
        q('.ens-spots')?.classList.remove('peek')
        q('.ens-spots')?.classList.toggle('show-spots', showSpots)
        q('.ens-tip').setAttribute('aria-pressed', String(showSpots))
      },
      rack: () => rack(q('.az-rack').hidden),
      queenCard: () => G.card(4),
      go: () => (active.id === 4 ? (st.pool.owned?.includes(4) ? G.frontier(4) : G.summon()) : G.start(active.id)),
      after: () => (active.id === 4 ? G.practice(4) : G.afterhours(active.id)),
      frontier: () => G.frontier(),
      date: () => (active.id === 4 ? G.card(4) : G.date(active.id, now())),
      zoom: () => (ensemble && G.ensembleArt ? G.ensembleArt() : G.art(active.id)),
      more: () => G.info(active.id),
      fitting: () => G.dressing(),
      blade: () => G.practice(active.id),
      book: () => G.memories(active.id <= 3 ? active.id : st.featured || 1),
      cards: () => G.summon(),
      team: () => G.gallery(),
    }
    root.onclick = (e) => {
      const b = e.target.closest('button')
      if (!b) { if(!q('.az-rack').hidden)rack(false);return }
      const { girl, spot, dress, port } = b.dataset
      if (!dress && port!=='rack' && !q('.az-rack').hidden) rack(false)
      if (spot) {
        const target = roster.find((p) => p.id === Number(spot))
        if (!target) return
        if (target === active) return actions.talk()
        return pick(target)
      }
      if (girl) return pick(roster.find((p) => p.id === Number(girl)))
      if (dress) {
        if (active.id > 3 || !G.wear(active.id, dress)) return
        ensemble = false
        line = 0
        update()
        rack(false)
        if(e.detail===0)q('.az-wear')?.focus?.()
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
      clearTimeout(peekTimer)
      live?.dispose()
      document.removeEventListener('keydown', key)
    }
  }
  window.Lobby = { header, mount, backdrop, nightLink }
})()
