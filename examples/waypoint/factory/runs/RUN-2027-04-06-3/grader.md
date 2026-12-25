---
id: RUN-2027-04-06-3-grade
type: run
title: Grade for stakeholder-case, strategy-frameworks and 2 more
status: draft
station: none
owner: Sam Rivera
links: [DEC-001, DEC-002, DEC-058, DEC-062, IDEA-001, PRD-002]
sources: [factory/runs/RUN-2027-04-06-3/stakeholder-case.md, factory/runs/RUN-2027-04-06-3/strategy.md, factory/runs/RUN-2027-04-06-3/write-skill-trial.md, factory/runs/RUN-2027-04-06-3/starter-checks.md, decisions/DEC-001-private-group-departures-verdict.md, decisions/DEC-058-release-1-is-solo-guides-only.md, decisions/DEC-062-sync-goes-on-until-14-july.md, prds/PRD-002-calendar-sync-for-solo-guides.md, signals/2026-11-18-guide-interviews.md, signals/2026-11-20-competitor-pricing.md, signals/2026-11-30-booking-funnel.csv, signals/2026-11-30-group-requests.csv, signals/2027-02-22-second-cause-review.md, signals/2027-02-25-data-protection-adviser-note.md, signals/2027-03-04-engineering-estimate.md, signals/2027-04-02-five-guides-try-the-prototype.md, signals/2027-04-05-guides-joined-and-left.csv, signals/2027-04-05-release-1-parent-item.md, context/strategy.md]
updated: 2027-04-06
graded: none
light: green
---

# Grade for stakeholder-case, strategy-frameworks and 2 more

| Skill | Proof | Grade | Why, in one line |
|---|---|---|---|
| stakeholder-case | `stakeholder-case.md` | fail: four majors, three minors | The memo quotes half of what the board says, and does on 14 April what it asks leave for on 16 April |
| strategy-frameworks | `strategy.md` | fail: one major, three minors | One wrong month; every sum is right |
| write-skill | `write-skill-trial.md` | fail: two majors, two minors | The ruling rests on a frequency nobody recorded and a line `persona-uat` contradicts |
| build-vertical | `verticals/education/`, `starter-checks.md` | fail: three majors, three minors | One rule never says what it asks, and the check record no longer matches the starter |

## Inputs

- Output: the proofs above, and each skill's SKILL.md and references, read as a tired product person in another industry.
- Done when: none. No skill here has a line entry.
- Definition of done: `skills/stakeholder-case/SKILL.md`, `skills/strategy-frameworks/SKILL.md`, `skills/write-skill/SKILL.md`, `skills/build-vertical/SKILL.md`.
- Sources read: the files listed above, and web search extracts for six of the nine rules in the starter.
- Destination: drafts in the workspace, `write-workspace-draft`. The memo is for a person to send (Red).
- Plan: every figure, quote and link in the proofs; passes run in sequence.
- Version: `risks.md`, `metrics.md` and `vocabulary.md` in the starter changed while this grade was being made. The grade is of the text as saved on 23 December 2026 at 00:59 UTC, real time.

## Checks

| Check | stakeholder-case | strategy-frameworks | write-skill | build-vertical |
|---|---|---|---|---|
| Skill standard | pass: 72 lines, 421 characters | pass: 64, 420 | pass: 71, 440 | pass: 69, 437 |
| Hand-offs | pass: every skill named exists | pass | pass | pass |
| Definition of done | fail: findings 1 and 5 | pass | fail: findings 12 and 13 | fail: finding 16 |
| Numbers | pass: every date and count recomputes | fail: finding 8 | pass | pass |
| Quotes | word for word, one cut short: finding 1 | pass | pass | not applicable |
| Labels | fail: findings 2 and 6 | pass | fail: finding 12 | not applicable |
| Contract | four parts present | four parts present | four parts present | fail: finding 18 |
| Size | pass: about 800 of 900 words, memo 257 of 350 | pass: about 625 of 700, labels left out | no limit set | pass: the script says ok |
| Voice | pass | pass | pass | pass |

## Findings: stakeholder-case

