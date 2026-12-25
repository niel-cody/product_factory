# Outputs of RUN-2026-12-20-13

## Outputs
- `prds/PRD-001-guide-calendar-sync.md`: edits A to G and the change log line H applied exactly as drafted, on Sam Rivera's yes.
- `factory/runs/RUN-2026-12-20-12/outputs.md`: its Grade section records the fail.

## What each edit answers
- Your item 1, the major: B is the Why line you named. The sweep found three more lines that name what the legal review covers, and none that names what Waypoint keeps beyond Rule 1, Scope and rule 14, which already match. They are A (What this PRD decides, the line the grader also named), C (the Rules stage's belief) and D (Risks, Regulation). Q2 and the register row already match.
- Your item 2: E.
- Your item 3: F adds your sentence to Rule 5. G is optional. Rule 3's last sentence and Scope, Choose per departure already point to rule 5. Row 4's middle cell repeats "while the time is busy in the feed" without pointing to it, so G adds "(rule 5)" there. I recommend yes to G, so the echoes the grader listed all lead to the one definition.
- Your item 4: recorded below. No PRD change.

Not drafted: the grader's three "Assumptions to state" (support's record sits outside Rule 1, the counts are read outside the product, same-time tentative pairs are rare). None was a finding, and you did not ask for them. Say if you want any of them added as `[A]`.

## Applied on your yes
Sam Rivera's answer, through the coordinator, 20 December 2026, word for word: "Yes to A to G, exactly as drafted in RUN-2026-12-20-13, G included. Don't add the grader's three assumptions." A to G were applied as drafted, and H quotes this answer. The grader's three assumptions were not added.

## The drafts, as applied

### A · What this PRD decides, It does not decide, second line (major, sweep)

Before:
> - **What the law asks of holding a guide's busy times.** A data protection adviser answers, before any pilot (DEC-002-C7, Q2).

After:
> - **What the law asks of holding a guide's busy times, whether each is marked tentative, and the pilot counts kept for each guide (rule 14).** A data protection adviser answers, before any pilot (DEC-002-C7, Q2).

### B · Why, line 4 (major)

Before:
> 4. **The rule for what we may read is already set.** DEC-002-C1, signed by Sam Rivera, keeps the strategy's calendar data rule: read busy and free times only, never seat counts, event titles or attendees. So the scope is narrow before the build starts, and the legal question is about busy times alone. [I]

After:
> 4. **The rule for what we may read is already set.** DEC-002-C1, signed by Sam Rivera, keeps the strategy's calendar data rule: read busy and free times only, never seat counts, event titles or attendees. So the scope is narrow before the build starts, and the legal question covers only busy times, whether each is marked tentative, and the pilot counts kept for each guide (rule 14). [I]

### C · Why, Stages and their tests, the Rules row's belief (major, sweep)

Before:
> | Rules | Holding busy times is lawful in the shape this PRD scopes | No signal or context file in this workspace says what the law asks [I] | A data protection adviser's answer (DEC-002-C7, open: Q2) | The adviser names a condition the scope cannot meet, such as a consent step from the guide's other clients |

After:
> | Rules | Holding busy times, whether each is marked tentative, and the pilot counts kept for each guide (rule 14) is lawful in the shape this PRD scopes | No signal or context file in this workspace says what the law asks [I] | A data protection adviser's answer (DEC-002-C7, open: Q2) | The adviser names a condition the scope cannot meet, such as a consent step from the guide's other clients |

### D · Risks, Regulation (major, sweep)

Before:
> - **Regulation.** No signal or context file in this workspace says what the law asks of holding a guide's busy times. [I] At one outfitter, each freelance guide keeps a personal calendar because they work for other outfitters too. [E: signals/2026-11-18-guide-interviews.md] Only the guide connects that calendar (PRD-001 D2), so Waypoint holds busy times from those other outfitters only where a guide hands them over; what the law asks of that is part of the review (Q2). [I]

After:
> - **Regulation.** No signal or context file in this workspace says what the law asks of holding a guide's busy times, whether each is marked tentative, or the pilot counts kept for each guide (rule 14). [I] At one outfitter, each freelance guide keeps a personal calendar because they work for other outfitters too. [E: signals/2026-11-18-guide-interviews.md] Only the guide connects that calendar (PRD-001 D2), so Waypoint holds busy times from those other outfitters only where a guide hands them over; what the law asks of that is part of the review (Q2). [I]

### E · Open questions, Q3 (minor 1)

Before:
> | Q3 | How often must a feed be read, how long before a broken feed is reported to the guide, and what do the read and its support load cost? | Order 3, the Build stage, the broken feed line in Scope | Sam Rivera, through the engineering lead's estimate (DEC-002-C8) | 2027-03-05, a week after the reach line (PRD-001 D8) | medium (0.5): no estimate exists; the spike settles it |

