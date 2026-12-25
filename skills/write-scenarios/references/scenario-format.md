# The scenario format

The Scenarios part of `tests/STORY-n-basis.md`, and the rules each row follows. The example uses Waypoint's STORY-026 and the claim ids from the sample in the [basis format](../../build-basis/references/basis-format.md).

## The table

| Id | Claims | Gaps | Given | When | Then | Marks | Value from |
|---|---|---|---|---|---|---|---|

- **Id.** S01 upward. Never renumbered; a scenario whose claim is gone stays, marked `retired`.
- **Claims.** Every claim id the scenario tests. A follow-on reads `After S07` here, then its claim id.
- **Gaps.** The gap ids it rests on, or blank.
- **Given.** The start, with every value the result depends on, including the before value of anything a negative says must not change.
- **When.** One action.
- **Then.** A single checkable value and where to look for it (two only as the rule below allows), such as a total, a number of seats, a state, or words on screen quoted exactly. Write out any sum. A held row reads `Ask owner: <question> (G0n)`.
- **Marks.** Any of: `money`, `permission`, `leaves`, `negative`, `breakable`, `held`, `proposed`, `retired`. A row written for a bug found on a build also names it, `BUG-004`.
- **Something must be gone.** Say what may still differ between a store where it happened and one where it never did. "The date is deleted" passes while a leftover mark still gives it away.
- **Value from.** Where the expected value comes from: an example row, a rule, a decision, a screen. Never a build.

Results never go in this table. They go in `tests/STORY-n-results.md` at station 13, so a rerun of this step can never overwrite one.

## Rules for each row

- **Every scenario tests a claim.** A scenario that tests nothing in the basis tests the writer's idea of the product.
- **No value, no scenario.** "Works", "behaves correctly" and "is handled" cannot fail. Write what a person would see or count.
- **Name which, not only how many.** Ask what a wrong build would show, and check the row would fail on it. "One calendar connected" passes when the wrong one was removed: write which one. Two guides with the same numbers pass when swapped: give them different ones. A list needs "and no others".
- **One check.** Two values in one Then means a failure does not say which broke. Split the second into a follow-on. The exception is an example row with two results, or a refusal and what stayed as it was: write both in one Then, lettered (a) and (b). A result then names the letter that failed.
- **Negatives come in pairs.** Check the refusal and its message, and what stayed as it was, compared with its starting value: as (a) and (b) in one scenario, or as two. A refusal with the right words and a changed record is still a fail.
- **No repeats.** An example row that cannot fail unless another row's scenario does gets no scenario of its own. The scenario that proves it cites both rows in Value from, and says why. Aim for 10 to 14 rows; 16 is the limit.
- **Illustrative inputs stand; illustrative expected values wait.** The date of an example is a test choice. The amount it should charge is a decision.

## Where extra scenarios come from

After the example rows, look for what they miss:

| Source | Ask |
|---|---|
| Boundaries | Each edge in the check-basis criterion lenses that applies: nothing, one, the limit, one over, very large, fractions, minute boundaries |
| Decision tables | Where two or three conditions combine, one row per combination that changes the result |
| State changes | Each state the thing can be in before the action, and each it can end in |
| Permissions | Each role allowed and each refused, in each place |
| Time | Before, on and after a date or a deadline; two actions close together |
| Existing data | Records already there: duplicates, old formats, the maximum already reached |
| Failure part way | What holds if the action stops halfway, and what the person sees |

## The waits-on line and Not covered

Above the table: `Waits on: none` or `Waits on: STORY-026 (its read closes the departure this story reopens)`.

Below it, Not covered takes one line per thing a reader might expect tested here: what it is, and why not here, by id. `Covered by STORY-030-basis S04` for an overlap; `handed to STORY-027 (Out of scope)` for a hand-off; `held in STORY-030, no test file yet` where the holder has not been written.

## Worked example: STORY-026 (an excerpt)

Waits on: none.

| Id | Claims | Gaps | Given | When | Then | Marks | Value from |
|---|---|---|---|---|---|---|---|
| S01 | C11, C23 | | An open departure in Chamonix, 12 June 2027, 09:00 to 13:00; a connected calendar with a tentative time, 12:59 to 15:00 | The read runs | Departure state: Closed | breakable | E4; Rule 9: 12:59 is before 13:00, so they overlap |
| S02 | C13, C24 | | S01's departure; busy 07:00 to 09:00 instead | The read runs | Departure state: Open (was Open) | negative, breakable | E5; Rule 11: it ends at 09:00, so they only touch |
| S05 | C07, C20 | | A guide with 0 connected calendars; a link to a web page | The guide connects it | Connected calendars: 0 (was 0) | negative, breakable | E1; AC3 |
| S06 | C08, C21 | | As S05, but the link opens nothing | The guide connects it | They read "We could not open that link. Check it and try again." | negative | E2; AC3 |
| S07 | C06 | G01 | As S05, but the link opens a PDF | The guide connects it | Ask owner: what does the refusal say when the link opens a file that is not a calendar? (G01) | negative, held | AC3 gives "says why" and no words for this case |
| S12 | C17, C18, C29 | | S01's departure; busy 10:00 to 11:00, titled "Dentist" | The read closes it, and a support agent views it | (a) They see "Busy (connected calendar)". (b) "Dentist" on the page: 0 times | permission, leaves, negative | E10; AC8; Rule 5 |
| S15 | C11 | G02 | S01's departure; busy 07:00 to 09:01 | The read runs | Departure state: Closed | proposed | Rule 9: 09:01 is after 09:00, so they overlap |

E6 (busy 13:00 to 15:00) needs no row of its own: E7's scenario, 12:00 to 14:00 in London, is the same time in Chamonix, so it cites both.

Not covered, in part: reopening, handed to STORY-027 (Out of scope); Rule 17 (C34), held in STORY-030, no test file yet.

S07 is held, so S05 and S06 run today and still prove that nothing is saved and that one refusal has its words. S15 carries a value from Rule 9, but runs only once the owner says yes to G02, because it adds a row to an approved story.
