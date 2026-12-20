# apsolut-seshat

Claude Code plugin that sets up the `.apsolut/` vault: a markdown folder for project ideas, plans, decisions, and audits.

**Stack:** Markdown (skill, commands, templates), one Node check script, one shell check

## Pointers (private, may be missing from your checkout)

- Plans: `.apsolut/02-plan/`. Current work is the plan with `status: active`, and the next task is its first unchecked box
- Decisions: `.apsolut/05-decisions/`. Read before changing something that was decided
- Knowledge: `.apsolut/06-knowledge/`. Here and in decisions, search the `summary:` and `read-when:` lines, and open only what fits the work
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

## Rules for the notes

1. The highest number is the latest. A new entry gets the next number, counting folders and archived entries too.
2. One entry is one short `NNN-name.md` with a `summary:` and a `status:`, made from `000-template.md`. Read it first, and open its other files only when needed.
3. Before work with more than one step, write a plan in `02-plan/`. Check steps off as you finish them.
4. No longer true? Mark it `outdated` or `superseded`, link the new one in `replaced-by:`, and list what else was built on it. If a note disagrees with the code, the code wins.
5. Ask before deleting, moving or renaming notes, or putting private ones in git. Asked to clean up? List what you found and wait for a yes. Archive only when asked: move the entry and its files to `archive/<folder>/`.

An entry's other files go in `_files/NNN-name/`, next to the `.md`.

These rules can change. Suggest a better way when you see one, and once the user agrees, write it here.
