# Outputs of RUN-2026-12-20-10

## Outputs
- `stories/.gitkeep`
- `stories/STORY-001-connect-a-calendar-so-busy-times-close-departures.md`
- `stories/STORY-002-judge-overlap-at-the-edges-of-a-departure.md`
- `stories/STORY-003-keep-a-busy-departure-closed-until-the-calendar-frees-it.md`
- `stories/STORY-004-tell-the-guide-when-a-busy-time-hits-a-booking.md`
- `stories/STORY-005-show-the-guide-when-each-calendar-was-last-read.md`
- `stories/STORY-006-keep-departures-closed-while-a-calendar-cannot-be-read.md`
- `stories/STORY-007-remove-a-calendar-to-put-its-dates-back-on-sale.md`
- `stories/STORY-008-ask-guides-to-write-phone-bookings-into-their-calendar.md`
- `stories/STORY-009-show-the-office-its-undecided-departures-before-any-read.md`
- `stories/STORY-010-let-the-office-choose-which-departures-a-busy-time-closes.md`
- `stories/STORY-011-tie-the-company-booking-feed-to-one-guide.md`
- `stories/STORY-012-connect-a-guides-own-calendar-on-an-outfitter-account.md`
- `stories/STORY-013-close-a-leaving-guides-departures-until-another-is-named.md`
- `stories/STORY-014-let-a-named-guide-close-an-outfitter-departure-by-hand.md`
- `stories/STORY-015-show-travellers-a-closed-seat-with-no-sync-claim.md`
- `stories/STORY-016-tell-the-office-when-a-busy-time-hits-a-booking.md`
- `stories/STORY-017-tell-the-office-when-a-company-feed-stops-being-read.md`
- `stories/STORY-018-record-that-a-guide-has-left.md`
- `stories/STORY-019-keep-the-pilot-counts-for-each-guide.md`
- `factory/runs/RUN-2026-12-20-10/input.md`: the board, Sam Rivera's switch-off call, PRD-001's approval, the cut, the conflicts, the homes table and the rules every story inherits
- `factory/runs/RUN-2026-12-20-10/source-check.md`: the first-round and second-round source-check lists, word for word, what was fixed after each, and the plan
- `factory/runs/RUN-2026-12-20-10/audit.md`: the label audit and the self-audit, rounds 1 to 3
- `factory/line.yaml`: model, prototype and design-review switched off, Sam Rivera's call
- `prds/PRD-001-guide-calendar-sync.md`: `status: approved` and its change log line
- `record/track-record.md`: the prd-to-stories row
- `decisions/DEC-020-prd-001-story-rulings.md`: Sam Rivera's rulings on the stories, which the stories cite

Nineteen stories, ~~14 S and 5 M~~ 12 S and 7 M (STORY-014 and STORY-019 resized to M in RUN-2026-12-20-16), each `status: draft`, `graded: none`. Fourteen were reworked against the first-round source checks; four (STORY-015 to STORY-018) were split out of STORY-001, STORY-010, STORY-011 and STORY-013 in that rework. All eighteen were fixed against the second-round checks in a third round, and STORY-019 was added as Rule 14's home.

## Grade
Not graded yet. Separate passes come first, and none is run by the doer:
1. Source checks (prd-to-stories step 5), a fresh checker per story, seeing only the story file, `prds/PRD-001-guide-calendar-sync.md`, `prds/PRD-001-grill.md`, `decisions/DEC-020-prd-001-story-rulings.md` and `context/glossary.md`, with sibling stories only to confirm a hand-off or home the story names. Due: the second check of STORY-015 to STORY-018, and the first and second checks of STORY-019. STORY-019 quotes Rule 14 as applied in RUN-2026-12-20-14, so its checks no longer wait. Each list goes into `source-check.md`.
2. Then verify-before-send, seeing the stories, the stories station's `done_when`, the prd-to-stories Definition of done and the sources the stories cite, plus `source-check.md` as a test-result file.

The workspace check passes.

## Light applied
None. The stories, splits included, are write-workspace-draft, Green. The changes to `factory/line.yaml` and PRD-001's status were made on Sam Rivera's words, quoted in `input.md`.

## What happened
Sam Rivera switched model, prototype and design-review off, now marked skipped under `enabled: false`, and approved PRD-001 again. The stories were reworked against 166 first-round fails by pointing to each fact's home in the homes table, and four that grew past 400 words were split. Sam Rivera then ruled on every conflict and question put to him; each ruling is recorded in `input.md` and quoted in the stories it changed. PRD-001 was unchanged by those rulings. Sam Rivera later reversed the STORY-001 OQ3 ruling; RUN-2026-12-20-11 amends Rule 1, sets PRD-001 back to in-review and puts STORY-001 and STORY-002 back to keeping the tentative mark. Stopped for the second-round source checks.

Third round: after PRD-001 passed in RUN-2026-12-20-13, the 188 round-2 fails were fixed by pointing to each fact's home, every ruling now cites DEC-020, the tentative case from Rule 5 as amended went into STORY-003, STORY-010 and STORY-014, and STORY-019 was drafted. Eight clashes are held as open questions for Sam Rivera. Stopped for the checks above.

After the third round: Sam Rivera ruled the eight clashes and three other owner questions, recorded as DEC-020 calls 15 to 25 and cited in STORY-003, STORY-005, STORY-006, STORY-011 to STORY-014, STORY-016, STORY-017 and STORY-019; `source-check.md` lists the changes under Rulings after the third round. He left STORY-009 OQ1 and STORY-013 OQ1 as team calls, owner Sam Rivera with the engineering lead, by 2027-01-08. He said yes to RUN-2026-12-20-14, which is applied, so STORY-019 now quotes Rule 14 as PRD-001 holds it. All nineteen stories stay between 257 and 400 words. Stopped for the checks above.

## Waiting for you
- ~~The eight clashes and three other open questions listed in `source-check.md`, under Fixes made after round 2, each with you as owner.~~ Ruled 2026-12-20, DEC-020 calls 15 to 25.
- ~~Your yes or no to RUN-2026-12-20-14, which STORY-019 is written against.~~ Yes, 2026-12-20; applied.
- STORY-011's new OQ1: the words that refuse a second company feed to a guide who has one, which the PRD does not give.
- The remaining owner calls (screen words, Q2, Q3, Q10) stay open in the stories, with you as owner.
- STORY-001, STORY-011 and STORY-012 wait on the prototype station's Value test, as you ruled.
