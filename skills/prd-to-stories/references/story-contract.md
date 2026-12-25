# The story contract

What a story file holds and the checks it must pass. `prd-to-stories` writes to this contract, and `story-to-tests` reads by it.

**A story is at most 700 words in total, build brief included, and reads in two minutes.** The PRD is the home of every rule. The story says, in plain words, what a person will see, and cites the rule by id. Past 700 words the story is two stories, or it is repeating the PRD.

## The parts, in order

| Part | What goes in |
|---|---|
| **Story** | One sentence naming a panel persona, then the size line: `Size: S, about two days.` |
| **Acceptance criteria** | Three to eight, tagged, Given/When/Then, each citing its PRD rule |
| **Examples** | A table of real cases, with the boundary rows |
| **Out of scope** | One short line per thing a reader might expect here, naming the story or later PRD that holds it |
| **Open questions** | Each with an owner and a date. With nothing to ask, `None.`; where a criterion is tagged with a question the PRD holds, `None new.` and its id |
| **Build brief** | What to build, must hold, tests to write first, do not touch, done. See `build-brief.md` |

Say a thing once. Leave out the problem and its evidence, because the PRD holds them. Leave out quoted rules, field lists, data shapes and notes on who else holds what.

Frontmatter follows `standards/artifact-frontmatter.md`. `links` lists the PRD first, then any story this one waits on. Add `release: 2` only to a story held for a later release, so the scripts can skip it.

## Acceptance criteria

- Tag first: `@STORY-091 @AC1`, counting up with no gaps. Written as unticked boxes; tick one only with proof, a passing test or a dated check.
- Write what the person sees or what holds afterwards, never a component, table or field.
- State the behaviour in your own plain words and close with the source: `(PRD-090: Rule 2)`. A row of the who may change it table is `row 1`, a decision `D4`.
- Keep every condition that changes the result. "Closed by nothing else" is short, and dropping it changes the rule.
- One unhappy path at least. A ninth criterion means two stories.
- Words a person reads on screen are quoted in full once, in the criterion that shows them. Another story that shows them cites that criterion. If the PRD gives no words, ask for them in an open question.
- With nothing to cite, it is an open question, not a criterion.

## Examples

- Rows run E1 upward. Each names its criterion and its source.
- Every criterion with a time, quantity or sum of money has a row. Add the boundary rows that apply: exactly on the limit, one past it, zero, and for times, touching at each end and all day.
- A value copied from a source names it. Any other value is marked `illustrative`, because nobody has decided it. A calculated value shows the sum.

## Open questions

`- OQ1: <question>? Owner: <name>, by <date>. Blocks: AC4.` Tag each criterion it touches `open: OQ1`; for a question the PRD holds, tag `open: Q3` and do not ask it again. Two sources that disagree are an open question. Never pick a side.

## A whole story

The rules and the story below are an example written for this page, not a real PRD.

> 1. A busy time in a guide's connected calendar closes every departure of theirs it overlaps.
> 2. Times that only touch do not overlap.
> 3. A departure closed only by a busy time opens again when that time goes.
> 4. While the calendar is still busy, nobody can reopen the departure by hand.
> 5. A read never changes a booking.

```
---
id: STORY-091
type: story
title: Close a departure when the guide's calendar is busy
status: draft
station: stories
owner: Sam Rivera
links: [PRD-090, STORY-090]
sources: [prds/PRD-090-calendar-read.md]
updated: 2026-12-22
graded: none
light: green
---

# Close a departure when the guide's calendar is busy

## Story

As PER-001, the solo guide whose real calendar lives elsewhere, I want a busy time in my calendar to close my departures, so that I stop selling days I have already filled.

Size: M, about three days.

## Acceptance criteria

- [ ] @STORY-091 @AC1 Given a departure open for booking, When a read finds a busy time that overlaps it, Then it closes to new bookings. (PRD-090: Rule 1) open: OQ1
- [ ] @STORY-091 @AC2 Given a departure open for booking, When a read finds a busy time that only touches its start or end, Then it stays open. (PRD-090: Rule 2)
- [ ] @STORY-091 @AC3 Given a departure closed by one busy time and nothing else, When a read finds that time gone, Then it opens again. (PRD-090: Rule 3)
- [ ] @STORY-091 @AC4 Given a departure whose busy time is still in the calendar, When the guide tries to reopen it, Then it stays closed and they see "Your calendar is busy then. Change it there first." (PRD-090: Rule 4)
- [ ] @STORY-091 @AC5 Given a departure with bookings, When a read closes it, Then every booking stays as it was. (PRD-090: Rule 5)

## Examples

Every row uses one departure, 09:00 to 13:00 on 13 March 2027 (illustrative).

| ID | AC | Given | When | Then | Source |
|---|---|---|---|---|---|
| E1 | AC1 | Open | Busy 12:59 to 15:00 | Closed | Rule 1; times illustrative |
| E2 | AC2 | Open | Busy 07:00 to 09:00 | Open | Rule 2; times illustrative |
| E3 | AC2 | Open | Busy 13:00 to 15:00 | Open | Rule 2; times illustrative |
| E4 | AC1 | Open | Busy all day | Closed | Rule 1 |
| E5 | AC3 | Closed by E1's busy time | That time is deleted | Open | Rule 3 |
| E6 | AC4 | Closed by E1's busy time | The guide presses reopen | Closed, with AC4's words | Rule 4 |
| E7 | AC5 | Two seats booked | Busy 10:00 to 11:00 | Closed, two seats still booked | Rule 5; seats illustrative |

## Out of scope

- Connecting the calendar: STORY-090.
- Telling the guide that a busy time hit a booking: STORY-092.
- Departures run by an outfitter: a later PRD.

## Open questions

- OQ1: Does a time marked tentative count as busy? Owner: Sam Rivera, by 2027-01-15. Blocks: AC1, for tentative times only.

## Build brief

**What to build.** After each read, compare the guide's busy times with their departures, then close or open each one.

**Must hold.**
- A read never cancels, moves or refunds a booking (Rule 5).
- The reopen refusal holds on every screen that can reopen a departure (Rule 4).

**Tests to write first.** Name each by story and criterion.
- Unit, AC1 and AC2: overlap by one minute closes, touching does not. Fails if E2 or E3 closes.
- Integration, AC3: a deleted busy time reopens the departure. Fails if E5 stays closed.
- Integration, AC5: closing leaves bookings alone. Fails if E7 loses a seat.
- End to end, AC4: the guide presses reopen and is refused. Fails if the departure opens.

**Do not touch.** The booking and payment flow.

**Done.** Sam Rivera and Asha Okafor approve the tests before the build starts, every test passes in the build checks, and Asha Okafor signs off.
```

## The checks

Both scripts take a folder or a list of files, skip superseded stories, and with `--release n` skip those held for a later release.

- `scripts/count-words.mjs`: 700 words at most, counting everything under the frontmatter; three to eight criteria; a size that fits its days.
- `scripts/check-set.mjs`: tags in order; every criterion cites the PRD; every example row names a real criterion; every id cited exists in the PRD; every question has an owner and a date; every story named exists; every PRD rule is in at least one story.

A person or a fresh reader checks the rest: the criterion says what its rule says, and nothing the PRD settles is missing. See `source-check.md`.
