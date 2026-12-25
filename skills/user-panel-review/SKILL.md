---
name: user-panel-review
description: >-
  Puts a design, decision or live build before the user panel, each persona run apart: would
  they accept it, adopt it, still use it after a week, survive their worst day with it?
  Proto-personas marked. Use for "what would our users say", "test this with the personas",
  "run the user panel on DES-001". Do NOT use for design principles (design-lens-review),
  settling a decision (convene-council) or UAT sign-off on a release (persona-uat).
license: Apache-2.0
metadata:
  tier: job
  stage: design
  station: "8"
  status: new
  tested-on: claude-opus
---

# User panel review

## What it is

Puts a design, a decision or a live build in front of the personas it touches, from the panel `build-personas` made. Each persona answers alone, in their own terms and from their own file: would they accept it, start using it unprompted, still use it after the first week, get through their worst day with it, and what would make them ignore it or quit. It speeds up the round of "let's show it to a few users" that most teams mean to run and skip when the week fills up.

The one principle: **a persona speaks only as far as its file's evidence reaches.** Every finding cites the line of the persona file it rests on and carries that line's label, and a proto-persona is marked beside everything it says, so nobody mistakes the team's guess about users for users.

It is not UAT sign-off on a release; that is `persona-uat`, with the test personas, on the build.

## The map

| | What | Through |
|---|---|---|
| Reads | The subject: a design's front file, map and screens; screenshots or images the person gives; a decision, PRD or option set; or a live build (built mode) | the designs or docs adapter, files by default |
| Reads | `context/personas/` and its README (the panel set, the grid, notes on personas that answer as one voice), `context/segments.md`, and the signals each persona line cites | files |
| Reads | The clash order in [chair.md](../../councils/chair.md) | files |
| Writes | `REV-n-user-panel.md`, type `review`, beside the design (`designs/PRD-n/`) or beside the decision or build it judges, in the [shared review shape](../design-lens-review/references/review-file-template.md) | the designs or docs adapter |
| Writes | `review-transcript.md` and `audit.md` in the run folder, and one row in `record/track-record.md` | files |

## Mode

- **Green, write-workspace-draft:** the review in draft, the transcript, the audit and the track-record row.
- **Amber, amend-approved-artifact:** adding a re-review to a review its owner has approved.
- **Amber, write-external-tool:** writing findings through any adapter other than files.
- **Red, publish-or-send:** sharing the review, or contacting real people on a persona's validation plan. The plan names who to talk to; the person makes contact.
- The review never edits the subject or a persona. Changes are listed with owners; a persona that "sounds off" is a correction for `build-personas`. It never sets `approved`; the owner does.

## Workflow

