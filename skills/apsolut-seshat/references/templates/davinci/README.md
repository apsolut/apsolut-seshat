<!-- apsolut-seshat: davinci -->
# Project vault

Ideas, plans, decisions and what we learned.

1. The highest number is the latest. A new entry gets the next number, counting folders and archived entries too.
2. One entry is one short `NNN-name.md` with a `summary:` and a `status:`, made from `000-template.md`. Read it first, and open its other files only when needed.
3. Before work with more than one step, write a plan in `02-plan/`. Check steps off as you finish them.
4. No longer true? Mark it `outdated` or `superseded`, link the new one in `replaced-by:`, and list what else was built on it. If a note disagrees with the code, the code wins.
5. Ask before deleting, moving or renaming notes, or putting private ones in git. Asked to clean up? List what you found and wait for a yes. Archive only when asked: move the entry and its files to `archive/<folder>/`.

An entry's other files go in `_files/NNN-name/`, next to the `.md`.

More: `AGENTS.md` in the project root. Made with [apsolut-seshat](https://github.com/apsolut/apsolut-seshat).
