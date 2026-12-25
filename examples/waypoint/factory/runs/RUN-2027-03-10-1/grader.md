---
id: RUN-2027-03-10-1-grade
type: run
title: Grade for PRD-002-grill and 11 more at station grill
status: draft
station: grill
owner: Sam Rivera
links: [PRD-002-grill, PRD-002, RISK-002, DEC-059, DEC-060, DEC-061, DEC-062, DEC-002, DEC-007, DEC-009, DEC-024, DEC-058]
sources: [prds/PRD-002-grill.md, prds/PRD-002-calendar-sync-for-solo-guides.md, prds/RISK-002-calendar-sync-for-solo-guides.md, decisions/DEC-059-guide-marks-own-booking.md, decisions/DEC-060-held-seat-can-be-paid.md, decisions/DEC-061-second-guide-ends-sync.md, decisions/DEC-062-sync-goes-on-until-14-july.md, decisions/DEC-002-guide-calendar-sync-verdict.md, decisions/DEC-007-checkout-under-way-completes.md, decisions/DEC-008-tentative-and-all-day-times-close.md, decisions/DEC-009-pilot-starts-by-12-may.md, decisions/DEC-024-held-seat-refused-at-close.md, decisions/DEC-058-release-1-is-solo-guides-only.md, factory/runs/RUN-2027-03-10-1/grill-transcript.md, factory/runs/RUN-2027-03-10-1/drafts.md, signals/2026-11-18-guide-interviews.md, signals/2026-11-20-competitor-pricing.md, signals/2026-11-24-support-thread-export.md, signals/2027-02-22-second-cause-review.md, signals/2027-02-25-data-protection-adviser-note.md, signals/2027-02-26-pilot-guides-booking-data.csv, signals/2027-03-04-engineering-estimate.md, context/strategy.md, context/glossary.md]
updated: 2027-03-11
graded: none
light: green
---

# Grade for PRD-002-grill and 11 more at station grill

## Inputs
- Outputs: the grill record, PRD-002 and RISK-002 as amended, DEC-059 to DEC-062, and the link edits in DEC-002, DEC-007, DEC-009, DEC-024 and DEC-058.
- Done when: "grill record has no open branches and every answer is reflected in the amended PRD"
- Definitions of done: grill-me, write-prd, risk-register and decision-log, with their format templates.
- Sources read: the files under `sources` above.
- Destination: the workspace, then the next station. Fixes to drafts are `write-workspace-draft` (Green); a further edit to DEC-002 would be `amend-approved-artifact` (Amber).
- Plan: the figures in the PRD, the register and the four new decisions; 50 `[E]` labels, six of them Sam Rivera's own words; every link; each answer in the transcript against the PRD. One pass, in sequence, no sub-agents.

## Grade for each output

| Output | Grade | Findings |
|---|---|---|
| PRD-002 | fail | majors 1, 2, 3; minors 5, 6 |
| DEC-059 | fail | major 4 |
| PRD-002-grill | pass | minors 7, 8, 9 |
| RISK-002 | pass | minor 10 |
| DEC-024, link edit | pass | minor 11 |
| DEC-060, DEC-061, DEC-062 | pass | none |
| DEC-002, DEC-007, DEC-009, DEC-058, link edits | pass | none |

## Checks
| Check | Result | Note |
|---|---|---|
| Done when | fail | No open branch: met. Every answer in the PRD: not met, three settled calls are missing (finding 3) |
| Definition of done | fail | grill-me: findings 3, 7 and 8. write-prd: size script exits 0 at 2,500 of 2,500 words, 28 rules. risk-register: size script exits 0 at 750 words, 12 risks. decision-log: no decision was reversed or superseded, so no impact list was due |
| Numbers | pass | All traced or recomputed, 0 wrong, 0 untraced |
| Claims | fail | The 50 `[E]` labels by level: L1 8, L2 11, L3 25, L4 5, L5 1, L6 0. One goes past its source (finding 1) |
| Labels | pass | Evidence shares recomputed and equal: PRD-002 0.74, RISK-002 0.54, DEC-059 0.31, DEC-060 0.45, DEC-061 0.36, DEC-062 0.31 |
| Contract | pass | All four new decisions carry the four parts, and no confidence tops a part it names |
| Frontmatter | pass | |
| Links | pass | New decisions are linked both ways |
| Voice | pass | The voice check passes |
| Destination | pass | No contact details or named party's figures; nothing is set to run without a person |

