# Outputs of RUN-2026-12-20-11

## Outputs
- `prds/PRD-001-guide-calendar-sync.md`: Rule 1 amended, frontmatter set back to in-review and graded none, one change log line
- `stories/STORY-001-connect-a-calendar-so-busy-times-close-departures.md` and `stories/STORY-002-judge-overlap-at-the-edges-of-a-departure.md`: back to keeping the tentative mark
- `factory/runs/RUN-2026-12-20-10/input.md`: the reversal as a new Rulings row under the old one
- `factory/runs/RUN-2026-12-20-11/input.md` and `audit.md`

## Applied to PRD-001, on Sam Rivera's yes
Rules, Rule 1.

Before:
> 1. Waypoint stores only the start and end of each busy time from a feed. A tester who connects a feed with titled events, locations and attendees finds none of them in anything Waypoint stores, shows or exports.

After:
> 1. Waypoint stores only the start and end of each busy time from a feed, and whether the feed marks it tentative. A tester who connects a feed with titled events, locations and attendees finds none of them in anything Waypoint stores, shows or exports.

Frontmatter, as Sam Rivera directed.

Before:
> status: approved
> graded: pass

After:
> status: in-review
> graded: none

Change log, a new first line (before: none), extended after the Scope yes.

After:
> - 2026-12-20 · Rules 1 and Scope, Read busy and free times only: Waypoint also stores whether the feed marks each busy time tentative, because D7's count of closures from tentative times that never firmed up needs it. Sam Rivera reverses his ruling on STORY-001 OQ3 in RUN-2026-12-20-10 ("I was wrong. D7's count needs to know which busy times were tentative, so we keep the flag. Amend Rule 1 as you first recommended.") and said yes to the new Rule 1 text, and then to the Scope line as drafted, each shown before and after. Frontmatter: status in-review and graded none, because an approved PRD that changes needs a fresh grade and Sam Rivera's approval again. RUN-2026-12-20-11.

## Drafted for your yes, then applied
One more line in PRD-001 no longer agreed with the amended Rule 1. Recommended: yes.

Sam Rivera's answer, through the coordinator, 20 December 2026: "Yes to the Scope line exactly as you drafted it in RUN-11's outputs.md: "…each busy time, whether the feed marks it tentative, and nothing else."" Applied as drafted.

Scope, Read busy and free times only.

Before:
> - **Read busy and free times only.** From each feed, Waypoint keeps the start and end of each busy time and nothing else. DEC-002-C1 rules out event titles and attendees, and this PRD drops descriptions and locations too, so titles, descriptions, locations and attendees are dropped as the feed is read and never stored or shown (DEC-002-C1).

After:
> - **Read busy and free times only.** From each feed, Waypoint keeps the start and end of each busy time, whether the feed marks it tentative, and nothing else. DEC-002-C1 rules out event titles and attendees, and this PRD drops descriptions and locations too, so titles, descriptions, locations and attendees are dropped as the feed is read and never stored or shown (DEC-002-C1).

Why: its "and nothing else" contradicted Rule 1. On the yes, the change log line for this run names the Scope line too, and STORY-001's OQ4 on the clash is gone.

## Checked, no change needed
- Goals and success metrics, the tentative closures row: its source, "feed records by guide, with each tentative time's later status", can now be read. Each read stores the mark, so a later read shows whether a tentative time firmed up, was cleared or stayed tentative. No wording change is needed.
- Decisions D7: "Busy and tentative times close a departure" and "The pilot counts closures from tentative times that never firmed up" agree with the amended Rule 1.
- Risks, Personal data: "the read has to drop them before anything is kept (rule 1)" still holds. A tentative mark is not a title, description, location or attendee, and DEC-002-C1 rules out only titles and attendees.
- Risks register and Q2: both already name rule 1 as something the data protection answer may change. The mark is one more thing that answer covers; no wording change.
- Rule 1's test sentence does not test the mark. Your after text is exact, so it is unchanged. STORY-001 AC4 and E9 test the mark.

## Grade
Fail, red, by verify-before-send in this folder's `grader.md`: two majors and four minors. Major 1: the Goals row for closures from tentative times reads data no rule keeps. Major 2: the change log line paraphrases Sam Rivera's yes to the Rule 1 text and to the Scope line instead of quoting them. Minors: `light: green` on an Amber change; Rule 1's test leaves out descriptions; two Goals baselines put inference under `[E]`; `station: grill` after a run at station prd.

The rework is RUN-2026-12-20-12. Every change it makes to PRD-001, the frontmatter that records this fail included, is drafted there and waits for Sam Rivera's yes, so PRD-001 still reads `graded: none` and `light: green` until he answers.

## Light applied
Amber. Rule 1 and the Scope line were each changed only on your yes to the exact text.

## Waiting for you
- Your yes to the rework drafted in RUN-2026-12-20-12, then its fresh grade, then your approval again once it passes.
