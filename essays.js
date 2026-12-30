const essays = [rice, bird, camouflage, rain, farewell]
const list = document.querySelector('#stories')
const reader = document.querySelector('#reader')
const archive = document.querySelector('#archive')
const buttons = [...document.querySelectorAll('.topics button')]

function filter(button) {
  buttons.forEach(b => b.setAttribute('aria-pressed', b === button))
  list.innerHTML = essays.filter(e => button === buttons[0] || button.textContent === e.topic)
    .map(e => `<a class="story" href="#${e.id}">
      <div class="meta"><span class="topic" data-topic="${e.topic}">${e.topic}</span><span>中文 / EN</span>
        ${essayThreads[e.id] ? `<span class="sample-views">${glyph('Eye',14)}<span data-views="${e.id}">${readership.viewText(e.id)}</span></span>` : ''}</div>
      <div class="copy" lang="zh-CN"><h2>${e.title}</h2><p>${e.summary}</p></div>
      <img class="cover" src="${e.cover || e.id}.png" alt=""><span class="arrow" aria-hidden="true">→</span>
    </a>`).join('')
}
buttons.forEach(b => b.onclick = () => filter(b))
filter(buttons[0])

function addPaperExcerpt(post, lines) {
  const { title, html, credit } = post.excerpt
  const index = post.text.findIndex(line => line.includes(title))
  const url = post.sources.find(([name]) => name.includes(title))[1]
  const figure = document.createElement('figure')
  figure.className = 'excerpt'
  figure.lang = 'en'
  figure.innerHTML = `<blockquote cite="${url}">${html}</blockquote><figcaption></figcaption>`
  figure.querySelector('figcaption').textContent = credit
  const continuation = document.createElement('p')
  lines[index].after(figure, continuation)
  const link = document.createElement('a')
  link.href = url
  link.lang = 'en'
  link.target = '_blank'
  link.rel = 'noopener noreferrer'
  link.appendChild(document.createElement('cite')).textContent = title
  return (paragraphs, english) => {
    const [before, after] = paragraphs[index].split(title)
    const end = after.indexOf(english ? '. ' : '。') + 1
    lines[index].replaceChildren(before, link, after.slice(0, end))
    continuation.textContent = after.slice(end).trimStart()
  }
}

function readEssay(post, startEnglish = false) {
  reader.innerHTML = `<div class="reading-bar"><a class="back" href="#archive">← Essays</a>
    <div class="languages" role="group" aria-label="Language">
      <button lang="zh-CN" aria-pressed="true">中文</button><button aria-pressed="false">English</button>
    </div></div>
    <div class="byline"><span class="topic" data-topic="${post.topic}">${post.topic}</span><span>Ye Wang</span></div>
    <h1></h1><p class="subtitle"></p>
    <div class="cover scene"><img src="${post.id}.png" alt=""></div>
    <div class="prose"></div>
    <a class="next" href="#archive">← Essays</a>`
  const discussion = essayThreads[post.id] ? mountDiscussion(reader, post) : null
  const scene = reader.querySelector('.scene')
  const image = scene.querySelector('img')
  const prose = reader.querySelector('.prose')
  const lines = post.text.map(() => prose.appendChild(document.createElement('p')))
  const updateExcerpt = post.excerpt && addPaperExcerpt(post, lines)
  if (post === rice) {
    prose.insertAdjacentHTML('afterend', '<img class="rice-ear" src="rice-ear.png" alt="" loading="lazy">')
  }
  let uphill
  if (post === farewell) {
    uphill = new Image()
    uphill.src = 'farewell-uphill.png'
    uphill.className = 'cover uphill'
    const mirror = post.text.findIndex(line => line.endsWith('最后消失在后视镜里。'))
    lines[mirror]?.after(uphill)
    prose.insertAdjacentHTML('afterend','<canvas class="apple" width="496" height="360" aria-hidden="true"></canvas>')
    drawApple(reader.querySelector('.apple'))
  }
  const weather = post === rain ? addRain(scene) : null
  if (post.sources) {
    prose.insertAdjacentHTML('afterend', '<aside class="sources"><h2></h2>' +
      post.sources.map(([name,url]) => `<a href="${url}" target="_blank" rel="noopener noreferrer">${name} ↗</a>`).join('') + '</aside>')
  }
  const languageButtons = [...reader.querySelectorAll('.languages button')]
  function translate(english) {
    const anchor = [...prose.children].find(p => p.getBoundingClientRect().bottom > 64)
    const offset = anchor?.getBoundingClientRect().top
    const title = reader.querySelector('h1')
    const sub = reader.querySelector('.subtitle')
    title.lang = prose.lang = scene.lang = english ? 'en' : 'zh-CN'
    sub.lang = english ? 'zh-CN' : 'en'
    title.textContent = english ? post.subtitle : post.title
    sub.textContent = english ? post.title : post.subtitle
    document.title = title.textContent + ' · Ye Wang'
    languageButtons.forEach((b,i) => b.setAttribute('aria-pressed', !!i === english))
    if (uphill) uphill.alt = english ? 'Fourth Aunt walks back up the hill alone, one hand on the brick wall of the old tobacco depot.' :
      '四姨妈背对着我，一手扶着旧烟站的砖墙，独自沿石板路往坡上走。'
    image.alt = post.alt?.[Number(english)] || ''
    weather?.(english)
    if (post.sources) reader.querySelector('.sources h2').textContent = english ? 'Reading notes' : '文中提及'
    const paragraphs = english ? post.translation : post.text
    lines.forEach((p,i) => { p.textContent = paragraphs[i] })
    updateExcerpt?.(paragraphs, english)
    discussion?.(english)
    if (anchor && window.scrollY > 150) window.scrollBy(0,anchor.getBoundingClientRect().top - offset)
  }
  languageButtons.forEach((b,i) => b.onclick = () => {
    if (post === rice) history.replaceState(null, '', i ? '#rice-en' : '#rice')
    translate(!!i)
  })
  translate(startEnglish)
}

let stopReading
function navigate() {
  stopReading?.()
  stopReading = null
  const route = location.hash.slice(1)
  const english = route === 'rice-en' || route === 'bird-en'
  const post = essays.find(e => e.id === (english ? route.slice(0,-3) : route))
  readership.visit(post ? '/essays/'+post.id : '/essays.html')
  archive.hidden = !!post
  reader.hidden = !post
  reader.classList.toggle('bird', post === bird)
  reader.classList.toggle('rice', post === rice)
  if (post === bird) stopReading = readBird(reader, english)
  else if (post) readEssay(post, english)
  else {
    if (route === 'reflections') filter(buttons.find(b => b.textContent === 'Reflections'))
    reader.replaceChildren()
    document.title = 'Essays · Ye Wang'
  }
  window.scrollTo(0, 0)
}
addEventListener('hashchange', navigate)
navigate()
