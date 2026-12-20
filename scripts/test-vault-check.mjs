// Builds a throwaway vault, breaks every rule once, and expects vault-check to report exactly those.
import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const repo = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const check = path.join(repo, 'skills/apsolut-seshat/scripts/vault-check.mjs')
const root = fs.mkdtempSync(path.join(os.tmpdir(), 'seshat-'))
const run = (vault) => {
  const r = spawnSync(process.execPath, [check, vault, '--all'], { encoding: 'utf8' })
  assert.equal(r.stderr, '')
  return r
}
const today = new Date().toISOString().slice(0, 10)
const OLD = new Date(Date.now() - 200 * 86400000)
const put = (file, front = {}, body = '', old = false) => {
  const p = path.join(root, file)
  fs.mkdirSync(path.dirname(p), { recursive: true })
  const f = { summary: 'x', status: 'active', date: today, ...front }
  fs.writeFileSync(p, file.endsWith('.md') ? `---\n${Object.entries(f).filter(([, v]) => v !== null).map(([k, v]) => `${k}: ${v}`).join('\n')}\n---\n# t\n${body}\n` : body)
  if (old) fs.utimesSync(p, OLD, OLD)
}
try {
  // 1. the vault users get is clean, and so is a correct one
  const V = path.join(root, '.apsolut')
  fs.cpSync(path.join(repo, 'skills/apsolut-seshat/references/templates/davinci'), V, { recursive: true })
  assert.equal(run(V).status, 0, 'fresh vault')
  put('src/app.ts', {}, 'code')
  put('.apsolut/02-plan/001-good.md', {}, 'See [[05-decisions/001-choice]], [[001-choice]], [[05-decisions/001]], [data](_files/001-good/a%20b.json) and [web](https://x.y).\nCreates `src/new.ts`. Not a link: `[[nope]]`\n```\n[[also-nope]]\n```')
  put('.apsolut/02-plan/_files/001-good/a b.json', {}, '{}')
  put('.apsolut/05-decisions/001-choice.md', { status: 'locked', supersedes: '"[[archive/05-decisions/002-before]]"' }, 'Code in `src/app.ts:12`, run `npm/x.js`')
  put('.apsolut/archive/05-decisions/002-before.md', { status: 'superseded' })
  let r = run(V)
  assert.equal(r.status, 0, `correct vault:\n${r.stdout}`)
  assert.match(r.stdout, /Cleanup candidates: 0/)

  // 2. one violation per rule
  put('.apsolut/02-plan/_files/009-lost/a.txt', {}, 'x')
  put('.apsolut/02-plan/_files/loose.txt', {}, 'x')
  put('.apsolut/07-files/spec.pdf', {}, 'x')
  put('.apsolut/02-plan/001-twin.md')
  put('.apsolut/05-decisions/002-reused.md') // 002 is taken by the archived entry
  put('.apsolut/02-plan/Bad Name.md')
  put('.apsolut/06-knowledge/001-bare.md', { summary: null, status: null })
  put('.apsolut/06-knowledge/002-links.md', {}, '[[05-decisions/099-gone]] and [x](_files/nothing.pdf) and [[06-knowledge/003-old]]')
  put('.apsolut/06-knowledge/003-old.md', { status: 'outdated' })
  put('.apsolut/06-knowledge/004-code.md', {}, 'Login is in `src/login.ts`')
  put('.apsolut/06-knowledge/005-unchecked.md', { date: '2020-01-01' })
  put('.apsolut/01-ideas/001-stale.md', { status: 'exploring' }, '', true)
  put('.apsolut/01-ideas/002-dropped.md', { status: 'dropped' })
  put('.apsolut/02-plan/003-finished.md', { status: 'done' }, '', true)
  put('.apsolut/08-screenshots/_files/000-unsorted/x.png', {}, 'x', true)
  r = run(V)
  assert.equal(r.status, 1)
  const expected = [
    'Files without an entry (no .md with the same name) (1)', '02-plan/_files/009-lost/',
    'Loose file in _files/ (belongs in a folder named after its entry) (1)',
    'File without an entry (move it to _files/<entry>/ and describe it in <entry>.md) (1)', '07-files/spec.pdf',
    'Number used twice (2)', '02-plan/001: ', '05-decisions/002: ',
    'Name is not 001-short-name (1)',
    'Missing summary: or status: (1)', '06-knowledge/001-bare.md (summary, status)',
    'Broken link (2)', '→ 05-decisions/099-gone', '→ _files/nothing.pdf',
    'Relies on an outdated or archived entry (1)', '06-knowledge/002-links.md → 06-knowledge/003-old.md',
    'Mentions a file that no longer exists (1)', '→ src/login.ts',
    'Outdated: archive (1)', 'Dropped idea: archive (1)', 'Idea untouched for 90 days: still interested? (1)',
    'Plan finished over 30 days ago: archive (1)', 'Not checked for 6 months: still true? (1)',
    'Unsorted files older than 30 days (1)',
  ]
  for (const e of expected) assert.ok(r.stdout.includes(e), `missing: ${e}\n${r.stdout}`)
  assert.match(r.stdout, /Problems: 11\n/)
  assert.match(r.stdout, /Cleanup candidates: 6\n/)

  // 3. an older vault isn't held to the newer rules, and raw material isn't an entry
  put('old/.apsolut/02-plan/001-a.md', { summary: null })
  put('old/.apsolut/03-audits/003-a.md', { summary: null })
  put('old/.apsolut/03-audits/003-b.html', {}, 'x')
  put('old/.apsolut/03-audits/README.md', { summary: null })
  put('old/.apsolut/11-reports/2026-12-16-a.html', {}, 'x')
  put('old/.apsolut/11-reports/2026-12-17-b.html', {}, 'x')
  put('old/.apsolut/07-files/some-repo/docs/README.md', { summary: null }, '[[gone]]')
  r = run(path.join(root, 'old', '.apsolut'))
  assert.match(r.stdout, /Older layout/)
  assert.match(r.stdout, /Number used twice \(1\)/)
  assert.match(r.stdout, /Problems: 1\n/)

  // 4. task numbers are shared across next/doing/done, and other profiles need no summary
  const T = path.join(root, 'std', '.apsolut')
  put('std/.apsolut/tasks/next/001-a.md', { summary: null })
  put('std/.apsolut/tasks/done/001-b.md', { summary: null })
  r = run(T)
  assert.match(r.stdout, /Number used twice \(1\)/)
  assert.match(r.stdout, /Problems: 1\n/)
  // 5. a renamed vault is found, other dot folders aren't mistaken for one, and two are reported
  const N = path.join(root, 'named')
  put('named/.mealdrop/02-plan/001-a.md')
  put('named/.claude/settings.json', {}, '{}')
  put('named/.other-tool/TASKS.md')
  const bare = () => spawnSync(process.execPath, [check], { cwd: N, encoding: 'utf8' })
  assert.match(bare().stdout, /1 entries in .*\/\.mealdrop\n/)
  put('named/.second/tasks/next/001-a.md')
  assert.equal(bare().status, 2)
  assert.match(bare().stderr, /\.mealdrop, \.second/)
  // 6. the README tag settles it, whatever else is there
  put('named/.mealdrop/README.md', {}, '')
  fs.writeFileSync(path.join(N, '.mealdrop/README.md'), fs.readFileSync(path.join(repo, 'skills/apsolut-seshat/references/templates/davinci/README.md')))
  put('named/.mentions/README.md', {}, 'Made with [apsolut-seshat](https://github.com/apsolut/apsolut-seshat).')
  for (let i = 0; i < 40; i++) put(`named/.tool-${i}/tasks/next/001-a.md`)
  assert.match(bare().stdout, /1 entries in .*\/\.mealdrop\n/)
  for (const t of ['davinci', 'bare', 'shared']) assert.match(fs.readFileSync(path.join(repo, `skills/apsolut-seshat/references/templates/${t}/README.md`), 'utf8'), /^<!-- apsolut-seshat: /)
  // 7. a vault straight from the templates is clean
  fs.cpSync(path.join(repo, 'skills/apsolut-seshat/references/templates/davinci'), path.join(root, 'fresh/.apsolut'), { recursive: true })
  assert.ok(fs.existsSync(path.join(root, 'fresh/.apsolut/02-plan/_files/.gitkeep')))
  const fresh = spawnSync(process.execPath, [check, path.join(root, 'fresh/.apsolut')], { encoding: 'utf8' })
  assert.match(fresh.stdout, /Problems: 0/)
  console.log('OK: vault-check reports every rule, and nothing on a correct vault')
} finally {
  fs.rmSync(root, { recursive: true, force: true })
}
