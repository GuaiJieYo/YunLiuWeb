/*
 * YunLiuCraft 官网 · 本地内容管理工具
 * 启动: npm run admin  ( http://localhost:5174 )
 * 功能: 发布资讯 / 增改玩法 / 编年史 / 团队成员(头像可上传或按游戏ID自动拉取)
 * 原理: 读写 src/data/*.json, Vite dev server 检测到 JSON 变化会自动热更新官网
 * 依赖: 零依赖, 仅用 Node 内置模块 (fetch 需 Node 18+)
 */
import http from 'node:http'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const DATA_DIR = path.join(ROOT, 'src', 'data')
const AVATAR_DIR = path.join(ROOT, 'public', 'imgs', 'avatars')
const FILES = { news: 'news.json', games: 'games.json', chapters: 'chapters.json', team: 'team.json' }

fs.mkdirSync(AVATAR_DIR, { recursive: true })

function readJSON(file) {
    return JSON.parse(fs.readFileSync(path.join(DATA_DIR, file), 'utf8'))
}

function writeJSON(file, data) {
    fs.writeFileSync(path.join(DATA_DIR, file), JSON.stringify(data, null, 4) + '\n', 'utf8')
}

function json(res, code, obj) {
    res.writeHead(code, {
        'Content-Type': 'application/json; charset=utf-8',
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Headers': 'Content-Type',
        'Access-Control-Allow-Methods': 'GET, POST, OPTIONS'
    })
    res.end(JSON.stringify(obj))
}

async function readBody(req) {
    let body = ''
    for await (const chunk of req) body += chunk
    return body ? JSON.parse(body) : {}
}

const server = http.createServer(async (req, res) => {
    const url = new URL(req.url, 'http://x')

    // 预检请求直接放行(官网页面跨端口调用本工具 API)
    if (req.method === 'OPTIONS') {
        res.writeHead(204, {
            'Access-Control-Allow-Origin': '*',
            'Access-Control-Allow-Headers': 'Content-Type',
            'Access-Control-Allow-Methods': 'GET, POST, OPTIONS'
        })
        res.end()
        return
    }

    try {
        // 管理界面
        if (req.method === 'GET' && (url.pathname === '/' || url.pathname === '/index.html')) {
            res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' })
            res.end(PAGE_HTML)
            return
        }

        // 读全部数据
        if (req.method === 'GET' && url.pathname === '/api/data') {
            const out = {}
            for (const [key, file] of Object.entries(FILES)) out[key] = readJSON(file)
            json(res, 200, out)
            return
        }

        // 保存某类数据
        if (req.method === 'POST' && url.pathname === '/api/save') {
            const { file, data } = await readBody(req)
            if (!FILES[file]) return json(res, 400, { ok: false, error: '未知的数据类别: ' + file })
            if (typeof data !== 'object' || data === null) return json(res, 400, { ok: false, error: '数据格式错误' })
            writeJSON(FILES[file], data)
            json(res, 200, { ok: true, msg: '已保存 ' + FILES[file] + ' · 官网将自动热更新(若无变化请刷新官网页面)' })
            return
        }

        // 按 Minecraft ID 自动拉取头像(minotar) 存到 public/imgs/avatars/{id}.png
        if (req.method === 'POST' && url.pathname === '/api/avatar') {
            const { id } = await readBody(req)
            if (!id || !/^[A-Za-z0-9_]{2,32}$/.test(id)) return json(res, 400, { ok: false, error: 'ID 只能包含字母/数字/下划线' })
            const r = await fetch('https://minotar.net/helm/' + encodeURIComponent(id) + '/64')
            if (!r.ok) return json(res, 502, { ok: false, error: 'minotar 拉取失败: HTTP ' + r.status })
            const buf = Buffer.from(await r.arrayBuffer())
            const file = id + '.png'
            fs.writeFileSync(path.join(AVATAR_DIR, file), buf)
            json(res, 200, { ok: true, avatar: '/imgs/avatars/' + file, msg: '头像已保存到 ' + file })
            return
        }

        // 上传本地头像(base64)
        if (req.method === 'POST' && url.pathname === '/api/avatar-upload') {
            const { name, base64 } = await readBody(req)
            if (!name || !base64) return json(res, 400, { ok: false, error: '缺少文件名或内容' })
            const safe = name.replace(/[^\w.-]/g, '_')
            const buf = Buffer.from(String(base64).split(',').pop(), 'base64')
            if (buf.length > 1024 * 1024) return json(res, 413, { ok: false, error: '图片超过 1MB, 请压缩后再传' })
            fs.writeFileSync(path.join(AVATAR_DIR, safe), buf)
            json(res, 200, { ok: true, avatar: '/imgs/avatars/' + safe })
            return
        }

        json(res, 404, { ok: false, error: 'not found' })
    } catch (e) {
        json(res, 500, { ok: false, error: String(e && e.message || e) })
    }
})

