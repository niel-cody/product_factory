---
id: RUN-2026-12-22-18-drafts
type: run
title: Drafts after the grade in RUN-2026-12-22-17, S1-1 to S1-4
status: draft
station: grill
owner: Sam Rivera
links: [RUN-2026-12-22-17-grade, RISK-001, PRD-001, PRD-001-grill, STORY-019, DEC-056]
sources: [factory/runs/RUN-2026-12-22-17/grader.md, prds/RISK-001-guide-calendar-sync.md, prds/PRD-001-guide-calendar-sync.md, prds/PRD-001-grill.md, decisions/DEC-056-a-switch-to-close-starts-a-closure.md, stories/STORY-019-keep-the-pilot-counts-for-each-guide.md]
updated: 2026-12-22
graded: none
light: amber
---

# Drafts after the grade in RUN-2026-12-22-17, S1-1 to S1-4

The grade passed the set from grill sessions 5 to 7 at amber, with one minor, in RISK-001, and graded DEC-030 and DEC-048 to DEC-056 pass. These drafts fix the minor, link the newly passed decisions from PRD-001, and offer one optional line. Each before matches its real file exactly once. Nothing here is applied. MOD-001 and the track record are not touched: the model station is applying to them now.

The edits, counted with `grep -c '^Before:$'` on this file: 10, in 3 files, no new files. S1-4's three are optional; S1-2's one goes in only with B.

## What the checks found, on copies

Two copies, one with every item and B at S1-2, one with S1-1 and S1-3 and A at S1-2. On both:

- The workspace check passes, as it does on the real tree. The eleven grade gates are gone, as DEC-030 and DEC-048 to DEC-056 now read graded pass.
- `--hedges` and `--movers` list nothing on RISK-001, PRD-001, STORY-019 or this folder's files. `--stale` lists only two quoted lines in `RUN-2026-12-22-9/sam-round-4.md`, a record. `--unlabelled` lists the same 478 lines as the real tree, the Related line with its new words: no edit adds a line that needs a label.
- Shares: no label moves. The `grep` counts of each label in PRD-001, RISK-001 and STORY-019 are the same on both copies as on the real tree, and the workspace check finds each share within a point of its frontmatter: PRD-001 0.49, RISK-001 0.47.
- `check-set.mjs`: the same 11 lines.

## S1-1. RISK-001: R17's control names D58, and the change log says so

From the grade in RUN-2026-12-22-17, finding 1. R17's control says what can make the week-six share read high or low, and leaves out D58, while the session 7 line says "D58 adds no risk". Against that, the grill record's session 7 sharpest risk reads: "D58 puts closures the office's switch made into the first count. If offices switch often over tentative times that come to nothing, the week-six share reads high against D7's one in ten, and rule 2 is looked at again for closures the office chose." DEC-056's trade-off says "so the week-six share reads them too", and rule 14's tester line counts a switch closure in the first count, and in the second when its time goes. Edit 1 names D58's closures where R17 lists what can make the share read high. Edit 2 keeps the session 7 line as the record of what session 7 did, and says what it left out and where that is put in, in place of "D58 adds no risk". Edit 3 is this run's own line, at the top as the register's log runs. The sweep of the register for any other control that says a session 7 decision adds no risk found only this line: `grep` for "adds no", "no risk" and "no new risk" in RISK-001 lists line 211 alone, and the only other row naming a session 7 decision is R17, for D57. RISK-001 is draft, graded pass, so the change goes to a regrade of RISK-001 once applied. Recommended: yes.

Edit 1, R17, Control today (`prds/RISK-001-guide-calendar-sync.md`):

Before:

```text
The share can read high, since a time that moves off a departure as it firms up counts as never firmed up, and low,
```

After:

```text
The share can read high, since a time that moves off a departure as it firms up counts as never firmed up, and since a closure the office's switch to close made over a tentative time counts in the first count, and as never firmed up when that time then goes (D58), and low,
```

Edit 2, Change log, session 7 line (`prds/RISK-001-guide-calendar-sync.md`):

Before:

```text
among those that count only in the whole; D58 adds no risk. Risk, likelihood
```

After:

```text
among those that count only in the whole; it left D58 out of R17's control, which RUN-2026-12-22-18 puts in, after the grade in RUN-2026-12-22-17, finding 1. Risk, likelihood
```

