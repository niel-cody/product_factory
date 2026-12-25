---
id: RUN-2026-12-21-4-grade
type: run
title: Grade for REV-001 at station signal, after second rework
status: draft
station: signal
owner: Sam Rivera
links: [REV-001]
sources: [ideas/REV-001-group-booking-behavioural-read.md, factory/runs/RUN-2026-12-20-26/read-returns.md, factory/runs/RUN-2026-12-20-26/grader.md, factory/runs/RUN-2026-12-21-2/grader.md, ideas/IDEA-001-private-group-departures.md, decisions/DEC-001-private-group-departures-verdict.md, signals/2026-11-18-guide-interviews.md, signals/2026-11-20-competitor-pricing.md, signals/2026-11-24-support-thread-export.md, signals/2026-11-26-app-store-reviews.md, signals/2026-11-30-group-requests.csv, record/metrics/marketplace-monthly.csv, context/strategy.md, context/glossary.md, context/personas/README.md, context/personas/family-organiser.md, context/personas/corporate-team-organiser.md, context/personas/new-guide.md, context/personas/outfitter-booking-manager.md, context/personas/solo-guide.md, record/track-record.md, factory/line.yaml, factory/reversibility.yaml]
updated: 2026-12-21
graded: none
light: green
---

# Grade for REV-001 at station signal, after second rework

All twelve findings of the two earlier grades are fixed. Clash 3 and the split line in What not to do now agree with DEC-001-C1 and DEC-001-C6, the pointers carry the returns' own words, the wrong-belief claim waits on its check, and the test holds every shared step's timing equal. The fresh grade passes with four minors, all in the test and the clashes. None is a blocker or a major, and four is under the line of five.

## Inputs
- Output: ideas/REV-001-group-booking-behavioural-read.md (about 5,300 words, one file). Line numbers below count from the first line of the file, frontmatter included.
- Done when: "idea has problem, hypothesis, success metric and at least one source, and is de-duplicated against every other idea" (`factory/line.yaml`, station signal). The review takes its subject's station, so the clauses are read against the review: its problem, its test's hypothesis and success measure, its sources, and that no other review of IDEA-001 exists.
- Definition of done: skills/behavioural-read/SKILL.md, with method.md, experiment.md, the member file `councils/behavioural-read.md` and leadership-review's review-format.md for shape.
- Sources read: every path in `sources` and every `[E: ...]` label, each in full; the pass returns, `factory/runs/RUN-2026-12-20-26/read-returns.md`; both earlier grades; the `status` line of every file in `decisions/`; the frontmatter of the four persona files in the roster and the group lines of PER-001's file; the REV-001 rows of `record/track-record.md`; `factory/line.yaml` and `factory/reversibility.yaml`. Existence only, not opened: `factory/runs/RUN-2026-12-21-4/outputs.md` and `audit.md`, and `factory/runs/RUN-2026-12-21-2/audit.md`. No `input.md`, `outputs.md` or `audit.md` was opened.
- Destination: the workspace. Next actions: the caller copies this grade into the review's `graded` and `light` (write-workspace-draft, Green); the review then goes to Sam Rivera, who decides REV-001-C1 and C2. Linking the review from IDEA-001 and DEC-001 (REV-001-C5) is listed as Amber and not applied; neither subject is approved, so Amber errs on the safe side, and the review leaves the edit to the owner either way. Changing support's replies and running the test on real organisers are a person's steps (publish-or-send, Red), and the review says so.
- Plan: 37 figures; 92 labelled claims (36 evidence, 40 inference, 16 assumption); 32 "(read returns)" pointers on 18 lines; 28 quoted passages; 29 links (8 ids, 21 paths). The twelve earlier findings rechecked first, then the whole review graded afresh. Passes run in sequence by one reader, because no sub-agents were available to this grader and the clashes, verdict table and test cross-refer. Each fix below that gives a reason was checked against DEC-001 and IDEA-001, as `references/corrections.md` now asks. The workspace check run on examples/waypoint (pass), with `--unlabelled` on the review: 31 lines listed, each a scope line, a design line of the test, a pointer to the read returns or a next step.

