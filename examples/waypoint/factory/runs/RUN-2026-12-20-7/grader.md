---
id: RUN-2026-12-20-7-grade
type: run
title: Grade for PRD-001-grill at station grill and 18 more
status: draft
station: grill
owner: Sam Rivera
links: [PRD-001-grill, PRD-001, DEC-003, DEC-004, DEC-005, DEC-006, DEC-007, DEC-008, DEC-009, DEC-010, DEC-011, DEC-012, DEC-013, DEC-014, DEC-015, DEC-016, DEC-017, DEC-018, DEC-019]
sources: [prds/PRD-001-grill.md, prds/PRD-001-guide-calendar-sync.md, decisions/DEC-003-outfitter-feed-roles.md, decisions/DEC-004-undecided-departures-close.md, decisions/DEC-005-company-feed-per-guide.md, decisions/DEC-006-no-read-before-office-list.md, decisions/DEC-007-checkout-under-way-completes.md, decisions/DEC-008-tentative-and-all-day-times-close.md, decisions/DEC-009-pilot-starts-by-12-may.md, decisions/DEC-010-guide-leaves-outfitter.md, decisions/DEC-011-broken-company-feed-notice.md, decisions/DEC-012-overlap-on-real-moments.md, decisions/DEC-013-departure-end.md, decisions/DEC-014-departed-guide-departures-close.md, decisions/DEC-015-who-records-a-leaver.md, decisions/DEC-016-untied-company-feed.md, decisions/DEC-017-office-names-the-guide.md, decisions/DEC-018-guide-closes-by-hand.md, decisions/DEC-019-zone-less-busy-times.md, record/track-record.md, decisions/DEC-002-guide-calendar-sync-verdict.md, context/glossary.md, context/strategy.md, signals/2026-11-18-guide-interviews.md, factory/runs/RUN-2026-12-20-6/grill-transcript.md, factory/runs/RUN-2026-12-20-6/pending-changes.md, factory/runs/RUN-2026-12-20-7/grill-transcript.md, factory/runs/RUN-2026-12-20-7/pending-changes.md, factory/line.yaml, factory/reversibility.yaml]
updated: 2026-12-20
graded: none
light: green
---

# Grade for PRD-001-grill at station grill and 18 more

## Inputs
- Output: `prds/PRD-001-grill.md`, `prds/PRD-001-guide-calendar-sync.md` as the grill amended it, `decisions/DEC-003` to `DEC-019`, and their rows in `record/track-record.md`. A rework after the fail in RUN-2026-12-20-6, graded fresh as it stands.
- Done when: "grill record has no open branches and every answer is reflected in the amended PRD"
- Definition of done: skills/grill-me/SKILL.md, with `references/grill-record.md` and `references/gap-lenses.md`
- Sources read: DEC-002, the glossary, the strategy, the guide interviews, and the grill transcripts and pending-changes files of RUN-2026-12-20-6 and RUN-2026-12-20-7 (test-result files the outputs cite). `node scripts/check-workspace.mjs` run on the workspace (only the expected "must be graded pass" lines fail) and with `--unlabelled` on the record, the PRD and each of DEC-003 to DEC-019.
- Destination: the next stations (model, prototype, stories) write workspace drafts, `write-workspace-draft`, Green; re-approving PRD-001 is Sam Rivera's own act. Everything stays inside the workspace.
- Plan: about 95 numbers, 65 `[E]` claims in the decision files and the 11 `[E]` lines the grill added to the PRD, changes 1 to 99 plus R1 to R4 traced to a before and after and a yes, 17 decision files and their confidence chains, 19 links; passes run in sequence by one agent.

## Checks
| Check | Result | Note |
|---|---|---|
| Done when | pass | 7 branches walked, 0 open; Q10 deferred with owner and date; G1 to G17 each in the PRD's Decisions and body |
| Definition of done | fail | an approved-PRD edit never shown (finding 1); two session slips (finding 4); record edited after confirmation (finding 5); DEC-010 not superseded and DEC-014 unlinked (finding 6). Gap lenses: rules 1 to 13, rows 1 to 10 and D1 to D17 each walked; every root decision has a file; no confidence above a part it rests on |
| Numbers | fail | about 95 checked: 94 traced, 1 wrong ("two rows", finding 3), 0 untraced |
| Claims | fail | decision files: L2 29 (DEC-002, glossary, strategy), L3 19 (2 signals, 17 Sam Rivera answers, each word for word), 17 baselines word for word from the pending-changes files; unsupported 0. Two PRD `[E]` lines say more than the glossary (finding 8) |
| Labels | pass | PRD stated 0.56, recomputed 70 of 125 = 0.56; all 17 decision shares match (DEC-003 0.45 to DEC-019 0.44) |
| Contract | fail | DEC-010's trade-off contradicts its own decision (finding 2) |
| Frontmatter | pass | grill record `type: grill`, `id: PRD-001-grill`, links PRD-001; decision files `type: decision`, `station: grill`, owner a person, `graded: none` |
| Links | pass | every id and source path exists |
| Voice | pass | no em dash, no banned word, headings in sentence case |
| Destination | pass | no named party's figures or contact details; the next action is Green |