1. Major. Claims. The memo, "Why now", and the support lead's row. "Our own board still says sync is 'for all guides and outfitters'" leaves out what the same description says next. Evidence: `signals/2027-04-05-release-1-parent-item.md` has "8/3: solo only now, outfitters = phase 2". Fix: "Our board says both: 'for all guides and outfitters' at the top, 'solo only now' below."
2. Major. Labels. Three facts rest on `[E: Sam Rivera, 2027-04-06]` with no quote: what the outfitters were told in November, that no outfitter has been told since, and that nobody asked support. Evidence: `standards/artifact-frontmatter.md` says to quote an answer word for word. Fix: quote the three answers. In SKILL.md step 4, say where the log goes: a named file in the run folder.
3. Major. Claims. The ask is to agree on 16 April that the adviser gets the question "now", but "Next" sends it on 14 April and the order of conversations asks the adviser by 13 April. The yes is not needed. Fix: take the adviser out of the ask and report it as under way, or move the send to after 16 April.
4. Major. Skill, step 1. "If there is no decision yet, send it to `convene-council`" turns away the skill's main use, which it calls "the preparation before a decision meeting". Fix: "If there is no proposal yet to say yes or no to".
5. Minor. Definition of done. "Engineering: nothing before 14 July" has no source, and "'No impact' needs a source". Fix: cite DEC-058, or mark it a guess until the lead engineer has answered.
6. Minor. Labels. The "What would move them" column is all guesswork and is not marked, though step 3 wants every cell sourced or marked. Fix: put "(guess)" in the heading, as the question column does, in the proof and the reference.
7. Minor. Skill, step 8. "Done when each has a date before the meeting" clashes with the reference, which puts outsiders after those who must keep the promise. The proof tells the outfitters on 19 April, after the meeting. Fix: "before the meeting, or after it for people who are only being told".

**What a user would most miss:** the reply itself. The support lead is asked what words would help, and the outfitters are to be told, but no draft of either message is offered.

## Findings: strategy-frameworks

8. Major. Numbers. The jobs table. "One moved after two in February" is wrong. Evidence: `signals/2027-04-05-guides-joined-and-left.csv`, D-05, closed 2027-01-18: "Two double-bookings here in January; moved the week after". Fix: "in January".
9. Minor. Definition of done of step 7. The tree counts a group request and a double-booking as one each. Evidence: at each week's median size, the 134 lost requests come to roughly 1,200 seats. DEC-001 also works in seats. That is a stronger number against the answer than the one on the page. Fix: add the seats line, marked as a rough guide.
10. Minor. Claims. The page uses the export's notes and never says the recorded reason was price for three of the five outfitters lost (D-03, D-14, D-18). Fix: one line saying so under reason 1.
11. Minor. Skill. The metric tree reference asks for "a guard metric beside the top number", and the tree has none. The first row, all 656 double-bookings, is also not a branch. Fix: add the guard, and move the 656 into the working.

**What a user would most miss:** a shape for the page. The proof shows a good one, but the skill has no template, so the next page will look different.

## Findings: write-skill

12. Major. Labels. "A product person has it, about once a month" has no source or label, and it decides the ruling. Evidence: the trial names one time only, 30 March to 2 April. The test of need says to take the first line that fits, and that line is "done once, or never: Neither". Fix: quote the person on how often, or rule Neither. In step 1, ask for the last three times and their dates.
13. Major. Claims. "Neither plans one" is not so. Evidence: `skills/persona-uat/SKILL.md` says "draft who and what to ask", and step 7 names "with whom, and what to watch for". The case against improving it rests on this line. Fix: say what it does cover, and that it sets no line beforehand and reads no result.
14. Minor. Definition of done. "A 46-line outline" that "passes the standard check" cannot be seen or checked, and the trial record asks for a path to the output. Fix: keep the draft in the run folder and link it.
15. Minor. Skill, steps 4 and 6. A draft must stay out of `skills/` until the person agrees, and the check only reads `skills/`. In a read-only install it never gets there. Fix: say how to check a draft kept elsewhere.

**What a user would most miss:** a blank skill to copy. The skill says to take the shape from a neighbour, and does not say which neighbour is a good one.

## Findings: build-vertical

16. Major. Definition of done. `risks.md`, Australia. "What it asks of a product" gives two dates and nothing it asks. Evidence: search extracts of the code and law firms' notes list checking whether a user is a child, collecting less, limiting targeted adverts, and deletion on request. Fix: add those from the regulator's page. In the script, or in step 6, check that every row holds a duty.
17. Major. Claims. `starter-checks.md` and `risks.md` disagree. The first says "the same writer did both looks" and lists AB 1159's start dates as the first thing to check. The second says it was checked "by an agent that did not write it" and gives the dates. Fix: log the later check in `starter-checks.md`, row by row, and recount held and fixed.
18. Major. Contract. No file gives the hand-over's four parts. The nearest starter and what it lacked, the confidence and the check date are all missing. Fix: add them to `starter-checks.md`.
19. Minor. Definition of done. The try-out. The first of the three questions is about the EU, and the asker sells in England, then the US, with Australia asking. That leaves two, and step 8 wants three. Fix: swap it for a question from the England or US rows.
20. Minor. Links. `risks.md`, FERPA and California. Later changes are cited to law firms only. Evidence: the guide says "Cite the official page for the change itself". Fix: add the department's agenda and the chaptered bill.
21. Minor. Skill, What it is. "Two in three of the rows given a second check needed a fix" has no source a reader can open. Fix: link the record, or drop the figure.

