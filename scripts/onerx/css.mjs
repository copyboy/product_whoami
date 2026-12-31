// 把 workspace_a1 里 model-studio 的 app.css 变成博客可内嵌的版本：
// 1) 所有选择器作用域到 .onerx-root（原样式有 body / button / :root 等全局选择器）
// 2) 自动推导一套 html.dark 暗色覆盖（只重写颜色声明，用亮度映射）
// 依赖：app.css 无 @keyframes / 无注释内嵌字符串等复杂结构（构建产物，已人工核对）

function skipString(text, i) {
  const quote = text[i]
  i++
  while (i < text.length) {
    if (text[i] === '\\') {
      i += 2
      continue
    }
    if (text[i] === quote) return i + 1
    i++
  }
  return i
}

export function splitTopLevel(text, separator) {
  const parts = []
  let depth = 0
  let current = ''
  let i = 0
  while (i < text.length) {
    const ch = text[i]
    if (ch === '"' || ch === "'") {
      const end = skipString(text, i)
      current += text.slice(i, end)
      i = end
      continue
    }
    if (ch === '(' || ch === '[') depth++
    else if (ch === ')' || ch === ']') depth--
    if (ch === separator && depth === 0) {
      parts.push(current)
      current = ''
    } else current += ch
    i++
  }
  parts.push(current)
  return parts
}

// 遍历 CSS 规则；handler(selector, body) 返回该规则的新文本（'' 表示丢弃）
export function walkRules(css, handler) {
  let i = 0
  const n = css.length

  function skipWs() {
    while (i < n && /\s/.test(css[i])) i++
  }
  function readBlockRaw() {
    // 位于 '{' 之后，返回内部原文并吃掉配对的 '}'
    const start = i
    let depth = 1
    while (i < n) {
      const ch = css[i]
      if (ch === '"' || ch === "'") {
        i = skipString(css, i)
        continue
      }
      if (ch === '/' && css[i + 1] === '*') {
        const end = css.indexOf('*/', i + 2)
        i = end < 0 ? n : end + 2
        continue
      }
      if (ch === '{') depth++
      else if (ch === '}') {
        depth--
        if (depth === 0) break
      }
      i++
    }
    const inner = css.slice(start, i)
    i++ // 吃掉 '}'
    return inner
  }

  function parseList() {
    let out = ''
    while (i < n) {
      skipWs()
      if (i >= n) break
      if (css[i] === '}') {
        i++
        break
      }
      const start = i
      let depth = 0
      while (i < n) {
        const ch = css[i]
        if (ch === '"' || ch === "'") {
          i = skipString(css, i)
          continue
        }
        if (ch === '/' && css[i + 1] === '*') {
          const end = css.indexOf('*/', i + 2)
          i = end < 0 ? n : end + 2
          continue
        }
        if (ch === '(' || ch === '[') depth++
        else if (ch === ')' || ch === ']') depth--
        else if (depth === 0 && (ch === '{' || ch === '}')) break
        i++
      }
      const prelude = css.slice(start, i).trim()
      if (i >= n) break
      if (css[i] === '}') {
        i++
        break
      }
      i++ // 吃掉 '{'
      if (prelude.startsWith('@')) {
        if (/^@(?:media|container|supports)\b/.test(prelude)) {
          out += prelude + '{' + parseList() + '}'
        } else {
          out += prelude + '{' + readBlockRaw() + '}'
        }
      } else {
        const body = readBlockRaw()
        out += handler(prelude, body)
      }
    }
    return out
  }

  return parseList()
}

export function scopeCss(css, scope) {
  return walkRules(css, (selector, body) => {
    const scoped = splitTopLevel(selector, ',')
      .map((part) => {
        const s = part.trim()
        if (!s) return s
        if (s === ':root' || s === 'body' || s === 'html') return scope
        if (s === '*') return scope + ' *'
        return scope + ' ' + s
      })
      .join(',')
    return scoped + '{' + body + '}'
  })
}

// ---------- 颜色工具 ----------
function rgbToHsl(r, g, b) {
  r /= 255
  g /= 255
  b /= 255
  const max = Math.max(r, g, b)
  const min = Math.min(r, g, b)
  let h = 0
  let s = 0
  const l = (max + min) / 2
  if (max !== min) {
    const d = max - min
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min)
    if (max === r) h = (g - b) / d + (g < b ? 6 : 0)
    else if (max === g) h = (b - r) / d + 2
    else h = (r - g) / d + 4
    h *= 60
  }
  return [h, s, l]
}

