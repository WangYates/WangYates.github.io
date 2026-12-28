(() => {
  const section = document.querySelector('#atlas')
  const get = selector => section.querySelector(selector)
  const svg = get('.world')
  const area = get('.map-area')
  const pins = get('.pin-layer')
  const detail = get('.place')
  const chooser = get('.destination')
  const modes = [...section.querySelectorAll('[data-view]')]
  const tip = get('.view-tip')
  const palette = ['#c0e7e1','#83d7c6','#43bcaa','#139488','#08726d','#074c54']
  const shades = value => palette[[25,75,200,500,2000,Infinity].findIndex(n => value < n)]
  const number = n => n.toLocaleString('en-US')
  readership.visit('/')
  const {sum,count} = readership
  let counts, countries
  const baseline = sum(sample.countries)
  const countryLabel = key => key === 'United States of America' ? 'United States' : key
  const story = {'AAAI 2027':'bird','ACM ICMR 2026':'camouflage'}
  const positions = {
    Montreal:'left', Amsterdam:'upper', Barcelona:'left', Bangkok:'below',
    Melbourne:'left', Wellington:'below'
  }
  const venues = []
  const papers = [...document.querySelectorAll('article[data-topic]')]
  for (const paper of papers) {
    const venue = paper.querySelector('.venue-location')
    if (!venue) continue
    const [city, country] = venue.textContent.split(', ')
    const conf = paper.querySelector('aside').firstChild.textContent.trim()
    const title = paper.querySelector('h3').textContent
    const format = paper.querySelector('.presentation').textContent
    const [x,y] = geography.points[city]
    paper.id = 'paper-' + city.toLowerCase()
    if (story[conf]) {
      paper.querySelector('footer').insertAdjacentHTML('beforeend',
        `<a class="behind" href="essays.html#${story[conf]}">${glyph('BookOpen')} Behind the Paper ${glyph('ArrowUpRight',14)}</a>`)
    }
    venues.push({city,country,conf:conf.replace(/^(IEEE|ACM) /,''),title,format,x,y,paper,
      label: city === 'Montreal' ? 'Montréal' : city})
  }
  const layers = geography.land.map(([name,d]) =>
    `<path data-name="${name}" d="${d}"/>`).join('')
  // Connections refer to the affiliation and conference cities, not travel routes.
  const arcs = venues.map(({x,y,city}) => {
    const bend = Math.min(154, Math.abs(825-x)*.43 + 30)
    const mid = (825+x)/2
    return `<path data-city="${city}" d="M825,170 Q${mid+(y>300?62:0)},${(170+y)/2-bend} ${x},${y}"/>`
  }).join('')
  svg.innerHTML = `<defs><pattern id="stipple" width="3.5" height="3.5" patternUnits="userSpaceOnUse">
      <rect width="3.5" height="3.5" fill="#e5eaf6"/><circle cx="1.75" cy="1.75" r="1.02" fill="#abb9d9"/></pattern></defs>
    <path class="graticule" d="${geography.grid}"/>
    <g class="continents">${layers}</g>
    <g class="routes">${arcs}</g>`
  const land = new Map([...svg.querySelectorAll('[data-name]')].map(node=>[node.dataset.name,node]))
  const routes = [...svg.querySelectorAll('[data-city]')]
  pins.innerHTML = venues.map(({x,y,city,label,conf,format},i) =>
    `<button class="city ${positions[city]}" style="left:${100*x/1080}%;top:${100*y/470}%" aria-label="${label} · ${conf} · ${format}" data-pin="${i}">
       <span class="point"></span><span class="tag">${label}<small>${conf}</small></span></button>`).join('') +
    `<span class="affiliation" title="West China Hospital, Sichuan University">Chengdu</span>`
  const buttons = [...pins.querySelectorAll('button')]
  const previous = get('.go-prev'), next = get('.go-next')
  previous.innerHTML = glyph('ChevronLeft',18)
  next.innerHTML = glyph('ChevronRight',18)
  modes[0].insertAdjacentHTML('afterbegin',glyph('MapPin',17))
  modes[1].insertAdjacentHTML('afterbegin',glyph('Globe',17))
  get('.swatches').innerHTML = palette.map(color=>`<span style="background:${color}"></span>`).join('')
  function updateFigures() {
    const live = readership.data
    const selected = countries?.[active.views]
    counts = {...sample.countries}
    for (const [name,n] of Object.entries(live.countries || {})) {
      if (/^[\p{L} .,&'’()-]{2,65}$/u.test(name) && count(n)) counts[name] = (sample.countries[name]||0)+n
    }
    countries = Object.keys(counts).sort((a,b)=>counts[b]-counts[a])
    active.views = Math.max(0,countries.indexOf(selected))
    for (const [name,region] of land) {
      region.style.setProperty('--tint',counts[name]?shades(counts[name]):'#dce5eb')
      region.classList.toggle('data',!!counts[name])
    }
    for (const [id,value,base] of [
      ['all-views',baseline+count(live.total),baseline],
      ['reach',countries.length,Object.keys(sample.countries).length],
      ['essay-views',sum(sample.essays)+sum(live.essays),sum(sample.essays)]
    ]) {
      const dd = get('#'+id)
      dd.textContent = number(value)
      if (live.site) {
        const line = document.createElement('small')
        line.textContent = number(base)+' sample + '+number(value-base)+(id==='reach'?' new':' measured')
        dd.previousElementSibling.querySelector('small')?.remove()
        dd.previousElementSibling.append(line)
      }
    }
    if (live.site) {
      get('#stats-source').textContent = 'Includes sample data'
      get('.view-key span').textContent = 'Includes samples'
      const note = get('.source-note')
      note.hidden = false
      note.innerHTML = 'Measured via <a href="https://www.goatcounter.com/privacy" target="_blank" rel="noopener">GoatCounter</a>. '
      note.append(`${Object.keys(live.countries).length} measured countries and regions; only new regions increase the combined count. As of ${live.updated} UTC.`)
    }
    changeMode(visits)
  }

  let visits = false
  const active = {venues:0,views:0}
  const current = () => visits?'views':'venues'
  function select(index) {
    const items = visits ? countries : venues
    const i = (index+items.length)%items.length
    active[current()] = i
    chooser.selectedIndex = i
    for (const el of land.values()) el.classList.remove('chosen')
    if (visits) {
      const name = items[i]
      land.get(name)?.classList.add('chosen')
      const base = sample.countries[name]||0
      const breakdown = readership.data.site ? `${number(base)} sample + ${number(counts[name]-base)} measured` : 'sample data'
      detail.replaceChildren(document.createElement('strong'),document.createElement('span'))
      detail.firstChild.textContent = countryLabel(name)
      detail.lastChild.textContent = `${number(counts[name])} views · ${breakdown}`
    } else {
      const v = items[i]
      buttons.forEach((btn,n)=>btn.setAttribute('aria-pressed',n===i))
      routes.forEach((el,n)=>el.classList.toggle('chosen',n===i))
      detail.innerHTML = `<div><strong>${v.conf}</strong><span>${v.label}, ${v.country}</span><b class="${v.format.toLowerCase()}">${v.format}</b></div>
        <a href="#${v.paper.id}">${v.title} ${glyph('ArrowUpRight',15)}</a>`
      detail.querySelector('a').onclick = () => {
        if (v.paper.hidden) document.querySelector('.filters button').click()
        v.paper.tabIndex=-1
        v.paper.focus({preventScroll:true})
      }
    }
  }

  function changeMode(readership) {
    visits = readership
    section.classList.toggle('readership',visits)
    pins.hidden = visits
    tip.hidden = true
    get('.view-key').hidden = !visits
    modes.forEach((btn,i)=>btn.setAttribute('aria-pressed',visits===!!i))
    svg.setAttribute('aria-label',visits?'Reader distribution including sample data':'Conference venues')
    const itemName = visits?'country or region':'conference venue'
    chooser.setAttribute('aria-label',itemName)
    for(const [action,button] of [['Previous',previous],['Next',next]]) {
      button.title = action+' '+itemName
      button.setAttribute('aria-label',button.title)
    }
    chooser.replaceChildren(...(visits ? countries.map(countryLabel) : venues.map(v=>v.conf)).map(x=>new Option(x)))
    select(active[current()])
  }
  for (const [key,region] of land) {
    region.onclick = () => {if (visits && counts[key]) select(countries.indexOf(key))}
    region.onpointermove = e => {
      if (!visits || e.pointerType==='touch') return
      const rect = area.getBoundingClientRect()
      tip.textContent = countryLabel(key)+' · '+number(counts[key])+' views'
      tip.hidden = false
      tip.style.left = Math.max(4,Math.min(rect.width-tip.offsetWidth-4,e.clientX-rect.left+12))+'px'
      tip.style.top = Math.max(2,e.clientY-rect.top-44)+'px'
    }
    region.onpointerleave = ()=>{tip.hidden=true}
  }
  buttons.forEach((btn,i)=>btn.onclick = ()=>select(i))
  chooser.onchange = ()=>select(chooser.selectedIndex)
  previous.onclick = ()=>select(active[current()]-1)
  next.onclick = ()=>select(active[current()]+1)
  modes.forEach((btn,i)=>btn.onclick = ()=>changeMode(!!i))
  updateFigures()
  document.addEventListener('stats-ready',updateFigures)
})()