## Earlier findings
| # | Finding | Now | Evidence |
|---|---|---|---|
| 20-26/1 | Major. The disproof fired on a result the hypothesis predicts and read a rate the size cannot show | fixed | Size (line 130) says "So the test is qualitative"; Success measure (line 128) counts bookings "as counts, not read as a rate"; the disproof (line 131) is two results read on at least eight answers each, and fewer than eight is called no read; What not to do (line 116) and Confidence (line 155) agree |
| 20-26/2 | Major. The intervention changed who builds the listing as well as the reply | fixed | Intervention (line 125): the guide or office sets up any one-off listing as today in both arms; support building it is REV-001-C3 (line 105), a later test of its own |
| 20-26/3 | Minor. Summary six sentences | fixed | Summary (line 147) is five sentences, answer first, with what the log cannot see and the sharpest risk |
| 20-26/4 | Minor. Two `[E: context/strategy.md]` lines rested on strategy lines labelled `[A]` | fixed | Lines 112, 127, 130 and 140 are `[I]` and say the strategy labels the line an assumption; the three strategy `[E]` lines left (89, 114, 115) cite unlabelled lines under "What we will not do" |
| 20-26/5 | Minor. Two `[I]` lines gave no reasoning | fixed | "Felt, the yes" (line 72) is `[A]` with the test's question as its check; line 130 shows the working, and it recomputes: 0.23 times 0.77 over 45, twice, square root, is 8.9 points; 1.645 times 8.9 is 14.6, about 15 |
| 20-26/6 | Minor. Left out lines unlabelled or an inference under `[E]` | fixed | Line 43 splits the cell (`[E]`) from the reasoning (`[I]`); every Left out line carries a label |
| 20-26/7 | Minor. PER-002's answer worded as an office's | fixed | Option D (line 60) and What not to do (line 117) name PER-002 |
| 20-26/8 | Minor. Clash 2 dropped PER-002's split condition | fixed | Clash 3 (line 86) carries it whole; lines 92 to 97 carry each persona's answer on A with its condition |
| 21-2/1 | Major. Clash 3 and What not to do said the strategy keeps a split across guides out, against DEC-001-C1 | fixed | Clash 3's outcome (line 86) now "agrees with DEC-001-C1", says A cannot meet the condition because no linked departure exists today, and gives DEC-001-C1's linked departures in its own terms (checked against DEC-001, Changes required, C1); line 115 now forbids only Waypoint choosing, assigning or scheduling guides and invoices with statements, and names DEC-001-C1 and DEC-001-C6; Audience (line 126) tags an office's own split apart, as the linked departures DEC-001-C1 tests; the Summary (line 147) points to the same brief |
| 21-2/2 | Minor. Two pointers carried words the returns do not hold | fixed | Line 62 gives PER-002's own reason on C, with "barely notice" and "Up to the seats left" word for word; line 66 quotes the reframing exactly as the behavioural pass wrote it |
| 21-2/3 | Minor. The wrong-belief claim `[I]` in one place and `[A]` in two; C2 acted on now | fixed | Lines 73 and 78 are both `[I]`, each conditional on line 70's `[A]` and naming it; the Summary no longer carries the claim; verdict row C (line 59) and REV-001-C2 (line 104) wait on a check of each checkout path, the question DEC-001-C5 asks |
| 21-2/4 | Minor. The relay's timing not held equal | fixed | Intervention (line 125) holds "timing included": the guide or office asked on the day the request arrives, the answer relayed as soon as it arrives and before payment, the one question at seven days; Guardrail (line 129) counts reply and relay times by arm |

## Checks
| Check | Result | Note |
|---|---|---|
| Done when | pass | Read by analogy, the done_when being written for an idea: problem (technical and felt, lines 68 to 78), hypothesis (line 124), success measure with baseline and source (line 128), 11 sources, and REV-001 is the only `type: review` file in the workspace |
| Definition of done | fail | Three minors, all in the test: the named-yes script is not set for outfitter trips (finding 1); the guardrail compares raw counts the hypothesis expects to rise (finding 2); the ethics field leaves out one of its three tests (finding 4). Every other item met; see below |
| Numbers | pass | 37 traced, 0 wrong, 0 untraced. The test's own thresholds (eight answers, half, a quarter, seven days, three weeks an arm, five calls, five organisers watched) are design, not figures to trace |
| Claims | fail | Evidence by level: L1 6, L2 13, L3 16, L4 0, L5 1, L6 0; unsupported 0. One clash sets a persona's answer on another option against A (finding 3) |
| Labels | pass | Evidence share stated 0.39, recomputed 36 of 92 = 0.39; every claim made twice carries one label; no `[E]` rests on a line its file labels `[A]` or `[I]` |
| Contract | pass | Baseline 41 of 175 (23%) with its source; trade-off names support's time, the persona plans due 2 March 2027 and the held build; confidence low 0.35 with both caps and what moves it; check date 2027-03-02 with what is read |
| Frontmatter | pass | Every required field present and valid; id unique; title 55 characters, sentence case; `evidence` matches the labels; every `[E]` path is in `sources` |
| Links | pass | IDEA-001, DEC-001, DEC-010 and DEC-001-C1, C2, C5, C6 and C7 exist; all 11 source paths, the member file link, the four persona files, the returns file, the RUN-2026-12-21-2 folder and audit, and the RUN-2026-12-21-4 outputs and audit exist; the workspace check passes |
| Voice | pass | No em dash, no banned word, no pronoun for a named person, British spelling, headings in sentence case |
| Destination | pass | Ticket and interview wording is anonymised and stays in the workspace; nothing Amber or Red is set to run without a person |