## Findings
1. Major. Claims. PRD-002, What this PRD decides. "The outside adviser has answered for guides who connect their own calendar, and rules 4 to 7, 20 and 23 follow that answer" is no longer true. Evidence: the adviser wrote "Keep the start and end of each busy time and nothing else about the event"; rule 5 now keeps the guide's mark, rule 7 deletes it and the rule 4 screen names the closing time, while Q8 asks whether either may be kept. Fix: add "The mark and the closing time wait for Q8."
2. Major. Definition of done. PRD-002, rule 4 and the connect screen. Rule 4 promises to tell the guide "what Waypoint keeps and when it is deleted". The screen says "We also keep the time a departure closed" and gives no deletion time; no rule gives one and Q8 does not ask. Evidence: `prd-format.md` wants the screen words changed "with when it is deleted"; the transcript's G10 says the closing time "outlives the busy time". Fix: have Sam Rivera set a deletion date, put it on the screen, and add "and until when" to Q8.
3. Major. Done when. PRD-002, rules 8, 13 and 19. Three calls Sam Rivera answered with "No veto" are only in the grill record: a calendar is read as soon as it is connected; cancelling after a clash uses today's cancellation and refund; a new 24-hour failure after a good read sends a new message. Rule 19's "once" reads against the third. Evidence: the transcript's round 1 settled list; stories are written from the PRD alone (`gap-lenses.md`). Fix: rule 8 "at once, then every 30 minutes"; rule 13 "Cancelling and refunds work as today"; rule 19 "once for each failure".
4. Major. Definition of done. DEC-059, Decision and The choice. It says the adviser is asked "whether Waypoint may keep the mark" and that with no answer "the mark is dropped". PRD-002 D10 says no answer "drops both" and names DEC-059 as its file, and `decision-home.md` says that where the two disagree the file holds. Fix: name the closing time in the Decision, and quote Sam Rivera's confirmation beside the G10 answer, which named only the mark. Recount the evidence share.
5. Minor. Definition of done. PRD-002. Places held up by Q7 and Q8 do not say so, against `prd-format.md` ("Each place a question holds up says so beside it"). Q7: rules 24 to 27. Q8: rule 24, the connect screen and the Engineering line under Dependencies. Fix: add the marks.
6. Minor. Definition of done. PRD-002, rule 28. "Waypoint checks it at once" does not say what follows, and rule 16 reopens only "when a read finds" the time free. G6 asked about moving a departure "or off one", and the answer was "At once". Fix: "closes or reopens it at once, by the busy times it holds".
7. Minor. Definition of done. Grill record, session 1. Three recommendations came with no reason: G8 "Recommend A.", G9 "The drafts assume it.", G10 "It becomes Q8." Fix: the asking cannot be redone; put the reasons to Sam Rivera with the next confirmation.
8. Minor. Definition of done. Grill record, session 1. Questions that touched a held decision did not all show its line word for word: G1 did not show DEC-002-C1, which DEC-059 quotes as context, and G7 did not show DEC-009. The hard floor, which covers titles, was shown. Fix: show both lines with the next confirmation.
9. Minor. Claims. Grill record, Changes made to the PRD. Two lines overstate. "Each before and after is in" `drafts.md`: that file's D10 still reads "drops the mark" and its change log line differs. "Cut for room, with no fact lost": the saved link row also said to "remove it and connect again", which no rule now says. Fix: bring `drafts.md` up to date and name the lost fact.
10. Minor. Definition of done. RISK-002, register order. R3 (Low, High) sits above R4 and R7 (both Medium, High). `scales.md` orders by impact, then likelihood, and R3 no longer leads as a risk with no control. Fix: move R3 below R7.
11. Minor. Contract. DEC-024, Check date. It still asks each pilot guide on 2027-06-30 "whether a traveller was refused payment for a seat held before a close". Under DEC-060 this pilot refuses nobody, so the check would read nothing and could look like a held call. Fix: on Sam Rivera's yes, move the check to the second release's pilot.

Words for the PRD: findings 1, 2, 3, 5 and 6 add about 45. Cuts that lose nothing: "Our pilot guides now have 3.5 double-bookings per 100 bookings." in Why, which Problem says (10 words, and one `[E]`, so recount the share); the "Check date" line, which the metrics table says (about 10); "Sam Rivera chose solo guides first (DEC-058)." with DEC-058 still under Related (7); "and leave the choice to them" in Scope, which rule 13 says (6); "such as a printed rota" in Non-scope (5); "Six words to know." (4). Run the size script after.

## Unverifiable
- Grill record, gap lenses: that both passes covered every rule and every row of who may change it. The transcript shows only the questions asked.

## Assumptions to state
- If sync stops after the July decision, Waypoint deletes the links and the busy times it still holds. Rules 7 and 20 cover only a time that has ended and a guide who removes the calendar.
- Few guides mark a real sale as a Waypoint booking by mistake. DEC-059 names this harm; RISK-002 does not.
- An account can stop to warn before a second guide is added. DEC-061 says no file shows it.

## Contract
- Baseline: 0 figures wrong and 0 untraced; 50 `[E]` labels, 1 beyond its source; 6 of 6 evidence shares confirmed; 7 of 10 rubric rows pass; 4 majors and 7 minors.
- Trade-off: the cheapest fix is about 45 words in PRD-002, paid for by the cuts named above, and one amended decision. Sam Rivera has to choose one new thing: when the closing time is deleted.
- Confidence: high. Every source was read in the workspace; only the gap-lens passes could not be checked.
- Check date: 2027-03-12, the re-grade after the fixes.

GRADE: fail LIGHT: red
