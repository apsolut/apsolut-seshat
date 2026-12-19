# The other profiles

`bare` → `minimal` → `standard` → `full` grow into each other. Start small and move up when a file or folder gets crowded. The exact folders are in [profiles.md](../skills/apsolut-seshat/references/profiles.md). For the default, davinci, see the [README](../README.md).

## Folders (standard)

| Folder | What goes here | When Claude reads it |
|--------|----------------|----------------------|
| `notes/` | Raw input, exploration and plans, told apart by `stage:` | When a task links to it |
| `tasks/` | Small pieces of work, in `next/`, `doing/` and `done/` | One task per session |
| `docs/` | Schemas, API, glossary, onboarding | When needed |
| `decisions/` | Why we built it that way | When needed |
| `ops/` | How-to, recovery and constraints, told apart by `kind:` | Before deploying or debugging, when something is broken, before touching user data |
| `services/` | External APIs: limits, costs, terms | Before adding API calls |
| `fires/` | What broke and why | Before changing areas that broke before |

`full` splits `notes/` into `inbox/`, `explore/` and `plans/`, and `ops/` into `guides/`, `runbooks/` and `rules/`.

## Flow

```
notes (raw → exploring → planned) → tasks → done
```

Tasks are cut from a plan, and each one explains itself. `/apsolut-seshat:apsolut-plan` offers to cut them for you.

## Conventions

- Entries are `001-short-name.md`. A new one gets the highest number plus one, and numbers are never reused.
- Tasks are numbered across `next/`, `doing/` and `done/` together. Link to them by file name only, `[[005-short-name]]`, because their folder changes.
- Each folder has a `000-template.md` to start from.
- `screenshots/` and `files/` take anything, in any subfolders you like. In a committed vault git ignores their contents; add the ones you want to keep with `git add -f`.
- When a decision is made, remove the alternatives it ruled out. Claude suggests it, and you confirm. If git doesn't have the current content, it suggests `.apsolut/archive/` instead.

## Fire categories

Log every incident, near misses too. They are free lessons without the damage.

| Category | What happened | Example |
|----------|---------------|---------|
| `outage` | App or feature stopped working | Auth provider down, DB pool exhausted |
| `data` | Wrong, lost or leaked data | User saw another user's data |
| `third-party` | External service broke your app | API quota hit, webhook format changed |
| `cost-spike` | Unexpected bill | Infinite retry loop on a paid API |
| `near-miss` | Caught before users noticed | Dev key deployed, migration ran on prod |
| `performance` | Works, but slowly | Dashboard takes 12s with 500 records |
| `security` | Unauthorized access or exposure | Endpoint without auth, secret in git |
| `deploy` | The release itself went wrong | Missing env var, failed rollback |