After:
> | Q3 | How often must a feed be read, how long before a broken feed is reported to the guide, whether each kind of feed marks tentative times in a form the read can use, and what do the read and its support load cost? | Order 3, the Build stage, the broken feed line in Scope, the tentative row in Goals and success metrics | Sam Rivera, through the engineering lead's estimate (DEC-002-C8) | 2027-03-05, a week after the reach line (PRD-001 D8) | medium (0.5): no estimate exists; the spike settles it |

### F · Rule 5 (minor 2)

Before:
> 5. While a departure that a busy time closed is still busy in a connected feed, nobody can reopen it in Waypoint, the office included. The guide sees: "This time is busy in your connected calendar. Change it there and Waypoint opens it at the next read." The office sees: "This time is busy in the guide's connected calendar. Ask the guide to clear the busy time in their calendar, and Waypoint opens the departure at the next read." The departure stays closed.

After:
> 5. While a departure that a busy time closed is still busy in a connected feed, nobody can reopen it in Waypoint, the office included. A time marked tentative counts as busy for this rule until it leaves the feed or a read shows it free. The guide sees: "This time is busy in your connected calendar. Change it there and Waypoint opens it at the next read." The office sees: "This time is busy in the guide's connected calendar. Ask the guide to clear the busy time in their calendar, and Waypoint opens the departure at the next read." The departure stays closed.

### G · Who may change it, row 4, middle cell (minor 2, optional pointer)

Before:
> | Reopen a departure closed by a busy time | nobody in Waypoint while the time is busy in the feed, the office included | the guide; on an outfitter account, the office | The guide sees the guide's words in rule 5 and the office sees the office's words in rule 5; the departure stays closed |

After:
> | Reopen a departure closed by a busy time | nobody in Waypoint while the time is busy in the feed (rule 5), the office included | the guide; on an outfitter account, the office | The guide sees the guide's words in rule 5 and the office sees the office's words in rule 5; the departure stays closed |

### H · Change log, a new top line
Its quote is your answer to this hand-back, word for word.

> - 2026-12-20 · What this PRD decides, Why (line 4 and the Rules stage), Risks (Regulation), Q3, Rule 5 and who may change it, row 4: the legal question and the adviser's review name the tentative mark and the pilot counts kept for each guide (rule 14) wherever they are named; Q3 also asks whether each kind of feed marks tentative times usably, and blocks the tentative Goals row; a tentative time counts as busy for Rule 5 until it leaves the feed or a read shows it free. Sam Rivera's own edits after the second fail, in RUN-2026-12-20-12; shown each before and after, he answered: "<your answer, word for word>" RUN-2026-12-20-13.

Frontmatter stays `status: in-review`, `station: prd`, `graded: fail`, `light: red` until the grade passes. No label changes, so the evidence share stays 0.52.

## Minor 3, recorded, no PRD change
Your quoted answers in the change log are first-hand, and each carries your name and the date. The grader could not open them, because they are held only in run files (RUN-2026-12-20-11 and RUN-2026-12-20-12) that a grader may not read. Only the reversal quote matched a file it could open: DEC-020 call 1. DEC-020 holds your rulings on the stories only. It is not a record of your yeses to PRD changes, so it is not widened to hold them.

## Stories after these edits
Rule 5 is quoted whole in STORY-003, STORY-010 and STORY-014. Because the stories quote the PRD live, F changes those quotes. Where a criterion rests on "still busy", it gets a tentative row once the story fixes resume.

## Grade
Pass, Amber: no blocker, no major, two minors (`factory/runs/RUN-2026-12-20-13/grader.md`).
- Minor 1: rule 14 raises the second count only when a tentative time leaves the feed, but rule 5 also ends a tentative hold when a read shows the time free. Sam Rivera asked for a draft that counts both, whichever comes first, at a read that works, with rule 14's test and the Goals note to match. The draft is in RUN-2026-12-20-14, shown before and after, and waits on his yes.
- Minor 2: no change. As handed on with the pass, verify-before-send now treats Sam Rivera's quoted answers as their own record.

## Light applied
Amber, the stricter of the grader's Amber and `amend-approved-artifact` (Amber). PRD-001 now carries `graded: pass` and `light: amber`, and stays `status: in-review`.

## Waiting for you
- Your approval of PRD-001 again, as it stands after this run (the next action, `amend-approved-artifact`, Amber).
- ~~Your yes or no to the RUN-2026-12-20-14 draft for minor 1.~~ Answered yes on 2026-12-20 and applied in RUN-2026-12-20-14, with the D8 citation you asked for. Your approval now waits on the fresh grade there.
