// One entry per outfit. Choices contain an action, a response, a keepsake title
// and a line that can be recalled later in the campaign.
const Wardrobe = (() => {
  const catalog = {
    1: {
      field: {
        name: '星月猎装',
        location: '弦月回廊',
        title: '最后一支箭',
        lead: '今夜的赌注，你来定。',
        scene: '她把弓递到你手里，从背后环住你。箭靶上钉着一张折好的纸条，风将纸角掀开了一点。',
        question: '只剩一支箭。要是射中了，今晚我就听你的。要是没中呢？',
        choices: [
          [
            '松开弓弦，让她来定赌注',
            '箭擦过靶心。她轻轻笑了一声，把弓挂回墙上，牵住你的衣领。',
            '我赌你刚刚是故意的。罚你陪我到天亮。',
            '偏心的一箭',
            '今晚别再故意输给我了。我想看看你赢了，会向我要什么。',
          ],
          [
            '放下弓，直接问她写了什么',
            '你解下纸条。背面是她临摹了许多次的两个字，正面只写了一句。',
            '「约我」。这两个字，我还是想听你亲口说。',
            '箭靶上的字',
            '还记得靶心那张纸条吗？今天换我来约你。',
          ],
        ],
      },
      night: {
        name: '暗夜星纱',
        location: '北塔露台',
        title: '背后的蝴蝶结',
        lead: '丝带松了。过来，帮我一下。',
        scene: '露台上只剩一盏烛火。紫弦背对着你，长发拢到肩前，一截紫色缎带从她指间滑进你的掌心。',
        question: '平时替我系弓弦，手可没这么抖。是怕碰到我，还是怕我回头？',
        choices: [
          [
            '在她肩上落一个吻，等她回头',
            '她回过身，握住你手里的缎带，轻轻一拉。你们的影子在白石栏杆上叠到一起。',
            '这才叫吻。刚才那一下，连我的耳坠都没晃。',
            '烛下的回吻',
            '上次你吻过来的时候，我忘了闭眼。今晚再给我一次机会？',
          ],
          [
            '把缎带系在彼此的手腕上',
            '她试着退后一步。缎带刚刚绷紧，你就被她拉进怀里，随着楼下的乐声慢慢转了半圈。',
            '别松手。等他们都散场了，这一支舞才算我们的。',
            '两个人的腕结',
            '那条缎带还在我手腕上。今天我不想一个人解开。',
          ],
        ],
      },
      gala: {
        name: '星夜礼赞',
        location: '蔷薇舞厅',
        title: '藏起来的舞卡',
        lead: '我的最后一支舞，已经有人预订了。',
        scene: '舞厅即将打烊。紫弦从手套里抽出一张舞卡，最后一栏被她用指尖压得严严实实。',
        question: '让我看看，你准备怎么从这位神秘客人手里把我抢走？',
        choices: [
          [
            '在她手心签下自己的名字',
            '她摊开手，舞卡上早已写着同一个名字。她仔细对照了几秒，郑重地把手交给你。',
            '还是你写得好看。以后每一张，都得你亲自来签。',
            '两次落款',
            '我的舞卡又空了一行。老规矩，在我手心签字。',
          ],
          [
            '请乐手再留一首慢曲',
            '你把硬币放进琴盒。紫弦笑着扔掉舞卡，把你的手放到腰后，终于肯贴着你起舞。',
            '明天替我转告那位客人，我被人偷走了。',
            '安可曲',
            '昨晚那支曲子，我今天哼了一路。你听出来了吗？',
          ],
        ],
      },
    },
    2: {
      field: {
        name: '碧海祭衣',
        location: '潮汐神殿',
        title: '给一个人的祭典',
        lead: '最后一个愿望，留给我好不好？',
        scene: '潮汐退到第七级石阶。璃歌把法杖倚在柱边，摘下白花，坐在你身旁，赤足轻点水面。',
        question: '今天替那么多人听了愿望。轮到我的时候，你愿意做什么？',
        choices: [
          [
            '把耳朵凑过去，当她的许愿贝',
            '一滴水从她发梢落进你衣领。她在你耳畔说了好久，最后却偷偷咬了一下你的耳朵。',
            '愿望说完了。这一下，是给许愿贝的酬劳。',
            '贝壳的酬劳',
            '今天想再借一次你的耳朵。我有个比上次更贪心的愿望。',
          ],
          [
            '替她收起祭帘，今晚提早关门',
            '最后一道帘子落下来，她像是刚刚学会偷懒，牵着你一路跑出神殿。',
            '跑慢点呀。我可是要跟你私奔一整晚的。',
            '提前落幕',
            '祭帘我已经收好了。今天还带我逃一次吗？',
          ],
        ],
      },
      night: {
        name: '珍珠潮汐',
        location: '月白盐泉',
        title: '第七颗珍珠',
        lead: '下水呀。站那么远，怎么听得清？',
        scene: '一串珍珠从璃歌腰间滑落。你在池沿找回六颗，她捧起一小掬水，让最后一颗在掌心里打转。',
        question: '最后这颗，你要我送到手里，还是要自己来拿？',
        choices: [
          [
            '走进水里，握住她的手',
            '温热的水漫过肩头。她顺势靠了过来，珍珠在你们交握的手心里硌出一道浅浅的印子。',
            '别急着松开。等印子消了，我就找不到借口再牵一会儿了。',
            '掌心的潮痕',
            '手心的印子早就消了。今天我想不找借口，直接牵你。',
          ],
          [
            '闭上眼，把选择交给她',
            '水声从右边绕到左边。她把珍珠放在你耳后，吻却落在了另一侧，轻得像一滴水。',
            '猜错了吧？再闭一次眼。这回我可不亲脸颊了。',
            '另一侧的吻',
            '你上次闭着眼睛偷偷笑了。别以为水汽能瞒过我。',
          ],
        ],
      },
    },
    3: {
      field: {
        name: '九尾灵装',
        location: '千灯鸟居',
        title: '借一条尾巴',
        lead: '想知道狐狸什么时候才肯说真话吗？',
        scene: '一阵夜风吹灭了两盏纸灯。绯雪收起长枪，把一条蓬松的尾巴绕在你们的椅背上。',
        question: '借你一条尾巴挡风。租金是一句真话，还是一个秘密？',
        choices: [
          [
            '告诉她，刚才一直在偷看她',
            '她偏头看你，尾巴尖悄悄滑过你的手背。第二条也绕了过来。',
            '这句我喜欢。再说八句，你今晚就不会冷了。',
            '九尾的租金',
            '今天我数过了，你还欠我八句真话。',
          ],
          [
            '在她掌心写下下次见面的日子',
            '最后一笔刚写完，她就攥住你的指尖。尾巴悄悄将你往她身边推了一点。',
            '这么巧。我偷偷留空的，也刚好是这一天。',
            '掌中的日历',
            '你写在我手心的日子，终于到了。',
          ],
        ],
      },
      night: {
        name: '绯夜薄绢',
        location: '后山月见屋',
        title: '别让铃铛响',
        lead: '门闩在你那边。要不要再留一会儿？',
        scene: '绯雪倚着纸门，绯色衣袖垂在臂弯。她把红线递过来，另一头绕着腰间那枚小金铃。',
        question: '从这儿走到我面前，不许让铃铛响。赢了，你可以向我讨一个吻。敢不敢？',
        choices: [
          [
            '顺着红线靠近，轻轻托住金铃',
            '你托住铃铛。她却踮起脚尖，先吻了你，尾巴把半掩的纸门推得严严实实。',
            '嘘。我还没说完。要是我先忍不住，就赔你两个。',
            '无声的金铃',
            '那晚的第二个吻，我还欠着。今天你想什么时候收？',
          ],
          [
            '故意拨响铃铛，问输家怎么办',
            '铃音清脆。她愣了一瞬，笑得整个人都倒进你怀里，发间的山茶落在你肩上。',
            '你怎么知道，输家得留下来替我梳一整晚的尾巴？',
            '犯规的山茶',
            '我把那朵山茶做成了发簪。今晚还想看你犯一次规。',
          ],
        ],
      },
    },
  }
  function keys(id) {
    return Object.keys(catalog[id] || {})
  }
  function available(st, id, look) {
    if (!Object.hasOwn(catalog[id] || {}, look)) return false
    const won = !!st.battles?.[1]
    return globalThis.StarportRules?.('wardrobe.available', {id, look, won}) ?? (look !== 'gala' || won)
  }
  function current(st, id) {
    return available(st, id, st.outfits[id]) ? st.outfits[id] : 'field'
  }
  const slug = (id, key, i) => [id, key, i].join('-')
  function count(st, id, key) {
    return [0, 1].filter((i) => st.letters[slug(id, key, i)]).length
  }
  // Scene, album and clothing previews share the same crop data. The original
  // card portrait never gets substituted when a costume changes.
  const plates = {
    '1-field': ['moonrise.png', [1254, 1254], [0, 0, 1254, 626], [409, 128]],
    '2-field': ['shores.png', [1254, 1254], [0, 0, 1254, 626], [421, 178]],
    '3-field': ['shores.png', [1254, 1254], [0, 628, 1254, 626], [468, 807]],
    '1-gala': ['moon.png', [1672, 941], [0, 0, 1672, 941], [883, 182]],
    '1-night': ['rendezvous.png', [1672, 941], [2, 0, 553, 941], [286, 148]],
    '2-night': ['rendezvous.png', [1672, 941], [560, 0, 552, 941], [824, 148]],
    '3-night': ['rendezvous.png', [1672, 941], [1117, 0, 553, 941], [1412, 162]],
  }
  function crop(url, [w,h], box, variant) {
    const ratio = box[2] / box[3]
    return `<svg class="look-art ${variant}" style="--ratio:${ratio}" viewBox="${box.join(' ')}" preserveAspectRatio="${variant==='cutin'?'xMidYMid':'xMidYMin'} slice" aria-hidden="true"><image href="${url}" width="${w}" height="${h}" preserveAspectRatio="none"/></svg>`
  }
  function picture(asset, id, look, variant = 'portrait') {
    const [file, size, frame, [cx,cy]] = plates[id+'-'+look]
    let box = frame
    if(variant==='cutin'){
      // The concert and expedition use the eye centre of the equipped art.
      // Stay inside one plate even for the shared three-look night sheet.
      const w=look==='gala'?840:look==='night'?504:606
      const h= Math.round(w*.485)
      box=[Math.min(frame[0]+frame[2]-w,Math.max(frame[0],cx-w*.5)),Math.max(frame[1],cy-h*.455),w,h]
      return crop(asset(file),size,box,variant)
    }
    if(variant==='thumb') {
      const side = look==='gala'?424:look==='night'?340:264
      box = [cx-side/2, Math.max(frame[1],cy-side*.48), side, side]
      // The thumbnail is the whole plate at lower resolution, in the same SVG coordinates.
      return crop(asset('thumb-' + file.replace('.png', '.webp')), size, box, variant)
    } else if (variant==='portrait' && look!=='night') {
      box = look==='gala'?[459,0,841,941]:[Math.min(cx-311, id===1?92:143),frame[1],626,626]
    }
    return crop(asset(file),size,box,variant)
  }
  function scenery(asset, id, look, studio=false) {
    const [, , [x,,w,h], [cx]] = plates[id+'-'+look]
    const env = () => id===2 && look!=='night' || id===3 && look==='field'
      ? `<img src="${asset('harbor.png')}" alt="">`
      : crop(asset('moonrise.png'), [1254,1254], [0,628,1254,626], 'terrace')
    if(studio)return `<div class="stage-env">${env()}</div><div class="velour-haze"></div>`
    const background = look==='night' ? `<div class="velour-glow">${picture(asset,id,look,'wide')}</div>` : `<div class="stage-env">${env()}</div>`
    const framing = `--wide:${w/h};--origin:${(cx-x)*100/w}%`
    return `${background}
      ${look==='field'?`<div class="stage-edge" style="${framing}">${picture(asset,id,look,'wide')}</div>`:''}
      <div class="stage-print" style="${framing}">${picture(asset,id,look,'wide')}</div>
      <div class="velour-haze"></div>`
  }
  return { catalog, keys, available, current, count, slug, picture, scenery }
})()