1. **Find the subject and name the mode.** Design mode reads the screens or screenshots. Decision mode reads the decision or PRD section in words. Built mode walks the live build or its screenshots, judging what was built, not what the PRD promised. Done when the subject, its version, the mode and the parts under review are written down.
2. **Write done first.** Three to five success criteria a stranger could check ("the booking manager finishes the undecided list on a half-term Saturday") and the verdict bar. Done when both are in the draft before any persona speaks.
3. **Pick who sits.** Follow [panel-template.md](references/panel-template.md): the panel personas whose grid cell and role the subject touches, two to five, one from each side of a two-sided product it touches, never every persona. Count two personas as one voice where the README says they answer alike on this topic. The anti-persona sits only for its one question; test personas never sit; a buyer or blocker seat sits only when the subject changes what it pays, signs or can block. Never invent a persona: a touched cell with no persona is listed as not in the room. Mark proto-personas and stale ones. Done when the roster is in the draft; show it with the outline, then go on. If no persona touches the subject, stop and offer `build-personas`.
4. **Read each persona and brief it.** Read every seated file in full. Brief each from the template in panel-template.md: the subject, its own file in full, and the five questions. In built mode, give the build or its dated screenshots and ask the persona to walk its worst day through them step by step. Done when every persona has a brief and nothing from another persona is in it.
5. **Run each persona apart.** A doer that cannot start sub-agents itself hands the briefs back to the session that started it, one file per persona, because a doer that reads every brief before it answers any has already lost the independent view. A separate sub-agent each; without them, a headless model call with no tools; failing that, one pass after another, each told to set aside every earlier answer, and the review then says "this panel was not independent". Write every brief and answer word for word to `review-transcript.md`. Done when every persona has a verdict (pass, pass with changes, fail), an answer to each question, its reason in its own terms, and what would make it say no.
6. **Tie each finding to the file.** Every finding names the section of the persona file it rests on and carries that line's own label: a line citing a signal gives `[E: <the signal>]`; a line labelled `[I]` or `[A]` gives the same. What the persona said points to "(review transcript)" with no label. Write "proto-persona" beside every finding a proto-persona gives. Done when every finding has its section and label.
7. **Write down the clashes.** Each disagreement between personas goes in the clash table in both their terms, real or cosmetic; none is resolved quietly. Settle a real clash only by the chair's order: hard floors, evidence over inference, an evidence-based persona over a proto-persona (a proto-persona can raise a clash, never settle one), what people can do over how it looks, the cheaper change to undo. Otherwise escalate it to the owner, or to `convene-council` when it needs adjudicating with the lenses or seats. Done when every real clash has a row and an outcome.
8. **Rank the changes and set the verdict.** Each finding that needs one becomes a change with an id, where it applies and its severity; blockers first. The review fails while any blocker is open, passes with changes while any change is open, and passes otherwise. Done when every finding has a change or a reason it needs none.
9. **Write the review.** Use the [shared review shape](../design-lens-review/references/review-file-template.md), with the line "Proto-personas on this panel:" in the verdict. Cap confidence at medium when every seated persona is a proto-persona or the panel was not independent. Count `evidence` from the labels and add the track-record row. Done when the file meets the definition of done.
10. **Hand over and close blockers.** List the unlabelled lines (`node scripts/check-workspace.mjs <workspace> --unlabelled <review>`), audit every evidence label against its file and log changes in `audit.md`, send the review to `verify-before-send`, and put it to the owner. A blocker closes only by a change re-reviewed by the personas that raised it, or by the owner's recorded decision quoted word for word as `[E: <name>, <date>]`. Done when the grade is written and no blocker is open.

## Definition of done

- The subject, its version and the mode are named; the success criteria were written before any persona spoke.
- Every seated persona touches the subject, by cell and role; nobody sat by default; no test persona sat; the anti-persona answered only its one question; every persona left out is named with a reason; every touched cell with no persona is listed as not in the room.
- Every persona has a verdict, an answer to each of the five questions and a reason in its own terms, word for word in `review-transcript.md`. If the panel was not independent, the review says so.
- Every finding names its persona file section and carries that line's label; proto-personas are marked in the roster and beside every finding, and the verdict line names them or says none sat.
- Every clash between personas is written down with an outcome; none settled by a proto-persona.
- Every claim is labelled, `evidence` matches the labels, and every evidence label was audited.
- The output contract is complete, with the confidence cap applied where it holds; `status: in-review`, the owner is a person, the review links its subject, and the track-record row exists.
- Every blocker is resolved by a re-reviewed change or the owner's recorded decision before the line moves on.

## Output contract

The review's call is its verdict, carried in its Output contract section: **baseline** (the subject and its version; who sat, how many as one voice, how many proto-personas), **trade-off** (what the changes cost and what going ahead without them risks, and whom), **confidence** (band and number, capped at medium when every seated persona is a proto-persona or the panel was not independent, with what would move it, often a persona's validation plan) and **check date** (when blocked screens are re-reviewed; for a decision, the decision's own check date; in built mode, the first usage read). One row goes to `record/track-record.md` with outcome `open`.

## Teach notes

What each step does, why it matters and what a strong product person watches for: [teach.md](references/teach.md).
