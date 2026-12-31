# Product Whoami — Agent Instructions

> Personal portfolio website combining blog functionality with product showcase capabilities.
> Deployed at: https://i.zhangqingdong.cn

---

## Project Overview

**product_whoami** 是一个基于 Astro 的个人网站，包含以下核心功能：

| 模块 | 说明 |
|------|------|
| **Blog** | 技术文章、学习笔记、深度研究（MDX 格式） |
| **Projects** | 作品展示（China Neighbor、Modern Blog Template 等） |
| **Web3 专栏** | 区块链学习路线图（Bitcoin → Ethereum → DApp → DeFi → DAO） |
| **Human × AI 话题** | 人机协作话题页（信源策展 + 原创内容，`/topics/human-ai-collaboration`） |
| **OnerX 模型工作台** | workspace_a1 模型工作台的只读静态快照（`/onerx/`，见下方「OnerX 模型工作台」） |
| **Search** | 基于 Fuse.js 的全文搜索 |
| **i18n** | astro-i18next 多语言支持 |

**技术栈：** Astro 4 + React 18 + Tailwind CSS + TypeScript

---

## Tech Stack

| 类别 | 技术 |
|------|------|
| 框架 | Astro 4 (`^4.0.0`) |
| UI | React 18, Tailwind CSS 3.4 |
| 内容 | MDX + Astro Content Collections |
| 搜索 | Fuse.js 7 |
| 图表 | Mermaid 11 |
| 部署 | Cloudflare Pages |

---

## Project Structure

```
src/
├── components/          # Astro/React 组件
│   ├── web3/           # Web3 专栏专用组件
│   ├── islands/         # React islands（交互组件）
│   └── *.astro         # Astro 组件
├── content/
│   ├── blog/           # 博客文章（MDX）
│   ├── config.ts       # Content Collections schema
│   └── projects/       # 项目展示（MDX）
├── data/               # JSON 数据（web3-roadmap-data.json）
├── icons/              # SVG 图标
├── layouts/
│   ├── BaseLayout.astro    # HTML 壳
│   └── ThreeColumnLayout.astro  # 三栏布局（Nav + Main + Sidebar）
├── pages/
│   ├── api/            # API 路由
│   ├── blog/           # 博客列表/详情
│   ├── categories/     # 分类页
│   ├── projects/       # 项目展示
│   ├── topics/         # 话题栏目页（human-ai-collaboration）
│   ├── tags/           # 标签页
│   ├── web3/           # Web3 专栏
│   │   ├── index.astro         # 主页
│   │   ├── roadmap.astro       # 学习路线图
│   │   ├── report.astro        # 深度研究报告
│   │   ├── concept/[slug].astro  # 概念详情页
│   │   └── phase/[n].astro    # 阶段详情页
│   ├── about.astro
│   ├── index.astro
│   └── search.astro
├── styles/
│   └── global.css
├── types/
├── utils/              # 工具函数
│   ├── config.ts       # 站点配置
│   ├── web3Concepts.ts  # Web3 概念元数据
│   └── web3Roadmap.ts  # 路线图工具函数
└── main.tsx            # React 入口
```

---

## Key Conventions

### Content Collections Schema

**Blog 文章必需字段：**
```yaml
title: string
description: string
pubDate: date
tags: string[]
categories: string[]
subject?: string
location?: string
heroImage?: string
draft?: boolean (default: false)
featured?: boolean (default: false)
```

### Web3 学习路线图

路线图数据在 `src/data/web3-roadmap-data.json`，5 个阶段：

| Phase | 主题 | 状态 |
|-------|------|------|
| 1 | Bitcoin — 去中心化价值转移 | 4/4 完成 |
| 2 | Ethereum — 去中心化计算 | 4/4 完成 |
| 3 | DApp — 去中心化应用 | 4/4 |
| 4 | DeFi — 去中心化金融市场 | 4/4 完成 |
| 5 | DAO — 去中心化组织 | 4/4 |

---

## OnerX 模型工作台（/onerx/）

线上 `https://i.zhangqingdong.cn/onerx/` 是 `workspace_a1` 里 OnerX 模型工作台（本地 `127.0.0.1:4381`，`#view=3` 总体架构）的**只读静态快照**，入口在博客侧栏导航 OnerX。

**更新流程（模型有变动时）：**

1. 在 `~/Workspace/workspace_a1` 的本地工作台改完模型（自动写 `model-studio/models/*.json`）。
2. 在 product_whoami 运行 `pnpm sync:onerx`（**需要 Node 22+**，当前系统 `node` 22 即可；`workspace_a1` 不在默认路径时用 `ONERX_WORKSPACE=...` 或 `-- --src <dir>`）。
3. commit + push，Cloudflare Pages 部署后线上即更新。

**生成物与来源：**

