# Profile manifests

Canonical layout per profile. The folder is called `.apsolut/` unless the user picked another name. Source of truth for what `/apsolut-seshat` creates.

## davinci *(default, parallel track)*

A different mental model from bare→full. The notebook/sketchbook profile, used unless another is named — for work where thought flows from raw capture into structured plans and decisions. Standalone, not on the promotion path.

```
.apsolut/
├── README.md
├── 01-ideas/000-template.md        # raw capture + structured exploration (combined thinking + options)
├── 02-plan/000-template.md         # committed plans, broken into steps
├── 03-audits/000-template.md       # long-term memory reviews, synthesis, rescans after changes
├── 04-library/000-template.md      # markdown reading-room — excerpts, transcripts, snippets
├── 05-decisions/000-template.md    # locked-in decisions and rationale
├── 06-knowledge/000-template.md    # reference: concepts, glossary, learned material
├── 07-files/000-template.md        # PDFs, audio, exports, scripts
├── 08-screenshots/000-template.md  # images
└── 09-reports/000-template.md      # dated measurements, cited by plans and decisions
```

Each numbered folder also has an empty `_files/.gitkeep`, so the place for files is visible from the start.

Differences from the bare→full track:
- **One rule for every entry** — `NNN-name.md` holds what matters, and everything else is in `_files/NNN-name/` in the same folder. The name tells you where the files are, and a PDF or a 100 KB report gets a short description an AI can read instead. Example: `09-reports/004-pricing.md` and `09-reports/_files/004-pricing/report.html`
- **`summary:` and `status:` in every entry** — find things by searching summaries, and never rely on something marked `outdated` or `superseded`
- **No fires/** — davinci is for creative/research work, not operations
- **Numbered folder prefixes** force a reading order: ideas → plan → audits (for memory reviews)
- **`04-library/` is markdown only** — excerpts, transcripts, snippets you paste in
- **Binaries are in numbered folders, not the shared un-numbered zones** — `07-files/` and `08-screenshots/`, so the vault stays an all-numbered notebook. In a committed vault git keeps the `.md` descriptions and ignores the files. Quick screenshots go in `08-screenshots/_files/000-unsorted/` without an entry. Automated test screenshots stay out of the vault
- **`09-reports/`** are records: corrected visibly, never rewritten or pruned. Vaults that already use 09 for something else can give it the next free number
- **File naming inside folders is the same** `001-kebab-case.md` convention as other profiles

Flow:
```
01-ideas ──commit──> 02-plan
               └─lock──> 05-decisions
03-audits (reviews & synthesis after changes) feed into 05-decisions + 06-knowledge
04-library + 06-knowledge + 07-files + 08-screenshots are referenced from anywhere
09-reports (dated measurements) are cited by 02-plan + 05-decisions
```

## bare

For weekend projects, < 10 entries total. No folders.

```
.apsolut/
├── README.md
├── TASKS.md
├── DECISIONS.md
├── FIRES.md
├── screenshots/.gitkeep
└── files/.gitkeep
```

Promote to **minimal** when any one file crosses ~10 entries: split by section into a folder with one file per entry.

## minimal

Folders, but only the essentials. Three high-frequency loops.

```
.apsolut/
├── README.md
├── tasks/
│   ├── next/000-template.md
│   ├── doing/000-template.md
│   └── done/000-template.md
├── decisions/000-template.md
├── fires/000-template.md
├── screenshots/.gitkeep
└── files/.gitkeep
```

## standard

Active projects that need ops, services and fires. Adds capture pipeline + reference + ops.

```
.apsolut/
├── README.md
├── notes/000-template.md       # capture pipeline (slice by `stage:` frontmatter)
├── tasks/
│   ├── next/000-template.md
│   ├── doing/000-template.md
│   └── done/000-template.md
├── decisions/000-template.md
├── docs/000-template.md
├── services/000-template.md
├── ops/000-template.md         # howto + recovery + constraint (slice by `kind:`)
├── fires/000-template.md
├── screenshots/.gitkeep        # drop bug screenshots here, reference inline
└── files/.gitkeep              # PDFs, audio, exports — user adds subfolders on demand
```

## full

For team projects with planning ceremonies and ongoing ops. Splits the merged folders back out.

```
.apsolut/
├── README.md
├── inbox/
│   ├── 000-template.md
│   ├── bookmarks/.gitkeep
│   ├── bugs/.gitkeep
│   ├── feedback/.gitkeep
│   ├── ideas/.gitkeep
│   ├── meetings/.gitkeep
│   └── voice/.gitkeep
├── explore/000-template.md
├── plans/000-template.md
├── tasks/
│   ├── next/000-template.md
│   ├── doing/000-template.md
│   └── done/000-template.md
├── decisions/000-template.md
├── docs/000-template.md
├── services/000-template.md
├── guides/000-template.md
├── runbooks/000-template.md
├── rules/000-template.md
├── fires/000-template.md
├── screenshots/.gitkeep
└── files/.gitkeep
```

## Template map

Which template in `references/templates/` each vault entry is created from, and the frontmatter to set in the copy. `davinci/` and `bare/` mirror the finished vault, so those two are copied as they are. The other profiles build from `shared/`: each folder row becomes `<folder>/000-template.md`. For `shared/` templates, always set `id:` to `<folder>/000`. `README.md` is copied as it is: its first line, `<!-- apsolut-seshat: ... -->`, is how the vault is found under any name, so keep it there. `scripts/check.sh` reads this table.

| Entry            | Template                                 | Profiles                | Also set in the copy                             |
|------------------|------------------------------------------|-------------------------|--------------------------------------------------|
| `README.md`      | `davinci/README.md`                      | davinci                 |                                                  |
| `README.md`      | `bare/README.md`                         | bare                    |                                                  |
| `README.md`      | `shared/README.md`                       | minimal, standard, full | the profile name in the first line               |
| `01-ideas`       | `davinci/01-ideas/000-template.md`       | davinci                 |                                                  |
| `02-plan`        | `davinci/02-plan/000-template.md`        | davinci                 |                                                  |
| `03-audits`      | `davinci/03-audits/000-template.md`      | davinci                 |                                                  |
| `04-library`     | `davinci/04-library/000-template.md`     | davinci                 |                                                  |
| `05-decisions`   | `davinci/05-decisions/000-template.md`   | davinci                 |                                                  |
| `06-knowledge`   | `davinci/06-knowledge/000-template.md`   | davinci                 |                                                  |
| `07-files`       | `davinci/07-files/000-template.md`       | davinci                 |                                                  |
| `08-screenshots` | `davinci/08-screenshots/000-template.md` | davinci                 |                                                  |
| `09-reports`     | `davinci/09-reports/000-template.md`     | davinci                 |                                                  |
| `TASKS.md`       | `bare/TASKS.md`                          | bare                    |                                                  |
| `DECISIONS.md`   | `bare/DECISIONS.md`                      | bare                    |                                                  |
| `FIRES.md`       | `bare/FIRES.md`                          | bare                    |                                                  |
| `tasks/next`     | `shared/tasks.md`                        | minimal, standard, full |                                                  |
| `tasks/doing`    | `shared/tasks.md`                        | minimal, standard, full |                                                  |
| `tasks/done`     | `shared/tasks.md`                        | minimal, standard, full |                                                  |
| `decisions`      | `shared/decisions.md`                    | minimal, standard, full |                                                  |
| `fires`          | `shared/fires.md`                        | minimal, standard, full |                                                  |
| `notes`          | `shared/notes.md`                        | standard                |                                                  |
| `docs`           | `shared/docs.md`                         | standard, full          |                                                  |
| `services`       | `shared/services.md`                     | standard, full          |                                                  |
| `ops`            | `shared/ops.md`                          | standard                |                                                  |
| `inbox`          | `shared/notes.md`                        | full                    | `stage: raw`                                     |
| `explore`        | `shared/notes.md`                        | full                    | `stage: exploring`                               |
| `plans`          | `shared/notes.md`                        | full                    | `stage: planned`, `type: plan`, `status: active` |
| `guides`         | `shared/ops.md`                          | full                    | `kind: howto`                                    |
| `runbooks`       | `shared/ops.md`                          | full                    | `kind: recovery`                                 |
| `rules`          | `shared/ops.md`                          | full                    | `kind: constraint`                               |

## All profiles also create

```
project/
├── .apsolut/       (see above — binary drop zones vary by track, see below)
├── README.md       (if missing)
├── AGENTS.md       (pointers to the vault; if missing)
├── CLAUDE.md       (one line: @AGENTS.md; if missing)
└── .gitignore      (created or appended; a private vault is ignored as a whole)
```

Every profile gets binary drop zones inside the otherwise markdown-only `.apsolut/` vault — but **where** depends on the track:

- **bare→full** use two un-numbered folders: `.apsolut/screenshots/` (hot path — bug/UI/debug screenshots) and `.apsolut/files/` (cold storage — PDFs, audio, exports, etc.). **Subfolders are fully encouraged** in both (e.g. screenshots/bugs/, screenshots/playwright/, files/pdfs/, files/client-foo/). User adds them on demand.
- **davinci** keeps it numbered: `.apsolut/08-screenshots/` (hot) and `.apsolut/07-files/` (cold), with the files in `_files/<entry>/`.

In a committed vault the folders are tracked in git, contents are gitignored, and you `git add -f` the keepers. In a private vault none of it is in git. **No top-level `artifacts/` is created** — that older convention was folded into the cold-storage folder.

## Promotion path

```
bare ──split files into folders──> minimal
minimal ──add notes/docs/services/ops──> standard
standard ──split notes/ + ops/ into 6──> full

davinci ──standalone, not on the bare→full path──
```

Splitting is mechanical: grep entries by frontmatter, write each slice into a new folder file.

davinci is a parallel track. It's the default; pick bare→full for projects that need ops and fires. Both tracks support binaries — bare→full via un-numbered `screenshots/`+`files/`, davinci via numbered `07-files/`+`08-screenshots/`.
