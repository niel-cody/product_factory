# Outputs of RUN-2026-12-21-4

## Outputs
- REV-001, reworked a second time: `ideas/REV-001-group-booking-behavioural-read.md`, `status: in-review`, `graded: none`, evidence 0.39, change log line naming this run.
- After the grade, in this folder: REV-001's four minors fixed and the same four classes swept; `graded: pass`, `light: green`, evidence 0.37, a change log line naming the minors and the sweep. Every changed line is in `audit.md`, under After the grade.
- Label self-audit and the sweep: `factory/runs/RUN-2026-12-21-4/audit.md`.
- RUN-2026-12-21-2's fail recorded: its `input.md` set to `graded: fail`, `light: red`, and its `outputs.md` Grade section holds the grade line.

## Grade
GRADE: pass LIGHT: green

Four minors, no major, in `factory/runs/RUN-2026-12-21-4/grader.md`: the named yes not set for outfitter trips; the guardrail read as raw counts between arms; clash 2 setting PER-002's answer on the concierge option against A; the Ethics check missing the objection test and a no to the one question. Each is fixed in this folder, a fix after a pass, not a new rework.

## Light applied
Grader pass, green; class write-workspace-draft, green; so green.

## What happened
- The major fixed by agreeing with DEC-001: clash 3 and the "do not" line now name DEC-001-C1 and DEC-001-C6 and agree with them; no clash raised.
- The three minors fixed, and the review swept for each class the grade named, logged in `audit.md`.
- The call is kept: stop the checkout build and test first, do not drop the idea, low (0.35), check date 2027-03-02. The track-record row is unchanged: its note already names RUN-2026-12-21-2's test, which this run keeps.
- No pass re-run, no model started, nothing committed; IDEA-001 and DEC-001 not edited.
- `node scripts/check-workspace.mjs examples/waypoint` passes; `--unlabelled` on the review lists 30 lines, none stating a fact without a label.
- After the grade: the four minors fixed and the four classes swept, logged in `audit.md` under After the grade; the call, confidence and check date unchanged. `node scripts/check-workspace.mjs examples/waypoint` passes; `--unlabelled` on the review lists 27 lines, none of them a changed line and none stating a fact without a label.

## Waiting for the person
Each item is for Sam Rivera; none is applied.

1. **Link the review from IDEA-001** (amend an artifact, Amber).
   - File: `ideas/IDEA-001-private-group-departures.md`, frontmatter `links`.
   - Before: `links: [IDEA-002, CTX-002, DEC-001]`
   - After: `links: [IDEA-002, CTX-002, DEC-001, REV-001]`
   - And one line at the end of its `## Change log`, before the `## Verdict` section: `- 2026-12-21: REV-001 added to links, from the behavioural read in RUN-2026-12-20-26 and its reworks to RUN-2026-12-21-4. Nothing else changed, so the grade of RUN-2026-12-04-1 stands.`
2. **Link the review from DEC-001** (amend an artifact, Amber).
   - File: `decisions/DEC-001-private-group-departures-verdict.md`, frontmatter `links`.
   - Before: `links: [IDEA-001, CTX-002]`
   - After: `links: [IDEA-001, CTX-002, REV-001]`
   - And one line at the end of its `## Change log`: `- 2026-12-21: REV-001 added to links (behavioural read, RUN-2026-12-21-4). No change to the call.`
3. **REV-001-C1:** should the research brief for IDEA-001 take the six-week named-yes test as its method?
4. **REV-001-C2:** once each checkout path is checked (DEC-001-C5's question), should support stop telling organisers that seats are booked individually?
5. **Running the test** on real organisers from 7 January 2027 is publish-or-send (Red): a person at Waypoint runs it.
