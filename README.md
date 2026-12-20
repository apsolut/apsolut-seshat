# apsolut-seshat

A markdown folder in your project for ideas, plans, decisions and what you learned. You and your AI both read it, write it and keep it true.

Named after Seshat, the Egyptian goddess of records, measurement and architecture.

## All you need

Say this to your AI:

```
Setup this https://github.com/apsolut/apsolut-seshat/ into my project
```

It asks what to call the folder and whether to keep it private, then sets it up.

*For the AI: clone this repo to a temporary folder outside the project and follow [SKILL.md](skills/apsolut-seshat/SKILL.md) from there. Don't copy this repo into the project.*

## Why

Your notes should outlive your tools. You will change editors, AIs and operating systems, and plain numbered files work in all of them.

**The larger number is the latest. Full stop.**

```
001-first-idea.md
002-better-idea.md
...
100-new-direction.md
101-what-we-do-now.md      ← latest
```

## Use it

No commands to learn. Say it in your own words, in any AI tool that reads `AGENTS.md`:

| Say | What happens |
|-----|--------------|
| "What's next?" | Finds the active plan and its first unchecked step |
| "Do the next step" | Does it, checks it off, and updates the notes it made wrong |
| "Write a plan for ..." | Adds the next number in `02-plan/` |
| "We now sell to small shops" | Records the decision, marks the old one, and lists what was built on it |
| "Clean up the vault" | Lists what is broken, outdated or finished, and asks before changing anything |

To look yourself: open the plan with `status: active` in `02-plan/`. The first unchecked box is next.

<details>
<summary><b>Optional: the Claude Code plugin</b></summary>

<br>

The plugin does the same with fixed steps, and adds a script that checks the vault. If your AI set up the vault from the link, you don't have the plugin, and these commands don't exist for you. That's fine.

```bash
/plugin marketplace add apsolut/apsolut-seshat
/plugin install apsolut-seshat@apsolut-seshat
```

Then run `/reload-plugins`, or restart Claude Code. If a command is unknown, the plugin isn't on in that project: check with `/plugin`.

| Command | What it does |
|---------|--------------|
| `/apsolut-seshat` | Set up a vault, or check an existing one |
| `/apsolut-seshat:plan` | Show the active plan and what's next |
| `/apsolut-seshat:next` | Do the next task and check it off |
| `/apsolut-seshat:maintain` | Check and clean up, or handle a change of direction |

Use the full names; `/plan` alone is something else. Typing `/apsolut` shows them all.

</details>

> **Name it after yourself.** `.apsolut` is only the default. Use `.yourcompany`, `.yourname` or `.yourproject` if that's easier to remember. Your AI finds the vault under any name.

## Folders

This is the default layout, called **davinci**.

| Folder | What goes here | When your AI reads it |
|--------|----------------|----------------------|
| `README.md` | The rules in short. Its first line marks the folder as a vault | To find the vault |
| `01-ideas/` | Raw thinking, options, open questions | Only when a plan links to it |
| `02-plan/` | Steps and "done when" | Every session: the plan with `status: active` |
| `03-audits/` | Reviews: is this still right? | After a batch of work |
| `04-library/` | Excerpts and transcripts others wrote | When needed |
| `05-decisions/` | What was decided, and why | Before changing something that was decided |
| `06-knowledge/` | Concepts, glossary, what you learned | When needed |
| `07-files/` | PDFs, audio, exports | The description first, then one file |
| `08-screenshots/` | Bugs, UI, inspiration | The description first, then one image |
| `09-reports/` | Measurements on a date, e.g. costs or speed | When a plan or decision cites one |

Work flows from `01-ideas` to `02-plan`. What you settle on the way goes to `05-decisions`, and what you learn goes to `06-knowledge`. The plan's checkboxes are the tasks.

[EXAMPLE.md](EXAMPLE.md) shows vaults after a few weeks of use.

## Where files go

Every folder looks the same: markdown in the folder itself, everything else in `_files/`. You and your AI read the short `.md`. The big files stay out of the way until someone needs them.

**Every entry is `NNN-name.md`, and everything else it needs is in `_files/NNN-name/`.**

```
02-plan/
├── _files/
│   └── 002-new-pricing/        # research, data, drafts for plan 002
│       ├── competitors.html
│       └── numbers.json
├── 000-template.md
├── 001-launch.md
└── 002-new-pricing.md          # the latest: goal, steps, "done when"
```

- Setup creates an empty `_files/` in every folder, so you see the structure right away.
- Know the entry's name and you know where its files are.
- Already have folders like `004-old-name/`? Leave them. Add a short `004-old-name.md` that says what's inside.

The one exception: quick screenshots can go in `08-screenshots/_files/000-unsorted/` without an entry.

## The five rules

Old notes are harmless. Wrong ones aren't, because an AI believes them. So every vault comes with these:

1. The highest number is the latest. A new entry gets the next number, counting folders and archived entries too.
2. One entry is one short `NNN-name.md` with a `summary:` and a `status:`, made from `000-template.md`. Read it first, and open its other files only when needed.
3. Before work with more than one step, write a plan in `02-plan/`. Check steps off as you finish them.
4. No longer true? Mark it `outdated` or `superseded`, link the new one in `replaced-by:`, and list what else was built on it. If a note disagrees with the code, the code wins.
5. Ask before deleting, moving or renaming notes, or putting private ones in git. Asked to clean up? List what you found and wait for a yes. Archive only when asked: move the entry and its files to `archive/<folder>/`.

You and your AI can change them. What you agree on is written in your `AGENTS.md`.

About once a month, say "clean up the vault". Your AI lists broken links, numbers used twice and outdated notes, and changes nothing until you agree.

## Private or committed

Setup asks which one you want.

- **Committed:** the notes are in git, with history and a backup. Everyone who can see the repo can read them. The contents of `_files/` in `07-files/` and `08-screenshots/` stay out of git; add the ones you want to keep with `git add -f`.
- **Private:** git ignores the whole folder. Nothing is published, but there is **no history and no backup**.

In a public repo, private is the safer choice.

## Other profiles

Name one when you set it up, e.g. "use the standard profile". These four grow into each other; davinci stands on its own.

| Profile | What you get | When |
|---------|--------------|------|
| `bare` | `TASKS.md`, `DECISIONS.md`, `FIRES.md` | Weekend project |
| `minimal` | Folders for tasks, decisions and fires | One of those files has more than about 10 entries |
| `standard` | Adds notes, docs, services and ops | Active project with things to operate |
| `full` | Splits notes and ops into finer folders | Team with planning and ongoing operations |

More: [the other profiles](docs/profiles.md) · [what your AI loads and when](docs/claude.md) · [using Obsidian](docs/obsidian.md) · [working on this repo](docs/contributing.md)

## Related

[apsolut-agents](https://github.com/apsolut/apsolut-agents) does the work, Seshat holds the notes. [apsolut-cortex](https://github.com/apsolut/apsolut-cortex) is Claude's memory across projects. Each works on its own.

[MIT license](LICENSE)
