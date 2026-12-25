# Outputs of RUN-2026-12-20-26

## Outputs
- REV-001, the behavioural read: `ideas/REV-001-group-booking-behavioural-read.md`, `status: in-review`, `graded: none`, beside its subject as the skill's map sets out.
- Pass returns, every brief and answer word for word: `factory/runs/RUN-2026-12-20-26/read-returns.md`.
- Label self-audit: `factory/runs/RUN-2026-12-20-26/audit.md`.
- One row in `record/track-record.md`, outcome `open`.

## Grade
GRADE: fail LIGHT: red

Two majors (the test's disproof could not be read at its size; the intervention changed more than one thing) and six minors, in `factory/runs/RUN-2026-12-20-26/grader.md`. The rework is in `factory/runs/RUN-2026-12-21-2/`.

## Light applied
Grader fail, so red, whatever the class.

## What happened
- Steps 1 to 8 of `skills/behavioural-read/SKILL.md` ran in order. The plan at step 3 was written into `input.md` and the run carried on without waiting, because no person was in the loop at that step; Sam Rivera sees the plan in the review's Convened and Left out sections.
- The six passes ran as separate headless model calls with no tools, each given only its brief: conventional and behavioural side by side, then the four persona passes. Sub-agents were not available to this run, which is the skill's second route; the review says how they ran.
- The read recommends: stop the conventional build and test first, by running a guide-confirmed group request through support for six weeks from 7 January 2027, alternate weeks against today's reply, read on 2027-03-02 beside DEC-001's research read. Confidence low (0.35).
- Neither IDEA-001 nor DEC-001 was edited.
- `node scripts/check-workspace.mjs examples/waypoint` passed after the review, the returns and the audit were written.

## Waiting for the person
Each item is for Sam Rivera; none is applied.

1. **Link the review from IDEA-001** (amend an artifact, Amber).
   - File: `ideas/IDEA-001-private-group-departures.md`, frontmatter `links`.
   - Before: `links: [IDEA-002, CTX-002, DEC-001]`
   - After: `links: [IDEA-002, CTX-002, DEC-001, REV-001]`
   - And one line at the end of its `## Change log`, before the `## Verdict` section: `- 2026-12-20: REV-001 added to links, from the behavioural read in RUN-2026-12-20-26. Nothing else changed, so the grade of RUN-2026-12-04-1 stands.`
2. **Link the review from DEC-001** (amend an artifact, Amber).
   - File: `decisions/DEC-001-private-group-departures-verdict.md`, frontmatter `links`.
   - Before: `links: [IDEA-001, CTX-002]`
   - After: `links: [IDEA-001, CTX-002, REV-001]`
   - And one line at the end of its `## Change log`: `- 2026-12-20: REV-001 added to links (behavioural read, RUN-2026-12-20-26). No change to the call.`
3. **REV-001-C1:** should the research brief for IDEA-001 take the six-week test as its method? A yes goes to research-brief; a decision goes to decision-log.
4. **REV-001-C2:** should support stop telling organisers that seats are booked individually, now, in every week of the test? This is a change to support's replies outside the workspace; a person makes it.
5. **Running the test** on real organisers from 7 January 2027 is publish-or-send (Red): a person at Waypoint runs it, not the factory.