Definition of done, item by item:
- Behaviour, people and conventional answer in one line each; earlier attempts listed: pass (lines 22 to 25; DEC-010, the one superseded decision, is about calendar sync; no decision is reversed).
- Felt problem beside the technical one, every claim labelled, and the two compared: pass (lines 68 to 78).
- Passes ran apart, or the review says not; proto-personas marked beside every line: pass. Headless calls with no tools, stated at line 27; every line naming PER-006 carries "proto-persona".
- Two to five alternatives, one that looks irrational, each with when it works, when not, evidence type and verdict: pass (A to D; A, slower on purpose, is the odd one).
- No alternative deceives; a struck one shown with its honest version: pass (clash 7).
- The test has every field and a guardrail; changes one thing; its disproof is forbidden by the hypothesis and readable at its size; what the data cannot see is named: pass on one change and the disproof, with findings 1, 2 and 4. Both disproof clauses hold: a named yes that leaves half its non-bookers still in doubt, or a standard arm where under a quarter name doubt, leaves the named yes no doubt to remove.
- Shared shape, what not to do, output contract; `evidence` matches; subject not edited: pass. IDEA-001's last change is RUN-2026-12-21-1's pronoun fix.
- `status: in-review`, a person as owner, the track-record row exists: pass (the behavioural-read row of 2026-12-20, call kept).

