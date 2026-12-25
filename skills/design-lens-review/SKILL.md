---
name: design-lens-review
description: >-
  Reviews a prototype, design, screenshot or live build through three to five design lenses,
  such as usability and accessibility, each run apart, with verdicts, clashes and ranked
  changes. Use for "review this design", "critique these screens", "run the design
  lenses on DES-001". Do NOT use for how users would take it (user-panel-review), to settle a
  decision (convene-council) or for a release check (accessibility-audit or persona-uat).
license: Apache-2.0
metadata:
  tier: job
  stage: design
  station: "8"
  status: new
  tested-on: claude-opus
---

# Design lens review

## What it is

Puts a design in front of the design lenses: usability heuristics, cognitive load and attention, accessibility and inclusion, information design, content and plain language, interaction and feedback, research rigour, and systems and consistency. Each lens judges alone, by its own principle, and the review writes their verdicts, their clashes and the changes that would move each verdict. It speeds up the design crit, the one a small team holds with whoever is free rather than with the people who would catch the fault.

The one principle: **pick the lenses the surface needs, and let each judge alone.** Eight lenses on every screen repeat each other and bury the finding that matters; three to five chosen for this surface, run apart, give independent views whose clashes show the real trade-off.

## The map

| | What | Through |
|---|---|---|
| Reads | The subject: a design's front file, map and screens; screenshots or images the person gives; or a live build (built mode) | the designs adapter, html by default |
| Reads | The PRD and stories the design answers, and earlier reviews in its folder | the docs adapter, files by default |
| Reads | The lens files in `councils/lenses/` (`../../councils/lenses/` from this skill); a workspace `councils/lenses/` file overrides the factory's file of the same name. The clash order in [chair.md](../../councils/chair.md) | files |
| Reads | For the comparison: competitor signals in `signals/` and `research/`, or screenshots the person gives | files |
| Writes | `REV-n-design-lenses.md`, type `review`, beside the design (`designs/PRD-n/`), or beside its subject in built mode | the designs adapter |
| Writes | `review-transcript.md` and `audit.md` in the run folder, and one row in `record/track-record.md` | files |

## Mode

- **Green, write-workspace-draft:** the review in draft, the transcript, the audit and the track-record row.
- **Amber, amend-approved-artifact:** adding a re-review to a review its owner has approved.
- **Amber, write-external-tool:** writing findings as comments in a design tool through another designs adapter.
- **Red, publish-or-send:** sharing the review outside the workspace.
- The review never edits the PRD or the prototype. It lists the changes, each with an owner, and a person or `prd-to-prototype` makes them, because the review's findings must stay independent of the fix. It never sets `approved`; the owner does.

## Workflow

