# Working on this repo

```
commands/                    the /apsolut-next, -plan and -maintain commands
docs/                        details behind the README
skills/apsolut-seshat/
├── SKILL.md                 how the vault gets set up
├── scripts/vault-check.mjs  the check behind /apsolut-maintain
└── references/
    ├── profiles.md          layout of each profile, and which template goes where
    ├── agents-md.md         becomes the project's AGENTS.md
    └── templates/
        ├── davinci/         the default vault, exactly as users get it
        ├── bare/            the bare vault, exactly as users get it
        └── shared/          building blocks for minimal, standard and full
scripts/                     tests for this repo
```

- `sh scripts/check.sh` checks that profiles, templates, variables and links agree.
- `node scripts/test-vault-check.mjs` breaks every rule of the vault check once and expects it to notice.

CI runs both on every push. Every commit on `main` reaches users as an update.