| 路径 | 说明 |
|------|------|
| `scripts/onerx-sync.mjs` | 同步脚本：用 `model-studio/catalog.mjs` 生成与 `/api/data` 同构的 `data.json`，复制 `app.js`，把 `app.css` 作用域化 + 自动暗色 + `extra.css` 后写出，快照模型源 JSON（`snapshot/model-studio/models/`）和 `docs/`、`domains/`、`acceptance/` + `README.md` + `CURRENT.md` 文档 |
| `scripts/onerx/css.mjs` | CSS 作用域化（`.onerx-root` 前缀）与 `html.dark` 暗色自动推导（颜色亮度映射，只重写颜色声明） |
| `scripts/onerx/extra.css` | 博客配色对齐（主色 indigo-600 / slate）、`.app` 高度铺满、隐藏编辑入口的样式、暗色变量与渐变覆盖 |
| `src/pages/onerx.astro` | `/onerx/` 页面：用 `ThreeColumnLayout wide`（复用左侧 Navigation / 移动端 MobileNav，无右栏，主区满高）内嵌工作台；容器 `.onerx-root`；内联 fetch shim（`/api/data`、`/api/doc`、`/api/source` → 静态快照，写请求 403）与只读脚本（隐藏编辑按钮、拦中心节点/ER 属性点击）、版本 query |
| `src/layouts/ThreeColumnLayout.astro` | `wide` 属性（仅 OnerX 用；默认三栏行为不变） |
| `public/onerx/` | **生成物，不要手改**（`data.json`、`app.js`、`app.css`、`snapshot/`） |
| `public/_headers` | `/onerx/*` 覆盖长缓存为 `max-age=0, must-revalidate` |

样式一致性：OnerX 页面复用博客侧栏与页面底色，浅/暗色跟随博客 `html.dark`；`app.css` 是作用域化版本，不会污染博客其它页面。模型数据唯一来源是 workspace_a1；本仓库不存第二套模型。改只读交互/配色改 `scripts/onerx/extra.css` 或 `src/pages/onerx.astro`，改应用本身去 workspace_a1 的 `model-studio` 后 `npm run build`，再回来 `pnpm sync:onerx`。

---

## Skill Calling Strategy

This project has 47+ skills available. **Follow the decision flow below.**

### Decision Flow

| 场景 | Skill | 入口命令 |
|------|-------|----------|
| 了解代码架构 | `gstack:brainstorming` | `/brainstorm` |
| 实现功能 / 写代码 | `superpowers:writing-plans` | `/plan` |
| 调试 Bug / 根因分析 | `gstack:investigate` | `/investigate` |
| 代码审查 / PR review | `gstack:review` | `/review` |
| QA 测试 / 找 Bug | `gstack:qa` | `/qa <url>` |
| 部署上线 | `gstack:ship` | `/ship` |
| 每日 AI 新闻 | `morning-ai:morning-ai` | `/morning-ai` |
| 微信文章转 Markdown | `wechat-to-md` | 直接提供 URL |
| Wiki 知识库 | `wiki:wiki` | `/wiki` |

### Skill 调用三原则

1. **基础上下文放 AGENTS.md** — AI 主动使用 skill 的概率低，先在文档里写清楚规则
2. **Skill 要提供可直接调用的入口** — gstack 类 skill 本身就是入口，通过 `/skill-name` 直接调用
3. **显式告诉 AI 调哪个函数** — 禁止 AI 自己拼装脚本路径

### 高频 Skills 入口速查

| Skill | 调用方式 |
|-------|----------|
| `/investigate` | 四阶段调试流程 |
| `/review` | PR 审查 |
| `/qa <url>` | QA 测试并修复 |
| `/ship` | 部署和创建 PR |
| `/morning-ai` | 每日 AI 新闻 |
| wechat-to-md | `convert_article` MCP 工具 |

---

## Commit Guidelines

### 应该提交的内容

- 新功能 / 页面 / 组件
- 内容文章（MDX）
- 配置和工具函数
- 文档更新

### 不应该提交的内容

| 路径 | 原因 |
|------|------|
| `.claude/` | Claude Code 本地 memory |
| `public/data/search-data.json` | 构建产物 |
| `node_modules/` | 依赖 |
| `dist/` | 构建输出 |
| `*.local` | 本地文件 |
| `.DS_Store` | 系统文件 |

---

## Development

```bash
npm run dev      # 开发服务器
npm run build    # 构建生产版本
npm run preview # 预览构建结果
npm run type-check  # TypeScript 检查
npm run format      # Prettier 格式化
```

---

## Node.js / pnpm 守则(2026-10-04 追加)

- Node / pnpm 版本以 `.nvmrc` + `engines` + `packageManager` 声明为准,禁止擅自升级;装依赖一律 pnpm,禁止 `npm install` / `yarn add`。
- 迁移 SOP、幽灵依赖处理、磁盘卫生、公司项目例外:见 `~/Workspace/NODE-SPEC.md`。

---

## 其他语言包管理(2026-10-05 追加)

- Python 一律 uv:`.python-version` 精确钉版 + `pyproject.toml` + `uv.lock`;装依赖 `uv add`、运行 `uv run`,**禁止 pip install**(含全局与 `--break-system-packages`);全局 CLI 工具用 `uv tool install`。
- Go:GOCACHE / GOMODCACHE 已用 `go env -w` 全局重定向到 `~/Documents/repository/`,**不得改回**;依赖操作只用 `go get` / `go mod tidy`。
- 全语言缓存速查与磁盘清理优先级:见 `~/Workspace/PKG-SPEC.md`;ms-playwright / puppeteer 浏览器二进制**不得清理**。