1. **Find the subject and name the mode.** Prototype mode reads the front file, the map and every screen it lists. Built mode judges a live build or its screenshots: what was built, not what the PRD promised. Read the PRD and stories the design answers. Done when the subject, its version (the front file's `updated` date or the screenshots' date), the mode and the screens under review are written down.
2. **Write done first.** Three to five success criteria a stranger could check, drawn from the PRD's goals and rules ("the booking manager can choose for every undecided departure by keyboard alone"), and the verdict bar. Done when both are in the draft before any lens runs, because criteria written after the findings bend to fit them.
3. **Pick the lenses.** Follow [lens-picking.md](references/lens-picking.md): three to five, never all eight; one of usability heuristics, cognitive load or accessibility on anything a person uses under pressure; research rigour where the team is confident and the evidence is thin. Name every lens left out with its reason, and any lens file missing as not in the room. Done when the roster is in the draft; show it with the outline of the review, then go on.
4. **Gather the comparison, if there is one.** The best existing patterns for the same job, from the workspace's competitor signals or screenshots the person gives, and how our design compares, with the reason. Use only what the workspace holds or the person supplies; never sign up to or pay for a tool to look. Done when the comparison is written or the review says why it was skipped.
5. **Run each lens apart.** Brief each from the template in lens-picking.md: the subject, the screens, the PRD sections they show, the comparison and the lens file, and nothing from the other lenses. A doer that cannot start sub-agents itself hands the briefs back to the session that started it, one file per lens, because a doer that reads every brief before it answers any has already lost the independent view. Run each as a separate sub-agent; without them, a headless model call with no tools; failing that, one pass after another, each told to set aside every earlier answer, and the review then says "these lenses were not independent". Write every brief and answer word for word to `review-transcript.md`. Done when every lens has a verdict (pass, pass with changes, fail), the screens it judged, its reason in its own terms, findings with a severity, and the change that would move its verdict.
6. **Name and resolve the clashes.** Write each in both lenses' own terms; call it real or cosmetic. Resolve real clashes by the chair's order: hard floors (a legal accessibility duty, safety, money lost) first; evidence over inference over assumption; what people can do over how it looks; when evidence is even, the change cheaper to undo. Each ends resolved, changed option, accepted trade-off or escalated. A clash with the user panel's findings, or one the review cannot settle, goes to `convene-council`. Done when every real clash has a row and an outcome.
7. **Rank the changes and set the verdict.** Turn each finding into a change required with an id, the screen and the severity. Put the same fault from several lenses in one row. Rank blockers first, then by how many lenses raise it, then by cost to undo. The review fails while any blocker is open, passes with changes while any change is open, and passes otherwise. Done when every finding has a change or a reason it needs none.
8. **Write the review.** Follow [review-file-template.md](references/review-file-template.md). Label every claim: what a screen shows cites the screen file or screenshot, a lens's judgement points to "(review transcript)" with no label, and why it matters is `[I]` with its reasoning or `[E: path]`. Count `evidence` from the labels. Add the track-record row. Done when the file meets the definition of done.
9. **Hand over.** List the unlabelled lines (`node scripts/check-workspace.mjs <workspace> --unlabelled <review>`) and label each that states a fact. Audit every evidence label against its file and log changes in the run's `audit.md` (`standards/output-contract.md`). Send the review to `verify-before-send`. Put it to the owner. Done when the grade is written and the owner's question is open.
10. **Close each blocker.** A blocker closes in one of two ways only: a change to the prototype, re-reviewed by the lenses that raised it, on the changed screens; or the owner's recorded decision to accept it, quoted word for word as `[E: <name>, <date>]`, with a decision file when it outlives the review. Add each to the review's blockers table. Done when no blocker is open, which is the station's done-when.

## Definition of done

- The subject, its version and the mode are named, and the success criteria were written before any lens ran.
- Three to five lenses sat, each chosen for a stake in this surface; every lens left out is named with its reason; missing lens files are listed as not in the room.
- Every lens has a verdict, the screens it judged, a reason in its own terms and the change that would move it, word for word in `review-transcript.md`. If the lenses were not independent, the review says so.
- The comparison is written, or the review says why it was skipped.
- Every real clash shows both sides and one of the four outcomes.
- Findings are ranked, one row for each fault however many lenses raised it; every one has a change, and the owner's answer to each change is quoted.
- The review is 1,500 words or fewer.
- Every claim is labelled, lens words carry "(review transcript)", `evidence` matches the labels, and every evidence label was audited.
- The output contract is complete, `status: in-review`, the owner is a person, the review links the design, and the track-record row exists.
- Every blocker is resolved by a re-reviewed change or the owner's recorded decision before the line moves on.

## Output contract

The review's call is its verdict. Its Output contract section carries the **baseline** (what was reviewed: the subject and its version, the screens judged out of the total, the lenses run), the **trade-off** (what making the changes costs and what shipping without them risks, named, never "none"), the **confidence** (band and number, capped at medium when the lenses were not independent or fewer than three could sit, with what would move it) and the **check date** (when the blocked screens are re-reviewed; in built mode, the first metrics or support read that would show the fault). One row goes to `record/track-record.md` with outcome `open`.

## Teach notes

What each step does, why it matters and what a strong product person watches for: [teach.md](references/teach.md).
