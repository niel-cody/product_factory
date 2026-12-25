# Outputs of RUN-2026-12-21-2

## Outputs
- REV-001, reworked: `ideas/REV-001-group-booking-behavioural-read.md`, `status: in-review`, `graded: none`, evidence 0.40, change log line naming this run.
- Label self-audit and the sweep: `factory/runs/RUN-2026-12-21-2/audit.md`.
- The fail recorded in RUN-2026-12-20-26: its `input.md` set to `graded: fail`, `light: red`, and its `outputs.md` Grade section holds the grade line.

## Grade
GRADE: fail LIGHT: red

One major (clash 3 and the split line read the strategy against DEC-001-C1's linked departures) and three minors, in `factory/runs/RUN-2026-12-21-2/grader.md`. The rework is in `factory/runs/RUN-2026-12-21-4/`.

## Light applied
Grader fail, so red, whatever the class.

## What happened
- Every finding in `factory/runs/RUN-2026-12-20-26/grader.md` fixed; the review then swept for each class of fault the grade named, logged in `audit.md`.
- The test now changes one thing, the named yes before paying, with listing set-up held equal and named as a later test (REV-001-C3); it is read as qualitative, and its disproof is two results the hypothesis forbids, read from organisers' reasons with at least eight answers an arm.
- The call is kept: stop the checkout build and test first, do not drop the idea, low (0.35), check date 2027-03-02. The track-record row's note names this run.
- No pass re-run, no model started; IDEA-001 and DEC-001 not edited.
- `node scripts/check-workspace.mjs examples/waypoint` passes; `--unlabelled` on the review lists 30 lines, none stating a fact without a label.

## Waiting for the person
Each item is for Sam Rivera; none is applied.

1. **Link the review from IDEA-001** (amend an artifact, Amber).
   - File: `ideas/IDEA-001-private-group-departures.md`, frontmatter `links`.
   - Before: `links: [IDEA-002, CTX-002, DEC-001]`
   - After: `links: [IDEA-002, CTX-002, DEC-001, REV-001]`
   - And one line at the end of its `## Change log`, before the `## Verdict` section: `- 2026-12-21: REV-001 added to links, from the behavioural read in RUN-2026-12-20-26 and its rework in RUN-2026-12-21-2. Nothing else changed, so the grade of RUN-2026-12-04-1 stands.`
2. **Link the review from DEC-001** (amend an artifact, Amber).
   - File: `decisions/DEC-001-private-group-departures-verdict.md`, frontmatter `links`.
   - Before: `links: [IDEA-001, CTX-002]`
   - After: `links: [IDEA-001, CTX-002, REV-001]`
   - And one line at the end of its `## Change log`: `- 2026-12-21: REV-001 added to links (behavioural read, RUN-2026-12-21-2). No change to the call.`
3. **REV-001-C1:** should the research brief for IDEA-001 take the six-week named-yes test as its method?
4. **REV-001-C2:** should support stop telling organisers that seats are booked individually, now, in every week of the test?
5. **Running the test** on real organisers from 7 January 2027 is publish-or-send (Red): a person at Waypoint runs it.
