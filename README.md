# apsolut-seshat

The `.apsolut/` convention — a markdown vault for project ideas, plans, decisions, and audits.
Named for the Egyptian goddess of records, measurement, and architecture.

Works on weekend projects, scales to teams.

> **Name it after yourself.** `.apsolut` is only the default. If `.yourcompany`, `.yourname` or `.yourproject` is easier to remember, say so at setup, or ask Claude to rename the vault later. A short `README.md` inside the vault marks it, so it's found under any name. This README writes `.apsolut` throughout.

> Standalone — works on its own. Optional pairing: [apsolut-cortex](https://github.com/apsolut/apsolut-cortex) for Claude's cross-project memory. [apsolut-agents](https://github.com/apsolut/apsolut-agents) does the work; Seshat holds the notes.

## Get started

Install as a Claude Code plugin (two steps — add the repo as a marketplace, then install):

```bash
/plugin marketplace add apsolut/apsolut-seshat
/plugin install apsolut-seshat@apsolut-seshat
```

Then in any project:

```bash
/apsolut-seshat           # davinci, the default: 9 numbered folders
/apsolut-seshat bare      # 3 files at .apsolut/ root, no folders
/apsolut-seshat standard  # 7 folders, with ops, services and fires
/apsolut-seshat call the folder .mycompany
```

The vault comes with a command family — type `/apsolut` to see them all:

| Command | What it does |
|---------|-------------|
| `/apsolut-seshat` | Scaffold the vault (profiles above) |
| `/apsolut-next` | Pick up the next task: brief, branch, work it, and check it off (davinci) or move it through next → doing → done |
| `/apsolut-plan` | Show the active plan with per-task progress; offer to slice steps into tasks (bare→full) |
| `/apsolut-maintain` | Find and fix what is broken, outdated or finished. Also handles a change of direction |

Open `.apsolut/` as an Obsidian vault for graph view, templates, and search.

## Pick a profile

New vaults use **davinci** unless you name another profile. The bare→full track scales with the project: start small, add folders as content grows.
See [EXAMPLE.md](EXAMPLE.md) for what each profile looks like in use — lived-in trees with realistic entries, plus the capture→task flow end to end.

| Profile      | What you get                                                                                                                                  | When                                                              |
|--------------|-----------------------------------------------------------------------------------------------------------------------------------------------|-------------------------------------------------------------------|
| **davinci** *(default)* | 9 numbered folders: `01-ideas/` … `06-knowledge/`, `07-files/` + `08-screenshots/` for binaries, and `09-reports/` for dated measurements. No fires, no un-numbered drop zones | Any project, unless you want the bare→full layout — notebook/sketchbook mindset |
| **bare**     | 3 files at `.apsolut/` root: `TASKS.md`, `DECISIONS.md`, `FIRES.md` — no folders                                                              | Weekend project, < 10 entries total                                |
| **minimal**  | folders: `tasks/`, `decisions/`, `fires/`                                                                                                      | Promote from bare when any one file > ~10 entries                  |
| **standard** | + `notes/`, `docs/`, `services/`, `ops/`                                                                                          | Active projects that need ops, services and fires                                               |
| **full**     | + split `notes/` → `inbox/` + `explore/` + `plans/`; split `ops/` → `guides/` + `runbooks/` + `rules/`; add inbox subfolders                   | Team project with planning ceremonies + ongoing ops                |

**davinci is a parallel track**, not on the promotion path. It's the default: a flow-state notebook structure (ideas → plan → audits → decisions). Pick a bare→full profile instead when you want the operations-friendly layout. `04-library/` holds markdown excerpts; binaries get their own numbered folders — `07-files/` (PDFs, audio, exports) and `08-screenshots/` (images) — linked from anywhere. That's a deliberate divergence from bare→full's un-numbered `screenshots/`+`files/`: davinci keeps everything numbered so the vault reads as one ordered notebook. `03-audits/` is for periodic reviews and synthesis after changes. davinci has no `fires/` log.

Promote bare → minimal → standard → full as the project grows. Splitting is mechanical: take the one file, slice by frontmatter, write the slices into folders.

## Private or committed

Setup asks whether to commit the vault or keep it private.

- **Committed**: the vault is in git, with history and a backup. Everyone who can see the repo can read it.
- **Private**: `.apsolut/` is gitignored. Nothing is published, but there is **no history and no backup**.

In a public repo, private is the safer choice: notes about security, clients or incidents are easy to publish by accident.

## Folders (davinci)

| Folder | What goes here | Who reads it |
|--------|---------------|--------------|
| `01-ideas/` | Raw capture and exploration — options, open questions | You; CC only when a plan links to it |
| `02-plan/` | Committed plans — steps, criteria, "done when" | CC (the one `status: active` plan) |
| `03-audits/` | Reviews and synthesis after changes | You and CC, after a batch of work |
| `04-library/` | Excerpts, transcripts, snippets — markdown only | CC on demand |
| `05-decisions/` | Why we built it that way | CC on demand |
| `06-knowledge/` | Concepts, glossary, what you've learned | CC on demand |
| `07-files/` | PDFs, audio, exports — contents gitignored | CC reads the entry, then one file |
| `08-screenshots/` | Bug, UI and inspiration images — contents gitignored | CC reads the entry, then one image |
| `09-reports/` | Dated measurements, e.g. costs or performance | CC when a plan or decision cites one |

## Where files go (davinci)

One rule, no exceptions: **every entry is `NNN-name.md`, and everything else it needs is in `_files/NNN-name/`.**

```
09-reports/
├── _files/
│   └── 004-pricing/
│       ├── report.html
│       └── data.json
├── 003-page-speed.md
└── 004-pricing.md      # the answer, key numbers, source, link to the report
```

- Know the entry's name and you know where its files are. That works for you, any AI and any script.
- An AI reads 1 KB instead of a 100 KB report, and a PDF gets a description it can't give itself.
- The last numbered file is always the latest.
- Every entry starts with a one-line `summary:` and a `status:`, so you can search the vault without opening it.

Vaults set up before this rule keep working as they are.

## Keeping it true (davinci and the rest)

Old notes are harmless. Wrong ones aren't, because an AI believes them.

- **When work is finished**, `/apsolut-next` updates the notes it made wrong before calling it done.
- **When direction changes**, run `/apsolut-maintain we now sell to small shops`. It records the decision, marks the old one, finds everything built on it and asks what to do with each.
- **Now and then**, run `/apsolut-maintain`. A read-only script finds broken links, files without an entry, numbers used twice, notes about code that no longer exists, entries that rely on outdated ones, and old entries to archive.
- **The code wins.** If a note disagrees with it, Claude tells you.

What a script can't catch is a reason that quietly stopped being true. That's what `03-audits/` is for.

## Flow (davinci)

```
01-ideas → 02-plan → work through the steps → done
                  └→ 05-decisions (what got locked in)
03-audits (after changes) → 05-decisions + 06-knowledge
09-reports (what we measured) → cited by 02-plan + 05-decisions
```

An audit asks "is this still right?"; a report says "here is what we measured on this date".

The plan is the spec: CC works through its checkboxes, so there is no separate `tasks/` folder.

## Folders (standard)

| Folder | What goes here | Who reads it |
|--------|---------------|--------------|
| `notes/` | Capture pipeline — raw input, exploration, feature plans (slice by `stage:` frontmatter) | You |
| `tasks/` | Small, self-contained work for Claude Code | CC (one file per session) |
| `docs/` | Reference material — schemas, API, glossary, onboarding | CC on demand |
| `decisions/` | Why we built it that way | CC on demand |
| `ops/` | How-to + recovery + constraints (slice by `kind:` frontmatter) | CC before deploy/debug, on-call when broken, before touching user data |
| `services/` | External APIs — limits, costs, TOS | CC before adding API calls |
| `fires/` | What broke and why — see categories below | CC to avoid repeating mistakes |

## Flow (standard)

```
notes (raw → exploring → planned) → tasks → done
```

Plans live in `notes/` as `stage: planned`; they get their own `plans/` folder in the full profile (davinci: `02-plan/`). `tasks/` is the *output* of planning — self-contained specs sliced from a plan.

## Fire categories

For the bare→full profiles; davinci has no fires log. Log every incident, even near misses. Pick the category that fits:

| Category | What happened | Example |
|----------|--------------|---------|
| `outage` | App or feature stopped working | Auth provider down, DB pool exhausted |
| `data` | Wrong, lost, or leaked data | User saw another user's data, migration corrupted rows |
| `third-party` | External service broke your app | YouTube quota hit, Stripe webhook format changed |
| `cost-spike` | Unexpected bill | Infinite retry loop on Claude API, missing cache headers |
| `near-miss` | Caught before users noticed | Hardcoded dev key deployed, migration ran on prod |
| `performance` | Works but slow — users leave | Dashboard 12s with 500 records, N+1 query |
| `security` | Unauthorized access or exposure | API endpoint without auth, JWT secret in git |
| `deploy` | Release itself went wrong | Missing env var, migration out of order, rollback failed |

Near misses are the most valuable — free lessons without the damage.

## Change it together

The layout and rules are a starting point. You and Claude can change them: add or rename folders, edit templates, drop a rule that gets in the way. Claude should suggest changes when it sees a better way, and write down what you agree on in `AGENTS.md`, so the next session follows it.

Two things always need your OK: deleting anything, and putting private notes in git.

## Conventions

- Files use `001-descriptive-name.md` numbering (per folder; tasks are numbered across `next/`, `doing/` and `done/` together). The highest number is always the latest: new entries get the highest plus one, and numbers are never reused
- Each folder has `000-template.md` — read it before creating new entries
- davinci: entries are markdown, anything else goes in `_files/` (see above)
- bare→full: markdown only, except two drop zones, `screenshots/` and `files/`:
  - **Screenshots** — hot path. Drop bug/UI/debug screenshots. **Subfolders are fully encouraged** (`bugs/`, `inspiration/`, `playwright/`, `debug/2026-07/`, `client-foo/`, or anything you invent). Reference inline. Force-add keepers.
  - **Files** — cold storage. PDFs, audio, exports, design assets, etc. — **add any subfolders you want** on demand. Link to files so nothing gets bulk-loaded.
  - In a committed vault both folders are tracked and their contents gitignored. `git add -f` the keepers.
- This vault is for things you write on purpose; if you also use apsolut-cortex, that's where Claude's auto-learned memory lives
- **The vault is a garden, not an archive.** When a decision is reached, prune the alternatives it killed — and any decision it supersedes. The decision's "options considered" keeps the *why-not*. Claude proposes the deletions; you confirm. Before proposing one, it checks that git has the file's current content. If not (a private vault, or uncommitted changes), it suggests moving the file to `.apsolut/archive/` or tells you it can't be recovered. Reports are the exception: they record what was true on a date, so they aren't pruned. This keeps the live vault to what's true *now*
- Use `[[wiki-links]]` for all cross-references (Obsidian graph + CC compatible)
- Link tasks by file name only, `[[005-short-name]]`, because their folder changes as they move
- Use `tags:` with `#hashtags` for grouping related files across folders

## Obsidian setup

Open `.apsolut/` as a vault in Obsidian. Not the whole project — just this folder.

### What to do

- Add `.obsidian/` to your `.gitignore` (it's local preferences, not project data)
- Install **Templater** plugin — use `000-template.md` files as templates
- Install **Dataview** plugin — query frontmatter (e.g. "all bugs with status: new")
- Install **Kanban** plugin (optional) — visualize `tasks/` as a board (bare→full)

### Graph view

Graph view works automatically. It reads two things:

- `[[wiki-links]]` — every link becomes a connection in the graph
- `#tags` — every tag becomes a hub node with lines to all files using it

No config needed. Just use `[[brackets]]` in `from:` fields and body refs.

### What doesn't change

- CC reads raw markdown — it doesn't care about Obsidian
- `[[wiki-links]]` are just text to CC — it can still follow them by path
- The folder structure is the same
- The frontmatter is the same
- Nothing about context discipline changes

## Claude Code

**Golden rule: don't pollute context.**

`.apsolut/` and `.claude/` are separate systems with different jobs.
Claude Code's context window is expensive and finite — every token loaded
is a token not available for thinking. Respect the boundary.

### What goes where

| | `.claude/` | `.apsolut/` |
|---|---|---|
| **Purpose** | CC's runtime config | Your brain + pipeline |
| **Skills** | CC-triggered skills (SKILL.md convention) | N/A — `.claude/` owns all skills |
| **Commands** | Slash commands for CC | N/A |
| **Agents** | Subagent definitions (isolated context each) | N/A |
| **Everything else** | Does not belong here | Lives here |

### AGENTS.md and CLAUDE.md

The pointers live in `AGENTS.md` in the project root, so Codex and other tools find the vault too. `CLAUDE.md` is one line, `@AGENTS.md`, which loads it into Claude Code. If your project already has either file, setup shows you the lines to add and asks first. An existing `.claude/CLAUDE.md` is used as it is, with `@../AGENTS.md`.

### What CC reads per session

CC picks up **one file** — the active plan in `02-plan/` (davinci) or a task from `tasks/next/` (minimal and up) — and that's the entire briefing.
Everything else is pulled **on demand** only when that file references it. For davinci:

```
ALWAYS loaded:    AGENTS.md, via CLAUDE.md (< 60 lines, pointers only)
PER SESSION:      .apsolut/02-plan/001-whatever.md (the active plan)
ON DEMAND:        .apsolut/05-decisions/003-*.md (only if the plan links to it)
ON DEMAND:        .apsolut/06-knowledge/, 04-library/ (only the linked file)
ON DEMAND:        .apsolut/07-files/, 08-screenshots/, 09-reports/ (the entry; _files/ only if it points there)
ONLY IF LINKED:   .apsolut/01-ideas/ (raw thinking, not a spec)
```

### AGENTS.md stays lean

Don't dump architecture, style guides, or project history into it.
It loads into **every single session** — bloat here costs you everywhere.

What belongs in AGENTS.md:
```
# Pointers
- Plans: .apsolut/02-plan/ (current work is `status: active`)
- Decisions: .apsolut/05-decisions/
- Knowledge: .apsolut/06-knowledge/
- Files + screenshots: .apsolut/07-files/, .apsolut/08-screenshots/ (read the entry first)

# Commands
- npm run dev, npm test, npm run lint
- Linter handles code style — don't enforce style in prompts

# Don'ts
- Don't read .apsolut/01-ideas/ unless the active plan links to it
- Don't preload files — fetch only what the current task needs
- Don't sprinkle binaries across .apsolut/ markdown folders — they belong in _files/<entry>/
```

What does NOT belong in AGENTS.md:
- Architecture explanations (put in `06-knowledge/`; standard: `docs/`)
- Code style rules (put in ESLint/Prettier config)
- Full API documentation (put in `06-knowledge/`; standard: `docs/`)
- Decision history (put in `05-decisions/`; standard: `decisions/`)
- Onboarding guides (put in `06-knowledge/`; standard: `ops/` with `kind: howto`)

### Context budget per session

```
AGENTS.md           ~600 tokens (pointers and rules)
Plan or task file   ~300 tokens (self-contained spec)
Referenced files     ~500 tokens (1-2 files, on demand)
Source code          CC greps/globs as needed
─────────────────────────────────
Total overhead       ~1400 tokens — the rest is for thinking
```

If CC needs to chase more than 2 references to understand a plan or task,
it isn't self-contained enough. Rewrite it.

### Maintenance

Run `/apsolut-maintain` about once a month, or after a big piece of work. It reports first and changes nothing until you approve. The check needs Node; without it Claude does the same checks by searching.

After a batch of changes or a big refactor, write an audit in `03-audits/` (davinci).

## Working on this repo

```
commands/                    the /apsolut-next, -plan and -maintain commands
skills/apsolut-seshat/
├── SKILL.md                 how the vault gets set up
├── scripts/vault-check.mjs  the check behind /apsolut-maintain
└── references/
    ├── profiles.md          layout of each profile + which template goes where
    ├── agents-md.md         becomes the project's AGENTS.md
    └── templates/
        ├── davinci/         the default vault, exactly as users get it
        ├── bare/            the bare vault, exactly as users get it
        └── shared/          building blocks for minimal, standard and full
scripts/                     tests for this repo
```

`sh scripts/check.sh` checks that profiles, templates, variables and links agree. `node scripts/test-vault-check.mjs` breaks every rule of the vault check once and expects it to notice. CI runs both on every push. Neither is ever installed into projects.

## License

[MIT](LICENSE)
