// GOATCOUNTER_SITE: site code or https://<code>.goatcounter.com
// GOATCOUNTER_TOKEN: Actions secret with "read statistics" only.
import { setTimeout as wait } from 'node:timers/promises'
import { isDeepStrictEqual } from 'node:util'

const repo = process.env.GITHUB_REPOSITORY
const api = 'https://api.github.com'
const branch = 'readership'
const threads = [1,2,3,4]
const names = new Intl.DisplayNames('en',{type:'region',fallback:'none'})
const aliases = {
  'United States':'United States of America', 'Türkiye':'Turkey', 'Czech Republic':'Czechia',
  'Republic of Korea':'South Korea', 'Korea, Republic of':'South Korea',
  'United Kingdom of Great Britain and Northern Ireland':'United Kingdom',
  'Dominican Republic':'Dominican Rep.', 'North Macedonia':'Macedonia',
  'Central African Republic':'Central African Rep.', 'Bosnia & Herzegovina':'Bosnia and Herz.',
  'Equatorial Guinea':'Eq. Guinea', 'South Sudan':'S. Sudan', 'Eswatini':'eSwatini',
  'Congo - Kinshasa':'Dem. Rep. Congo', 'Congo - Brazzaville':'Congo',
  'Trinidad & Tobago':'Trinidad and Tobago', 'Solomon Islands':'Solomon Is.'
}

async function github(path, method='GET', data) {
  const res = await fetch(api+(path==='/graphql'?path:`/repos/${repo}${path}`),{
    method, redirect:'error', headers:{authorization:'Bearer '+process.env.GH_TOKEN,
      'content-type':'application/json','user-agent':'ditto-readership'},
    body:data ? JSON.stringify(data) : undefined
  })
  if (res.status===404 && method==='GET') return null
  if (!res.ok) throw Error(`GitHub ${path}: ${res.status}`)
  const json = await res.json()
  if (json.errors) throw Error('Discussion counts unavailable')
  return json
}

async function comments() {
  const [owner,name] = repo.split('/')
  const queries = threads.map(n=>`d${n}:discussion(number:${n}){comments(first:1){totalCount}}`)
  const query = `query($owner:String!,$name:String!){repository(owner:$owner,name:$name){${queries.join(' ')}}}`
  const {data} = await github('/graphql','POST',{query,variables:{owner,name}})
  return Object.fromEntries(threads.map(n=>[n,data.repository['d'+n]?.comments.totalCount??0]))
}

function valid(n) {
  if (!Number.isSafeInteger(n) || n<0) throw Error('Invalid visit count')
  return n
}

async function measured(site,token) {
  if (!/^[a-z0-9][a-z0-9-]{0,60}$/.test(site)) throw Error('Invalid GOATCOUNTER_SITE')
  const start = '2026-12-28T00:00:00Z'
  const end = new Date().toISOString().slice(0,13)+':59:59Z'
  async function stats(page,options={}) {
    const url = new URL(`https://${site}.goatcounter.com/api/v0/stats/${page}`)
    url.search = new URLSearchParams({start,end,...options})
    await wait(350)
    const res = await fetch(url,{headers:{authorization:'Bearer '+token,'content-type':'application/json'},
      redirect:'error',signal:AbortSignal.timeout(25000)})
    if (!res.ok) throw Error(`GoatCounter ${page}: ${res.status}`)
    return res.json()
  }
  const summary = await stats('total')
  const total = valid(summary.total) - valid(summary.total_events||0)
  const essays = {}
  // Rebuild from the same start date. Never add a previous cumulative snapshot again.
  let excluded = []
  for (;;) {
    const {hits,more} = await stats('hits',{limit:100,...(excluded.length?{exclude_paths:excluded.join(',')}:{})})
    for (const row of hits||[]) {
      const id = /^\/essays\/([a-z0-9-]+)\/?$/.exec(row.path)?.[1]
      if (id && !row.event) essays[id] = (essays[id]||0) + valid(row.count)
    }
    if (!more) break
    if (!hits?.length || excluded.length>2000) throw Error('Incomplete path data')
    excluded.push(...hits.map(row=>valid(row.path_id)))
  }
  const countries = {}
  let offset = 0
  for (;;) {
    const result = await stats('locations',{limit:100,offset})
    for (const row of result.stats||[]) {
      const iso = [row.id,row.name].find(v=>/^[A-Z]{2}$/.test(v))
      const raw = iso ? names.of(iso) : row.name
      if (!raw || /unknown|^other$|^unspecified$/i.test(raw) || !valid(row.count)) continue
      const name = Object.hasOwn(aliases,raw)?aliases[raw]:raw
      if (/^[\p{L} .,&'’()-]{2,65}$/u.test(name)) countries[name]=(countries[name]||0)+row.count
    }
    if (!result.more) break
    if (!result.stats?.length || offset>300) throw Error('Incomplete country data')
    offset+=result.stats.length
  }
  return {site, total:valid(total), essays, countries}
}

async function sync() {
  const file = await github('/contents/stats.json?ref='+branch)
  const before = file ? JSON.parse(Buffer.from(file.content,'base64')) : {}
  const after = {...before,version:1}
  let failed = false
  try { after.comments = await comments() }
  catch(e) { console.error(e.message); failed = true; after.comments ??= {} }
  const site = process.env.GOATCOUNTER_SITE?.trim().toLowerCase().replace(/^https:\/\//,'').replace(/\.goatcounter\.com\/?$/,'')
  const token = process.env.GOATCOUNTER_TOKEN
  if (site && token) {
    try {
      const live = await measured(site,token)
      if (Object.keys(live).some(k=>!isDeepStrictEqual(live[k],before[k]))) {
        Object.assign(after,live,{updated:new Date().toISOString().slice(0,16).replace('T',' ')})
      }
    } catch(e) { console.error(e.message); failed = true }
  } else console.log('Demo baseline only: waiting for GOATCOUNTER_SITE and GOATCOUNTER_TOKEN.')
  if (!isDeepStrictEqual(before,after)) {
    const message = 'Refresh public aggregate counts'
    const content = JSON.stringify(after,null,2)+'\n'
    if (file) {
      await github('/contents/stats.json','PUT',{message,branch,sha:file.sha,content:Buffer.from(content).toString('base64')})
    } else {
      // An orphan data branch keeps counters separate from Pages and its deploy history.
      const tree = await github('/git/trees','POST',{tree:[{path:'stats.json',type:'blob',mode:'100644',content}]})
      const commit = await github('/git/commits','POST',{message,tree:tree.sha,parents:[]})
      await github('/git/refs','POST',{ref:'refs/heads/'+branch,sha:commit.sha})
    }
    console.log('Refreshed public counters.')
  } else console.log('No change.')
  if (failed) process.exitCode=1
}
await sync()
