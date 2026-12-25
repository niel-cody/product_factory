# Corrections: idea to verdict

What graders and people changed in this skill's output, one line each: the date, what was wrong, and what it became. When one turns up a second time it is written into the workflow as a check, and its line names that check. The lines below come from the graded proving runs on the Waypoint example, in `examples/waypoint/factory/runs/`.

A run named here that is no longer in `examples/waypoint/factory/runs/` belonged to Waypoint's first chain, which a fresh run of the line replaced on 20 December 2026. It is in the repository's history.

## Log

- 2026-12-08, DEC-002 (RUN-2026-12-08-2): Go was called on a table weighed 24 for and 24 against, by setting two items aside after the weights were added. Became a check: step 7, and "How the table is weighed" in [verdict-rules.md](verdict-rules.md).
- 2026-12-08, DEC-002 (RUN-2026-12-08-2): the line named as the kill signal had no number, and the record and the track record named different lines. Became a check: "The kill line" in verdict-rules.md.
- 2026-12-08, DEC-001 (RUN-2026-12-08-1): meeting the Not yet test would not have lifted the two scores at 2, so it could not lead to Go. Became a check: a Not yet test has a leg for every score under 3 and leads to a re-run.
- 2026-12-08, DEC-001 (RUN-2026-12-08-1): the idea gained a decision link and a Verdict section with no change log line and an old `updated` date. Became a check: step 9 and "Updating the idea".
- 2026-12-09, DEC-001 (RUN-2026-12-09-1): the decision's change line was reworked and the idea's Verdict section still carried the old one. Became a check: the idea is updated in the same run.
- 2026-12-09, DEC-001 (RUN-2026-12-09-1): the takings leg compared a whole group with twice one booking's average, so it could hardly fail. Became a check: "Set bars per unit".
- 2026-12-10, DEC-001 (RUN-2026-12-10-1): the idea's change log line sat under its Verdict section. Became part of the same check: change log lines go in the change log.
- 2026-12-15, DEC-003 (RUN-2026-12-15-1): support's cause review entered as one row for Go, though 45 of its 100 cases sat outside the option's reach, and the earlier rows that argued reach from a gap were kept. Became: the one fact, one row rule and the count that splits rule in verdict-rules.md.
- 2026-12-16, DEC-003 (RUN-2026-12-15-1 and RUN-2026-12-16-1): the re-run left open whether the council sits again, how one measurement against a set line enters, when a count on one sample retires rows from another, and who marks the earlier decision superseded; DEC-002's sign-off block still said proposed, and DEC-002's row kept the first draft's date after its call changed. Became: Re-runs, Across samples, A measurement read against a line and the track-record split under Reworks, in verdict-rules.md, and step 9.
- 2026-12-16, DEC-003: rule names in quote marks on a line citing a signal failed the workspace quote check. Became: name rules without quote marks, in verdict-rules.md.

## Tour beat

For the tour, one correction shows the loop working end to end. DEC-002's first draft weighed its evidence 24 for and 24 against, then called Go by setting two items against aside once the totals were written. The grader failed it on the rule that an even table is Not yet (RUN-2026-12-08-2). The rework left the table as it was and called Not yet, and passed (RUN-2026-12-09-2). The skill now sets every direction against the backed option before weighing, and never re-weighs to break a tie.
