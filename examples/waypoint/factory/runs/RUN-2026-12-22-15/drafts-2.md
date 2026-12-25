---
id: RUN-2026-12-22-15-drafts-2
type: run
title: PRD-001 grill session 7, round 2 drafts, S7-10 to S7-12
status: draft
station: grill
owner: Sam Rivera
links: [RUN-2026-12-22-15-review, RUN-2026-12-22-15-drafts, PRD-001-grill, MOD-001]
sources: [factory/runs/RUN-2026-12-22-15/sam-review.md, factory/runs/RUN-2026-12-22-15/drafts.md, models/MOD-001-departure-availability.md, prds/PRD-001-grill.md, factory/runs/RUN-2026-12-22-3/sam-review.md, factory/runs/RUN-2026-12-22-6/sam-review.md]
updated: 2026-12-22
graded: none
light: amber
---

# PRD-001 grill session 7, round 2 drafts, S7-10 to S7-12

S7-1 to S7-8 are applied, with Sam Rivera's changes to S7-2 and S7-8 in Sam Rivera's words. Run after the apply, with every touched file named once after the flag, `--stale` lists two lines in the files the apply touched: MOD-001's Baseline and the grill record's session 2 header. The first drafts said it listed nothing; the command named its files wrongly and read only PRD-001. Each line is drafted below with its exact before and after, matched once on the real tree. Nothing here is applied. The confirmation, S7-9 in the first drafts, is renumbered S7-12 and stays last.

`--stale` also lists line 383 of `drafts.md` in this folder: a before it shows of RISK-001's subject, which stays as the record of what was shown.

On a copy with S7-10 and S7-11 applied: the workspace check raises the same 11 gates as the real tree; `--hedges`, `--movers` and `--stale` on the eight artifact files list nothing; `check-set.mjs` lists the same 11 lines. Edits here, counted with a command on this file: 3 befores and no new files.

## The items

#### S7-10. MOD-001's Baseline

From: `--stale` on MOD-001 after the apply.

`--stale` lists it once PRD-001 runs to D58: the cell names D1 to D56, true of what the model walked, but read today it looks current. The edit keeps every word and says the walk read PRD-001 as it was before session 7, so the next walk changes it. You held this line for domain-model in `sam-review.md`; a no keeps it held, and it stays on `--stale`'s list until that walk. Recommended: yes, as it is the one line the apply left listed in a touched artifact.

Output contract, Baseline (`models/MOD-001-departure-availability.md`):

Before:

```text
| Baseline | PRD-001 at approved, updated 2026-12-22, as grill sessions 5 and 6 left it, with its grill record (sessions 1 to 6), D1 to D56, DEC-002, DEC-003 to DEC-054 but DEC-010 and DEC-033, DEC-020's calls 2 to 36 and RISK-001; no other model in the register |
```

After:

```text
| Baseline | PRD-001 at approved, updated 2026-12-22, as grill sessions 5 and 6 left it, with its grill record (sessions 1 to 6), D1 to D56, DEC-002, DEC-003 to DEC-054 but DEC-010 and DEC-033, DEC-020's calls 2 to 36 and RISK-001, as PRD-001 was before grill session 7 added D57 and D58, which the model station's next walk models; no other model in the register |
```

#### S7-11. The grill record's session 2 header

From: `--stale` on the grill record after the apply.

`--stale` lists it because it names PRD-001 as "updated 2026-12-21". It records the subject as session 2 found it, and you kept it as it is in RUN-2026-12-22-3 and RUN-2026-12-22-6. The edit keeps the date and drops the word the check reads, so the header still says what session 2 started from and the listing ends. Recommended: yes; a no keeps your earlier ruling.

Session 2, header line (`prds/PRD-001-grill.md`):

Before:

```text
Mode: PRD · Subject: PRD-001 at approved, updated 2026-12-21, graded pass, on the gaps MOD-001 (R1 to R9) and RISK-001 (R1 to R3) raised · Answered by: Sam Rivera · Branches: 15 walked, 0 open · Gap lenses: every rule and clause the answers add or change (rules 1, 2, 3, 4, 11 and 14, new rules 15 and 16, row 3, row 9 and a new last row of who may change it) walked over two passes, the second adding nothing; 0 open
```

After:

```text
Mode: PRD · Subject: PRD-001 at approved as it stood on 2026-12-21, graded pass, on the gaps MOD-001 (R1 to R9) and RISK-001 (R1 to R3) raised · Answered by: Sam Rivera · Branches: 15 walked, 0 open · Gap lenses: every rule and clause the answers add or change (rules 1, 2, 3, 4, 11 and 14, new rules 15 and 16, row 3, row 9 and a new last row of who may change it) walked over two passes, the second adding nothing; 0 open
```

#### S7-12. Session 7's confirmation, asked last (was S7-9)

From: the grill record: the person confirms the record last, after the last change.

Renumbered from S7-9, so it stays last. Asked only after S7-10 and S7-11 are answered and any yes applied: you read session 7 top to bottom on the real file, and your words replace the waiting line, quoted and labelled with your name and the date.

Session 7, Confirmation (after the apply) (`prds/PRD-001-grill.md`):

Before:

```text
Not yet given. Sam Rivera confirms session 7 after G66 is answered and the changes are applied, having read it top to bottom on the real file.
```

After:

```text
Sam Rivera, <date>, having read session 7 top to bottom on the real file: "<Sam Rivera's words>" [E: Sam Rivera, <date>]
```
