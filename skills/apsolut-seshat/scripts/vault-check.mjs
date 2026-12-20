#!/usr/bin/env node
// Read-only check of an .apsolut/ vault (or whatever the project named it). Never changes a file.
// usage: node vault-check.mjs [vault folder, found by itself if left out] [--all]
// exit 0 = no problems (there may still be cleanup candidates), 1 = problems, 2 = no vault
import fs from 'node:fs'
import path from 'node:path'

const args = process.argv.slice(2)
const showAll = args.includes('--all')
const isVault = (d) => {
  const has = (f) => fs.existsSync(path.join(d, f))
  return has('tasks/next') || (has('TASKS.md') && has('DECISIONS.md')) || fs.readdirSync(d).some((f) => /^\d{2}-(ideas|plan)$/.test(f))
}
const tagged = (d) => {
  const f = path.join(d, 'README.md')
  return fs.existsSync(f) && /^\uFEFF?<!-- apsolut-seshat:/.test(fs.readFileSync(f, 'utf8'))
}
const findVault = () => {
  const dots = fs.readdirSync('.', { withFileTypes: true }).filter((e) => e.isDirectory() && /^\.[^.]/.test(e.name))
  let found = dots.filter((e) => tagged(e.name))
  // vaults from before the README: the default name, then anything that looks like one
  if (!found.length && fs.existsSync('.apsolut')) return '.apsolut'
  if (!found.length) found = dots.filter((e) => isVault(e.name))
  if (found.length > 1) {
    console.error(`More than one possible vault, name one: ${found.map((e) => e.name).join(', ')}`)
    process.exit(2)
  }
  return found[0]?.name ?? '.apsolut'
}
const vault = path.resolve(args.find((a) => !a.startsWith('--')) ?? findVault())
if (!fs.existsSync(vault)) {
  console.error(`No vault at ${vault}`)
  process.exit(2)
}
const project = path.dirname(vault)
const DAY = 86400000
const slash = (p) => p.split(path.sep).join('/')
const rel = (p) => slash(path.relative(vault, p))
const list = (d) => (fs.existsSync(d) ? fs.readdirSync(d, { withFileTypes: true }) : [])

