# Corrections: write-prd

What people and graders changed in this skill's output. One line each: date, what was wrong, what it became. A correction seen twice is written into the skill as a check, and its line names the check.

## Log

- 2026-12-21, PRD-001 (RUN-2026-12-20-11, RUN-2026-12-20-13 and RUN-2026-12-20-14): three change log lines and one track record note gave the workspace owner a pronoun no file states: "he answered", "reversed his ... ruling" and "approved on his word". Became: the owner's name, or "their". Gap: no rule covers it. Check: the pronoun rule, standards/house-style.md, Names; and the pronoun check in scripts/lib/workspace.mjs.
- 2026-12-22, PRD-001: after ten grill sessions it ran to 31,000 words, with rules of 100 to 300 words in stacked clauses, for solo guides and outfitters at once. Nobody would show it to a team. Gap: the skill said "short" and set no limit, and never asked which release this was. Became: the size rules in `prd-format.md` and one release per PRD. Check: `scripts/check-prd-size.mjs`, run in step 5; over the limit, cut the release rather than trim words.