Edit 3, Change log, a new top line (its middle as S1-2's answer sets it) (`prds/RISK-001-guide-calendar-sync.md`):

Before:

```text
## Change log

- 2026-12-22 · Grill session 7 (RUN-2026-12-22-15)
```

After, with B at S1-2:

```text
## Change log

- 2026-12-22 · RUN-2026-12-22-18, after the grade in RUN-2026-12-22-17, finding 1, on Sam Rivera's yes: R17's control names D58's closures, made by the office's switch to close over a tentative time, among those that can make the share read high, as the grill record's session 7 sharpest risk, DEC-056's trade-off and rule 14's tester line say; R17's confidence is low (0.4), no higher than DEC-056, and its mover names MOD-001's walk of INV-10 under D33, D57 and D58; risk, likelihood and impact words stay as the lenses rated them, for the next review.
- 2026-12-22 · Grill session 7 (RUN-2026-12-22-15)
```

After, with A at S1-2:

```text
## Change log

- 2026-12-22 · RUN-2026-12-22-18, after the grade in RUN-2026-12-22-17, finding 1, on Sam Rivera's yes: R17's control names D58's closures, made by the office's switch to close over a tentative time, among those that can make the share read high, as the grill record's session 7 sharpest risk, DEC-056's trade-off and rule 14's tester line say; risk, likelihood and impact words stay as the lenses rated them, for the next review.
- 2026-12-22 · Grill session 7 (RUN-2026-12-22-15)
```

## S1-2. RISK-001: R17's confidence, your call (recommended B)

The grade leaves it to you whether R17's figure moves. R17 reads medium (0.5), capped by the grill's session 3 risk on the share (0.5). With S1-1 in, its control leans on the share counting D58's switch closures, and D58 holds at low (0.4), no higher than DEC-051 (DEC-056). A: R17 stays at medium (0.5); no edit, and S1-1's top line drops its confidence clause. Gives up: R17 sits above a decision its control now reads. B: low (0.4), no higher than DEC-056, with its mover naming INV-10's walk under D33, D57 and D58, as session 7 sent it to the model station. Gives up: one more row at low, which moves no Amber queue, since R17's impact is medium. Recommended: B, because a figure may be no higher than any part it rests on. The register's own band stays low (0.3).

Edit 1, R17, Confidence (B only) (`prds/RISK-001-guide-calendar-sync.md`):

Before:

```text
| medium (0.5), no higher than the grill's session 3 risk on the share (0.5): the week-six count reads it, and MOD-001's walk of INV-10 under D33, still to be done at the model station, would show how far the share can move |
```

After:

```text
| low (0.4), no higher than DEC-056 (0.4), whose switch closures the share now counts, or the grill's session 3 risk on the share (0.5): the week-six count reads it, and MOD-001's walk of INV-10 under D33, D57 and D58, at the model station, would show how far the share can move |
```

## S1-3. PRD-001: links to DEC-048 to DEC-056 · Amber

PRD-001 cites DEC-048 to DEC-056, and its Related line says they wait at draft for their grade. RUN-2026-12-22-17 graded each pass, so they join `links` after DEC-047, and the Related line drops the wait. The workspace check's eleven grade gates clear with this round, on the copy and the real tree alike, since the decisions now read graded pass. Amber, an amend-approved-artifact: PRD-001 stays approved with exactly these three lines, `links`, the Related line and the change log line, if you say yes. No label moves, so the share stays 120, 112 and 11, 0.49. Recommended: yes.

Edit 1, Frontmatter, `links` (`prds/PRD-001-guide-calendar-sync.md`):

Before:

```text
DEC-046, DEC-047, RISK-001]
```

After:

```text
DEC-046, DEC-047, DEC-048, DEC-049, DEC-050, DEC-051, DEC-052, DEC-053, DEC-054, DEC-055, DEC-056, RISK-001]
```

Edit 2, Related, grill record line (`prds/PRD-001-guide-calendar-sync.md`):

Before:

```text
DEC-034 to DEC-056 in `decisions/`, DEC-048 to DEC-056 at draft until their grade, DEC-010 superseded by DEC-014
```

After:

```text
DEC-034 to DEC-056 in `decisions/`, each graded pass, DEC-010 superseded by DEC-014
```

Edit 3, Change log, a new top line (`prds/PRD-001-guide-calendar-sync.md`):

Before:

```text
## Change log

- 2026-12-22 · Rule 14 and Decision D57: D57 reaches
```

After:

```text
## Change log

- 2026-12-22 · Frontmatter and Related: `links` gain DEC-048 to DEC-056, each graded pass in RUN-2026-12-22-17; Related drops its line that they wait at draft for their grade. The evidence share is unchanged, 120 cited, 112 inferred and 11 assumed, 0.49. RUN-2026-12-22-18, amend-approved-artifact, on Sam Rivera's yes.
- 2026-12-22 · Rule 14 and Decision D57: D57 reaches
```

## S1-4. Optional: PRD-001's Goals note names D58 · Amber

Optional: the grade says finding 1's fix needs no PRD change, but you may want the Goals note to match rule 14's tester line. The note names D57 among the closures that count only in the whole, and no word of D58. Edit 1 names D58's switch closures where the note says what can make the share read high. Edit 2 is its change log line, above S1-3's. Edit 3 keeps STORY-019's whole quote of the note matched to PRD-001, as every story quote of a rule must. Amber: PRD-001 stays approved with exactly the note's sentence and the change log line, if you say yes. No label moves. STORY-019's count stays 534 words and 9 criteria by `count-words.mjs`, already listed for prd-to-stories' re-cut. Recommended: yes, so the note, rule 14 and R17 agree; a no leaves the note true, only shorter.

Edit 1, Goals and success metrics, the note on the tentative row (`prds/PRD-001-guide-calendar-sync.md`):

Before:

```text
A time that moves off a departure as it firms up counts the same way, so the share can read high;
```

After:

```text
A time that moves off a departure as it firms up counts the same way, and so does a closure the office's switch to close made over a tentative time that then goes (PRD-001 D58), so the share can read high;
```

Edit 2, Change log, a new top line, above S1-3's (`prds/PRD-001-guide-calendar-sync.md`):

Before:

```text
- 2026-12-22 · Frontmatter and Related: `links` gain DEC-048 to DEC-056
```

After:

```text
- 2026-12-22 · Goals and success metrics, the note on the tentative row: it names D58's closures among those that can make the share read high, as rule 14's tester line counts them. The evidence share is unchanged, 120 cited, 112 inferred and 11 assumed, 0.49. RUN-2026-12-22-18, optional, after the grade in RUN-2026-12-22-17, amend-approved-artifact, on Sam Rivera's yes.
- 2026-12-22 · Frontmatter and Related: `links` gain DEC-048 to DEC-056
```

Edit 3, STORY-019, its quote of the Goals note (`stories/STORY-019-keep-the-pilot-counts-for-each-guide.md`):

Before:

```text
A time that moves off a departure as it firms up counts the same way, so the share can read high;
```

After:

```text
A time that moves off a departure as it firms up counts the same way, and so does a closure the office's switch to close made over a tentative time that then goes (PRD-001 D58), so the share can read high;
```
