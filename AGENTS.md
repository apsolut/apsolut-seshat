# apsolut-seshat

Claude Code plugin that sets up the `.apsolut/` vault: a markdown folder for project ideas, plans, decisions, and audits.

**Stack:** Markdown (skill, commands, templates), one Node check script, one shell check

## Pointers (private, may be missing from your checkout)

- Plans: `.apsolut/02-plan/`. Current work is the plan with `status: active`, and the next task is its first unchecked box
- Decisions: `.apsolut/05-decisions/`. Read before changing something that was decided
- Knowledge: `.apsolut/06-knowledge/`
- Library: `.apsolut/04-library/`, source material others wrote
- Reports: `.apsolut/09-reports/`, dated measurements
- Audits: `.apsolut/03-audits/`, reviews after a batch of changes
- Files and screenshots: `.apsolut/07-files/`, `.apsolut/08-screenshots/`
- Ideas: `.apsolut/01-ideas/`, raw thinking. Read only when a plan links to it

## Commands

```bash
sh scripts/check.sh                 # profiles, templates, variables and links agree
node scripts/test-vault-check.mjs   # the vault check notices every broken rule
claude plugin validate .            # plugin manifests are valid
```

## This repo

- `.apsolut/` here is the maintainer's private vault, for working on Seshat. It is not in git, so it has no history and no backup. If it isn't there, work without it.
- What users get is `skills/apsolut-seshat/references/templates/`. Changing one doesn't change the other.
- The repo is public, and anything pushed to `main` reaches users. No private project names or client details in tracked files.

## Entries

- Every entry is `NNN-name.md`. Everything else it needs is in `_files/NNN-name/` in the same folder, with exactly the same name. Only quick screenshots in `08-screenshots/_files/000-unsorted/` need no entry.
- To find something, search the `summary:` lines. Open `_files/` only when an entry points there, and never load it whole.
- A new entry gets the folder's highest number plus one, archived ones included. Never reuse or renumber. Start from the folder's `000-template.md`, and always fill in `summary:` and `status:`.
- Moving, renaming or archiving an entry means moving its `.md` and its `_files/` folder together, and updating links to it.

## Keeping it true

- Trust order: code, then decisions, then knowledge, then ideas. If a note disagrees with the code, say so and suggest a fix.
- Don't rely on an entry marked `outdated` or `superseded`. Follow its `replaced-by:`. Ignore `.apsolut/archive/` unless asked.
- Before calling work done, update the entries it made wrong, or mark them `outdated`.
- Write each fact once and link to it. Don't copy what the code already says; name the file instead.
- When direction changes: write the new decision, mark the old one `superseded` with `replaced-by:`, then list every entry built on it and ask what to do with each.
- When asked to clean up: list broken links, numbers used twice, notes about code that's gone, and finished or outdated entries. Change nothing before the user agrees.
- Reports are never rewritten or pruned. Add a dated correction.

## Changing the vault

This layout is a starting point. Suggest a better way when you see one. Once the user agrees, write it down here and in the folder's `000-template.md`. This file wins over the Seshat defaults.

Always ask before deleting anything or putting private notes in git. Prefer moving to `.apsolut/archive/<folder>/`. Suggest deleting only if git has the current content: `git ls-files --error-unmatch -- <file>` succeeds **and** `git status --porcelain -- <file>` prints nothing. Otherwise say that it can't be recovered.
