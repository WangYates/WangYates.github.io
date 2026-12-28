// One snapshot per site. Only aggregate counts are read from the public data branch.
const readership = (() => {
  const published = location.origin === 'https://wangyates.github.io'
  const path = 'https://raw.githubusercontent.com/WangYates/WangYates.github.io/readership/stats.json'
  const initial = {site:'',total:0,countries:{},essays:{},comments:{}}
  let data = initial
  let lastPage
  let pending = []
  const count = n => Number.isSafeInteger(n) && n>=0 ? n : 0
  const format = n => n.toLocaleString('en-US')
  const sum = obj => Object.values(obj).reduce((total,n)=>total+count(n),0)
  const cacheKey = 'ditto:stats:v1'

  function accept(snapshot) {
    if (snapshot?.version!==1 || !snapshot.comments || typeof snapshot.comments!=='object') return
    if (snapshot.site && !/^[a-z0-9][a-z0-9-]{0,60}$/.test(snapshot.site)) return
    data = {...initial,...snapshot}
  }

  function viewText(id,english=true) {
    const base = count(sample.essays[id]), measured = count(data.essays?.[id])
    if (!base) return format(measured) + (english?' views':' 次阅读')
    if (!data.site) return format(base) + (english?' sample views':' 次阅读 · 示例')
    return english ? `${format(base+measured)} views (${format(base)} sample + ${format(measured)} measured)` :
      `${format(base+measured)} 次阅读（示例 ${format(base)} + 实测 ${format(measured)}）`
  }

  function refreshLabels() {
    for(const node of document.querySelectorAll('[data-views]')) {
      node.textContent = viewText(node.dataset.views, !node.closest('[lang="zh-CN"]'))
    }
    document.dispatchEvent(new Event('stats-ready'))
  }

  function send(page) {
    if (!published || !data.site || navigator.webdriver || window.top!==window ||
        navigator.doNotTrack==='1' || navigator.globalPrivacyControl) return
    const url = new URL(`https://${data.site}.goatcounter.com/count`)
    url.search = new URLSearchParams({p:page,rnd:String(Math.random())})
    const pixel = new Image()
    pixel.referrerPolicy='no-referrer'
    pixel.src = url.href
  }
  function visit(page) {
    if (!published || page === lastPage) return
    lastPage = page
    if (pending) pending.push(page)
    else send(page)
  }

  async function load() {
    if (published) {
      try { accept(JSON.parse(localStorage.getItem(cacheKey))) } catch {}
      try {
        const res = await fetch(path,{credentials:'omit',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(6000)})
        if (res.ok) {
          accept(await res.json())
          localStorage.setItem(cacheKey, JSON.stringify(data))
        }
      } catch { /* Keep the last successful snapshot when the data host is unavailable. */ }
    }
    pending.forEach(send)
    pending=null
    refreshLabels()
  }
  document.addEventListener('DOMContentLoaded', load, {once:true})
  return {get data(){return data}, count, format, sum, viewText, visit}
})()
