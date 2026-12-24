// 种子脚本：把内置收录数据导入后端数据库（幂等，可重复执行）
// 用法：先启动后端，再 node scripts/seed.mjs
import { externalSites, aiSamples } from '../src/data/sites.js'

const BASE = process.env.WSG_API || 'http://localhost:8090'

async function post(path, body) {
  const res = await fetch(BASE + path, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body)
  })
  if (!res.ok) throw new Error(path + ' → ' + res.status + ' ' + (await res.text()))
  return res.json()
}

// 等待后端就绪（最多 30 秒）
let ready = false
for (let i = 0; i < 30; i++) {
  try {
    const r = await fetch(BASE + '/api/categories')
    if (r.ok) { ready = true; break }
  } catch {}
  await new Promise((r) => setTimeout(r, 1000))
}
if (!ready) {
  console.error('后端未就绪：请先启动 server（java -jar target/wsg-server-0.1.0.jar）')
  process.exit(1)
}

let order = 0
for (const s of externalSites) {
  await post('/api/admin/sites', {
    id: s.id, categoryId: s.categoryId, type: 'external',
    name: s.name, desc: s.desc, url: s.url, tags: s.tags || [],
    coverUrl: s.coverUrl || '', status: 1, sortOrder: order++
  })
}
for (const s of aiSamples) {
  await post('/api/admin/sites', {
    id: s.id, categoryId: s.categoryId, type: 'ai',
    name: s.title, desc: s.desc, html: s.html, tags: [],
    status: 1, sortOrder: order++
  })
}

const list = await (await fetch(BASE + '/api/sites')).json()
console.log('种子导入完成：公开收录项共 ' + list.length + ' 条（外部 ' + externalSites.length + ' + AI ' + aiSamples.length + '）')
