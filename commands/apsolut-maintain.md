# Maintain .apsolut/ vault

Find what is broken, outdated or finished in the vault, and fix it with the user's OK.
Do NOT read every file into context.

If `$ARGUMENTS` describes a change of direction ("we now sell to small shops"), go to **Change of direction**. Otherwise start at Pass 1.

`.apsolut/` below means this project's vault folder, which can have another name. Use the one `AGENTS.md` points to. Otherwise search `.*/README.md` in the project root for `<!-- apsolut-seshat:`. Vaults without that README hold `NN-plan/`, `tasks/next/`, or `TASKS.md` with `DECISIONS.md`. More than one candidate: ask.

Projects can change their layout and naming. If `AGENTS.md` or a folder's `000-template.md` describes a different rule, that one counts.

## Pass 1: Run the check

```bash
node "${CLAUDE_PLUGIN_ROOT}/skills/apsolut-seshat/scripts/vault-check.mjs"
```

It finds the vault folder by itself; if there are several, add the right one at the end. It only reads. It finds entries and files that don't belong together, numbers used twice, missing summaries, broken links, entries that rely on outdated ones, notes about code files that no longer exist, and cleanup candidates. Add `--all` for the full list.

If that path isn't filled in, find `vault-check.mjs` in the plugin's folder. If Node isn't installed, say so and do the same checks with your built-in search tools (not shell `grep` or `find`), including gitignored files and skipping `000-*`, `_files/` and `archive/`.

## Pass 2: Look at what a script can't see

Search only, no full reads:
- **Plain text refs**: `from:` or "see ..." without [[brackets]]
- **Outdated task links**: `[[tasks/next/005-...]]`. Tasks move, so link by file name only
- **Missing links**: entries that share a #tag but don't link to each other

## Pass 3: Report (don't fix yet)

One short table: what was found, how many, what you suggest. Say which findings look like false alarms. A note about a missing code file usually means the note itself is out of date, not just the path.

For cleanup candidates suggest one of: **keep, update, mark outdated, archive**. Never suggest archiving reports or active decisions because of their age.

Ask for approval before proceeding.

## Pass 4: Fix (only what was approved)

One entry at a time: open it, fix it, close it.
Order: broken links, outdated facts, numbers and names, then cleanup.

**Archiving an entry**
1. Move `<folder>/NNN-name.md` to `.apsolut/archive/<folder>/NNN-name.md`, and `<folder>/_files/NNN-name/` to `.apsolut/archive/<folder>/_files/NNN-name/`. If either destination exists, stop and ask. Use `git mv` for tracked files and a plain move otherwise.
2. Update the links to it, or remove them if they no longer help.
3. Keep the number. It's never used again.

**A number used twice**: give the newer entry the folder's next free number, rename its `_files/` folder too, and update links to it.

Run the check again and report what is left.

## Change of direction

One decision can make many entries wrong. Find them all at once:

1. **Write the new decision** in `05-decisions/` (other profiles: `decisions/`): what changed, why, and why the old way stopped making sense. Show it to the user first.
2. **Mark the old one** `status: superseded` with `replaced-by:` pointing to the new one.
3. **Find what was built on it.** Search for links to the old decision and for its main words, in the vault, `AGENTS.md`, `CLAUDE.md` and `README.md`.
4. **Show one list**, active plans first, because `/apsolut-seshat:apsolut-next` would keep building the old direction. Suggest for each: keep, update, mark outdated, archive.
5. **Apply what the user approves**, then run the check.

Leave reports alone: they were true on their date.
