---
id: 03-audits/000
date:
summary:                     # one line, so nobody has to open the file to know what it is
status: active               # active | done | outdated
tags:
---
# [one line: what was reviewed, e.g. after 10 code changes or quarterly]

## scope

[What was reviewed? Plans since the last audit, an area of code, active decisions]

## changes since last

[Key changes, new features, refactors. Link to commits if useful.]

## what is no longer true

[Run `/apsolut-maintain` first: its check finds broken links, missing files and old notes. Then look for what a script can't see: reasons that no longer hold, descriptions that don't match the code.]

- [ ] [[05-decisions/]] still holds?
- [ ] [[06-knowledge/]] still matches the code?
- [ ] [[02-plan/]] still relevant?

## slop & hygiene check

- Dead code left behind?
- Over-abstracted or brittle code?
- Comments or code changed without reason?
- Can I still explain the key parts?

## synthesis

[Recurring themes, contradictions, what this period taught us. Feed it into 06-knowledge and 05-decisions.]

## actions

- [ ] update or mark outdated:
- [ ] new decision needed:
- [ ] next audit when:
