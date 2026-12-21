// Only the dressing room and an expanded weapon request Three.js.
;(() => {
  let ready
  const registered=()=>typeof window.StarRoom?.mount==='function'&&typeof window.StarRoom?.armory==='function'
  function load() {
    if (registered()) return Promise.resolve()
    if (!ready) ready = new Promise((resolve, reject) => {
      if (window.loadRoomBundle) {
        window.loadRoomBundle()
        return resolve()
      }
      const el = document.createElement('script')
      el.src = 'character.js'
      el.onload = () => {el.remove();resolve()}
      el.onerror = () => {el.remove();reject(Error('试衣间未能加载'))}
      document.head.append(el)
    }).then(()=>{
      if(!registered())throw Error('3D 组件未能启动')
      delete window.loadRoomBundle
      ready=null
    }).catch(err=>{
      ready=null
      throw err
    })
    return ready
  }
  function mount(app,{mains,asset,st,sfx,wear,home,musicTheme,postcard}){
    const rawPlaces=window.Campaign?.keepsake?.all(st.campaign||{cleared:0})||[]
    const cs=window.StarCrusade?.loadState?.()
    const crusadeMilestones=[1,3,5,7,9,12]
    const places=cs?rawPlaces.map(p=>{
      const req=crusadeMilestones[p.chapter-1]||12
      const open=!!(p.open||(cs.cleared?.length||0)>=req||cs.cleared?.includes(req))
      return {...p,open,reason:open?'':'通关星夜讨伐第 '+Math.min(4,Math.ceil(p.chapter*2/3))+' 章解锁'}
    }):rawPlaces
    let person=mains.find(p=>p.id===(postcard?.hero||st.featured))||mains[0]
    const outfits=Object.fromEntries(mains.map(p=>[p.id,Wardrobe.current(st,p.id)]))
    let version=0,live,previous
    app.innerHTML=`<section class="tryst showroom">
      <div class="show-bg"></div>
      <aside class="tryst-side fitting-side">
        <div class="fit-people" role="group" aria-label="试穿角色">${mains.map(p=>
          `<button data-select="${p.id}"><span>${Wardrobe.picture(asset,p.id,'field','thumb')}</span><b>${p.name}</b></button>`).join('')}
        </div>
        <div class="fit-heading"><h2>装扮收藏</h2><small aria-live="polite"></small></div>
        <div class="fit-rack" role="group" aria-label="试穿服装"></div>
        <p class="fit-tips">拖动旋转 · 滚轮或双指缩放 · 双击复位</p>
        <button class="fit-apply">${icon('coat',19)}应用至主页${icon('next',16)}</button>
      </aside>
    </section>`
    const root=app.querySelector('.showroom'),q=s=>root.querySelector(s)
    async function display(){
      const ticket=++version
      const {name,id}=person,key=outfits[id]
      musicTheme?.(id)
      if(live)previous=live.checkpoint()
      live?.dispose()
      live=null
      root.classList.remove('is-2d-fallback')
      root.dataset.scene=String(id)
      root.dataset.look=key
      q('.show-bg').innerHTML=Wardrobe.scenery(asset,id,key,true)
      root.querySelectorAll('[data-select]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.select===id)))
      const keys=Wardrobe.keys(id)
      const collected=keys.filter(k=>Wardrobe.available(st,id,k)).length
      const lockHint=window.StarCrusade?'讨伐 1-1 首胜解锁':'主线首胜解锁'
      const lockTitle=window.StarCrusade?'通关星夜讨伐 1-1 解锁':'紫弦主线战首胜解锁'
      q('.fit-heading small').textContent=`已解锁 ${collected} / ${keys.length}`
      q('.fit-rack').innerHTML=keys.map(k=>{
        const unlocked=Wardrobe.available(st,id,k)
        const info=Wardrobe.catalog[id][k]
        return `<button data-try="${k}" aria-pressed="${k===key}" title="${unlocked?info.name:lockTitle}"><i>${Wardrobe.picture(asset,id,k,'thumb')}</i><span>${info.name}<small>${unlocked?info.location:lockHint}</small></span>${icon(unlocked ? k===key?'check':'next':'lock',17)}</button>`
      }).join('')
      try{
        await load()
        if(ticket!==version)return
        live=window.StarRoom.mount(root,{asset,id,key,name,sfx,previous,places,shootAt:postcard?.garden})
        postcard=null
      }catch(e){
        if(ticket===version)q('.show-bg').insertAdjacentHTML('beforeend','<p class="star-loading">试衣间载入失败，请返回重试。</p>')
        console.warn(e)
      }
    }
    root.onclick=e=>{
      const b=e.target.closest('button')
      if(!b)return
      if (b.dataset.select){
        if(person.id===+b.dataset.select)return
        person=mains.find(p=>p.id===+b.dataset.select)
      }else if(b.dataset.try){
        const k=b.dataset.try
        if(k===outfits[person.id])return
        if(!Wardrobe.available(st,person.id,k)){wear(person.id,k);return}
        outfits[person.id]=k
      }else if(b.matches('.fit-apply')){
        const chosen=outfits[person.id]
        if(wear(person.id,chosen))home({soloHero:person.id,outfitName:Wardrobe.catalog[person.id]?.[chosen]?.name||''})
        return
      }else return
      display()
    }
    display()
    return ()=>{version++;live?.dispose()}
  }
  function armory(root,id) {
    let live=true, inspector
    load().then(()=>{
      if (live && root.isConnected) inspector=window.StarRoom.armory(root,id)
    }).catch(err=>{ if(live) console.warn('图鉴使用兵装插画',err) })
    return {dispose(){live=false;inspector?.dispose()}}
  }
  window.Studio={mount,armory,poster:(asset,id,key)=>Wardrobe.picture(asset,id,key,'full')}
})()