## Findings
1. Major. Definition of done ("An approved PRD was changed only after the person saw and accepted each change"). PRD-001 change log, the line "2026-12-20 · Frontmatter, Decisions D2 to D11 and Related: station set to grill; the grill record and decision files DEC-003 to DEC-012 linked. No rule changed. Grill session 1, record." Evidence: RUN-2026-12-20-6 `pending-changes.md` says changes 57 to 59 were "applied as shown, with one change log line, nothing wider", and shows no before and after for that line; RUN-2026-12-20-7 `pending-changes.md` leaves 57 to 59 out ("saw them before and after and said yes"), and neither transcript holds the line. The same run treats the change log lines for changes 60 and 98 as changes needing a yes (61, 99). The record's line "Changes 57 to 59 ... on his yes" overstates it. Fix: show the line to Sam Rivera before and after, record his answer, and tick it in the record.
2. Major. Contract. `decisions/DEC-010-guide-leaves-outfitter.md`, Output contract, Trade-off: "Departures that still name the guide reopen at the next read until the office reassigns them." Evidence: the same file's Decision says such a departure "closes until the office names another guide", as do PRD-001 rule 11, D9 and D12. Change 92 left the line as it was, and Sam Rivera's fix covered only the Options cell. Fix: "Departures that still name the guide close to new bookings until the office names another guide. [I]", shown to Sam Rivera before and after.
3. Major. Numbers. Grill record, edit note, first bullet: "rules 12 and 13, two rows of who may change it". Evidence: G13, G15 and G16 each appended a row (changes 68, 74 and 78 in RUN-2026-12-20-7 `pending-changes.md`; PRD rows 8, 9 and 10), so three rows; the header's "the ten rows" is right. Fix: "three rows of who may change it".
4. Minor. Definition of done (contradictions raised as the next question; change lines shown). Grill record, edit note: the G3 and G5 order slip, and G2 settling the per-departure choice without showing DEC-002-C1. Evidence: RUN-2026-12-20-6 transcript, G2 to G5. Both are disclosed, and the record format forbids rewriting a session. Fix: none beyond the disclosure, which stays.
5. Minor. Definition of done ("The person confirmed the record"). Grill record, Changes made, the lines for changes 98 and 99. Evidence: RUN-2026-12-20-7 `pending-changes.md` records Sam Rivera's confirmation, then "Change 98 is ticked in the grill record", then change 99, made after the confirmation, also "ticked in the grill record". The confirmed text is not the text that stands. Fix: show him the final lines and record his confirmation of them, or note under Confirmation which lines came after it.
6. Minor. Definition of done (record shape). DEC-010 and DEC-014. Evidence: `references/grill-record.md` says a reversed root decision keeps its file "as it was decided", set to `superseded`, and the new file links the old one. G12 reversed G9's reopen ("That changes my G9 answer"), but DEC-010 was rewritten in place and stays `held`, and DEC-014's `links` are [PRD-001, DEC-002], not DEC-010, which its contract calls "the decision it amends". Fix: link DEC-010 from DEC-014 and DEC-014 from DEC-010 at least, or follow the superseded shape.
7. Minor. Definition of done (deferrals marked where they hold things up). PRD-001 rule 13 and rows 8 and 10 of who may change it. Evidence: each gives a guide an action "from their own login". D16's trade-off and DEC-018's check date both rest on Q10, yet these places carry no `open: Q10` and Q10's Blocks cell names only row 2. Fix: add `open: Q10` to them and list them in Q10's Blocks cell.
8. Minor. Claims. PRD-001 D1 Why and D17 Why, each `[E: context/glossary.md]`. Evidence: the glossary gives a departure "a set date ... with a start time and a meeting point". It says nothing of fields, so D1's "a departure only a date and a start time, so rule 2's overlap needs an end that no field holds today" goes past it. Nor does it say where a departure happens, so D17's "The meeting point is where the departure happens" goes past it too. Fix: keep the glossary fact under `[E]` and move the added part to its own `[I]` with its reasoning.

## Unverifiable
- PRD-001's three answers from Sam Rivera quoted before the grill (outline, rule 5, risk register): their record sits in prd-station run files outside what this grade may read. Earlier prd grades checked them word for word, and the grill did not change them.
- Edits to PRD-001 that appear in no pending-changes file: I checked every shown after-text against the PRD, and each is present or replaced by a later shown change. I cannot read an earlier copy of the PRD, so I cannot rule out an unlisted edit other than the one in finding 1.

## Assumptions to state
- Each outfitter departure names the guide or guides who lead it (D4, D12, D15). The glossary gives a departure a date, a start time and a meeting point, and no guide.
- A departure's meeting point resolves to one time zone (D17).
- Sam Rivera's yes to changes 81 to 99 lives only in RUN-2026-12-20-7 `pending-changes.md`, not in the transcript. That file is taken as the record of his answers.
- The two pilot outfitters answer Q10 by 2027-02-26. Ten decisions at 0.4 wait on it.

## Contract
- Baseline: about 95 numbers (94 traced, 1 wrong, 0 untraced); 65 decision-file `[E]` claims (29 at level 2, 19 at level 3, 17 word-for-word baselines, 0 unsupported) and 11 grill `[E]` lines in the PRD (2 say more than their source); 18 evidence shares confirmed; changes 1 to 99 and R1 to R4 traced to a before and after and a yes, one change log line never shown; 6 of 10 rubric rows pass.
- Trade-off: the cheapest fix is one more before-and-after round with Sam Rivera: the 57 to 59 log line, DEC-010's trade-off and the record's final lines. That takes one exchange, and the record's change list grows by about three lines.
- Confidence: high. Every finding rests on a file I read in full. It would fall only if an earlier copy of the PRD showed the 57 to 59 log line was shown somewhere I may not read.
- Check date: 2026-12-21, the re-grade after the doer's fixes.

GRADE: fail LIGHT: red
