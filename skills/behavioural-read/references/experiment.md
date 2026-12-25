# The smallest honest test

Every recommendation the read makes comes with a test small enough to run this month and honest enough to run on real people. Fill every field. A field you cannot fill is marked `[A]` with what would fill it, never left blank.

## The fields

| Field | What it holds |
|---|---|
| Behaviour | What people do today and what should change, in observable terms |
| Hypothesis | "If we <intervention>, then <people> will <behaviour>, because <mechanism>" |
| Intervention | Exactly what changes: the words, the default, the order, the moment. One change per test |
| Audience | Who sees it, how they are chosen, and who is kept out (anyone the change could harm) |
| Comparison | What they are compared with: a group who see the current version, or the same people before |
| Success measure | The one measure that shows the behaviour changed, its baseline and its source |
| Guardrail measure | The measure that must not get worse (complaints, refunds, cancellations, trust signals) |
| Size or duration | How many people or how long, and why that is enough to tell a real change from noise |
| What would disprove it | The result that means the hypothesis is wrong, stated before the test starts |
| What the data cannot see | Why people did what they did; how that will be found out (five short interviews, a one-question survey) |
| Ethics check | The person would not object if they knew how the test worked; no option in it deceives; opting out costs nothing |

## Rules

- **One change at a time.** A test that changes the words and the default together cannot say which worked.
- **Write the disproof first.** A result read after the fact bends to fit the hope.
- **Guardrail always.** A nudge that lifts bookings while complaints rise has moved the problem, not solved it. Read the guardrail at the test's size too: where the hypothesis expects more of what it counts, read it per booking or case by case, never as a raw count between arms.
- **Carry the clashes into the script.** When a clash changes who answers for a subgroup (an office for its guides, say), the intervention and the ethics line say what that subgroup's arm holds.
- **Ethics is three tests.** Each person in the test, on every side, would not object if they knew how it worked; no option deceives; opting out costs nothing, a no to the one question included.
- **Small before big.** When the comparison group would be too small to read, run it as a short qualitative test first and say so; a weak number dressed as a result is worse than none.
- **People run it.** The read designs the test. Launching it to real people is publish-or-send, and paying for it is spend-money: both Red.

## An example shape

From a read of Waypoint's guide calendar sync (illustrative, not a recorded run):

| Field | Value |
|---|---|
| Behaviour | Guides check their own calendar against Waypoint by hand before accepting a booking |
| Hypothesis | If each guide's calendar shows "Last read at 09:10, 3 busy times closed 2 departures", then guides will stop checking by hand, because the doubt, not the wait, is the pain `[A]` |
| Intervention | The one-line read summary on the guide calendar; nothing else changes |
| Audience | Pilot guides with a connected calendar; none chosen by how often they double-book |
| Comparison | Pilot guides who see the summary against pilot guides who do not |
| Success measure | Guides who report checking by hand in the week-four interview |
| Guardrail measure | Double-bookings per 100 bookings among those guides (PRD-002's headline measure, 3.5 before the pilot) |
| Size or duration | Every pilot guide, for the six weeks of the pilot; too few to read as a rate, so read as interviews `[A]` |
| What would disprove it | No fewer guides checking by hand, or more double-bookings |
| What the data cannot see | Why a guide still checks; asked in the same interview |
| Ethics check | Guides are told the summary is being tried; it states only what the read did |
