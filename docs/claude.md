# How Claude uses the vault

Everything Claude loads takes room it could use for thinking. So it starts with very little and opens the rest when needed.

| When | What is loaded |
|------|----------------|
| Always | `AGENTS.md`, through `CLAUDE.md` |
| Each session | One file: the active plan in `02-plan/`, or one task in the other profiles |
| When linked or needed | Single entries from the other folders |
| When an entry points there | One file from `_files/` |

If a plan or task needs more than two other notes to make sense, it doesn't explain itself well enough. Rewrite it.

## AGENTS.md and CLAUDE.md

`AGENTS.md` is in the project root, where Codex and other tools look for it too. `CLAUDE.md` is one line, `@AGENTS.md`, which loads it into Claude Code. If your project already has either file, setup shows you the lines to add and asks first. An existing `.claude/CLAUDE.md` gets `@../AGENTS.md`.

Setup writes these sections:

- **Pointers:** what is in which folder
- **Commands:** how to run, test and build the project
- **Entries:** naming, numbers and `_files/`
- **Keeping it true:** what to trust, and when to update or mark a note
- **Changing the vault:** what Claude may change, and what it must ask about

Keep it under about 60 lines, because it's loaded every session. Architecture, API docs and guides go in `06-knowledge/`, reasons go in `05-decisions/`, and code style goes in your linter. The template is [agents-md.md](../skills/apsolut-seshat/references/agents-md.md).

## .claude/ and the vault

`.claude/` is Claude Code's own setup: skills, commands, agents and settings. The vault is for your notes. Keep them apart.

## The check

`/apsolut-seshat:apsolut-maintain` runs a small script that only reads. It needs Node; without it Claude does the same checks by searching. A script can't notice a reason that quietly stopped being true. That's what `03-audits/` is for.
