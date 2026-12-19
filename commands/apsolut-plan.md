# Where are we — show the active plan and its progress

Find the most recent active plan, cross-reference its tasks, report progress.
Do NOT read every file. Search frontmatter first, open one plan file.

`.apsolut/` below means this project's vault folder, which can have another name. Use the one `AGENTS.md` points to. Otherwise search `.*/README.md` in the project root for `<!-- apsolut-seshat:`. Vaults without that README hold `NN-plan/`, `tasks/next/`, or `TASKS.md` with `DECISIONS.md`. More than one candidate: ask.

## Pass 1: Detect layout (glob only)

If `AGENTS.md` or `CLAUDE.md` points to different folders, use those: projects can change their layout. The number in front of a folder can differ too (`03-plan/` is the same as `02-plan/`).

Take the first match:

- `.apsolut/02-plan/` exists → **davinci**: plans live there
- `.apsolut/plans/` exists → **full**: plans live there
- `.apsolut/notes/` exists → **standard**: plans are notes with `stage: planned`
- `.apsolut/tasks/` exists → **minimal**: no plans layer — list the titles in `tasks/doing/` and `tasks/next/`, count `tasks/done/`, and stop
- `.apsolut/TASKS.md` exists → **bare**: no plans layer — summarize the `###` entries under `## doing` and `## next`, and stop
- None of the above → tell the user to run `/apsolut-seshat` first. Stop.

## Pass 2: Find the active plan (search only)

Use your built-in search tools, not shell `grep`. Include subfolders and gitignored files; skip `000-*` and anything in an `archive/` or `_files/` folder.

- davinci: files in `02-plan/` with `status: active`
- full: files in `plans/` with `status: active`
- standard: files in `notes/` with `stage: planned` and `status: active` or `promoted`

Pick the highest-numbered match (newest). If `$ARGUMENTS` names a plan, use that one.
If nothing matches: report "no active plan", list the newest 3 exploring/idea-stage notes as candidates, stop.

## Pass 3: Read the ONE plan file

Extract: goal, steps, done-when, linked tasks.

## Pass 4: Cross-reference progress (glob only, don't open task files)

Tasks are linked by file name (`[[005-short-name]]`); older links may include a folder, which can be out of date, so use only the last part. Look for that file name in all three folders:
- `tasks/done/` → ✅
- `tasks/doing/` → 🔨
- `tasks/next/` → ⏳
- nowhere → ❌ not sliced yet

davinci: use the plan's own checkboxes instead.

## Pass 5: Report

```
## Plan: <title>           (<file path>)
Goal: <one line>
Done when: <criteria>

⏳ 005-shopping-list-data-model   (next)
🔨 006-shopping-list-ui           (doing)
✅ 004-recipe-schema-migration    (done)
❌ "export to PDF"                (step not sliced into a task yet)

Next move: /apsolut-seshat:apsolut-next → 005
```

## Pass 6: Offer (don't do without approval)

- ❌ steps → offer to slice each into a `tasks/next/` file using the task template (self-contained, ~300 tokens, `from:` pointing back at the plan). Use the next number free across `next/`, `doing/` and `done/`, and link it from the plan by file name only. Not for davinci, where the steps are the tasks
- All steps ✅ → offer to mark the plan done and prune what it made obsolete (see **Pruning**)

## Pruning

Only suggest it; delete after the user says yes. Never suggest pruning reports (`NN-reports/`). First check that git has the file's current content:
`git ls-files --error-unmatch -- <file>` succeeds **and** `git status --porcelain -- <file>` prints nothing.
If not, suggest moving it to `.apsolut/archive/` instead, or say clearly that it can't be recovered.
