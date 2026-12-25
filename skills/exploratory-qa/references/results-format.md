# The results format

One file per story, `tests/STORY-n-results.md`, holding what happened on one build. `tests-to-bugs` reads it. **At most 900 words.**

## Frontmatter and top lines

As `standards/artifact-frontmatter.md` sets out: `id: STORY-091-results`, `type: test`, `station: verify`, `status: draft`, `links` naming the story and its basis, `sources` naming the basis and the build notes. It makes no claims about the world, so it has no `evidence` field.

Under the title:

```markdown
Build: commit 4f2a9c1, on the test copy at localhost:3000, 2027-04-05
Run by: Asha Okafor, not the builder
Data: invented, test guide account
Counts: 7 pass, 1 fail, 1 blocked, 1 not run
```

## Results

```markdown
| Row | Result | Seen | Evidence |
|---|---|---|---|
| S01 | pass | Status reads "Closed" | |
| S04 | fail | Status reads "Open" after the read; F01 | [screen](evidence/STORY-091/S04.png) |
| S06 | blocked | F01: the departure never closes, so it cannot be reopened | |
| S10 | not run | Held: waits on Sam Rivera, OQ1 | |
```

One row for every live scenario in the basis, with its id. The rows above are an example, on the example story in `prd-to-stories`.

| Result | Use it when | Always add |
|---|---|---|
| **pass** | The set-up was done, the action taken, and the exact value seen | What was seen. Evidence too, on money, permission, safety or personal data |
| **fail** | The same, but the value seen was a different one | What was seen, the finding's id, and evidence |
| **blocked** | Something outside the row stops it running | The blocker: a finding, a missing account, a part not built |
| **not run** | Nobody ran it, or its set-up was not done | Why |

Count a row as tried by hand only when the evidence file holds it. A second way to show a fault needs its own comparison: run it beside a store where the thing never happened, or leave it out.

- **Set-up not done is not run, never fail.** A fail sends someone looking for a fault in the build.
- **Half checked is not a pass.** Split the row: `S07a` pass, `S07b` not run. The script accepts letters after an id.
- **A row only a script ran.** Someone other than the builder must have run it on this build. It is a `pass`, with "Scripted run only" in the Seen cell and the run named under the title. Run by hand every money, permission, safety and personal data row, and any row whose check was never seen to fail.
- **A simulated part cannot pass a row that depends on it.** Mark it blocked by the simulation.
- **Contradictions.** One row that gives two answers, or two rows that cannot both be true, are rerun from a clean start. If they still disagree, record a fail with both values and how many times each was seen.
- **A row that says something is deleted, or never kept.** Search every file the product writes, its logs and sent messages included, for the thing itself, its time and its count. The pass reads "0 in all <n> files", with the files named. Then compare what is stored with a run where it never happened: a leftover mark, an id that counts up, or log lines either side of two times can give away a moment that no file holds. If any is left, even one you think is allowed, it is a question for the owner, never a pass with a note, because the tester who signs it off reads past a note.
- **The basis has `money` and `permission` marks but none for safety or personal data.** Add `safety` or `personal data` at the start of the Seen cell for those rows, so the script asks for evidence.

## A new build

Change the Build line and set every row to `not run`, with its last result in the Seen cell: `Last: pass on 4f2a9c1`. Then rerun. A small change can break something far away, so rows are not carried over because "that part didn't change". Findings stay, each marked `seen again on`, `not seen on` or `not retried on` the new build.

## Findings

One block each, F01 upward across the whole release, so each number is used once. Never renumber:

```markdown
### F01: An all-day busy time does not close the departure
- From: S04
- Steps: 1. Sign in as the test guide. 2. Add an all-day entry on 13 March. 3. Run the read. 4. Open the departure.
- Expected: "Closed" (E4, Rule 1)
- Seen: "Open", 3 times out of 3
- Evidence: [screen](evidence/STORY-091/S04.png)
```

Say what happened, not why. A guess at the cause goes on its own line as `Maybe:`. No severity here: `tests-to-bugs` rates each finding with the whole release in view. Where no rule or criterion says what should happen, write `Expected: nothing says; ask <owner>`.

## Charters

The write-ups from [the charter guide](charters.md). A charter across two stories goes in the file of the story built later, and names both.