**What a user would most miss:** a warning when a rule's date has come. The six-month re-read has no owner and nothing prompts it.

## All four

22. Minor, for the run. Contract. `record/track-record.md` has no row for this run, and each skill asks for one. Fix: add them once the findings above are closed.

## Unverifiable

- No page behind a starter link could be opened from here; the network refused every one. Search extracts agree with these: the EU date and regulation number, the US web access dates, the UK duty and its start, the England AI standards' date, the Australian dates, and AB 1159's dates as one law firm gives them.
- "Last changed 17 November" for safeguarding in England. One search did not find it. That does not make it wrong.
- FERPA, COPPA and the four metrics were not searched again.
- The three answers in finding 2.

## Assumptions to state

- The stakeholder case assumes the lead engineer is free from 14 July.
- The strategy assumes support is tagging group requests. DEC-033 planned it, and no file shows a tag yet.

## Contract

- Baseline: one wrong figure across the four proofs and no altered quote; ten majors and twelve minors.
- Trade-off: strategy-frameworks is one word from a pass. write-skill costs most, because an honest answer on how often may turn its ruling to Neither.
- Confidence: high on the Waypoint findings, each read at its source. Medium on the starter, which was still changing and whose pages could not be opened.
- Check date: 2027-04-07, the re-grade after the fixes.

GRADE: fail LIGHT: red

## Regrade

Made on the fixed files, by the same rules. `sam-answers.md` was opened this time to check quotes.

| Skill | First grade | Regrade | Why |
|---|---|---|---|
| stakeholder-case | fail | pass | Findings 1 to 7 closed; one new minor |
| strategy-frameworks | fail | pass | Findings 8 to 11 closed; one new minor |
| write-skill | fail | fail | Findings 12, 13 and 15 closed; 14 half closed, and the half left is now a major |
| build-vertical | fail | pass | Findings 16 to 21 closed; nothing new |

Finding 22 is closed: all four rows are in the track record. The three answers quoted in the stakeholder case match `sam-answers.md` word for word. Finding 20 is closed for California. For FERPA the official entry was not found, and the page says so.

**The ruling "Neither yet" is right.** The files date one session, the test wants three, and the page says which two things to try adding to `persona-uat` first.

**What the draft shows.** The skill can write the shape: seven sections in order, triggers, do-NOT cases that name real skills, and steps with ends. It does not yet show a finished skill. The teach notes are not written, and nothing sends the output to `verify-before-send`.

### New findings

1. Major. Claims. `write-skill-trial.md`, "The draft, tried once". "It passes the standard check" is not true of the draft that is kept. Evidence: run through the repo's own `validateSkill`, it fails on one count, "references/teach.md missing". With an empty teach file added it passes. Fix: write the teach notes beside the draft, or say "It fails on one count: the teach notes are not written".
2. Minor. Skill. `write-skill`, the test of need. "Fewer than three dated times: Neither" comes first, so it also turns away a small, plain gap in a skill that exists. Fix: apply that line to new skills only.
3. Minor. Definition of done. `strategy.md`, the metric tree. The seats row is the group branch again in another unit, and the reference now says "Only branches go in rows". Fix: move it to the line below the table.
4. Minor. Size. `stakeholder-case.md`, the support lead. The "told" cell is 33 words; the limit is under 30. Fix: drop "On the logging the PRD gives support".

### Unverifiable

- The Australian duties, "ask a parent too for some uses under 15" above all. The search showed the code and its dates, not those words.

### Contract

- Baseline: 21 of 22 findings closed, one half closed; one new major, three new minors. The stakeholder case is 850 words of 900, the strategy 684 of 700.
- Trade-off: one sentence, or one short file, clears the only major.
- Confidence: high. The check was run here.
- Check date: 2027-04-07, when that one line is read again.

GRADE: fail LIGHT: red

## Second regrade

Only the four findings left open by the regrade were read again.

| Finding | Result | Evidence |
|---|---|---|
| 1. The kept draft fails the standard check | closed | `validateSkill`, run here on `draft/plan-user-sessions/`, gives no errors and no warnings. The teach notes cover all six steps, step 6 hands to `verify-before-send`, and the trial records the earlier failure |
| 2. The test of need turns away small gaps | closed | The first line now begins "No skill does it, and" |
| 3. The seats row repeats a branch | closed | It is a line below the table |
| 4. The support lead's cell is too long | closed | 29 words |

Finding 14 of the first grade is closed with the first. Nothing new was found. All four skills now pass. The name test and the routing eval for the draft stay listed as not done, which the ruling allows. The Australian "under 15" duty is still unverifiable from here.

- **Confidence:** high. The check was run here.
- **Check date:** 2027-05-06, when `check-factory` asks whether anything passed here turned out wrong.

GRADE: pass LIGHT: green
