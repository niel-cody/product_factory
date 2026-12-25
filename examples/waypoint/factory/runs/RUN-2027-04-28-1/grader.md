---
id: RUN-2027-04-28-1-grade
type: run
title: Grade for PRD-002 at station grill
status: draft
station: grill
owner: Sam Rivera
links: [PRD-002, MOD-002, RISK-002]
sources: [prds/PRD-002-calendar-sync-for-solo-guides.md, factory/runs/RUN-2027-04-28-1/sam-answers.md, signals/2027-02-26-pilot-guides-booking-data.csv, prds/PRD-002-grill.md, prds/RISK-002-calendar-sync-for-solo-guides.md, models/MOD-002-calendar-closes-for-solo-guides.md]
updated: 2027-04-28
graded: none
light: green
---

# Grade for PRD-002 at station grill

This grades one amendment: the answer to Q6. The rest of the PRD passed its last grade and was not graded again.

## Inputs

- Output: `prds/PRD-002-calendar-sync-for-solo-guides.md`: the departure days target, Open questions, D26, the 2027-04-28 change log line and the frontmatter
- Done when: "grill record has no open branches and every answer is reflected in the amended PRD"
- Definition of done: `skills/grill-me/SKILL.md`, the PRD mode items an amendment touches
- Sources read: those in the frontmatter. STORY-026 to STORY-031 were searched for the guardrail, Q6 and D26, not read in full
- Destination: the workspace, where the pilot and its metrics review use the target (`write-workspace-draft`, Green)
- Plan: 4 numbers, 3 claims, 4 links; passes run in sequence

## Checks

| Check | Result | Note |
|---|---|---|
| Done when | pass | Q6 was the one question the grill carried; its answer is in the PRD |
| Definition of done | pass | Sam Rivera saw the exact change and accepted it. `check-prd-size.mjs` exits 0: 2,480 of 2,500 words, longest decision 36 of 60 |
| Numbers | pass | 4 traced, 0 wrong, 0 untraced |
| Claims | pass | The target, D26 and the quote match Sam Rivera's answers |
| Labels | pass | Evidence share stated 0.72, recomputed 23 of 32 = 0.72; the amendment adds no labelled claim |
| Contract | pass | The baseline is in the row, with who reads it and when. The options and what each gives up are in the answers file |
| Frontmatter | pass | `updated` is the day of the change |
| Links | pass | D26, Q6, the run and the booking data all exist |
| Voice | pass | |
| Destination | pass | No personal data; nothing is set to go out |

**The sum.** The booking data gives 2,150 departure days open over 12 weeks. Half is 1,075 for six weeks. Nine tenths of that is 967.5, so 968 is the lowest whole number that is not a fall of more than one in ten.

**Agreement elsewhere.** RISK-002 R12 names the guardrail and gives no number. MOD-002 and STORY-026 to STORY-031 do not mention it. STORY-029's "one in ten" is rule 23's tentative closes, a different count. The grill record says Q6 was carried, which was true when written.

## Findings

None.

## Unverifiable

- None.

## Assumptions to state

- Spring is like winter. The baseline runs from 30 November to 21 February and the pilot starts in May. Sam Rivera was shown this weakness, but the PRD does not state it. The metrics review should compare with other guides.

## Contract

- Baseline: 4 numbers traced, 0 wrong, 0 untraced; 3 claims checked against the answers file; 10 of 10 rubric rows pass.
- Trade-off: none needed.
- Confidence: high. The sum has one source, read in full. A story that uses other words for the guardrail would change it.
- Check date: 2027-05-28, whether anything this grade passed turned out wrong.

GRADE: pass LIGHT: green
