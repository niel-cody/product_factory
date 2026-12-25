# The basis format

The shape of the parts of `tests/STORY-n-basis.md` that `build-basis` writes. The basis lives only there: `check-basis` reads it and `write-scenarios` adds to the same file. The examples use Waypoint's STORY-026 and PRD-002, and were written for this page: the ids and counts are samples.

## Frontmatter

`test` frontmatter, as the [test basis format](../../story-to-tests/references/test-basis-format.md) sets out. The basis makes no claims of its own about the world: it records what the sources say.

## The parts, in order

Sources and versions, and Not covered, are headings of their own in the tests file. The rest sit under Basis.

| Part | Holds |
|---|---|
| Outline | One or two lines: the counts from step 2: criteria, example rows, brief lines, uncited rules, screens |
| Sources and versions | Source, version (last commit, or `updated <date>, uncommitted`), read or not read and why |
| Claims | One line each, below |
| Conflicts | `Q1` upward |
| Silences | `S1` upward |
| Rules in reach, not cited | The ids of the claims marked `uncited`, each with the criteria it touches and any other story whose criteria cite it |
| Not covered | Each Out of scope and Do not touch line: what it is and where it went |
| Story parts missing | A part the story contract expects and the story lacks, such as a criterion with sums and no example row; one line each |

## A claim line

```
C09 · must · AC4 · quoted "Given a readable link, When the guide connects it, Then Waypoint reads it at once and every 30 minutes."
```

Fields, in order, separated by ` · `:

1. **Id.** `C01` upward. Never renumbered, because the check report and the scenarios cite it. A claim added in a rebuild takes the next free number.
2. **Force.** `must`, `must not`, `must say` (exact words a person sees) or `must measure` (a count or figure the product keeps).
3. **Where.** The story part with its id (`AC3`, `E1`, `Must hold`, `Tests to write first`) or the source part (`PRD-002 Rule 17`, `PRD-002 row 1`, a screen path, a model invariant). Add `uncited` for a rule the story does not cite.
4. **Kind**, one of three:
   - `quoted "..."`: the source's own words, 25 words at most, carrying the whole claim. Cut with `...` only where the cut drops no condition. Where no quote of that length carries it, split the claim into two that each have one.
   - `shown: <screen>, <the state in one line>`: what a screen or prototype shows without words, such as a button greyed out while a read runs.
   - `derived from <ids>: <the step>`: a claim no single line makes, with the rules it comes from and the step taken, arithmetic shown.
5. **Marks**, any that apply:
   - `critical: money` when the claim creates or changes a value, or a document that leaves the product (a receipt, an invoice, a payout).
   - `critical: permission` when who may act depends on role or place.
   - `critical: leaves` when the claim governs what is stored, shown or exported about a person.
   - `breakable` for a never line, a limit, a permission or a refusal: it needs a negative scenario as well as a positive.
   - `illustrative: <values>, input` or `illustrative: <values>, expected` on an example row's claim. An illustrative input is a test choice and can stand; an illustrative expected value is a question for the owner.

## Conflicts and silences

```
Q1 · AC2 · STORY-n says "<words>" (AC2) · PRD-n says "<words>" (Rule 4) · Which holds when <case>? · high: changes a refund
S1 · AC4 · Nothing says what happens when a guide connects a link that is already connected · Is it refused, or added as a second calendar? · not high: it closes the same departures either way
```

Each line names the criterion it bears on, every version with its source, one question, and the consequence: `high` with its reason where money, a permission or what leaves the product turns on the answer, otherwise `not high` with its reason. A conflict between a screen and the PRD names both. A silence is never filled with a likely answer.

## Worked example: STORY-026

Sources: STORY-026, PRD-002, the grill record, MOD-002, DES-001 with the five screens the brief names, and the glossary, each with its last commit. An excerpt of the claims:

```
C06 · must · AC3 · quoted "Given a link Waypoint cannot read, When the guide connects it, Then Waypoint refuses it at once, says why" · breakable
C07 · must not · AC3 · quoted "Given a link Waypoint cannot read ... saves nothing" · breakable
C08 · must say · AC3 · quoted "We could not open that link. Check it and try again." · breakable
C11 · must · AC5 · quoted "When a read finds a busy time, tentative and all-day included, Then only those it overlaps close." · breakable
C17 · must say · AC8 · quoted "support only "Busy (connected calendar)"" · critical: permission · breakable
C26 · must · E7 · derived from E7, Rules 11 and 12: 12:00 to 14:00 in London is 13:00 to 15:00 in Chamonix; the departure ends at 13:00, so they only touch and it stays open. Arithmetic checks · illustrative: the date and times, input
C34 · must not · PRD-002 Rule 17 · uncited · quoted "If a calendar cannot be read, every departure it closed stays closed until a read works or the guide removes the calendar."
C36 · must · connect-form.html · shown: connect-form.html, the button cannot be pressed twice while the first read runs
```

- AC3 became three claims. C06 and C07 are apart because a build can refuse the link and still save it, and one test would hide that. C08 holds only for a link that opens nothing.
- E7's expected result, open, comes from Rules 11 and 12, not from the row; only its inputs are illustrative, so it can be tested today.
- C34 is in reach of AC4 and AC5: a calendar connected now may fail at a later read. STORY-026 does not cite Rule 17, and STORY-030's criteria do, so the Rules in reach line names STORY-030 and `write-scenarios` will look for its covering scenario there.
- S1 above is a silence in this story. Its conflicts list reads `none`.
- Not covered holds the Out of scope lines, such as Reopening, handed to STORY-027, and Clashes, handed to STORY-028.
