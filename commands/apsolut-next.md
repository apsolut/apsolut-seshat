# What's next — pick up and run the next task

Pick the next task from the vault, set up the branch, do the work, move it through the lifecycle.
Do NOT preload the vault. One task file is the entire briefing.

`.apsolut/` below means this project's vault folder, which can have another name. Use the one `AGENTS.md` points to. Otherwise search `.*/README.md` in the project root for `<!-- apsolut-seshat:`. Vaults without that README hold `NN-plan/`, `tasks/next/`, or `TASKS.md` with `DECISIONS.md`. More than one candidate: ask.

## Pass 1: Detect layout (glob only, no file reading)

The vault may be gitignored, so make sure searches include ignored files.

If `AGENTS.md` or `CLAUDE.md` points to different folders, use those: projects can change their layout. The number in front of a folder can differ too (`03-plan/` is the same as `02-plan/`).

- `.apsolut/tasks/next/` exists → **folder mode** (minimal/standard/full)
- `.apsolut/TASKS.md` exists, no `tasks/` → **bare mode**
- `.apsolut/02-plan/` exists → **davinci mode**
- None of the above → tell the user to run `/apsolut-seshat` first. Stop.

## Pass 2: Pick the task

**folder mode:**
1. List `tasks/next/*.md`, exclude `000-template.md`
2. If `$ARGUMENTS` names a task (number or slug fragment), pick that one; otherwise pick the lowest number
3. If `next/` is empty: report it, point at the active plan (`/apsolut-seshat:apsolut-plan`), stop
4. If `doing/` already has a file, mention it — ask whether to resume that instead

**bare mode:** read `TASKS.md`, pick the first `###` entry under `## next` (or the `$ARGUMENTS` match). Skip the `[task title …]` placeholder. If `## doing` already has an entry, ask whether to resume that instead.

**davinci mode:** search `02-plan/` including subfolders for `status: active` in the frontmatter, skipping `000-*`, `_files/` and `archive/`. Open the highest-numbered match, pick its first unchecked step. No match: say so, list the newest ideas and drafting plans, stop.

## Pass 3: Brief

Read the ONE task file. Echo a short brief: what / why / accept / size. davinci plans say `done when` instead of `accept` and have no size; use what the file has.
Skip entries marked `outdated` or `superseded`; follow their `replaced-by:`.
Fetch `refs` files only if listed — never more than the task names.

## Pass 4: Start

**folder mode only:**
1. If the working tree is dirty (ignoring files in `.apsolut/`), stop and ask
2. Create the branch from `branch:` frontmatter (fallback: `feat/<number>-<slug>`). Not a git repo: skip this
3. Move the file `next/` → `doing/` (see **Moving a task**), update its `id:` to `tasks/doing/<number>`

**bare:** move the entry from `## next` to `## doing` in `TASKS.md`.
**davinci:** nothing to move — work directly against the plan step.

### Moving a task

1. If the destination file already exists, stop and tell the user. Check this yourself first: `mv -n` skips the move but still reports success.
2. `git ls-files --error-unmatch -- <file>` succeeds → the file is tracked, use `git mv`.
3. Otherwise (private vault, task not added to git yet, no git repo) → use a plain move. `git mv` would fail with "not under version control".

## Pass 5: Do the work

Execute against the spec. The `accept` list (davinci: `done when`, plus `spec / criteria`) is the definition of done — verify each
condition (run the tests it names) before claiming completion.

## Pass 6: Update the notes

Do this before calling anything done, while you still know what changed:
- Entries you read for this task: is anything in them wrong now? Fix it, or mark it `status: outdated` with `replaced-by:`.
- Search decisions, knowledge (other profiles: docs, services, ops) for files you renamed, moved or deleted.
- Learned something the next session would need and the code doesn't show? Suggest a knowledge entry.

Say in one line what you updated, or that nothing needed it.

## Pass 7: Close out

**folder mode:** when every accept condition passes:
1. Move the file `doing/` → `done/` (same rules as **Moving a task**), update `id:`, append one outcome line
   (`> done <date> — <what shipped, one line>`)
2. Suggest the commit (the work itself, plus the task file if the vault is in git)

**bare mode:** move the entry to `## done` in `TASKS.md` as `### YYYY-MM-DD — <title>` with a one-line outcome.
**davinci mode:** check the step off in the plan; if it was the last step, check `done when`, set the plan `status: done` and suggest pruning what it made obsolete (see **Pruning**).

If accept conditions DON'T pass and you're blocked: leave the task where it is, write a one-line blocker note under `## blocked` in the task or plan file (bare: in the entry), report honestly.

## Pruning

Only suggest it; delete after the user says yes. Never suggest pruning reports (`NN-reports/`). First check that git has the file's current content:
`git ls-files --error-unmatch -- <file>` succeeds **and** `git status --porcelain -- <file>` prints nothing.
If not, suggest moving it to `.apsolut/archive/` instead, or say clearly that it can't be recovered.
