const bird = {
  id: 'bird', topic: 'Research Notes', cover: 'cover',
  title: '从一只鸟到一个减号',
  summary: '细读 CamoInC 的学术写作与公式之美。鸟背上方的地面也亮了起来，沿着亮处画轮廓，哪里该停笔？'
}

function readBird(reader, english) {
  const choose = (cn, en) => english ? en : cn
  const sections = new Set([12,17,47,82,93,96,101,109,266,272,301,306,319,322,327,344,398])
  const landmarks = new Set([124,132,145,159,172,185,200,212,228,240,255,278,289,335,347,352,357,362,372,385])
  const outline = [
    ['标题中的环境','The title'], ['摘要的九句话','The abstract'], ['引言的推进','The introduction'],
    ['两句细读','Two sentences'], ['标注的角色','Annotations'], ['贡献与动词','Contributions'],
    ['相关工作','Related work'], ['方法与公式','Methods and maths'], ['实验的分寸','Experiments'],
    ['图表与证据','Figures and evidence'], ['英文风格','Writing style'], ['修改建议','Possible revisions'],
    ['致谢','Acknowledgements'], ['五处表达','Five phrases'], ['写作评价','Assessment'],
    ['口头报告','The oral presentation'], ['尾声','Epilogue']
  ]
  const sizes = {fig1:[1220,602], fig2:[1851,957], fig5:[1788,985],
    ring:[3900,1275], score:[3900,1709], vectors:[3900,1684]}

  // Position translated labels in the source charts' coordinate systems.
  const labels = {
    ring: [
      [166,30,188,'Local ring'],[500,30,228,'Hard background'],[834,30,200,'Overlap'],
      [166,261,286,'Within two grid cells'],[500,261,314,'Top 10% of 120 cells'],[834,261,304,'7 of 12 inside the ring'],
      [500,301,994,'Navy: foreground      ·      Blue: local ring      ·      Orange: hard background']
    ],
    score: [
      [84,31,164,'Contrast score g'],[331,116,160,'Tie: 0.758'],
      [823,242,176,'A leads by 0.045','#e1f0fa'],
      [342,414,204,'Rank reversal'],[729,414,164,'Default'],[903,414,190,'Env. weight λ']
    ],
    vectors: [
      [126,32,250,'A   ·   Close alignment'],[627,32,250,'B   ·   Wider spread']
    ]
  }
  function chartLabels(name, width, height) {
    if (!english || !labels[name]) return ''
    return `<svg class="chart-labels" aria-hidden="true" viewBox="0 0 1000 ${height * 1000 / width}">
      ${labels[name].map(([x,y,w,label,bg]) => `<rect x="${x-w/2}" y="${y-18}" width="${w}" height="36" fill="${bg || 'white'}"/>
        <text x="${x}" y="${y+7}" text-anchor="middle">${label}</text>`).join('')}
      </svg>`
  }

  // The paper uses different gutter widths in each row. Keep only the data rectangles.
  const responseRows = [
    {x:[4,450,899,1348], y:83, h:326},
    {x:[4,450,899,1348], y:422, h:284},
    {x:[3,450,901,1349], y:719, h:262}
  ]
  function responsePanel(row, j) {
    const {x,y,h} = responseRows[row]
    const w = 435
    return `<span class="response-panel" style="aspect-ratio:${w}/${h}">
      <img src="fig5.png" alt="" style="width:${1788/w*100}%;left:-${x[j]/w*100}%;top:-${y/h*100}%">
    </span>`
  }

  function responseGrid() {
    const headers = choose(['目标图像','前景相似度','环境相似度','前景与环境对比'],
      ['Target image','FG similarity','Env. similarity','FG-Env contrast'])
    return `<span class="response-grid">
      ${headers.map(t => `<span class="response-name">${t}</span>`).join('')}
      ${responseRows.map((_,i)=>headers.map((_,j)=>responsePanel(i,j)).join('')).join('')}
    </span>`
  }

  function imageRow() {
    const labels = choose(['目标图（已标出鸟）','前景相似度','环境相似度','前景与环境的对比响应'],
      ['Target (annotated)','Foreground similarity','Environment similarity','Contrast response'])
    return `<button type="button" class="bird-strip zoom-grid">` +
      labels.map((label,j) => `<span>${responsePanel(2,j)}
        <span class="panel-caption"><i>(${'abcd'[j]})</i> ${label}</span></span>`).join('') + '</button>'
  }

  const tableTitles = {
    40:['匹配与抑制的句式对照','The parallel structure of matching and suppression'],
    57:['摘要与引言如何提问','How the abstract and introduction frame the question'],
    78:['标注在两种方法中的作用','The role of annotations in two approaches'],
    94:['标注样本的角色变化','The changing role of annotated examples'],
    98:['三个动词，三项贡献','Three verbs, three contributions'],
    130:['公式阅读索引','A guide to the equations'],
    156:['两种特征表示的分工','Two representations, two roles'],
    197:['反向匹配的投票示例','Worked example: voting in backward matching'],
    234:['均值长度与区域对比证据','Mean length and regional contrast evidence'],
    258:['区域评分算例','Worked example: scoring four regions'],
    283:['环境原型的来源与表现','Comparing sources of environmental evidence'],
    292:['逐步消融中的平均改善','Mean improvements in the progressive ablation'],
    323:['五处值得重读的表达','Five phrases worth rereading'],
    329:['学术写作评价','An assessment of the writing'],
    337:['从英文措辞到数学操作','From words to mathematical operations'],
    377:['加入环境抑制前后','Before and after environmental suppression'],
    400:['值得延续的写作习惯','Writing habits worth keeping']
  }
  // Highlight the evidence discussed in the adjoining paragraph, not every number.
  function tableCell(id, row, col, value) {
    if (!row) return value
    if ((id === 40 || id === 57) && row <= 2 && col)
      return `<em lang="en">${value}</em>`
    if (id === 94 && col === 1)
      return `<em lang="en">${value.replace(/rely on|reveal|teaches|casts/, '<b>$&</b>')}</em>`
    if (id === 98 && !col)
      return `<em lang="en">${value.replace(/formulate|propose|design/, '<b>$&</b>')}</em>`
    if (([323,337].includes(id) && !col) || (id === 400 && col === 1 && [3,4,5].includes(row))) {
      const phrase = value.replace(/(?:what to |to )?(?:match|Match)\b/g, '<b class="match">$&</b>')
        .replace(/(?:what to |to )?suppress\b/g, '<b class="suppress">$&</b>')
      return `<em lang="en">${phrase}</em>`
    }
    if (id === 234 && col === 3) return value.replace(/= (.+)$/, '= <b>$1</b>')
    if (id === 329 && col === 1)
      return `<span>${value}</span><i style="--score:${Number(value)*10}%" aria-hidden="true"></i>`
    if (!col && [283,292].includes(id)) return value.replace(/^([AB]\d)/, '<b>$1</b>')
    return value
  }

  function table(id, rows) {
    const metrics = [197,234,258,283,292,377].includes(id)
    const row = (r, idx) => '<tr>' + r.map((cell,j) => {
      const tag = idx && j ? 'td' : 'th'
      const scope = tag === 'td' ? '' : idx ? ' scope="row"' : ' scope="col"'
      const classes = []
      if (metrics && j && !(j === 3 && [197,283].includes(id))) classes.push('metric')
      if (id === 329 && j === 1) classes.push('score')
      if (id === 292 && idx && idx === [0,3,3,4,3][j]) classes.push('best')
      if (id === 283 && idx === 4 && (j === 1 || j === 2)) classes.push('best')
      if (id === 258 && idx && Number(cell.replace('−','-')) < 0) classes.push('negative')
      if (id === 377 && idx && j >= 3) classes.push('gain')
      const label = id === 258 && idx && j ? ` data-metric="${rows[0][j]}"` : ''
      return `<${tag}${scope}${label} class="${classes.join(' ')}">${tableCell(id,idx,j,cell)}</${tag}>`
    }).join('') + '</tr>'
    return `<table class="${metrics ? 'data-table' : 'text-table'}">
      <caption>${choose(...tableTitles[id])}</caption>
      <thead>${row(rows[0],0)}</thead>
      <tbody>${rows.slice(1).map((r,i) => row(r,i+1)).join('')}</tbody></table>`
  }

  function render([id, kind, original]) {
    let value = original
    if (english) {
      if (kind === 'table') value = birdEN[id]
      else if (birdEN[id]) {
        // Both languages use exactly the same inline equations from the manuscript.
        const symbols = original.match(/<math>.*?<\/math>/g) || []
        value = birdEN[id].replace(/@/g, () => symbols.shift())
      } else if (id === 9) {
        value = original.replace('与前景的相似度','Foreground similarity')
          .replace('与环境的相似度','Environment similarity')
      } else if (kind === 'Paperexcerpt') value = original.replace('建议写法','Suggested wording')
    }
    let tag = 'p'
    if (id === 4) {
      const question = choose('沿着亮处','Tracing the bird')
      const start = value.indexOf(question)
      if (start >= 0) value = value.slice(0,start) + '<strong>' + value.slice(start) + '</strong>'
    }
    if (kind === 'figure') {
      tag = 'figure'
      if (id === 5 || id === 387) value = imageRow()
      else if (id === 274) value = `<button type="button" class="zoom-grid" aria-describedby="b275">${responseGrid()}</button>`
      else {
        const [width,height] = sizes[original]
        value = `<a href="${original}.png" target="_blank" rel="noopener">
          <img width="${width}" height="${height}" src="${original}.png" alt="" aria-describedby="b${id+1}">
          ${chartLabels(original,width,height)}</a>`
      }
    } else if (kind === 'table') {
      tag = 'div'
      value = table(id, value)
    } else if (kind === 'Formula' || kind === 'Featureequation') {
      tag = 'div'
      if (id === 148 || id === 192)
        value = value.replace(/<mo>,<\/mo><mspace [^>]+\/>/, '<mo>,</mo></math></div><div><math>')
      if (id === 287)
        value = value.replace('</mfrac><mo>=', '</mfrac></math></div><div><math><mo>=')
    }
    else if (kind === 'Paperexcerpt') tag = 'blockquote'
    else if (sections.has(id)) {
      tag = 'h2'
      const number = [...sections].indexOf(id) + 1
      const mark = id === 398 ? '∎' : String(number).padStart(2,'0')
      value = `<span class="chapter-no">${mark}</span><span>${value.replace(/^([一二三四五六七八九十]+、|\d+\. )/,'')}</span>`
    }
    else if (kind.startsWith('Heading')) tag = 'h3'
    let cls = [334,349,356,389,396].includes(id) ? 'pull' : kind
    if ([107,295,308,311,317,325].includes(id)) cls += ' suggestion'
    if (id === 9) value = `<div class="algorithm">${choose('算法 1　·　第 7 行','Algorithm 1　·　Line 7')}</div>` + value
    return `<${tag} class="${cls}" id="b${id}" data-index="${id}">${value}</${tag}>`
  }

  reader.innerHTML = `<div class="reading-bar">
    <div class="crumb"><a class="brand" href="index.html#top">Ditto</a>
      <a class="back" href="#archive">Essays</a><span>Research Notes</span></div>
    <label class="bird-index"><span></span><select></select></label>
    <a class="bird-pdf" target="_blank" rel="noopener">PDF ↗</a>
    <div class="languages" role="group" aria-label="Language">
      <button lang="zh-CN">中文</button><button lang="en">English</button>
    </div>
    <div class="meter" aria-hidden="true"></div></div>
    <div class="bird-title">
      <div class="heading-copy">
        <div class="edition" lang="en"><strong>CamoInC</strong><span>AAAI 2027 <b>Oral</b></span><span class="trophy" aria-hidden="true">🏆</span></div>
        <h1></h1><p class="subtitle"></p>
      </div>
      <button type="button" class="engraving"><img src="cover.png" alt=""></button>
    </div>
    <div class="bird-body">
      <div class="opening"></div>
      <div class="columns">
        <aside class="outline">
          <div class="outline-head"><span></span><output aria-live="off"></output></div>
          <div class="chapters"></div>
        </aside>
        <div class="manuscript"></div>
      </div>
    </div>
    <dialog class="art-view"><div class="art-content"></div><form method="dialog"><button></button></form></dialog>
    <div class="bird-end"><a href="#archive">← Essays</a>
      <a class="bird-pdf" target="_blank" rel="noopener"></a></div>`
  const discussion = mountDiscussion(reader, bird)
  const body = reader.querySelector('.bird-body')
  const controls = [...reader.querySelectorAll('.languages button')]
  const select = reader.querySelector('select')
  const title = reader.querySelector('h1')
  const subtitle = reader.querySelector('.subtitle')
  const contents = select.previousElementSibling
  const opening = reader.querySelector('.opening')
  const manuscript = reader.querySelector('.manuscript')
  const chapters = reader.querySelector('.chapters')
  const meter = reader.querySelector('.meter')
  const percent = reader.querySelector('.outline-head output')
  let lambda = 0.15
  let headings = []
  let active = null

  function updatePosition() {
    const end = body.getBoundingClientRect().bottom + window.scrollY
    const progress = Math.min(1,Math.max(0, window.scrollY / Math.max(1,end - window.innerHeight)))
    meter.style.transform = 'scaleX(' + progress + ')'
    percent.textContent = Math.round(progress * 100) + '%'
    const current = headings.findLastIndex(h => h.getBoundingClientRect().top <= 125)
    if (active === current) return
    active = current
    const item = chapters.children[current]
    const previous = chapters.querySelector('.current')
    previous?.classList.remove('current')
    previous?.removeAttribute('aria-current')
    if (!item) return
    item.classList.add('current')
    item.setAttribute('aria-current','location')
    if (item.offsetTop < chapters.scrollTop || item.offsetTop + item.offsetHeight > chapters.scrollTop + chapters.clientHeight)
      chapters.scrollTop = Math.max(0, item.offsetTop - chapters.clientHeight / 2)
  }

  function jumpTo(id) {
    const heading = body.querySelector('#b'+id)
    if (!heading) return window.scrollTo(0,0)
    heading.scrollIntoView()
    heading.tabIndex = -1
    heading.focus({preventScroll:true})
  }

  function rankDemo() {
    body.querySelector('#b209').insertAdjacentHTML('afterend', `<div class="ranking">
      <label for="weight">λ = <output id="weight-value"></output></label>
      <input id="weight" type="range" min="0" max="0.2" step="0.01" value="${lambda}">
      <output id="region-scores" for="weight"></output></div>`)
    const input = body.querySelector('#weight')
    function updateScores() {
      lambda = input.valueAsNumber
      const a = (0.77 - 0.20 * lambda).toFixed(3)
      const b = (0.80 - 0.70 * lambda).toFixed(3)
      body.querySelector('#weight-value').textContent = lambda.toFixed(2)
      body.querySelector('#region-scores').textContent = `A ${a}  ${a === b ? '=' : a > b ? '>' : '<'}  B ${b}`
    }
    input.oninput = updateScores
    updateScores()
  }

  const viewer = reader.querySelector('.art-view')
  const cover = reader.querySelector('.engraving')
  viewer.onclick = e => { if (e.target === viewer) viewer.close() }
  function showArt(source, name) {
    viewer.querySelector('.art-content').replaceChildren(source.cloneNode(true))
    viewer.setAttribute('aria-label', name)
    viewer.showModal()
  }
  function draw() {
    const lang = choose('zh-CN','en')
    title.lang = subtitle.lang = body.lang = lang
    title.innerHTML = choose('从一只鸟到一个<span>减号</span>','From a Bird to a <span>Minus Sign</span>')
    subtitle.textContent = choose('CamoInC 的学术写作与公式之美','The beauty of academic writing and equations in CamoInC')
    const pdf = choose('from-a-bird-to-a-minus-sign-zh.pdf','from-a-bird-to-a-minus-sign-en.pdf')
    const pdfTitle = choose('中文版全文 · PDF','Full essay in English · PDF')
    reader.querySelectorAll('.bird-pdf').forEach(link => {
      link.href = pdf
      link.title = pdfTitle
      link.setAttribute('aria-label', pdfTitle)
    })
    reader.querySelector('.bird-end .bird-pdf').textContent = pdfTitle + ' ↗'
    document.title = title.textContent + ' · Research Notes · Ye Wang'
    controls.forEach((btn,i) => btn.setAttribute('aria-pressed', english === !!i))
    const intro = birdBlocks.filter(([id]) => id < 10)
    opening.innerHTML = intro.map(render).join('')
    reader.querySelector('.heading-copy #b3')?.remove()
    reader.querySelector('.heading-copy').append(opening.querySelector('#b3'))
    discussion(english)
    const explanation = document.createElement('div')
    explanation.className = 'explanation'
    explanation.append(opening.querySelector('#b7'),opening.querySelector('#b8'))
    opening.querySelector('#b9').before(explanation)
    manuscript.innerHTML = birdBlocks.filter(([id]) => id >= 10).map(render).join('')
    const coverName = choose('封面插画与区域评分公式','Cover illustration and region score')
    cover.setAttribute('aria-label',coverName)
    cover.onclick = () => showArt(cover.querySelector('img'),coverName)
    viewer.querySelector('button').textContent = choose('关闭','Close')
    const grid = body.querySelector('.response-grid')
    for (const trigger of body.querySelectorAll('.zoom-grid')) {
      const name = choose('放大图 5：前景与环境对比','Enlarge Figure 5: foreground and environment contrast')
      trigger.setAttribute('aria-label',name)
      trigger.onclick = () => showArt(grid,name)
    }
    headings = [...manuscript.querySelectorAll('h2')]
    chapters.replaceChildren(...headings.map((h,i) => {
      const button = document.createElement('button')
      button.innerHTML = `<span>${h.firstElementChild.textContent}</span>${choose(...outline[i])}`
      button.title = h.lastElementChild.textContent
      button.onclick = () => jumpTo(h.dataset.index)
      return button
    }))
    reader.querySelector('.outline-head span').textContent = choose('章节目录','Contents')
    active = null
    rankDemo()
    for (const link of body.querySelectorAll('figure a:not(.bird-strip)')) {
      link.setAttribute('aria-label', choose('查看原图：','Open image: ') + link.parentNode.nextElementSibling.textContent)
    }
    contents.textContent = choose('目录','Contents')
    select.setAttribute('aria-label', contents.textContent)
    select.replaceChildren(new Option(choose('回到开头','Back to the beginning'),'0'))
    for (const h of body.querySelectorAll('h2,h3')) {
      const id = +h.dataset.index
      if (sections.has(id) || landmarks.has(id))
        select.add(new Option(landmarks.has(id) ? '    ·  ' + h.textContent : h.firstElementChild.textContent + '   ' + h.lastElementChild.textContent, String(id)))
    }
    select.selectedIndex = -1
    updatePosition()
  }

  select.onchange = () => {
    jumpTo(select.value)
    select.selectedIndex = -1
  }
  controls.forEach((btn,i) => btn.onclick = () => {
    if (english === !!i) return
    const anchor = window.scrollY > 120 && [...body.querySelectorAll('[data-index]')].find(p =>
      p.id && p.getBoundingClientRect().bottom > 64)
    const top = anchor && anchor.getBoundingClientRect().top
    english = !!i
    history.replaceState(null, '', choose('#bird','#bird-en'))
    draw()
    if (anchor) window.scrollBy(0, body.querySelector('#'+anchor.id).getBoundingClientRect().top - top)
  })
  draw()
  addEventListener('scroll',updatePosition,{passive:true})
  addEventListener('resize',updatePosition)
  return () => {
    removeEventListener('scroll',updatePosition)
    removeEventListener('resize',updatePosition)
  }
}
