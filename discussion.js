const essayThreads = {
  bird: {number:1, examples:[
    ['Lin','把两块区域的分数调到相等时，我才真正明白了那个减号。若换一组参考图，两处的排序还会反转吗？',4],
    ['Alex','I kept coming back to the bright patch above the bird. Seeing it before the equation made the argument much easier to follow.',2]
  ]},
  camouflage: {number:2,examples:[
    ['Mia','“一朵花”既是捕猎者的伪装，也是观察者的误读。读到这里，我又回头看了一遍开头的图。',3]
  ]},
  rain: {number:3,examples:[
    ['Chris','What would the first quiet second tell us that the generated scene cannot?',1]
  ]},
  farewell: {number:4,examples:[]}
}

function mountDiscussion(root, post) {
  const {number,examples} = essayThreads[post.id]
  const url = 'https://github.com/WangYates/WangYates.github.io/discussions/'+number
  const section = document.createElement('section')
  section.className = 'discussion'
  section.setAttribute('aria-labelledby','thread-name')
  section.tabIndex = -1
  root.querySelector('.next, .bird-end').before(section)
  const metrics = document.createElement('div')
  metrics.className = 'reading-data'
  metrics.innerHTML = `<span>${glyph('Eye',16)}<span data-views="${post.id}"></span></span>
    <button type="button">${glyph('MessageCircle')}<span></span></button>`
  metrics.querySelector('button').onclick = () => {
    section.focus({preventScroll:true})
    section.scrollIntoView({block:'start'})
  }
  section.innerHTML = `<div class="thread-head"><h2 id="thread-name"></h2>
    <a class="join" href="${url}" target="_blank" rel="noopener noreferrer">
      ${glyph('MessagesSquare',17)}<span></span> ${glyph('ArrowUpRight',15)}</a></div>
    <p class="thread-note"></p>`
  if (examples.length) {
    section.insertAdjacentHTML('beforeend',`<details><summary></summary>${examples.map(([name,text,likes])=>
      `<div class="comment"><span class="initial" aria-hidden="true">${name[0]}</span>
        <div><div class="comment-name"><strong>${name}</strong><span>${glyph('Heart',14)} ${likes}</span></div>
          <p>${text}</p></div></div>`).join('')}</details>`)
  }
  return english => {
    const t = (cn,en)=>english?en:cn
    metrics.lang = section.lang = t('zh-CN','en')
    const heading = root.querySelector('.heading-copy')
    if (heading) heading.append(metrics)
    else root.querySelector('.subtitle').after(metrics)
    metrics.querySelector('[data-views]').textContent = readership.viewText(post.id,english)
    const label = metrics.querySelector('button span')
    label.dataset.thread = number
    label.textContent = t('读者讨论','Discussion')
    section.querySelector('h2').textContent = label.textContent
    section.querySelector('.join span').textContent = t('在 GitHub 留言','Join on GitHub')
    section.querySelector('.thread-note').textContent = t(
      '中英文读者共用一个公开讨论帖。欢迎在 GitHub 上留言、回复或点赞。',
      'Both languages share one public thread. Join the conversation on GitHub.')
    if (examples.length) section.querySelector('summary').textContent = t('示例留言（不计入公开讨论）','Sample comments (not counted)')
    updateThreadCount()
  }
}

function updateThreadCount() {
  const label = document.querySelector('[data-thread]')
  if (!label) return
  const n = readership.data.comments[label.dataset.thread]
  if (!Number.isSafeInteger(n)) return
  label.textContent = label.closest('[lang="zh-CN"]') ? n+' 条公开留言' : n+(n===1?' public comment':' public comments')
}
document.addEventListener('stats-ready',updateThreadCount)
