#!/usr/bin/env node
// 把 workspace_a1 的 OnerX 模型工作台快照成 blog 的只读静态页 public/onerx/。
// 用法：node scripts/onerx-sync.mjs [--src <workspace_a1 路径>]
// 改完模型后重跑本脚本 + 提交，线上即更新。详见 AGENTS.md「OnerX 模型工作台」。
import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import { scopeCss, darkCss } from './onerx/css.mjs'

const repo = path.resolve(import.meta.dirname, '..')
const args = process.argv.slice(2)
const argIndex = args.indexOf('--src')
const src = path.resolve(
  argIndex >= 0 && args[argIndex + 1]
    ? args[argIndex + 1]
    : process.env.ONERX_WORKSPACE || path.join(process.env.HOME, 'Workspace/workspace_a1'),
)
const studio = path.join(src, 'model-studio')
const out = path.join(repo, 'public/onerx')
const snap = path.join(out, 'snapshot')

const nodeMajor = Number(process.versions.node.split('.')[0])
if (nodeMajor < 22) {
  console.error(
    `需要 Node.js 22+ 才能读取 workspace_a1 的模型文件（当前 ${process.versions.node}）。请先切换到 Node 22 再运行。`,
  )
  process.exit(1)
}
if (!fs.existsSync(path.join(studio, 'catalog.mjs')) || !fs.existsSync(path.join(studio, 'models/architecture.json'))) {
  console.error(`找不到 OnerX 模型工作台：${studio}\n可用 --src 或 ONERX_WORKSPACE 指定 workspace_a1 路径。`)
  process.exit(1)
}

function walk(dir, filter, base = dir, found = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) walk(full, filter, base, found)
    else if (entry.isFile() && filter(full)) found.push(path.relative(base, full))
  }
  return found
}

function copy(rel, fromBase, toBase) {
  const to = path.join(toBase, rel)
  fs.mkdirSync(path.dirname(to), { recursive: true })
  fs.copyFileSync(path.join(fromBase, rel), to)
  return to
}

// 1. 数据：与本地工作台 /api/data 完全同构的 catalog 结果
const { readFiles, catalog } = await import(pathToFileURL(path.join(studio, 'catalog.mjs')).href)
const files = readFiles()
const data = catalog(files)
fs.mkdirSync(out, { recursive: true })
const dataText = JSON.stringify(data) + '\n'
fs.writeFileSync(path.join(out, 'data.json'), dataText)

// 2. 前端产物：app.js 原样复制；app.css 作用域化（.onerx-root）+ 自动暗色 + 博客配色覆盖
fs.copyFileSync(path.join(studio, 'public/app.js'), path.join(out, 'app.js'))
const scopedCss = scopeCss(fs.readFileSync(path.join(studio, 'public/app.css'), 'utf8'), '.onerx-root')
const extraCss = fs.readFileSync(path.join(repo, 'scripts/onerx/extra.css'), 'utf8')
fs.writeFileSync(
  path.join(out, 'app.css'),
  [scopedCss, darkCss(scopedCss), extraCss].filter(Boolean).join('\n') + '\n',
)
fs.rmSync(path.join(out, 'index.html'), { force: true })

// 3. 快照：模型源文件 + 工作台可预览的文档，供「查看源文件」「查阅依据」读取
fs.rmSync(snap, { recursive: true, force: true })
const modelFiles = walk(path.join(studio, 'models'), () => true)
for (const rel of modelFiles) {
  copy(rel, path.join(studio, 'models'), path.join(snap, 'model-studio/models'))
}
const docRoots = ['docs', 'domains', 'acceptance']
let docCount = 0
for (const dir of docRoots) {
  if (!fs.existsSync(path.join(src, dir))) continue
  for (const rel of walk(path.join(src, dir), (f) => f.endsWith('.md'))) {
    copy(path.join(dir, rel), src, snap)
    docCount++
  }
}
for (const name of ['README.md', 'CURRENT.md']) {
  if (fs.existsSync(path.join(src, name))) {
    copy(name, src, snap)
    docCount++
  }
}

const models = data.models.length
const edges = data.edges.length
const scenarios = Object.keys(data.scenarios).length
const mb = (bytes) => (bytes / 1024 / 1024).toFixed(2) + ' MB'
console.log(`OnerX 快照已生成 → public/onerx/`)
console.log(`  模型 ${models} · 关系 ${edges} · 场景 ${scenarios} · revision ${data.revision.slice(0, 12)}`)
console.log(`  源文件 ${modelFiles.length} 个 · 文档 ${docCount} 篇 · data.json ${mb(Buffer.byteLength(dataText))}`)