const PORT = 5174
server.listen(PORT, () => {
    console.log('')
    console.log('  YunLiuCraft 官网内容管理工具')
    console.log('  ➜  Local:   http://localhost:' + PORT + '/')
    console.log('  ➜  数据目录: src/data/*.json  (官网 dev server 会自动热更新)')
    console.log('  ➜  头像目录: public/imgs/avatars/')
    console.log('')
})

/* ================= 管理界面(单文件 HTML) ================= */
const PAGE_HTML = /* html */ `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>云琉官网 · 内容管理</title>
<style>
:root{
  --bg:#0e0b08; --bg2:#14100b; --surface:#171310; --surface2:#1f1a15;
  --line:#2b231a; --line2:#3f3325; --text:#f3eee6; --text2:#b5aa9a; --text3:#877b6b;
  --accent:#fbbf24; --accent2:#f59e0b; --green:#4ade80; --red:#ef4444;
  --r:14px;
}
*{margin:0;padding:0;box-sizing:border-box}
body{font-family:'MiSans','PingFang SC','Microsoft YaHei',sans-serif;background:var(--bg);color:var(--text);font-size:14px;line-height:1.6;padding:24px 20px 80px}
.wrap{max-width:1060px;margin:0 auto}
header{display:flex;align-items:center;gap:14px;flex-wrap:wrap;margin-bottom:20px}
h1{font-size:1.3rem;font-weight:800;letter-spacing:.02em}
h1 .banana{color:var(--accent)}
.hint{color:var(--text3);font-size:.85rem}
.tabs{display:flex;gap:8px;margin:18px 0 22px;flex-wrap:wrap}
.tabs button{padding:9px 22px;border-radius:999px;border:1px solid var(--line2);background:var(--surface);color:var(--text2);font-size:.92rem;font-weight:600;cursor:pointer;transition:.2s}
.tabs button:hover{border-color:var(--accent);color:var(--accent)}
.tabs button.on{background:var(--accent);border-color:var(--accent);color:#221503}
.panel{display:none}
.panel.on{display:block}
.card{background:var(--surface);border:1px solid var(--line);border-radius:var(--r);padding:18px;margin-bottom:14px}
.card:hover{border-color:var(--line2)}
.row{display:flex;align-items:center;gap:10px;flex-wrap:wrap}
.sp{flex:1}
.mv{display:flex;gap:4px}
.mv button,.del button.mini{padding:5px 9px;font-size:.8rem;border-radius:8px;border:1px solid var(--line2);background:transparent;color:var(--text3);cursor:pointer;transition:.15s}
.mv button:hover{color:var(--accent);border-color:var(--accent)}
.del button.mini:hover{color:var(--red);border-color:var(--red)}
label{display:block;font-size:.82rem;color:var(--text2);font-weight:600;margin:10px 0 4px}
input[type=text],textarea{width:100%;padding:9px 12px;background:var(--bg);border:1px solid var(--line2);border-radius:10px;color:var(--text);font-family:inherit;font-size:.92rem;outline:none;transition:border-color .2s}
input:focus,textarea:focus{border-color:var(--accent)}
textarea{resize:vertical;min-height:64px;line-height:1.7}
.grid2{display:grid;grid-template-columns:1fr 1fr;gap:0 14px}
.grid3{display:grid;grid-template-columns:1fr 1fr 1fr;gap:0 14px}
.ck{display:inline-flex;align-items:center;gap:7px;margin-top:10px;color:var(--text2);font-size:.88rem;cursor:pointer}
.ck input{accent-color:var(--accent);width:16px;height:16px}
.avatarbox{display:flex;align-items:center;gap:12px}
.avatarbox img{width:52px;height:52px;border-radius:10px;background:var(--surface2);object-fit:cover}
.btn{padding:8px 18px;border-radius:999px;border:1px solid var(--line2);background:var(--surface2);color:var(--text);font-size:.88rem;font-weight:600;cursor:pointer;transition:.2s}
.btn:hover{border-color:var(--accent);color:var(--accent)}
.btn.warn{color:var(--red)}
.btn.warn:hover{border-color:var(--red)}
.addbar{margin:16px 0;text-align:center}
.addbar button{padding:10px 26px}
.savebar{position:fixed;left:0;right:0;bottom:0;background:rgba(20,16,11,.92);border-top:1px solid var(--line);padding:12px 20px;display:flex;align-items:center;gap:16px;justify-content:center;backdrop-filter:blur(14px)}
.savebar .btn{background:var(--accent);border-color:var(--accent);color:#221503;padding:10px 34px;font-weight:800}
.savebar .btn:hover{background:var(--accent2);color:#221503}
.savebar .st{color:var(--text3);font-size:.85rem}
.savebar .st.ok{color:var(--green)}
.savebar .st.err{color:var(--red)}
.tag{display:inline-block;padding:2px 10px;border-radius:999px;font-size:.75rem;background:var(--surface2);color:var(--text3);margin-right:6px}
.tag.hot{background:rgba(251,191,36,.14);color:var(--accent);border:1px dashed var(--accent)}
.sub-head{font-size:1.02rem;font-weight:800;margin:22px 0 10px;color:var(--accent)}
.evt{border:1px dashed var(--line2);border-radius:12px;padding:14px;margin-bottom:10px;background:var(--surface2)}
.grp{border:1px solid var(--line);border-radius:12px;padding:14px;margin-bottom:12px}
.mem{display:flex;align-items:flex-end;gap:10px;padding:10px;border:1px solid var(--line);border-radius:12px;margin-bottom:8px;flex-wrap:wrap;background:var(--surface2)}
.mem .f{flex:1;min-width:120px}
.mem label{margin:0 0 3px}
@media(max-width:640px){.grid2,.grid3{grid-template-columns:1fr}}
</style>
</head>
<body>
<div class="wrap">
  <header>
    <h1><span class="banana">🍌</span> 云琉官网 · 内容管理台</h1>
    <span class="hint">改完点"保存", 官网页面会自动更新(不更新就刷新官网)</span>
  </header>

  <div class="tabs" id="tabs">
    <button data-p="news" class="on">📰 资讯动态</button>
    <button data-p="games">🎮 玩法</button>
    <button data-p="chapters">📜 编年史</button>
    <button data-p="team">👥 团队</button>
  </div>

  <section class="panel on" id="p-news"></section>
  <section class="panel" id="p-games"></section>
  <section class="panel" id="p-chapters"></section>
  <section class="panel" id="p-team"></section>
</div>

<div class="savebar">
  <button class="btn" id="saveAll">💾 保存全部修改</button>
  <span class="st" id="st">修改后请保存</span>
</div>

<script>
let D = null           // 全部数据
const $ = s => document.querySelector(s)
const h = (html) => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild }
const esc = s => String(s ?? '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')

async function boot(){
  const r = await fetch('/api/data'); D = await r.json()
  renderNews(); renderGames(); renderChapters(); renderTeam()
}

/* ---------- 通用: 上移/下移/删除 ---------- */
function mv(arr, i, d){
  const j = i + d
  if(j < 0 || j >= arr.length) return
  ;[arr[i], arr[j]] = [arr[j], arr[i]]
  rerender()
}
function del(arr, i){ arr.splice(i, 1); rerender() }
function rerender(){
  renderNews(); renderGames(); renderChapters(); renderTeam()
}

/* ---------- 资讯 ---------- */
function renderNews(){
  const p = $('#p-news'); p.innerHTML = ''
  D.news.forEach((n, i) => {
    const c = h(\`<div class="card">
      <div class="row"><b>\${esc(n.title)}</b>\${n.soon ? '<span class="tag hot">预告</span>' : ''}<span class="sp"></span>
        <div class="mv"><button data-a="up">↑</button><button data-a="dn">↓</button></div>
        <div class="del"><button class="mini" data-a="rm">删除</button></div></div>
      <div class="grid3">
        <div><label>日期(如 2026 · 08 · 06 / 未来)</label><input type="text" data-f="date" value="\${esc(n.date)}"></div>
        <div><label>类型标记(english, 决定胶囊颜色)</label><input type="text" data-f="type" value="\${esc(n.type)}"></div>
        <div><label>类型中文名</label><input type="text" data-f="typeName" value="\${esc(n.typeName)}"></div>
      </div>
      <label>标题</label><input type="text" data-f="title" value="\${esc(n.title)}">
      <label>正文</label><textarea data-f="text">\${esc(n.text)}</textarea>
      <label class="ck"><input type="checkbox" data-f="soon" \${n.soon ? 'checked' : ''}> 预告条目(虚线框样式)</label>
    </div>\`)
    bindCard(c, D.news, i)
    p.appendChild(c)
  })
  const add = h('<div class="addbar"><button class="btn">➕ 发布新资讯</button></div>')
  add.querySelector('button').onclick = () => {
    D.news.unshift({ date: '未来', type: 'next', typeName: '公告', title: '新资讯标题', text: '正文内容…', soon: true }); rerender()
  }
  p.appendChild(add)
}

/* ---------- 玩法 ---------- */
function renderGames(){
  const p = $('#p-games'); p.innerHTML = ''
  D.games.forEach((g, i) => {
    const c = h(\`<div class="card">
      <div class="row"><b>\${esc(g.title)}</b>\${g.soon ? '<span class="tag hot">主打玩法(星空面板)</span>' : ''}
        \${g.img ? '<span class="tag">图文</span>' : '<span class="tag">文字舞台</span>'}
        <span class="sp"></span>
        <div class="mv"><button data-a="up">↑</button><button data-a="dn">↓</button></div>
        <div class="del"><button class="mini" data-a="rm">删除</button></div></div>
      <label>标题</label><input type="text" data-f="title" value="\${esc(g.title)}">
      <label>配图路径(留空则用文字舞台; 图片放 public/imgs/ 下, 如 /imgs/xxx.jpg)</label>
      <input type="text" data-f="img" value="\${esc(g.img || '')}">
      <label>介绍(以"城中人"视角书写更有代入感)</label>
      <textarea data-f="info">\${esc(g.info || '')}</textarea>
      <label>关键词胶囊(逗号分隔, 文字舞台用)</label>
      <input type="text" data-f="keywordsStr" value="\${esc((g.keywords || []).join(', '))}">
      <label class="ck"><input type="checkbox" data-f="soon" \${g.soon ? 'checked' : ''}> 主打玩法(文明模拟专用星空面板)</label>
    </div>\`)
    bindCard(c, D.games, i, item => ({
      ...item,
      img: item.img || undefined,
      info: item.info || undefined,
      keywords: (item.keywordsStr || '').split(/[,，]/).map(s => s.trim()).filter(Boolean),
      keywordsStr: undefined
    }))
    p.appendChild(c)
  })
  const add = h('<div class="addbar"><button class="btn">➕ 添加新玩法</button></div>')
  add.querySelector('button').onclick = () => {
    D.games.push({ title: '新玩法', info: '介绍文案…', keywords: ['关键词'] }); rerender()
  }
  p.appendChild(add)
}

/* ---------- 编年史 ---------- */
function renderChapters(){
  const p = $('#p-chapters'); p.innerHTML = ''
  D.chapters.forEach((ch, i) => {
    const c = h(\`<div class="card">
      <div class="row"><b>\${esc(ch.name)}</b><span class="sp"></span>
        <div class="mv"><button data-a="up">↑</button><button data-a="dn">↓</button></div>
        <div class="del"><button class="mini" data-a="rm">删除章节</button></div></div>
      <div class="grid2">
        <div><label>章节名</label><input type="text" data-f="name" value="\${esc(ch.name)}"></div>
        <div><label>章节 ID(锚点, 唯一, 如 ch-2026)</label><input type="text" data-f="id" value="\${esc(ch.id)}"></div>
      </div>
      <label>章节时间范围</label><input type="text" data-f="range" value="\${esc(ch.range)}">
      <div class="evts"></div>
      <div class="addbar"><button class="btn mini evt-add">➕ 添加新历史事件</button></div>
    </div>\`)
    bindCard(c, D.chapters, i)
    const evts = c.querySelector('.evts')
    ch.events.forEach((e, ei) => {
      const ec = h(\`<div class="evt">
        <div class="row"><b>\${esc(e.when)} · \${esc(e.title)}</b>\${e.danger ? '<span class="tag" style="color:var(--red);border:1px dashed var(--red)">危机</span>' : ''}\${e.highlight ? '<span class="tag hot">高光</span>' : ''}<span class="sp"></span>
          <div class="mv"><button data-a="up">↑</button><button data-a="dn">↓</button></div>
          <div class="del"><button class="mini" data-a="rm">删除</button></div></div>
        <div class="grid2">
          <div><label>时间(如 2026.08.06)</label><input type="text" data-f="when" value="\${esc(e.when)}"></div>
          <div><label>标题</label><input type="text" data-f="title" value="\${esc(e.title)}"></div>
        </div>
        <label>内容</label><textarea data-f="text">\${esc(e.text)}</textarea>
        <label class="ck"><input type="checkbox" data-f="danger" \${e.danger ? 'checked' : ''}> 危机事件(红色标题)</label>
        <label class="ck"><input type="checkbox" data-f="highlight" \${e.highlight ? 'checked' : ''}> 高光时刻</label>
      </div>\`)
      bindCard(ec, ch.events, ei)
      evts.appendChild(ec)
    })
    c.querySelector('.evt-add').onclick = () => {
      ch.events.push({ when: '2026.00.00', title: '新事件', text: '发生了什么…' }); rerender()
    }
    p.appendChild(c)
  })
  const add = h('<div class="addbar"><button class="btn">➕ 添加新章节</button></div>')
  add.querySelector('button').onclick = () => {
    D.chapters.push({ id: 'ch-' + Date.now(), name: '新章节', range: '时间范围', events: [] }); rerender()
  }
  p.appendChild(add)
}

/* ---------- 团队 ---------- */
function renderTeam(){
  const p = $('#p-team'); p.innerHTML = ''

  // 服主卡
  const core = h(\`<div class="card"><div class="sub-head" style="margin-top:0">👑 服主</div>
    <div class="avatarbox">
      <img data-a="core-av" src="\${esc(D.team.core.avatar || 'https://minotar.net/helm/' + (D.team.core.uuid || D.team.core.id))}">
      <div style="flex:1">
        <div class="grid3">
          <div><label>游戏 ID</label><input type="text" data-f="id" value="\${esc(D.team.core.id)}"></div>
          <div><label>显示名</label><input type="text" data-f="name" value="\${esc(D.team.core.name || '')}"></div>
          <div><label>皮肤 UUID(可留空)</label><input type="text" data-f="uuid" value="\${esc(D.team.core.uuid || '')}"></div>
        </div>
        <label>简介</label><textarea data-f="bio">\${esc(D.team.core.bio || '')}</textarea>
        <div class="row" style="margin-top:10px">
          <button class="btn" data-a="core-fetch">🎲 按 ID 自动抓取头像</button>
          <label class="btn" style="display:inline-flex">📤 上传头像图片<input type="file" accept="image/*" data-a="core-upload" hidden></label>
          <span class="hint">优先使用 avatar 字段; 抓取/上传成功后会自动填入</span>
        </div>
        <label>自定义头像路径(可选, 如 /imgs/avatars/xxx.png)</label>
        <input type="text" data-f="avatar" value="\${esc(D.team.core.avatar || '')}">
      </div>
    </div>
  </div>\`)
  bindCard(core, [D.team.core], 0, null, true)
  wireAvatar(core, D.team.core, true)
  p.appendChild(core)

  // 分组
  const groupsHead = h('<div class="sub-head">🧩 职能分组</div>')
  p.appendChild(groupsHead)
  D.team.groups.forEach((g, gi) => {
    const gc = h(\`<div class="grp">
      <div class="row"><b>\${esc(g.name)}</b><small style="color:var(--text3)">\${g.members.length} 人</small><span class="sp"></span>
        <div class="mv"><button data-a="up">↑</button><button data-a="dn">↓</button></div>
        <div class="del"><button class="mini" data-a="rm">删除分组</button></div></div>
      <div class="grid2"><div><label>分组名</label><input type="text" data-f="name" value="\${esc(g.name)}"></div></div>
      <div class="mems"></div>
      <div class="addbar" style="margin:10px 0 0"><button class="btn mem-add" style="padding:6px 16px">➕ 添加成员</button></div>
    </div>\`)
    bindCard(gc, D.team.groups, gi)

    const mems = gc.querySelector('.mems')
    g.members.forEach((m, mi) => {
      const mc = h(\`<div class="mem">
        <img data-a="av" width="44" height="44" style="border-radius:10px;background:#1f1a15" src="\${esc(m.avatar || 'https://minotar.net/helm/' + (m.uuid || m.id))}">
        <div class="f"><label>游戏 ID</label><input type="text" data-f="id" value="\${esc(m.id)}"></div>
        <div class="f"><label>显示名(可空)</label><input type="text" data-f="name" value="\${esc(m.name || '')}"></div>
        <div class="f"><label>皮肤 UUID/ID(自动头像用)</label><input type="text" data-f="uuid" value="\${esc(m.uuid || '')}"></div>
        <div class="f"><label>头像路径(可空)</label><input type="text" data-f="avatar" value="\${esc(m.avatar || '')}"></div>
        <div class="row" style="margin-bottom:2px">
          <button class="btn" style="padding:6px 12px" data-a="fetch">🎲 抓取头像</button>
          <label class="btn" style="display:inline-flex;padding:6px 12px">📤<input type="file" accept="image/*" data-a="upload" hidden></label>
          <div class="mv"><button data-a="up">↑</button><button data-a="dn">↓</button></div>
          <div class="del"><button class="mini" data-a="rm">删</button></div>
        </div>
      </div>\`)
      bindCard(mc, g.members, mi)
      wireAvatar(mc, m, false)
      mems.appendChild(mc)
    })
    gc.querySelector('.mem-add').onclick = () => {
      g.members.push({ id: 'NewPlayer', uuid: 'MHF_Steve' }); rerender()
    }
    p.appendChild(gc)
  })
  const addG = h('<div class="addbar"><button class="btn">➕ 添加新分组</button></div>')
  addG.querySelector('button').onclick = () => { D.team.groups.push({ name: '新分组', members: [] }); rerender() }
  p.appendChild(addG)
}

// 头像抓取/上传按钮逻辑
function wireAvatar(rootEl, target, isCore){
  const fetchBtn = rootEl.querySelector(isCore ? '[data-a=core-fetch]' : '[data-a=fetch]')
  const uploadInput = rootEl.querySelector(isCore ? '[data-a=core-upload]' : '[data-a=upload]')
  fetchBtn.onclick = async () => {
    const id = (target.id || '').trim()
    if(!id) return toast('先填游戏 ID', false)
    toast('正在抓取 ' + id + ' 的头像…')
    const r = await fetch('/api/avatar', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id }) })
    const j = await r.json()
    if(j.ok){ target.avatar = j.avatar; toast(j.msg, true); rerender() } else toast(j.error, false)
  }
  uploadInput.onchange = async ev => {
    const f = ev.target.files[0]; if(!f) return
    const b64 = await new Promise(res => { const r = new FileReader(); r.onload = () => res(r.result); r.readAsDataURL(f) })
    const r = await fetch('/api/avatar-upload', { method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: (target.id || 'avatar') + '.png', base64: b64 }) })
    const j = await r.json()
    if(j.ok){ target.avatar = j.avatar; toast('头像已上传', true); rerender() } else toast(j.error, false)
  }
}

/* ---------- 通用卡片绑定: 数据双向 + 移动/删除 ---------- */
function bindCard(el, arr, idx, transformer, isObj){
  // input → 数据
  el.querySelectorAll('[data-f]').forEach(inp => {
    const f = inp.dataset.f
    const apply = () => {
      const obj = arr[idx]
      if(inp.type === 'checkbox'){
        if(f === 'danger') obj.danger = inp.checked || undefined
        else if(f === 'highlight') obj.highlight = inp.checked || undefined
        else obj[f] = inp.checked || undefined
      } else {
        obj[f] = inp.value
      }
    }
    inp.addEventListener('input', apply)
    inp.addEventListener('change', apply)
  })
  // up/dn/rm
  const up = el.querySelector('.mv button[data-a=up]')
  const dn = el.querySelector('.mv button[data-a=dn]')
  const rm = el.querySelector('.del button[data-a=rm]')
  if(up) up.onclick = () => mv(arr, idx, -1)
  if(dn) dn.onclick = () => mv(arr, idx, 1)
  if(rm) rm.onclick = () => { if(confirm('确定删除这一条吗?')) del(arr, idx) }
}

/* ---------- tabs ---------- */
$('#tabs').addEventListener('click', e => {
  const b = e.target.closest('button'); if(!b) return
  document.querySelectorAll('#tabs button').forEach(x => x.classList.toggle('on', x === b))
  document.querySelectorAll('.panel').forEach(x => x.classList.toggle('on', x.id === 'p-' + b.dataset.p))
})

/* ---------- 保存 ---------- */
$('#saveAll').onclick = async () => {
  const st = $('#st'); st.textContent = '正在保存…'; st.className = 'st'
  // games/chapters 的临时字段清理
  const cleanGames = D.games.map(g => {
    const o = { title: g.title }
    if(g.img) o.img = g.img
    if(g.info) o.info = g.info
    const kw = (g.keywords || []).filter(Boolean)
    if(kw.length) o.keywords = kw
    if(g.soon) o.soon = true
    return o
  })
  const bodies = [
    { file: 'news', data: D.news.map(n => {
        const o = { date: n.date, type: n.type, typeName: n.typeName, title: n.title, text: n.text }
        if(n.soon) o.soon = true
        return o
      }) },
    { file: 'games', data: cleanGames },
    { file: 'chapters', data: D.chapters.map(ch => ({ id: ch.id, name: ch.name, range: ch.range, events: ch.events })) },
    { file: 'team', data: D.team }
  ]
  try {
    for(const b of bodies){
      const r = await fetch('/api/save', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(b) })
      const j = await r.json()
      if(!j.ok) throw new Error(j.error)
    }
    st.textContent = '✅ 全部保存成功 · 官网将自动热更新(不更新就刷新官网页面)'
    st.className = 'st ok'
  } catch(e) {
    st.textContent = '❌ 保存失败: ' + e.message
    st.className = 'st err'
  }
}

function toast(msg, ok){ const st = $('#st'); st.textContent = msg; st.className = 'st ' + (ok === false ? 'err' : ok === true ? 'ok' : '') }

boot()
</script>
</body>
</html>`
