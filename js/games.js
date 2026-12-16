/* HRASTRA · 骰中世界 (Ludi). Editorial exhibition hall for curated game works. */
;(() => {
  'use strict'

  const CATALOG = [
    {
      id: 'fog',
      roman: 'I',
      title: '雾都译案',
      subtitle: "Fog & Ink · The Translator's Casebook",
      kicker: '维多利亚英语推理 · 离线精读室',
      accent: '#8c3724',
      status: '十四案完结',
      genre: '叙事推理 / 英语精读',
      engine: 'React · TypeScript · Ink · IndexedDB',
      platform: 'Web / PWA 离线应用',
      scale: '14 卷独立案卷 · 54 段英音角色配音 · 4 万词词典',
      summary:
        '以 1880 年代伦敦为舞台的英文侦探调查笔记。玩家以年轻译员的身份启封十四册案卷，在原版英文证词里划句取证、于红线板连线推演、绘制现场路线并盘问证人，同时把生词与地道句型沉淀进可复习的个人词本。',
      highlights: [
        '十四册改编自公版古典推理名篇的独立案卷，支持离线对质与完整结案复盘',
        '红线板、人物档案、时间线与建筑平面路线图联动，逐案独立保存在本地',
        '内置 4 万词离线词典与 FSRS 间隔复习，单击收词、Alt 点词查义不打断阅读',
        '第五至十四案配齐 12 位英音角色 54 条简报与证人开场录音，支持盲听拆句'
      ],
      shots: [
        {
          src: 'assets/games/fog-01.webp?v=06a0f4e4',
          w: 1440,
          h: 900,
          title: '十四卷亚麻精装案卷书柜',
          caption: '从《雾锁书斋》到《十二件婚纱》，十四册维多利亚案卷与自由精读室统一收纳于书柜之中。',
          alt: '雾都译案十四卷案卷书柜界面，陈列十四本深绿、绛红与炭灰精装书封'
        },
        {
          src: 'assets/games/fog-02.webp?v=d80ea293',
          w: 1440,
          h: 900,
          title: '第四案《报幕之前》油画简报台',
          caption: '开篇先看 19 世纪油画盲听英音简报，支持语速调节、逐句回听与右侧译员随记。',
          alt: '雾都译案第四案报幕之前界面，包含音乐厅大提琴油画、逐句英音播放器与译员随记'
        },
        {
          src: 'assets/games/fog-03.webp?v=f02ea0ea',
          w: 1440,
          h: 900,
          title: '首案《雾锁书斋》译员调查桌',
          caption: '完整离线闭环首案：阅读 1885 年伦敦公馆卷宗，随手收录生词并开启证据阅览与红线推理。',
          alt: '雾都译案首案雾锁书斋案卷总览，深灰侧栏配羊皮纸质感英文简报与译员随记'
        },
        {
          src: 'assets/games/fog-04.webp?v=598ac00a',
          w: 1440,
          h: 960,
          title: '第六案《夜邮庭院》原创油画',
          caption: '雨夜伦敦煤气灯下的红砖庭院，每册案卷均配有独立绘制的古典油画风场景开篇。',
          alt: '雾都译案第六案夜邮庭院油画，雨夜煤气灯照亮湿润石板路与红砖书屋'
        }
      ]
    },
    {
      id: 'babel',
      roman: 'II',
      title: '重建巴别塔',
      subtitle: 'Rebuild Babel · Granary Ledger',
      kicker: '美索不达米亚壁画风 · 制度模拟',
      accent: '#1d4d8f',
      status: '第一层试玩版',
      genre: '策略经营 / 制度叙事',
      engine: 'Godot 4 · 原创壁画管线',
      platform: 'Windows 桌面端',
      scale: '13 格塔基 · 11 年执政循环 · 29 幅剧情画册',
      summary:
        '在坍塌巨塔的第一层重新分配粮食、人手与行政力。以赭金、青金石与朱砂壁画呈现古老城邦，每一次配给、请愿回应与议会承诺都会记入逐人粮账与编年史，直至第十一年的政权交接。',
      highlights: [
        '定稿赭金青金石美索不达米亚壁画画风，首层农田、议事大厅与保卫处实景落成',
        '逐人粮账、全层 13 地块总览与年末收支试算，将抽象政策落到每位城民口粮上',
        '引入工人护卫、研究所联名、议会交易与请愿博弈，记录每一次失信与守诺',
        '配套绘制《危局九幅》与《空塔顶》共 29 幅无字原创剧情壁画画册'
      ],
      shots: [
        {
          src: 'assets/games/babel-01.webp?v=dcb45f10',
          w: 1280,
          h: 720,
          title: '第一年塔基：赭金壁画主城',
          caption: '农田水车、青金石玫瑰纹议事大厅与红旗保卫处并立于断塔之下，底栏实时试算配给与年末存粮。',
          alt: '重建巴别塔第一年实机界面，赭金壁画风农田、议事大厅与保卫处以及底部粮账配给栏'
        },
        {
          src: 'assets/games/babel-02.webp?v=10afae5d',
          w: 1280,
          h: 720,
          title: '第一层 13 地块全层总览',
          caption: '横卷式展开全层 13 格版图，统筹迷雾探索、废土地基建设、野蛮营地防御与边境治安。',
          alt: '重建巴别塔全层总览界面，十三格编号地块横向排列显示农田、议事大厅、旧世遗迹与迷雾'
        },
        {
          src: 'assets/games/babel-03.webp?v=2d996787',
          w: 1440,
          h: 810,
          title: '《危局九幅》壁画 · 全街',
          caption: '工人护卫线终章画幅：透过青金石八瓣花拱门望去，整条作坊长街的工匠并肩前来守门。',
          alt: '重建巴别塔原创壁画全街，透过青金石花砖拱门望见阳光下聚拢的工匠人群与远方断塔'
        },
        {
          src: 'assets/games/babel-04.webp?v=b9ee4742',
          w: 1440,
          h: 810,
          title: '《危局九幅》壁画 · 空席',
          caption: '议会交易线终章画幅：桌案上散落折断的红绳泥契与倾覆粮斗，空荡议事厅中唯余背影独对落日。',
          alt: '重建巴别塔原创壁画空席，幽蓝空旷议事厅中一袭青金石斗篷的统治者独坐，案前泥契折断'
        }
      ]
    },
    {
      id: 'edge',
      roman: 'III',
      title: 'EDGE · 月光灵林',
      subtitle: 'Moonlit Glade · 2.5D Action Prototype',
      kicker: '60Hz 动作手感 · 2.5D 浪漫光影',
      accent: '#1b6d75',
      status: '双场景原型完成',
      genre: '2.5D 动作类银河城',
      engine: 'Godot 4.7 Forward+ HDR 2D',
      platform: 'Windows / Steam Deck 预算',
      scale: '9 层全彩手绘视差 · 7 套着色器 · 261 项无头回归',
      summary:
        '围绕 60Hz 硬核差合弹反与 2.5D 手绘浪漫氛围打造的动作技术原型。全彩月光圣殿搭载真透视深度层、屏空水面倒影、实时物理发光藤蔓与三套生态色板，主角采用无腿悬浮小剑灵与四条实时气动丝绸布料骨架。',
      highlights: [
        '9 层全彩手绘视差与 7 层真透视深度，支持荧光蓝夜林、琥珀遗迹与幽紫晶洞一键平滑调色',
        '60Hz 模块化悬浮小剑灵骨架：4 条 Verlet 气动斗篷丝巾、二段跳 360° 旋身月光环与独立剑轨',
        '屏幕空间锁定水面倒影、8 组互动涟漪、斜向丁达尔光束与随挥砍摇曳的 7 条发光藤蔓',
        '保留纯灰盒练功房并支持 F5 实时互切，实机 173 Draw Calls / 520 FPS，贴合掌机预算'
      ],
      shots: [
        {
          src: 'assets/games/edge-01.webp?v=2d6263b7',
          w: 1280,
          h: 800,
          title: '荧光蓝夜林 · 满月拱桥与屏空水镜',
          caption: '满月光束穿透云隙洒向古树断拱，下方灵池实时映出桥面、悬灯与微风波纹。',
          alt: 'EDGE月光灵林实机画面，满月光束照耀荧光蓝夜林断拱根桥与下方水面倒影'
        },
        {
          src: 'assets/games/edge-02.webp?v=ff20337e',
          w: 1280,
          h: 800,
          title: '实战倒影 · 金色反击弯月刀光',
          caption: '完美弹反后斩出的金色 Counter 弯月刃光与拨动的悬垂发光藤蔓，一并倒映于灵池水面。',
          alt: 'EDGE实战截图，小剑灵在拱桥上挥出金色弯月反击剑气并引起水面涟漪与藤蔓摆动'
        },
        {
          src: 'assets/games/edge-03.webp?v=b0677658',
          w: 1280,
          h: 800,
          title: '琥珀暮色遗迹 · 三色板实时调色',
          caption: '同一套全彩手绘景件在 0.65 秒内平滑切换至琥珀暮色色板，光束、雾带与水镜同步响应。',
          alt: 'EDGE琥珀暮色遗迹实机画面，手绘月光圣殿染上暖金琥珀色光束与暮色谷雾'
        },
        {
          src: 'assets/games/edge-04.webp?v=627bd62f',
          w: 1280,
          h: 800,
          title: '60Hz 无腿悬浮小剑灵六姿态连拍',
          caption: '依次呈现待机呼吸、贴地御风、二段跳旋身、流线冲刺、竖剑弹反与黄金反击突刺。',
          alt: 'EDGE主角六姿态特写拼图，展示悬浮斗篷小剑灵待机、奔跑、二段跳、冲刺、弹反与反击姿态'
        }
      ]
    },
    {
      id: 'scrap',
      roman: 'IV',
      title: '太空废品改装大赛',
      subtitle: 'Scrap Wobble · Zero-G Physics Roguelike',
      kicker: '荒诞涂鸦风 · 2D 零重力物理肉鸽',
      accent: '#b55615',
      status: '可玩首版完成',
      genre: '物理拼装 / 肉鸽乱斗',
      engine: 'Godot 4.7 · 120Hz 刚体 PD 扭簧',
      platform: 'Windows 桌面端',
      scale: '3 种 8 格底盘 · 18 种失重义体 · 6 轮拆尸肉鸽',
      summary:
        '一场不能瞄准、完全失重的太空地下黑市改装乱斗。把平底锅、漏油电锯、马桶搋子、烤面包机和每两秒自爆猛冲的坏马达焊在油桶或洗衣机底盘上，靠甩身自转与牛顿反坐力在太空舱里互抡，胜后直接拆对手残骸抢零件。',
      highlights: [
        '方油桶 2-2-2-2、竖冰箱 1-3-1-3、横洗衣机 3-1-3-1 三种格数底盘与套娃延长支架规则',
        '120Hz 刚体与松弹簧扭簧物理：偏心重心放大甩抡离心力，外甲独立承伤、破甲直击本体',
        '车库内支持单件自定义触发键位、焊角调节、太空实机试飞靶场与三套操控预设热切',
        '6 轮奇葩预设对手 + 战后拆尸台（优先抢走亲手打飞的零件）+ 无尽与全解锁沙盒'
      ],
      shots: [
        {
          src: 'assets/games/scrap-01.webp?v=3160306d',
          w: 1280,
          h: 720,
          title: '零重力太空舱实机对决',
          caption: '方油桶缝合机甲对阵铁门电锯洗衣机，在中心微引力空间站与压缩舱壁之间靠自转与反坐力互抡。',
          alt: '太空废品改装大赛擂台实机画面，深蓝太空舱内方油桶机甲与电锯洗衣机机甲失重交锋'
        },
        {
          src: 'assets/games/scrap-02.webp?v=4db637c1',
          w: 1280,
          h: 720,
          title: '8 格底盘改装车间',
          caption: '按引擎、支架、武器、防具分栏点选焊装，实时提示偏心重心与对手装配情报，并可一键进靶场试飞。',
          alt: '太空废品改装大赛车库改装界面，左侧三系统零件库、中央格点底盘机甲、右侧对手情报与操控预设'
        },
        {
          src: 'assets/games/scrap-03.webp?v=c90b1871',
          w: 1280,
          h: 720,
          title: '第 47 届地下黑市标题界面',
          caption: '草稿纸方格底纹配粗黑手绘涂鸦，直入太空沙盒车库或肉鸽改装大赛。',
          alt: '太空废品改装大赛标题界面，涂鸦风方油桶机甲手持延长支架电锯配双喷气灭火器引擎'
        },
        {
          src: 'assets/games/scrap-04.webp?v=7d5af232',
          w: 1280,
          h: 720,
          title: '战利品拆尸台',
          caption: '击败铁门电锯洗衣机后从残骸里抢走亲手打飞的漏油锈电锯、祖传大铁锅，甚至直接抢下对方的新底盘。',
          alt: '太空废品改装大赛战利品拆尸界面，展示漏油锈电锯、祖传大铁锅、延伸支架与新底盘横洗衣机卡片'
        }
      ]
    }
  ]

  let primed = false
  function prime() {
    if (primed) return
    primed = true
    const first = CATALOG[0]?.shots[0]
    if (!first) return
    const img = new Image()
    img.decoding = 'async'
    img.src = first.src
  }

  let activeCleanup = null

  function remove() {
    activeCleanup?.()
    activeCleanup = null
  }

  function el(tag, attrs = {}, ...children) {
    const node = document.createElement(tag)
    for (const [k, v] of Object.entries(attrs)) {
      if (v === undefined || v === null || v === false) continue
      if (k === 'class') node.className = v
      else if (k === 'text') node.textContent = v
      else if (k === 'dataset') Object.assign(node.dataset, v)
      else if (v === true) node.setAttribute(k, '')
      else node.setAttribute(k, String(v))
    }
    for (const child of children) {
      if (child !== undefined && child !== null && child !== false) node.append(child)
    }
    return node
  }

  function initialGameId() {
    try {
      const param = new URLSearchParams(location.search).get('game')
      if (param && CATALOG.some(g => g.id === param)) return param
    } catch {}
    return CATALOG[0].id
  }

  function mount(host) {
    remove()
    const controller = new AbortController()
    const { signal } = controller

    const selectedShots = new Map(CATALOG.map(g => [g.id, 0]))
    let activeId = initialGameId()
    let lightboxState = { gameId: activeId, shotIndex: 0 }

    const hall = el('section', {
      class: 'games-hall',
      'aria-labelledby': 'games-heading'
    })

    // 1. Engraved header matching Hrastra's star-chart typography
    const head = el(
      'header',
      { class: 'games-head' },
      el('div', { class: 'games-meridian', 'aria-hidden': 'true' }, el('i'), '✦', el('i')),
      el('p', { class: 'games-kicker', lang: 'la' }, 'Ludi · Dice World'),
      el('h1', { id: 'games-heading', tabindex: '-1', text: '骰中世界' }),
      el('p', {
        class: 'games-sub',
        text: '四方造物 · 实机展录　—　点击展图可放大细看，键盘左右键可切换作品与帧目'
      })
    )

    // 2. Single-row accessible tablist with edge fade scroll affordance
    const tablist = el('div', {
      class: 'games-tablist',
      role: 'tablist',
      'aria-label': '游戏作品目录'
    })
    const tabsWrap = el('div', { class: 'games-tabs-wrap' }, tablist)

    const panelsWrap = el('div', { class: 'games-panels' })
    const overviewGrid = el('div', { class: 'games-overview-grid' })

    const tabEls = new Map()
    const panelEls = new Map()
    const stageRefs = new Map()
    const overviewRefs = new Map()

    // 3. Full-screen native modal lightbox (<dialog closedby="any">)
    const glbImg = el('img', { class: 'glb-img', alt: '', decoding: 'async' })
    const glbTitle = el('h1', { id: 'glb-title', class: 'glb-title' })
    const glbCount = el('span', { class: 'glb-count' })
    const glbCaption = el('p', { class: 'glb-caption' })
    const glbClose = el('button', {
      type: 'button',
      class: 'glb-close',
      'aria-label': '关闭大图预览',
      autofocus: true,
      text: '×'
    })
    const glbPrev = el('button', {
      type: 'button',
      class: 'glb-nav glb-prev',
      'aria-label': '上一张实机图'
    }, el('span', { 'aria-hidden': 'true', text: '‹' }), ' 上一张')
    const glbNext = el('button', {
      type: 'button',
      class: 'glb-nav glb-next',
      'aria-label': '下一张实机图'
    }, '下一张 ', el('span', { 'aria-hidden': 'true', text: '›' }))

    const lightbox = el(
      'dialog',
      {
        id: 'game-lightbox',
        closedby: 'any',
        'aria-labelledby': 'glb-title'
      },
      el(
        'div',
        { class: 'glb-frame' },
        el(
          'div',
          { class: 'glb-bar' },
          el('div', { class: 'glb-head' }, glbCount, glbTitle),
          glbClose
        ),
        el('div', { class: 'glb-media' }, glbImg),
        el(
          'div',
          { class: 'glb-foot' },
          glbCaption,
          el('div', { class: 'glb-actions' }, glbPrev, glbNext)
        )
      )
    )

    function renderLightbox() {
      const game = CATALOG.find(g => g.id === lightboxState.gameId)
      if (!game) return
      const idx = ((lightboxState.shotIndex % game.shots.length) + game.shots.length) % game.shots.length
      lightboxState.shotIndex = idx
      const shot = game.shots[idx]
      glbImg.src = shot.src
      glbImg.width = shot.w
      glbImg.height = shot.h
      glbImg.alt = shot.alt
      glbTitle.textContent = game.title + ' · ' + shot.title
      glbCount.textContent = String(idx + 1).padStart(2, '0') + ' / ' + String(game.shots.length).padStart(2, '0')
      glbCaption.textContent = shot.caption
      setShot(game.id, idx)
    }

    function openLightbox(gameId, shotIndex) {
      lightboxState = { gameId, shotIndex }
      renderLightbox()
      if (!lightbox.open) lightbox.showModal()
    }

    glbClose.addEventListener('click', () => lightbox.close(), { signal })
    glbPrev.addEventListener('click', () => {
      lightboxState.shotIndex -= 1
      renderLightbox()
    }, { signal })
    glbNext.addEventListener('click', () => {
      lightboxState.shotIndex += 1
      renderLightbox()
    }, { signal })

    lightbox.addEventListener('close', () => {
      lightbox.returnValue = ''
    }, { signal })

    // Keyboard stepping inside lightbox; capture Escape so parent atlas/bridge stays in the hall.
    lightbox.addEventListener('keydown', e => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault()
        lightboxState.shotIndex -= 1
        renderLightbox()
      } else if (e.key === 'ArrowRight') {
        e.preventDefault()
        lightboxState.shotIndex += 1
        renderLightbox()
      }
    }, { signal })

    window.addEventListener('keydown', e => {
      if (e.key !== 'Escape' || host.hidden || !lightbox.open) return
      if (e.repeat) { e.stopImmediatePropagation(); return }
      lightbox.close()
      e.preventDefault()
      e.stopImmediatePropagation()
    }, { capture: true, signal })

    // Mandatory fallback for browsers without native <dialog closedby="any"> (e.g., Safari)
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      const outside = e => {
        const r = lightbox.getBoundingClientRect()
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom
      }
      let pressedOutside = false
      lightbox.addEventListener('pointerdown', e => {
        pressedOutside = outside(e)
      }, { signal })
      lightbox.addEventListener('pointerup', e => {
        if (pressedOutside && outside(e)) lightbox.close()
        pressedOutside = false
      }, { signal })
    }

    function setShot(gameId, index) {
      const game = CATALOG.find(g => g.id === gameId)
      const ref = stageRefs.get(gameId)
      if (!game || !ref) return
      const idx = ((index % game.shots.length) + game.shots.length) % game.shots.length
      selectedShots.set(gameId, idx)
      const shot = game.shots[idx]
      ref.img.src = shot.src
      ref.img.width = shot.w
      ref.img.height = shot.h
      ref.img.alt = shot.alt
      ref.indexBadge.textContent = String(idx + 1).padStart(2, '0') + ' / ' + String(game.shots.length).padStart(2, '0')
      ref.shotTitle.textContent = shot.title
      ref.shotCaption.textContent = shot.caption
      ref.thumbs.forEach((btn, i) => {
        btn.setAttribute('aria-pressed', String(i === idx))
        btn.classList.toggle('is-current', i === idx)
      })
    }

    function selectGame(gameId, { focusTab = false, scrollTop = false } = {}) {
      if (!CATALOG.some(g => g.id === gameId)) return
      activeId = gameId
      const current = CATALOG.find(g => g.id === gameId)
      hall.style.setProperty('--game-accent', current.accent)

      for (const game of CATALOG) {
        const isSelected = game.id === gameId
        const tab = tabEls.get(game.id)
        const panel = panelEls.get(game.id)
        const card = overviewRefs.get(game.id)
        tab.setAttribute('aria-selected', String(isSelected))
        tab.tabIndex = isSelected ? 0 : -1
        if (isSelected) {
          panel.removeAttribute('hidden')
          panel.tabIndex = 0
        } else {
          panel.hidden = 'until-found'
          panel.removeAttribute('tabindex')
        }
        card.setAttribute('aria-current', isSelected ? 'true' : 'false')
        card.classList.toggle('is-active', isSelected)
      }

      const activeTab = tabEls.get(gameId)
      activeTab.scrollIntoView({ block: 'nearest', inline: 'nearest' })
      if (focusTab) activeTab.focus({ preventScroll: true })
      if (scrollTop) host.scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches || document.documentElement.classList.contains('reduced') ? 'auto' : 'smooth' })
    }

    for (const [gIndex, game] of CATALOG.entries()) {
      const isInitial = game.id === activeId

      // Tab button
      const tab = el(
        'button',
        {
          type: 'button',
          role: 'tab',
          id: 'gtab-' + game.id,
          class: 'games-tab',
          'aria-selected': String(isInitial),
          tabindex: isInitial ? '0' : '-1',
          dataset: { game: game.id }
        },
        el('span', { class: 'games-tab-num', text: game.roman }),
        el(
          'span',
          { class: 'games-tab-label' },
          el('strong', { text: game.title }),
          el('small', { text: game.status })
        )
      )
      tab.style.setProperty('--tab-accent', game.accent)
      tab.addEventListener('click', () => selectGame(game.id), { signal })
      tablist.append(tab)
      tabEls.set(game.id, tab)

      // Tab panel (no padding/border/bg on panel itself for hidden="until-found")
      const firstShot = game.shots[0]
      const heroImg = el('img', {
        class: 'game-hero-img',
        src: firstShot.src,
        width: firstShot.w,
        height: firstShot.h,
        alt: firstShot.alt,
        decoding: 'async',
        fetchpriority: isInitial ? 'high' : 'low',
        loading: isInitial ? false : 'lazy'
      })
      const indexBadge = el('span', { class: 'game-stage-badge', text: '01 / 0' + game.shots.length })
      const stageTrigger = el(
        'button',
        {
          type: 'button',
          class: 'game-stage-trigger',
          title: '点击放大查看实机原图',
          'aria-label': '放大查看 ' + game.title + ' 实机画面'
        },
        heroImg
      )
      stageTrigger.addEventListener('click', () => openLightbox(game.id, selectedShots.get(game.id) || 0), { signal })

      const shotTitle = el('strong', { class: 'game-shot-title', text: firstShot.title })
      const shotCaption = el('p', { class: 'game-shot-caption', text: firstShot.caption })
      const prevBtn = el('button', {
        type: 'button',
        class: 'game-step-btn',
        'aria-label': '上一张实机图',
        text: '‹'
      })
      const nextBtn = el('button', {
        type: 'button',
        class: 'game-step-btn',
        'aria-label': '下一张实机图',
        text: '›'
      })
      const zoomBtn = el('button', {
        type: 'button',
        class: 'game-zoom-btn',
        text: '放大细看'
      })
      prevBtn.addEventListener('click', () => setShot(game.id, (selectedShots.get(game.id) || 0) - 1), { signal })
      nextBtn.addEventListener('click', () => setShot(game.id, (selectedShots.get(game.id) || 0) + 1), { signal })
      zoomBtn.addEventListener('click', () => openLightbox(game.id, selectedShots.get(game.id) || 0), { signal })

      const captionBar = el(
        'div',
        { class: 'game-caption-bar' },
        el('div', { class: 'game-caption-copy' }, el('div', { class: 'game-caption-head' }, indexBadge, shotTitle), shotCaption),
        el('div', { class: 'game-caption-controls' }, prevBtn, nextBtn, zoomBtn)
      )

      const thumbsRow = el('div', { class: 'game-thumbs', role: 'group', 'aria-label': game.title + ' 实机画廊' })
      const thumbs = game.shots.map((shot, sIdx) => {
        const thumbImg = el('img', {
          src: shot.src,
          width: shot.w,
          height: shot.h,
          alt: '',
          decoding: 'async',
          loading: isInitial && sIdx < 2 ? false : 'lazy'
        })
        const tBtn = el(
          'button',
          {
            type: 'button',
            class: 'game-thumb' + (sIdx === 0 ? ' is-current' : ''),
            'aria-pressed': String(sIdx === 0),
            'aria-label': '查看第 ' + (sIdx + 1) + ' 张：' + shot.title
          },
          el('span', { class: 'game-thumb-frame' }, thumbImg, el('i', { 'aria-hidden': 'true', text: '0' + (sIdx + 1) })),
          el('span', { class: 'game-thumb-name', text: shot.title })
        )
        tBtn.addEventListener('click', () => setShot(game.id, sIdx), { signal })
        tBtn.addEventListener('dblclick', () => openLightbox(game.id, sIdx), { signal })
        thumbsRow.append(tBtn)
        return tBtn
      })

      stageRefs.set(game.id, { img: heroImg, indexBadge, shotTitle, shotCaption, thumbs })

      const visualCol = el(
        'div',
        { class: 'game-visual' },
        el('div', { class: 'game-stage' }, stageTrigger),
        captionBar,
        thumbsRow
      )

      const highlightsList = el(
        'ul',
        { class: 'game-highlights' },
        ...game.highlights.map(text => el('li', { text }))
      )

      const specs = el(
        'dl',
        { class: 'game-specs' },
        el('div', {}, el('dt', { text: '类型定位' }), el('dd', { text: game.genre })),
        el('div', {}, el('dt', { text: '技术栈' }), el('dd', { text: game.engine })),
        el('div', {}, el('dt', { text: '运行平台' }), el('dd', { text: game.platform })),
        el('div', {}, el('dt', { text: '当前体量' }), el('dd', { text: game.scale }))
      )

      const dossierCol = el(
        'div',
        { class: 'game-dossier' },
        el(
          'div',
          { class: 'game-meta-top' },
          el('span', { class: 'game-index-tag', text: 'NO. 0' + (gIndex + 1) + ' · ' + game.kicker }),
          el('span', { class: 'game-status-pill', text: game.status })
        ),
        el('h2', { class: 'game-title', text: game.title }),
        el('p', { class: 'game-en-title', lang: 'en', text: game.subtitle }),
        el('p', { class: 'game-summary', text: game.summary }),
        el('h3', { class: 'game-section-label', text: '核心机制与美术亮点' }),
        highlightsList,
        el('h3', { class: 'game-section-label', text: '造物铭牌' }),
        specs
      )

      const folioCard = el('div', { class: 'game-folio' }, visualCol, dossierCol)
      folioCard.style.setProperty('--game-accent', game.accent)

      const panel = el(
        'div',
        {
          role: 'tabpanel',
          'aria-labelledby': 'gtab-' + game.id,
          class: 'games-panel',
          dataset: { game: game.id },
          tabindex: isInitial ? '0' : false
        },
        folioCard
      )
      if (!isInitial) panel.hidden = 'until-found'
      panel.addEventListener('beforematch', () => selectGame(game.id), { signal })
      panelsWrap.append(panel)
      panelEls.set(game.id, panel)

      // Bottom directory card
      const overCard = el(
        'button',
        {
          type: 'button',
          class: 'games-over-card' + (isInitial ? ' is-active' : ''),
          'aria-current': isInitial ? 'true' : 'false',
          dataset: { game: game.id }
        },
        el(
          'span',
          { class: 'games-over-media' },
          el('img', {
            src: firstShot.src,
            width: firstShot.w,
            height: firstShot.h,
            alt: '',
            decoding: 'async',
            loading: 'lazy'
          }),
          el('em', { text: game.roman })
        ),
        el(
          'span',
          { class: 'games-over-body' },
          el('strong', { text: game.title }),
          el('small', { text: game.kicker })
        )
      )
      overCard.style.setProperty('--tab-accent', game.accent)
      overCard.addEventListener('click', () => selectGame(game.id, { scrollTop: true }), { signal })
      overviewGrid.append(overCard)
      overviewRefs.set(game.id, overCard)
    }

    // Tablist keyboard navigation (selection follows focus)
    tablist.addEventListener('keydown', e => {
      const focusedId = e.target?.closest?.('[role="tab"]')?.dataset?.game || activeId
      const idx = CATALOG.findIndex(g => g.id === focusedId)
      if (idx < 0) return
      let next = -1
      if (e.key === 'ArrowRight') next = (idx + 1) % CATALOG.length
      else if (e.key === 'ArrowLeft') next = (idx - 1 + CATALOG.length) % CATALOG.length
      else if (e.key === 'Home') next = 0
      else if (e.key === 'End') next = CATALOG.length - 1
      if (next >= 0) {
        e.preventDefault()
        selectGame(CATALOG[next].id, { focusTab: true })
      }
    }, { signal })

    // Fallback for scroll-edge fade indicators when CSS scroll-driven animations are unsupported
    let edgeObserver = null
    if (!CSS.supports?.('animation-timeline', 'scroll()') && typeof IntersectionObserver !== 'undefined') {
      const firstTab = tablist.firstElementChild
      const lastTab = tablist.lastElementChild
      if (firstTab && lastTab) {
        edgeObserver = new IntersectionObserver(
          entries => {
            for (const entry of entries) {
              tablist.classList.toggle(
                entry.target === firstTab ? 'more-start' : 'more-end',
                entry.intersectionRatio < 1
              )
            }
          },
          { root: tablist, threshold: 1, rootMargin: '1px' }
        )
        edgeObserver.observe(firstTab)
        edgeObserver.observe(lastTab)
      }
    }

    const overviewSection = el(
      'section',
      { class: 'games-overview', 'aria-label': '全展目速览' },
      el('div', { class: 'games-overview-head' }, el('i', { 'aria-hidden': 'true' }), el('span', { text: '四方造物 · 速览' }), el('i', { 'aria-hidden': 'true' })),
      overviewGrid
    )

    const colophon = el(
      'div',
      { class: 'games-colophon', role: 'contentinfo' },
      el('span', { lang: 'la', text: 'HRASTRA · LUDI ARCHIVUM' }),
      el('span', { text: '四部原创游戏原型与阶段实机图录' })
    )

    hall.append(head, tabsWrap, panelsWrap, overviewSection, colophon, lightbox)
    host.append(hall)
    host.scrollTop = 0
    selectGame(activeId)

    activeCleanup = () => {
      controller.abort()
      edgeObserver?.disconnect()
      if (lightbox.open) lightbox.close()
      hall.remove()
      host.scrollTop = 0
    }
  }

  window.AtlasGames = { mount, remove, prime, CATALOG }
})()
