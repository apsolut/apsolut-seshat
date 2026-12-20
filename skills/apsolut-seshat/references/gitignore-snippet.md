# Lines to append to project `.gitignore`

Which lines to add depends on whether the vault is private or committed (the question in `SKILL.md` step 2).

## Private vault

```gitignore
# apsolut: private vault, not in git
.apsolut/
```

Nothing else is needed: rules for subfolders do nothing under a fully ignored folder. A private vault has no history and no backup.

## Committed vault

**bare / minimal / standard / full** — un-numbered drop zones:

```gitignore
# apsolut: keep the drop-zone folders, ignore their contents
.apsolut/screenshots/*
!.apsolut/screenshots/.gitkeep
.apsolut/files/*
!.apsolut/files/.gitkeep
```

**davinci** (default) — the `.md` descriptions stay in git, the files in `_files/` don't:

```gitignore
# apsolut (davinci): keep the descriptions, ignore the binaries
.apsolut/07-files/*
!.apsolut/07-files/*.md
!.apsolut/07-files/_files/
.apsolut/07-files/_files/*
!.apsolut/07-files/_files/.gitkeep
.apsolut/08-screenshots/*
!.apsolut/08-screenshots/*.md
!.apsolut/08-screenshots/_files/
.apsolut/08-screenshots/_files/*
!.apsolut/08-screenshots/_files/.gitkeep
```

### What to keep in git vs ignore

| Path                       | Status     | Why                                                       |
|----------------------------|------------|-----------------------------------------------------------|
| `.apsolut/` (markdown)     | keep all   | markdown only, intentionally curated                      |
| `.apsolut/screenshots/`    | keep dir   | tracked folder so collaborators see it exists             |
| `.apsolut/screenshots/*`   | ignore     | ephemeral bug/UI screenshots — drop, reference inline, discard |
| `.apsolut/files/`          | keep dir   | tracked folder so collaborators see it exists             |
| `.apsolut/files/*`         | ignore     | PDFs, audio, exports — most are throwaway                 |
| `.apsolut/07-files/*.md`, `.apsolut/08-screenshots/*.md` | keep | davinci descriptions: what each file is, even when the file itself isn't in git |
| the rest of `.apsolut/07-files/`, `.apsolut/08-screenshots/` | ignore | davinci binaries, same rule as `files/`+`screenshots/` |

In the other davinci folders everything is kept, `_files/` included.

If a binary matters long-term (evidence for a fire entry, a signed contract PDF, a design export referenced from `decisions/`), force-add it with `git add -f path/to/file`.

## Legacy: top-level `artifacts/`

Older versions of this scaffold created `project/artifacts/` at the project root for binaries. That has been folded into `.apsolut/files/`. If you already have a project-root `artifacts/`, it still works — but new projects shouldn't get one. Move contents into `.apsolut/files/` when convenient.
