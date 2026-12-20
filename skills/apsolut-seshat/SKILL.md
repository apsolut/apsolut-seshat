---
name: apsolut-seshat
description: Scaffold the .apsolut/ vault into the current project. Uses the davinci profile unless another is named (bare/minimal/standard/full), creates the files + folders + AGENTS.md/CLAUDE.md + binary drop zones. Asks whether the vault is committed or private. Idempotent — audits and reports gaps if .apsolut/ already exists.
argument-hint: [davinci|bare|minimal|standard|full]
---

# apsolut-seshat

> Part of [apsolut-seshat](https://github.com/apsolut/apsolut-seshat). Source of truth lives in that repo.

Scaffold the `.apsolut/` vault for any project, sized by profile.

## Trigger

User invokes `/apsolut-seshat` (davinci), optionally with another profile: `/apsolut-seshat bare`, `minimal`, `standard`, `full`.

## Profiles

| Profile      | What you get                                                                                                                                                       | Use when                                                  |
|--------------|--------------------------------------------------------------------------------------------------------------------------------------------------------------------|-----------------------------------------------------------|
| **davinci** *(default)* | 9 numbered folders: `01-ideas/` … `06-knowledge/`, `07-files/` + `08-screenshots/` for binaries, and `09-reports/` for dated measurements. No fires. No un-numbered drop zones | Any project, unless you want the bare→full layout (notebook/sketchbook mindset) |
| **bare**     | 3 files at `.apsolut/` root: `TASKS.md`, `DECISIONS.md`, `FIRES.md` — no folders                                                                                    | Weekend project, < 10 entries total                       |
| **minimal**  | folders: `tasks/`, `decisions/`, `fires/`                                                                                                                            | Promote from bare when any one file > ~10 entries         |
| **standard** | minimal + `notes/`, `docs/`, `services/`, `ops/`                                                                                                       | Active projects that need ops, services and fires                                      |
| **full**     | standard + split `notes/` → `inbox/`+`explore/`+`plans/`, split `ops/` → `guides/`+`runbooks/`+`rules/`, inbox subfolders (bookmarks, bugs, feedback, ideas, meetings, voice) | Team project with planning ceremonies + ongoing ops       |

davinci is a parallel track, not on the bare→full promotion path. It has no `fires/`, and instead of the shared un-numbered `screenshots/`+`files/` zones it keeps binaries in its own numbered folders — `07-files/` (cold) and `08-screenshots/` (hot) — so the vault stays an all-numbered notebook. `01-ideas/` for raw+exploration, `02-plan/` for committed specs, `03-audits/` for reviews/synthesis after changes, `09-reports/` for dated measurements.

See `references/profiles.md` for the canonical manifest.

## Instructions

Execute steps in order. Read templates from `references/` in this skill directory.

### Step 1 — Detect state

Check at project root:
- `.apsolut/` directory, **or a vault under another name**: the folder `AGENTS.md` points to, a dot folder whose `README.md` starts with `<!-- apsolut-seshat:`, or (older vaults) one that holds `NN-plan/`, `tasks/next/`, or `TASKS.md` with `DECISIONS.md`. If there is one, that is the vault: use audit mode, never create a second one
- `.claude/` directory
- `README.md`, `.gitignore`
- `AGENTS.md`, `CLAUDE.md` **and** `.claude/CLAUDE.md`
- Whether this is a git repo, and whether the vault is private (see [Private or committed](#private-or-committed))
- Project metadata: `package.json`, `Cargo.toml`, `pyproject.toml`, `go.mod`, `composer.json`

States:

| Detected                                                                | Action                                                                                                            |
|-------------------------------------------------------------------------|-------------------------------------------------------------------------------------------------------------------|
| `.apsolut/` does not exist                                              | Proceed to Step 2                                                                                                 |
| `.apsolut/` exists matching current spec                                | **Audit mode** — compare against the named profile, or the one the vault already uses if none was named; report gaps, ask before adding                                   |
| `.apsolut/brain/` exists (very old convention)                          | **Stop and warn.** Tell user to rename to `.apsolut-old/` and re-run init. Don't merge automatically              |
| `.apsolut/` has `blueprints/` (pre-rename)                              | Folder was renamed to `plans/` (stage `blueprinted` → `planned`). Suggest renaming it — don't auto-rename. Old name still works        |

**Never overwrite existing files.**

### Step 2 — Pick a profile

If `$ARGUMENTS` contains a profile name, use it.
Otherwise use **davinci** (the default).

If the user prefers the bare→full track but hasn't picked a size, recommend based on detection:

- No `package.json`/`Cargo.toml`, no `tests/`, no `docs/`, < 20 source files → **bare**
- Single-language repo with tests OR docs → **minimal**
- Has tests + docs + dependencies → **standard**
- Monorepo, multiple feature areas, or CI workflows → **full**

Tell the user which profile will be used and let them change it. Then ask:
- `{{ONE_LINE_DESCRIPTION}}` — what does this project do?
- **What should the folder be called?** Default `.apsolut`. Suggest the project, company or user name if that's easier to remember, e.g. `.mealdrop`. See below.
- **Commit the vault, or keep it private?** See below. Always ask for a new vault, especially in a public repo.

#### Folder name

- Starts with a dot, then lowercase letters, numbers and dashes. Not a name a tool already uses (`.git`, `.github`, `.claude`, `.vscode`, ...) and not a folder that exists.
- With another name, write that name everywhere these instructions and the files you generate say `.apsolut`: the folder itself, `AGENTS.md`, `README.md`, `.gitignore` and the `git check-ignore` probe. `AGENTS.md` is how the other commands find it.
- **Renaming an existing vault:** rename the folder (`git mv` if it's in git), then change the name in `AGENTS.md`, `CLAUDE.md`, `README.md` and `.gitignore`. Change `.gitignore` first for a private vault, so its notes are never visible to git. Show the changes and ask before you start.

#### Private or committed

| | Committed | Private |
|---|---|---|
| In git | yes, shared with everyone who can see the repo | no, `.apsolut/` is gitignored |
| History and backup | git keeps it | **none** — say this clearly when the user picks it |

If the repo is public, or you can't tell, point out that notes about security, clients or incidents would be published, and recommend private.

Don't store the choice anywhere; detect it when needed:
- not a git repo → private
- `git check-ignore -q .apsolut/x.md` succeeds → private. Probe a file path exactly like this, it works before the folder exists. Don't probe `.apsolut/` with a trailing slash: that can report any folder as ignored.
- otherwise → committed

If the vault is already ignored by a rule the user didn't just choose (e.g. a global gitignore), tell them instead of assuming they want it.

### Step 3 — Create `.apsolut/`

**davinci profile (default):**
- Copy `references/templates/davinci/` to `.apsolut/` as it is. It holds a short `README.md` and the 9 numbered folders, each with its `000-template.md` and an empty `_files/` (with a hidden `.gitkeep`, so copy hidden files too)
- Every entry is `NNN-name.md`; anything else it needs goes in `_files/NNN-name/` beside it. The markdown stays in the folder itself
- **Do not** create the un-numbered `screenshots/`/`files/` drop zones — davinci keeps binaries in numbered `07-files/`+`08-screenshots/` instead (Step 3b is skipped for davinci)
- **Do not** create `fires/` — davinci has no incident track
- Apply the davinci gitignore block in [Step 4](#step-4--update-gitignore)

**bare profile:**
- Copy `references/templates/bare/` to `.apsolut/` as it is: `README.md`, `TASKS.md`, `DECISIONS.md`, `FIRES.md`
- Create `.apsolut/screenshots/.gitkeep` and `.apsolut/files/.gitkeep` (see Step 3b)
- No other subdirectories.

**minimal / standard / full profiles:**
- Create folders per `references/profiles.md`
- Create each entry from the template listed in the **Template map** in `references/profiles.md`. Several folders share one template, so set `id:` from the folder (`tasks/doing/` gets `id: tasks/doing/000`) and fill in the frontmatter the map lists
- Create `.apsolut/screenshots/.gitkeep` and `.apsolut/files/.gitkeep` (see Step 3b)
- **full only:** create the 6 inbox subfolders (bookmarks, bugs, feedback, ideas, meetings, voice) — each gets a `.gitkeep`; they share `inbox/000-template.md`

### Step 3b — Binary drop zones (bare/minimal/standard/full only — skip for davinci)

The bare→full profiles get two un-numbered binary drop zones inside `.apsolut/`. davinci skips this step — it uses the numbered `07-files/`+`08-screenshots/` folders created in the davinci block above.

- **`screenshots/`** — hot path. User drops bug/UI screenshots and references them inline in conversation (e.g. "look at .apsolut/screenshots/login-broken.png").
- **`files/`** — cold storage. PDFs, audio, exports, anything else binary. **Subfolders are fully supported and expected** — user creates `pdfs/`, `docs/`, `audio/`, `client-foo/`, `2026/`, etc. on demand.

In a committed vault, both folders are tracked via `.gitkeep` and their contents are gitignored — see [Step 4](#step-4--update-gitignore). This is the one exception to the "`.apsolut/` is markdown only" rule, and it replaces the older top-level `artifacts/` folder.

### Step 4 — Update `.gitignore`

Skip this step if the project is not a git repo. If `.gitignore` doesn't exist, create it.

**Private vault:** append only this, unless the vault is already ignored. The blocks below do nothing under a fully ignored folder, so leave them out.

```
# apsolut: private vault, not in git
.apsolut/
```

If `git ls-files .apsolut/` lists files, the vault is already committed and an ignore rule won't remove it. Tell the user, and offer `git rm -r --cached .apsolut/` — it keeps the files on disk, but earlier commits still contain them.

**Committed vault:** append the block for the chosen track (if not already present). If another ignore rule covers the vault, put `!.apsolut/` above the block.

Copy the block for the profile from `references/gitignore-snippet.md`, under **Committed vault**, word for word.

Binary contents are ephemeral by default. If a specific screenshot or file matters long-term (e.g. evidence for a fire entry, a signed contract PDF), force-add it with `git add -f`.

### Step 5 — `AGENTS.md` and `CLAUDE.md`

`AGENTS.md` in the project root holds the pointers, so Codex and other tools find the vault too. `CLAUDE.md` only imports it.

| Found | Do |
|---|---|
| neither file | Create `AGENTS.md` from `references/agents-md.md`, and `CLAUDE.md` in the project root containing the single line `@AGENTS.md` |
| only a `CLAUDE.md` (root or `.claude/`) | Propose creating `AGENTS.md`, plus adding the import line to the existing file. Show both, ask first |
| only `AGENTS.md` | Show the pointer lines it is missing, ask first. Create `CLAUDE.md` with the import line |
| both | Show whatever is missing: the pointers in `AGENTS.md`, the import in `CLAUDE.md`. Ask first |

- The import path is relative to the file: `@AGENTS.md` from the root, `@../AGENTS.md` from `.claude/CLAUDE.md`.
- Never create a second `CLAUDE.md`. If either of the two exists, use that one.
- Private vault in a shared repo: add "(private, may be missing from your checkout)" to the Pointers heading.

Substitute the template variables. The template is written for **davinci** — use it as it is.

**For bare/minimal/standard/full:** these profiles have no `_files/` or `summary:`. In **Rules for the notes**, leave out the `_files/` line and use these instead of rules 2 and 3:

```
2. Every entry is `NNN-name.md`, made from the folder's `000-template.md`. Read it first, and open other files only when needed.
3. Work starts with a task in `tasks/next/`. Tasks are numbered across `next/`, `doing/` and `done/` together, and linked by file name only, because their folder changes.
```

For **bare**, rule 2 is "Add entries to `TASKS.md`, `DECISIONS.md` and `FIRES.md`." and rule 3 is "Work starts with a task in `TASKS.md`."

Keep the other sections as they are. Replace the Pointers list with these, keeping only the folders the profile creates:

```
- Current tasks: `.apsolut/tasks/next/`
- Decisions: `.apsolut/decisions/`
- Docs: `.apsolut/docs/` — reference material, on demand
- Services: `.apsolut/services/` — read before adding API calls
- Ops: `.apsolut/ops/` — read before deploy/debug/setup, when broken, or before touching user data (slice by `kind:`)
- Fires: `.apsolut/fires/` — read before changing areas that broke before
- Screenshots: `.apsolut/screenshots/` — bug/UI/debug screenshots, subfolders encouraged
- Files: `.apsolut/files/` — cold storage for PDFs, audio, exports, subfolders encouraged
```

- **bare:** point to `.apsolut/TASKS.md`, `.apsolut/DECISIONS.md` and `.apsolut/FIRES.md` instead of the folders
- **full:** replace Ops with `guides/` (setup, how-to), `runbooks/` (when broken) and `rules/` (before touching user data)

### Step 6 — `README.md`

If missing, create from `references/root-readme.md`. Substitute variables. The layout section is written for davinci; for other profiles, list the folders that profile creates instead.

If exists, skip.

### Step 7 — Summary

```
## apsolut-seshat complete

Profile: <davinci|bare|minimal|standard|full>
Folder: <.apsolut or the chosen name>
Vault: <committed | private — no history, no backup>

### Created
- list of files/dirs

### Skipped (already existed)
- list

### Next steps
- bare:     append your first task in .apsolut/TASKS.md
- minimal+: add your first task in .apsolut/tasks/next/001-<name>.md
- davinci:  (default) start in .apsolut/01-ideas/001-<name>.md and let it flow
- Log near-misses in fires — they're tomorrow's outages (bare→full only)
- Promote to next profile when files grow: `/apsolut-seshat <next-profile>` (bare→full track only; davinci is standalone)
```

## Audit mode (when `.apsolut/` already exists)

If no profile was named, infer it from the existing layout — the davinci default applies to new vaults only, so never report a bare→full vault as missing davinci folders:
- numbered folders (`01-ideas/`, `02-plan/`…) → davinci
- `TASKS.md` at the vault root, no `tasks/` → bare
- `inbox/`, `explore/`, `plans/`, `guides/`, `runbooks/` or `rules/` → full
- `notes/`, `docs/`, `services/` or `ops/` → standard
- only `tasks/`, `decisions/`, `fires/` → minimal

Folder numbers may differ from the default (`03-plan/` counts as `02-plan/`). Read `AGENTS.md` and `CLAUDE.md` too: a change the project wrote down there is deliberate, so don't report it as a gap.

Compare existing layout against that profile. Report:
- Files/folders present + match profile ✓
- Missing for this profile (offer to add)
- Present but not in this profile (likely from a richer profile — leave them)
- Missing `000-template.md` in any present folder (offer to add)
- Missing `README.md` with the `<!-- apsolut-seshat: ... -->` line (offer to add; if there is a README of their own, offer to put only that line at the top)
- **Older rules in `AGENTS.md`**: the sections **Entries**, **Keeping it true** and **Changing the vault** instead of **Rules for the notes**. Offer to replace them with the five rules from `references/agents-md.md`, using this vault's folder name and the profile's version of the rules (Step 5). Compare the sections with `references/old-rules.md`: lines that are there came from Seshat, so drop them. Keep every line the user added or changed, word for word, below the five rules. Leave the other sections alone. Show the new text, say which lines are the user's, and ask before changing anything. Offer the same for the rules in the vault's own `README.md`.
- Missing pointers: no `AGENTS.md`, or a `CLAUDE.md` that doesn't import it (offer the [Step 5](#step-5--agentsmd-and-claudemd) lines)
- Missing binary drop zones (offer to add): for bare/minimal/standard/full → `.apsolut/screenshots/` + `.apsolut/files/`; for davinci → `.apsolut/07-files/` + `.apsolut/08-screenshots/`
- Legacy `project/artifacts/` at project root (note: convention moved binaries into `.apsolut/` — `files/` for bare→full, `07-files/` for davinci. Suggest moving contents — don't auto-move, may break tooling that points at the old path)
- **davinci without a reports folder** (set up before it was added): offer it under the next free number, e.g. `10-reports/` if the vault already has its own `09-…/`, and set `id:` and the paths in the template to match. If any `NN-reports/` exists, it counts as present: don't renumber it or add a second one. Use that number in the `AGENTS.md` pointers too.
- **davinci with extra numbered folders** the user added (e.g. `09-content/`): leave them, never renumber.
- **davinci with un-numbered `screenshots/`/`files/`** (an older davinci setup): do **not** flag or "fix" these — some davinci projects deliberately added them. Treat as "present but not in profile — leave them."
- **Numbered folders without an `.md`** (`004-old-name/`): offer to add a short `004-old-name.md` that says what's inside. Don't move or rename the folder.
- **davinci in the older layout** (no `_files/`, lists of files in `000-template.md`, HTML reports next to each other): it still works. Leave it and keep following the rules in that vault's own templates. Mention the newer layout once, and convert only if the user asks: new entries first, old folders only if they want to update every link.
- Run the check from `/apsolut-seshat:maintain` and include its result.

Ask user before adding. **Never delete.**

## Template variables

| Variable                  | Source                                                        | Fallback           |
|---------------------------|---------------------------------------------------------------|--------------------|
| `{{PROJECT_NAME}}`        | package.json / Cargo.toml / pyproject.toml / dir name         | directory name     |
| `{{ONE_LINE_DESCRIPTION}}`| Ask user in Step 2                                            | "A new project"    |
| `{{TECH_STACK}}`          | Auto-detect (package.json → Next/React, Cargo → Rust, etc.)   | "Not detected"     |