// ---- collect
// folders inside files/ and screenshots/ hold raw material, not entries
const raw = (r) => /^(\d+-)?(files|screenshots)\/.+\//.test(r)
const entries = [] // { file, rel, dir, name, front, body, archived }
const known = new Map() // file name without extension -> paths, for [[name]] links
const extras = [] // `_files` folders
const others = [] // numbered files that are not .md
;(function walk(dir) {
  for (const e of list(dir)) {
    const p = path.join(dir, e.name)
    if (e.isDirectory()) {
      if (e.name === '_files') extras.push(p)
      else if (e.name !== '.obsidian') walk(p)
      continue
    }
    const base = e.name.replace(/\.(md|html)$/i, '')
    known.set(base, [...(known.get(base) ?? []), p])
    if (e.name.startsWith('000-') || rel(p) === 'README.md' || raw(rel(p))) continue
    if (!/\.md$/i.test(e.name)) {
      others.push(rel(p))
      continue
    }
    const text = fs.readFileSync(p, 'utf8').replace(/\r\n/g, '\n')
    const m = text.match(/^---\n([\s\S]*?)\n---(?:\n|$)/)
    const front = {}
    for (const line of (m?.[1] ?? '').split('\n')) {
      const kv = line.match(/^([\w-]+):\s*(.*)$/)
      if (kv) front[kv[1]] = kv[2].replace(/\s+#.*$/, '').replace(/^["'](.*)["']$/, '$1').trim()
    }
    const r = rel(p)
    entries.push({ file: p, rel: r, dir, name: base, front, head: m?.[1] ?? '', body: m ? text.slice(m[0].length) : text, archived: /(^|\/)archive\//.test(r) })
  }
})(vault)

const live = entries.filter((e) => !e.archived)
const top = (e) => e.rel.split('/')[0]
const kind = (e) => top(e).replace(/^\d+-/, '')
const numbered = /^\d{2}-/
const isDavinci = list(vault).some((e) => e.isDirectory() && /^\d{2}-(ideas|plan)$/.test(e.name))
// older davinci vaults have neither summaries nor _files; don't hold them to rules they never had
const modern = isDavinci && (extras.length > 0 || live.some((e) => e.front.summary))
const outdated = (e) => /^(outdated|superseded)/.test(e.front.status ?? '')

const problems = {}
const cleanup = {}
const add = (group, title, line) => (group[title] ??= new Set()).add(line)

// ---- files and entries belong together
for (const dir of extras) {
  if (/(^|\/)archive\//.test(rel(dir) + '/')) continue
  for (const e of list(dir)) {
    if (e.name === '.gitkeep') continue
    const p = path.join(dir, e.name)
    if (e.name === '000-unsorted') {
      for (const u of list(p)) {
        const days = Math.floor((Date.now() - fs.statSync(path.join(p, u.name)).mtimeMs) / DAY)
        if (days > 30) add(cleanup, 'Unsorted files older than 30 days', `${rel(p)}/${u.name} (${days} days)`)
      }
    } else if (!e.isDirectory()) add(problems, 'Loose file in _files/ (belongs in a folder named after its entry)', rel(p))
    else if (!fs.existsSync(path.join(path.dirname(dir), `${e.name}.md`))) add(problems, 'Files without an entry (no .md with the same name)', `${rel(p)}/`)
  }
}

// ---- names and numbers
const numbers = new Map()
for (const e of entries) {
  // dated names and README/ROADMAP-style files are deliberate
  if (/^\d{4}-\d{2}-\d{2}/.test(e.name) || /^[A-Z][A-Z_-]+$/.test(e.name)) continue
  if (!/^\d{3,}-[a-z0-9]+(-[a-z0-9]+)*$/.test(e.name)) {
    if (!e.archived && e.rel.includes('/')) add(problems, 'Name is not 001-short-name', e.rel)
    continue
  }
  // tasks share one sequence across next/doing/done; archived entries keep their number
  const parts = e.rel.replace(/(^|\/)archive\//, '$1').split('/')
  const folder = parts[0] === 'tasks' ? 'tasks' : isDavinci ? parts[0] : parts.slice(0, -1).join('/')
  const key = `${folder}/${e.name.match(/^\d+/)[0]}`
  numbers.set(key, [...(numbers.get(key) ?? []), e.rel])
}
for (const r of others) {
  const [, folder, num] = r.match(/^(\d{2}-[^/]+)\/(\d{3,})-[^/]+$/) ?? []
  if (!num || !isDavinci || /\/\d{4}-\d{2}-\d{2}/.test(r)) continue
  const key = `${folder}/${num}`
  const same = (f) => f.replace(/\.[^.]+$/, '') === r.replace(/\.[^.]+$/, '')
  if (!(numbers.get(key) ?? []).some(same)) numbers.set(key, [...(numbers.get(key) ?? []), r])
}
if (modern) for (const r of others) if (/^\d{2}-[^/]+\/[^/]+$/.test(r)) add(problems, 'File without an entry (move it to _files/<entry>/ and describe it in <entry>.md)', r)
for (const [key, files] of numbers) if (files.length > 1) add(problems, 'Number used twice', `${key}: ${files.join(', ')}`)

// ---- required fields (davinci only)
if (modern) {
  for (const e of live) {
    if (!numbered.test(top(e))) continue
    const missing = ['summary', 'status'].filter((k) => !e.front[k])
    if (missing.length) add(problems, 'Missing summary: or status:', `${e.rel} (${missing.join(', ')})`)
  }
}

// ---- links
const find = (target, from) => {
  const clean = target.replace(/\\?\|.*$/, '').replace(/#.*$/, '').trim()
  if (!clean) return 'skip'
  for (const base of [vault, path.dirname(from)]) {
    for (const ext of ['', '.md', '.html']) {
      const p = path.join(base, clean + ext)
      if (fs.existsSync(p)) return p
    }
    // [[02-plan/004]] = the entry with that number
    if (/(^|\/)\d{3,}$/.test(clean)) {
      const hit = list(path.join(base, path.dirname(clean))).find((f) => f.name.startsWith(`${path.basename(clean)}-`) && !f.isDirectory())
      if (hit) return path.join(base, path.dirname(clean), hit.name)
    }
  }
  return clean.includes('/') ? null : known.get(clean.replace(/\.(md|html)$/i, ''))?.[0] ?? null
}
const byFile = new Map(entries.map((e) => [e.file, e]))
for (const e of live) {
  const body = e.body.replace(/<!--[\s\S]*?-->/g, '').replace(/^(```|~~~)[\s\S]*?^\1.*$/gm, '')
  const prose = body.replace(/`[^`\n]*`/g, '')
  // naming what you replace, or what replaced you, is not relying on it
  const head = e.head.replace(/^(supersedes|replaces|replaced-by|status):.*$/gm, '')
  const seen = (target, p) => {
    if (p === 'skip') return
    if (!p) return add(problems, 'Broken link', `${e.rel} → ${target}`)
    const t = byFile.get(p)
    if (t && t !== e && !outdated(e) && (outdated(t) || t.archived)) add(problems, 'Relies on an outdated or archived entry', `${e.rel} → ${t.rel}`)
  }
  for (const [, t] of `${head}\n${prose}`.matchAll(/\[\[([^\]\n]+)\]\]/g)) seen(t, find(t, e.file))
  for (const [, t] of prose.matchAll(/\]\((<[^>\n]+>|[^)\s]+)\)/g)) {
    let url = t.replace(/^<|>$/g, '')
    if (/^([a-z][a-z0-9+.-]*:|#|\/\/)/i.test(url)) continue
    try { url = decodeURIComponent(url) } catch {}
    url = url.replace(/[#?].*$/, '')
    if (url) seen(url, [path.dirname(e.file), vault, project].map((b) => path.join(b, url)).find((p) => fs.existsSync(p)) ?? null)
  }
  // ---- code the note describes is gone. Only where entries claim to be true now:
  // plans name files that don't exist yet, and reports and audits describe a past date
  if (!outdated(e) && ['decisions', 'knowledge', 'docs', 'services', 'ops', 'guides', 'runbooks', 'rules'].includes(kind(e))) {
    for (const [, c] of body.matchAll(/`([^`\n]+)`/g)) {
      const code = c.replace(/:\d+(-\d+)?$/, '')
      if (!/^(?!\.{0,2}\/|~|@|https?:)[\w.@()[\]-]+(\/[\w.@()[\]-]+)+\.[a-z][a-z0-9]{0,4}$/i.test(code)) continue
      const first = code.split('/')[0]
      if (!fs.existsSync(path.join(project, first))) continue // not a path in this project
      if (!fs.existsSync(path.join(project, code))) add(problems, 'Mentions a file that no longer exists', `${e.rel} → ${code}`)
    }
  }
}

// ---- cleanup candidates
const age = (e, ...keys) => {
  const d = keys.map((k) => e.front[k]).find((v) => /^\d{4}-\d{2}-\d{2}/.test(v ?? ''))
  return Math.floor((Date.now() - (d ? Date.parse(d.slice(0, 10)) : fs.statSync(e.file).mtimeMs)) / DAY)
}
const touched = (e) => Math.floor((Date.now() - fs.statSync(e.file).mtimeMs) / DAY)
for (const e of live) {
  const s = e.front.status ?? ''
  if (outdated(e)) add(cleanup, 'Outdated: archive', e.rel)
  else if (kind(e) === 'ideas' && s === 'dropped') add(cleanup, 'Dropped idea: archive', e.rel)
  else if (kind(e) === 'ideas' && !/^promoted/.test(s) && touched(e) > 90) add(cleanup, 'Idea untouched for 90 days: still interested?', `${e.rel} (${touched(e)} days)`)
  else if (['plan', 'plans'].includes(kind(e)) && /^(done|abandoned)/.test(s) && touched(e) > 30 && !/\/done\//i.test(e.rel)) add(cleanup, 'Plan finished over 30 days ago: archive', e.rel)
  else if (kind(e) === 'knowledge' && age(e, 'last-checked', 'date') > 180) add(cleanup, 'Not checked for 6 months: still true?', `${e.rel} (${age(e, 'last-checked', 'date')} days)`)
}

// ---- report
const print = (title, group) => {
  const n = Object.values(group).reduce((a, s) => a + s.size, 0)
  console.log(`\n${title}: ${n}`)
  for (const [t, set] of Object.entries(group)) {
    console.log(`\n  ${t} (${set.size})`)
    const lines = [...set]
    for (const l of showAll ? lines : lines.slice(0, 10)) console.log(`    ${l}`)
    if (!showAll && lines.length > 10) console.log(`    … ${lines.length - 10} more, use --all`)
  }
  return n
}
console.log(`${entries.length} entries in ${slash(vault)}`)
if (isDavinci && !modern && live.length) console.log('Older layout: no summaries or _files/ folders yet, so those rules are skipped.')
const n = print('Problems', problems)
print('Cleanup candidates', cleanup)
process.exit(n ? 1 : 0)
