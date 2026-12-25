# The Why and its tests

The Why is the section that justifies building anything. It has two jobs. It makes the case in words a busy reader could pass on, and it sets out how each part of that case gets tested before the next stage spends more on it.

The examples use Waypoint's guide calendar sync, with figures from the files in `examples/waypoint/`. A real Why takes every figure from its own sources.

## 1. Split the known from the assumed

Draw up two lists before writing any argument.

| Known | Source |
|---|---|
| 656 double-bookings in the 12 weeks to 23 November, 2.6% of bookings, rising from 2.4% in the first four weeks to 2.8% in the last four | `[E: signals/2026-11-30-booking-funnel.csv]` |
| Five of six guides interviewed copy their availability into Waypoint by hand | `[E: signals/2026-11-18-guide-interviews.md]` |

| Assumed | The test that would settle it |
|---|---|
| Guides will link a personal calendar to a marketplace | A pilot with 50 guides who also list elsewhere; count how many connect |

Then question each assumption from first principles. What else must hold for it to be true, and do we know that? An assumption built on another assumption is two bets, and both belong in the stage table. Do not hand the idea's hypothesis back to it in new words; look for what it quietly takes for granted.

## 2. Write the governing thought

A single sentence opens the Why. It answers "why build this now?" and names the bet. Someone who reads no further should still know what we want and why.

> Trips sold on days the guide is already busy cost us refunds and guide trust, and reading the guide's own calendar should stop most of them.

The test: could a reader pass it on to a colleague from memory? If the likely reply is "so what?", the real point sits one level up. Write that one.

## 3. Support it with three to five lines

Below the governing thought sit three to five lines that hold it up. Every one is a reason (it answers "why?"), every one carries its evidence, and no two cover the same ground.

- **No overlap.** If two lines rest on the same evidence, merge them.
- **No holes.** If a sceptic could point to a missing reason, such as cost, a competitor or a regulation, either add the line or explain why it does not belong.
- **Like with like.** Keep the list to reasons only, or to steps only. Mixing an action in among reasons turns the argument into a to-do list.
- **Deliberate order.** Put the strongest line first, and say that you have.

## 4. Open with situation, complication, answer

The opening paragraph of the Why makes three moves.

1. **Situation.** A point the reader already accepts: most guides keep their real availability outside Waypoint.
2. **Complication.** What has changed or gone wrong, and why it cannot wait: the double-booking rate climbed from 2.4% to 2.8% of bookings this autumn, and double-bookings caused 71% of guide cancellations.
3. **Answer.** The bold governing thought above it is the answer. End the paragraph pointing the same way; never repeat the sentence, because a reader who meets it twice skips the second.

If the complication does not make the cost of waiting felt, find a stronger one, or ask whether the PRD should be written at all.

## 5. Build the stage table

Every PRD's Why has this table. Each row is a point where time or money gets committed, and says what must be true before going further.

| Stage | Belief | Evidence to date | Test | Kill signal |
|---|---|---|---|---|
| Problem | Double-bookings are common and expensive | 656 in 12 weeks, 2.6% of bookings `[E: signals/2026-11-30-booking-funnel.csv]` | Count refunds tagged "guide unavailable" over three months | Fewer than 1 per 100 bookings |
| Value | Guides want this enough to connect a calendar | Five of six interviewed copy availability by hand `[E: signals/2026-11-18-guide-interviews.md]` | Clickable prototype shown to five guides, run at the prototype station (`prd-to-prototype`) | Fewer than three of five connect without being prompted |
| Build | Reading busy and free times covers most cases | `[A]` | Engineering spike on the two calendar formats guides use most | Either format needs write access |
| Launch | Connected guides double-book less | `[A]` | Pilot with 50 guides, six weeks | Double-bookings among pilot guides not halved in six weeks |
| Outcome | The double-booking rate halves | `[A]` | `metrics-review` on the check date | Above 1.4 per 100 on 2027-06-30 |

How to fill it in:

- **Kill signals are numbers or dated events.** "If it does not work" is not one. Name what we would see, so nobody debates afterwards whether it happened.
- **Say what a kill means.** Stop, cut the scope, or go back to research. Add one line per stage under the table.
- **Name where a test runs** when a station does it, such as the prototype station for the Value test, so the line runs it rather than someone remembering to.
- **Tests cost less than the stage they protect.** If proving the value costs as much as building it, say so and name the risk being taken on.
- **Label the evidence.** A row with no evidence reads `[A]`, and its test goes first.
- **The bottom row is the headline metric.** Its kill signal and check date agree with the metrics table and the track record row.

## 6. Name the trade-off

End the Why with what this PRD gives up. Choose the non-scope lines that hurt and name who they hurt: "Writing trips back into the guide's calendar waits, so guides still add Waypoint trips to their own calendar by hand." Something always gives. Name the cheapest cost honestly instead of claiming there is none.

## The bar

- The governing thought stands once, in bold, and the opening paragraph leads to it without repeating it.
- Each supporting line is either sourced or labelled `[A]` with the evidence that would fill it.
- Every stage row has a kill signal that is a number or an event.
- Every line in the Why makes a point; none is a heading with nothing under it.
- The confidence in the headline bet sits next to it, with what would change it.

## Where a Why usually goes wrong

- **It repeats the idea's hypothesis.** It needs evidence and tests, not the belief stated twice.
- **The only check is after launch.** One "we will measure X after launch" leaves every earlier stage untested.
- **Evidence sorted by where it came from.** "The interviews said, then the data said" says things twice. Sort by reason.
- **A kill signal no one reads.** Unless a person or a skill looks at it on a set date, it is decoration. Give each one an owner, or route it to `metrics-review`.
