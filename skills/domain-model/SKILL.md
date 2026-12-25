---
name: domain-model
description: >-
  Writes a PRD's domain model: one word, one meaning, invariants walked with worked numbers, events and
  edges, checked against every rule already written, each break raised as a question for the owner. Use
  for "model the domain", "walk the numbers on this PRD", "check the invariants", "does this break a rule
  we have". Do NOT use to pressure-test the PRD (grill-me), to write it (write-prd) or to grade a
  document (verify-before-send).
license: Apache-2.0
metadata:
  tier: job
  stage: define
  station: "6"
  status: new
  tested-on: claude-opus
---

# Domain model

## What it is

Station 6, optional: it runs when a PRD touches quantities, money, inventory, scheduling or permissions. It writes one release's rules on one page: what each word means, what changes together, and the few things that must always be true, each tried with numbers. Stories trace their criteria to its invariants and test bases check against them. It speeds up the whiteboard session where an engineer and a product person argue about what "available" means.

The one principle: **walk the numbers, do not read the words.** A rule can read well and still lose a seat when a refund lands halfway through a checkout. A few worked numbers show it, and they fit in a small table. A model nobody finishes reading protects nothing.

## The map

| Reads | Writes |
|---|---|
| The PRD (`prds/PRD-n`), its grill record and every decision it links, through the docs adapter | `models/MOD-n-<slug>.md`, `type: model`, `station: model`, status `draft`, through the docs adapter |
| Every model in `models/` that shares a term with the PRD | One row per break in `record/track-record.md` |
| `context/glossary.md`, `context/strategy.md` (constraints), and any decision that links the PRD | `audit.md` in the run folder |
| The vertical starter's `vocabulary.md`, if `.factory/config.yaml` names one | |

When the docs adapter's tool is not reachable, write the file in `models/` and say so.

## Mode

| Action | Class | Light |
|---|---|---|
| Write or redraft the model while it is `draft` or `in-review` | write-workspace-draft | Green |
| Change a model a person has approved, an existing invariant included | amend-approved-artifact | Amber: show the invariant before and after with its why, and wait |
| Write the model into a docs tool other than files | write-external-tool | Amber |
| Share the model outside the workspace | publish-or-send | Red |

The skill never settles a break and never edits the PRD. A break goes to the PRD's owner, and only a decision they make settles it.

## Workflow

1. **Fix the release.** Open the PRD, its grill record and its decisions. Note the PRD's id, status and `updated` date, the release it names, and what the model leaves out. Model that release only: a rule for a later release waits for that release's PRD. Done when the version and the release are written.
2. **Load the earlier models.** List each invariant in `models/` that shares a term with the PRD. If there are none, the header says so, because then only the PRD and its decisions were checked. Done when the list, or "none", is written.
3. **Show the outline.** In under 20 lines: the terms, the things that change together, and up to eight invariants (`INV-1` and on, ids never reused). If there are more than eight, merge those that protect the same quantity. If there are still more, tell the PRD's owner the release holds too much, and name the ones over; never drop one in silence. Done when the person confirms or corrects the outline.
4. **Write the page.** Follow [the model format](references/model-format.md). Label every claim `[E: path]`, `[I]` or `[A]`. Where the sources are silent on a rule, raise the silence as a break; never fill it, because an invented rule reads as the owner's when it is yours. Done when every section is present.
5. **Work the numbers.** Give each invariant one table of three to six cases, chosen as [the checks](references/checks.md) set out, with the case most likely to break it marked `Hardest:`. Work each case out from its own numbers. Done when every invariant has its table and every row says whether the rule holds.
6. **Check for contradictions.** Set each invariant against the PRD's rules, its decisions and the earlier invariants from step 2. List only the pairs that change or break. Count the pairs that hold in one line of the header. Done when every pair that shares a term is listed or counted.
7. **Raise the breaks.** Each break, silence or proposed change is one reconciliation row: two to four options in a few words, your recommendation first, an owner, a date and a confidence. Offer `grill-me` to put the questions one at a time. The answer is recorded as a decision first; only then does the row cite it and close. Done when every row is open with an owner and a date, or cites the decision that settled it.
8. **Check, record and grade.** Run `node scripts/check-size.mjs <file>` from this skill's folder. It fails a model over 1,500 words, over eight invariants, or with a table outside three to six cases. Cut words, never a break. Then:
   - work every case out again, and read each quote against its source;
   - check that no recommendation is surer than a decision it rests on, in every row;
   - audit the labels as `standards/output-contract.md` sets out, run the workspace check with `--stale` on the model, and write the track-record rows.

   While a row is open, hand the model back to the person and say the PRD should not be approved yet. Once every row cites a decision, hand it to `verify-before-send` as a separate pass that sees only the model, the station's `done_when`, this definition of done and the sources. Fix every blocker and major, then offer `prd-to-prototype` or `prd-to-stories`. A correction goes to `log-correction`. Done when the grade is pass, or the open rows are with their owner.

**When the PRD changes.** List the terms the change touches. Work again only the invariants that use those terms, their pairs and their rows, then run step 8. Replace the old text; do not add the history of each pass to the page. Before you change a line, search the workspace for a decision that quotes it, and tell the owner if one does.

**Split work.** Step 5 can run one sub-agent per invariant, each given that invariant, the PRD's rules and the decisions, and returning only its table. Without sub-agents, do them in turn.

When `.factory/config.yaml` has `teach: true`, add the step's note from the teach notes after each step.

## Definition of done

- `scripts/check-size.mjs` passes: 1,500 words or fewer, one to eight invariants, three to six cases each.
- The header names the PRD version and release, and the earlier models read, or "none".
- Every term has one meaning across the sources, or has a reconciliation row.
- Every invariant has an id, a source and a worked table with its hardest case marked. Its "Always true" line, read alone and word for word, gives every answer in its table: an engineer builds from the line, not the cases.
- Every pair that changes or breaks is a row; pairs that hold are counted in one line.
- Every row is open with an owner and a date, or cites the owner's decision. The skill settled none, filled no silence and rewrote no earlier model's invariant.
- Frontmatter is valid, every claim is labelled, `evidence` matches the labels, and every link resolves.
- House voice: no em dashes, no banned words, sentence case headings.

## Output contract

Each reconciliation row is a call:

- **Baseline**: the PRD version and the earlier models it was checked against, in the header.
- **Trade-off**: what the recommended option gives up, in its cell.
- **Confidence**: per row, and one for the model in the header with what would change it.
- **Check date**: the row's date; and for the model, the PRD's headline check date, when the invariants are read against what shipped.

Each row is one line in `record/track-record.md`, outcome `open`. When a decision settles it, the note names the decision and says whether it went with the recommendation or against it.

## Teach notes

See [teach notes](references/teach.md): for each step, what it did, why it matters and what a strong product person watches for.