## Findings
1. Minor. Definition of done. The smallest honest test, Intervention (line 125) and Ethics check (line 133), against clash 2 (line 85). The named-yes script is not set for outfitter trips. Clash 2's changed option has the test ask the office for an outfitter trip, because "at an outfitter the guide does not say yes, the office does". The Intervention still has support tell the organiser "the guide's name, that the guide has said yes to this group on this date, and the most the guide will take", and the Ethics check says "the named yes states only what the guide said". For an outfitter trip the guide has said nothing, and the office may not have named a guide yet, so the named-yes arm either states a yes nobody gave or changes its words in a way the review does not set. Evidence: read returns, PER-002, "at an outfitter the guide does not say yes; I do"; experiment.md, Intervention, "Exactly what changes"; behavioural-read step 6, the intervention changes one thing. Fix: say what the named yes holds for an outfitter trip (the office's name, the leading guide's name only where the office gives one, that the office has said yes to this group on this date, and the most it will take), and make the Ethics line "only what the guide or the office said". Outfitter requests are already counted apart, so the reading does not change.
2. Minor. Definition of done. The smallest honest test, Guardrail measure (line 129). Guide cancellations are compared as raw counts between the arms and "must be no higher in named-yes weeks". The hypothesis (line 124) expects more bookings in named-yes weeks, so more cancellations there can be the result of success, not harm. At this size the counts are tiny: 41 of 175 converted is about 10 group bookings an arm (45 times 0.23), so one cancellation against none would trip the guardrail. The review reads bookings "as counts, not read as a rate" (line 128) and calls the test qualitative (line 130), but reads the guardrail as a comparison. Evidence: experiment.md, "Small before big", and Size or duration, "enough to tell a real change from noise"; signals/2026-11-30-group-requests.csv, 41 of 175. Fix: read every guide cancellation of a test group booking case by case, with its reason (the group was larger than the guide agreed, or the yes promised more than the guide meant), and keep zero groups above a guide's maximum as the hard line.
3. Minor. Claims. Clashes, clash 2 (line 85). Side B sets PER-002's answer on the concierge option against Recommendation A. Both sentences, "the guide does not say yes; I do" and "A one-off listing is also one more thing to copy into the master and the diary", are PER-002's answer on the option where support sets up the listing. On the request option, which is A, PER-002 said only the split condition and "My file says nothing about ages or whether I want to approve before payment". The listing half does not bear on A at all: the test leaves any listing with the guide or office in both arms (line 125). Evidence: read returns, PER-002, answers 1 and 5; method.md, Clashes, "a persona whose reaction contradicts the recommendation". Fix: say PER-002 said this of the concierge option and that the review applies its first half to A; move the listing half to REV-001-C3, where support sets up the listing.
4. Minor. Definition of done. The smallest honest test, Ethics check (line 133). The field covers what organisers get and that nothing deceives, but not whether organisers or guides would object if they knew how the test worked. Organisers are not told that the reply's wording alternates by week, and no line says why they would not mind. Opting out is covered for a guide's no, not for an organiser who does not want the one question. Evidence: experiment.md, Ethics check, "The person would not object if they knew how the test worked; no option in it deceives; opting out costs nothing". Fix: add one clause each: whether organisers are told, and why they would not object (both arms get at least today's reply, before paying); and that not answering the one question costs them nothing.

## Unverifiable
- Each persona brief pastes its persona file by name, not text. That each pass got the whole file is taken on the returns file's word.
- Whether every checkout path takes several seats: no workspace file says, and the review holds it as `[A]` with a check (REV-001-C2).
- Whether RUN-2026-12-21-4 ran any new pass: the Convened line (line 27) names only RUN-2026-12-21-2 as running none, and the change log implies none. Not a finding, but the line could name both reworks.
- That DEC-001 says no linked departure exists today is read from its clash 1 ("changed option ... Tested in research") and Feasibility ("linked departures ... are known unknowns"), not from a line that says so in those words.

## Assumptions to state
- The "five signal files" of line 75 are the five in the review's `sources`; `signals/` holds seven files, and the two left out (the booking funnel and the 14 December double-booking cause review) were not read for a price complaint.
- In standard weeks support's usual words still tell the organiser the guide has said yes, as in ticket 48412, so both arms hear a yes and differ only in the name, the date and the limit.
- About 10 group bookings an arm, at today's 23%, is enough to see a guide cancellation case by case, if not to compare them.

## Contract
- Baseline: 37 figures (37 traced, 0 wrong, 0 untraced); 92 labelled claims (36 evidence: 6 at level 1, 13 at level 2, 16 at level 3, 1 at level 5; 40 inference; 16 assumption; 0 unsupported); 32 read-returns pointers and 28 quoted passages checked word for word; 8 of 10 rubric rows pass; all 12 earlier findings fixed; 0 majors, 4 minors.
- Trade-off: none needed. The four fixes each take minutes and change no call.
- Confidence: medium. Every figure, label, quote and pointer was checked against a file read in full, and the done-when and reversibility file were read. Four minors sit one under the fail line, and findings 2 and 4 are judgements a second reader could weigh either way; one more minor found later would turn this grade to a fail.
- Check date: 2027-01-20, when check-factory asks whether anything this grade passed turned out wrong.

## Skill lessons
What let each finding through.

- Finding 1, behavioural-read: method.md asks a clash's outcome to change the option, and step 6 tests one change and the disproof, but nothing carries a changed option from Clashes back into the test's script. Add to step 6: when a clash changes who answers for a subgroup, the intervention and the ethics line say what that subgroup's arm holds.
- Finding 2, behavioural-read: step 6 tests the disproof against the size, not the guardrail. Add: the guardrail is read at the test's size too, and where the hypothesis expects more of what the guardrail counts, it is read case by case or per booking, never as a raw count between arms.
- Finding 3, behavioural-read: method.md asks the words beside a pointer to be the persona's own, but not that they answer the option the line sets them against. Add: a persona's line carried into Clashes names the option it answered.
- Finding 3, verify-before-send: both earlier grades checked clash 2's words against the returns and passed them, without checking which option the words answered. When checking a pointer, check the words belong to the persona's answer on the option the line names, not only that they appear in the returns. Seen once; worth a line in corrections.md if seen again.
- Finding 4, behavioural-read: experiment.md's Ethics check holds three tests, but step 6's "test the test" and the definition of done check only one change and the disproof. Add the ethics row's three tests to step 6.

GRADE: pass LIGHT: green