function hslToRgb(h, s, l) {
  h = ((h % 360) + 360) % 360
  const c = (1 - Math.abs(2 * l - 1)) * s
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1))
  const m = l - c / 2
  let r = 0
  let g = 0
  let b = 0
  if (h < 60) [r, g, b] = [c, x, 0]
  else if (h < 120) [r, g, b] = [x, c, 0]
  else if (h < 180) [r, g, b] = [0, c, x]
  else if (h < 240) [r, g, b] = [0, x, c]
  else if (h < 300) [r, g, b] = [x, 0, c]
  else [r, g, b] = [c, 0, x]
  return [(r + m) * 255, (g + m) * 255, (b + m) * 255]
}

function toHex(r, g, b, a) {
  const byte = (v) => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, '0')
  return '#' + byte(r) + byte(g) + byte(b) + (a < 1 ? byte(a * 255) : '')
}

function adjust(r, g, b, role) {
  let [h, s, l] = rgbToHsl(r, g, b)
  if (role === 'text') {
    if (l >= 0.6) return null
    const nl = Math.min(0.86, 0.62 + (0.6 - l) * 0.55)
    if (s < 0.08) {
      h = 215
      s = 0.18
    } else s = Math.min(s, 0.65)
    return [h, s, nl]
  }
  // surface（背景 / 边框）
  if (l <= 0.84) return null
  const nl = 0.09 + (1 - l) * 0.16
  if (s < 0.12) {
    h = 218
    s = 0.28
  } else s = Math.min(s, 0.55)
  return [h, s, nl]
}

function mapColor(r, g, b, a, role) {
  const adjusted = adjust(r, g, b, role)
  if (!adjusted) return null
  const [r2, g2, b2] = hslToRgb(adjusted[0], adjusted[1], adjusted[2])
  return toHex(r2, g2, b2, a)
}

const HEX = /#(?:[0-9a-fA-F]{8}|[0-9a-fA-F]{6}|[0-9a-fA-F]{4}|[0-9a-fA-F]{3})\b/g
const RGB = /rgba?\(\s*([\d.]+)\s*[,\s]\s*([\d.]+)\s*[,\s]\s*([\d.]+)\s*(?:[,/]\s*([\d.]+%?))?\s*\)/g

function mapColors(value, role) {
  let changed = false
  const next = value
    .replace(HEX, (match) => {
      const raw = match.slice(1)
      let r
      let g
      let b
      let a = 1
      if (raw.length === 3 || raw.length === 4) {
        r = parseInt(raw[0] + raw[0], 16)
        g = parseInt(raw[1] + raw[1], 16)
        b = parseInt(raw[2] + raw[2], 16)
        if (raw.length === 4) a = parseInt(raw[3] + raw[3], 16) / 255
      } else {
        r = parseInt(raw.slice(0, 2), 16)
        g = parseInt(raw.slice(2, 4), 16)
        b = parseInt(raw.slice(4, 6), 16)
        if (raw.length === 8) a = parseInt(raw.slice(6, 8), 16) / 255
      }
      const mapped = mapColor(r, g, b, a, role)
      if (!mapped) return match
      changed = true
      return mapped
    })
    .replace(RGB, (match, r, g, b, alpha) => {
      let a = 1
      if (alpha !== undefined) a = alpha.endsWith('%') ? parseFloat(alpha) / 100 : parseFloat(alpha)
      const mapped = mapColor(Number(r), Number(g), Number(b), a, role)
      if (!mapped) return match
      changed = true
      return mapped
    })
  return { text: next, changed }
}

const TEXT_PROPS = /^(?:color|fill|stroke)$/
const SURFACE_PROPS =
  /^(?:background|background-color|background-image|border|border-color|border-(?:top|right|bottom|left)(?:-color)?|outline|outline-color|column-rule)$/

// 生成暗色覆盖：只保留真正变色的声明；规则里没有变色声明就整体丢弃
export function darkCss(scopedCss) {
  return walkRules(scopedCss, (selector, body) => {
    const kept = []
    for (const decl of splitTopLevel(body, ';')) {
      const idx = decl.indexOf(':')
      if (idx < 0) continue
      const prop = decl.slice(0, idx).trim()
      if (prop.startsWith('--')) continue
      let role = null
      if (TEXT_PROPS.test(prop)) role = 'text'
      else if (SURFACE_PROPS.test(prop)) role = 'surface'
      if (!role) continue
      const value = decl.slice(idx + 1)
      const { text, changed } = mapColors(value, role)
      if (changed) kept.push(prop + ':' + text.trim())
    }
    if (!kept.length) return ''
    const dark = splitTopLevel(selector, ',')
      .map((part) => 'html.dark ' + part.trim())
      .join(',')
    return dark + '{' + kept.join(';') + '}'
  })
}
