---
id: RUN-2026-12-21-2-grade
type: run
title: Grade for REV-001 at station signal, after rework
status: draft
station: signal
owner: Sam Rivera
links: [REV-001]
sources: [ideas/REV-001-group-booking-behavioural-read.md, factory/runs/RUN-2026-12-20-26/read-returns.md, factory/runs/RUN-2026-12-20-26/grader.md, ideas/IDEA-001-private-group-departures.md, decisions/DEC-001-private-group-departures-verdict.md, signals/2026-11-18-guide-interviews.md, signals/2026-11-20-competitor-pricing.md, signals/2026-11-24-support-thread-export.md, signals/2026-11-26-app-store-reviews.md, signals/2026-11-30-group-requests.csv, record/metrics/marketplace-monthly.csv, context/strategy.md, context/glossary.md, context/personas/README.md, context/personas/corporate-team-organiser.md, record/track-record.md, factory/line.yaml, factory/reversibility.yaml]
updated: 2026-12-21
graded: none
light: green
---

# Grade for REV-001 at station signal, after rework

All eight findings of the first grade are fixed. The test is now qualitative, changes one thing and has a disproof its size can read. The fresh grade still fails on one major: clash 3 and a line in What not to do say the strategy keeps a split across guides out, where DEC-001, which the review links and builds on, keeps a strategy-safe split (linked departures the office opens itself) in the same research brief. Three minors sit beside it.

## Inputs
- Output: ideas/REV-001-group-booking-behavioural-read.md (about 4,800 words, one file). Line numbers below count from the first line of the file, frontmatter included.
- Done when: "idea has problem, hypothesis, success metric and at least one source, and is de-duplicated against every other idea" (`factory/line.yaml`, station signal). The review takes its subject's station, so the clauses are read against the review: its problem, its test's hypothesis and success measure, its sources, and that no other review of IDEA-001 exists.
- Definition of done: skills/behavioural-read/SKILL.md, with method.md, experiment.md, the member file `councils/behavioural-read.md` and leadership-review's review-format.md for shape.
- Sources read: every path in `sources` and every `[E: ...]` label, each in full; the pass returns, `factory/runs/RUN-2026-12-20-26/read-returns.md`; the first grade, `factory/runs/RUN-2026-12-20-26/grader.md`; the `status` line of every file in `decisions/`; the frontmatter of every persona file; the REV-001 rows of `record/track-record.md`; `factory/line.yaml` and `factory/reversibility.yaml`. Existence only, not read: `factory/runs/RUN-2026-12-21-2/outputs.md` and `audit.md`. No `input.md`, `outputs.md` or `audit.md` was opened.
- Destination: the workspace. Next actions: the caller copies this grade into the review's `graded` and `light` (write-workspace-draft, Green); the review then goes to Sam Rivera, who decides REV-001-C1 and C2. Linking the review from IDEA-001 and DEC-001 is held for a person and not applied. Changing support's replies and running the test on real organisers are a person's steps (publish-or-send, Red), and the review says so.
- Plan: 40 figures, 87 labelled claims (35 evidence, 39 inference, 13 assumption), 31 "(read returns)" pointers, 27 quoted passages, 23 links (5 ids, 18 paths); the eight earlier findings rechecked first. Passes run in sequence by one reader, because no sub-agents were available to this grader and the clashes, verdict table and test cross-refer. The workspace check run on examples/waypoint (pass), with `--unlabelled` on the review: 31 lines listed, each a scope line, a design line of the test, a pointer to the read returns or a next step.

## Earlier findings
| # | Finding in RUN-2026-12-20-26 | Now | Evidence |
|---|---|---|---|
| 1 | Major. The disproof fired on a result the hypothesis predicts and read a rate the size cannot show | fixed | Size or duration (line 130) says "So the test is qualitative"; Success measure (line 128) reads organisers' reasons by arm and counts bookings "as counts, not read as a rate"; the disproof (line 131) is two results the hypothesis forbids, each read on at least eight answers, and fewer than eight is called no read; What not to do (line 116) and Confidence (line 152) agree |
| 2 | Major. The intervention changed who builds the listing as well as the reply | fixed | Intervention (line 125) names one change, the named yes; listing set-up stays with the guide or office in both arms; support building the listing is a later test of its own (REV-001-C3, line 105). One timing gap remains (finding 4) |
| 3 | Minor. Summary ran to six sentences | fixed | Summary (line 144) is five sentences, answer first, with what the log cannot see and the sharpest risk |
| 4 | Minor. Two `[E: context/strategy.md]` lines rested on lines the strategy labels `[A]` | fixed | Lines 112 and 130 are now `[I]` and say the strategy labels the line an assumption, read as the plan in force; the other four strategy `[E]` lines cite unlabelled lines under "What we will not do" |
| 5 | Minor. Two `[I]` lines gave no reasoning | fixed | "Felt, the yes" (line 72) is now `[A]`, a guess about a feeling read from the ticket's question, with the test's question as its check; line 130 shows the working: two shares near 23% at 45 a side give a standard error of 8.9 points (0.23 times 0.77 over 45, twice, square root), and 1.645 times 8.9 is 14.6, so about 15 one-sided |
| 6 | Minor. Left out lines unlabelled or carrying an inference under `[E]` | fixed | Line 43 splits PER-004's cell (`[E]`) from the reasoning (`[I]`); line 47 is `[I]` with DEC-001's roster as its reason; every Left out line carries a label |
| 7 | Minor. PER-002's answer worded as an office's | fixed | Option D (line 60) and What not to do (line 117) both name PER-002 with "(read returns, PER-002)" |
| 8 | Minor. Clash 2 dropped PER-002's split condition | fixed | Clash 3 (line 86) carries "it would change nothing unless confirming lets it split the group across its guides"; lines 92 to 97 carry each persona's answer on A with its condition. The reason clash 3 gives for closing it is new finding 1 |

## Checks
| Check | Result | Note |
|---|---|---|
| Done when | pass | Read by analogy, the station's done_when being written for an idea: problem (technical and felt, lines 68 to 78), hypothesis (line 124), success measure with baseline and source (line 128), 11 sources, and REV-001 is the only `type: review` file in the workspace |
| Definition of done | fail | One minor: the test holds one change in content but not in timing (finding 4). Every other item met; see below |
| Numbers | pass | 40 traced, 0 wrong, 0 untraced. The test's thresholds (eight answers, half, a quarter, five calls, five organisers watched) are its own design, not figures to trace |
| Claims | fail | Evidence by level: L1 6, L2 12, L3 16, L4 0, L5 1, L6 0; unsupported 0. One clash outcome contradicts a linked decision (finding 1); two pointers carry words the returns do not hold (finding 2) |
| Labels | fail | Evidence share stated 0.40, recomputed 35 of 87 = 0.40. One claim labelled `[I]` in one place and `[A]` in two (finding 3) |
| Contract | pass | Baseline 41 of 175 with its source; trade-off names support's time, the persona plans due 2 March 2027 and the held build; confidence low 0.35 with both caps and what moves it; check date 2027-03-02 with what is read |
| Frontmatter | pass | Every required field present and valid; id unique; title 56 characters, sentence case; `evidence` matches the labels; every `[E]` path is in `sources` |
| Links | pass | IDEA-001, DEC-001, DEC-010, DEC-001-C2 and DEC-001-C7 exist; all 11 source paths, the member file link, the four persona files, the returns file and the two RUN-2026-12-21-2 paths exist; the workspace check passes |
| Voice | pass | No em dash, no banned word, no pronoun for a named person, British spelling, headings in sentence case |
| Destination | pass | Ticket wording is anonymised in the export and stays in the workspace; nothing Amber or Red is set to run without a person |

Definition of done, item by item:
- Behaviour, people and conventional answer in one line each; earlier attempts listed: pass (lines 22 to 25; DEC-010, the one superseded decision, is about calendar sync).
- Felt problem beside the technical one, every claim labelled, and the two compared: pass (lines 68 to 78), with finding 3.
- Passes ran apart, or the review says not; proto-personas marked beside every line: pass. Headless calls with no tools, stated at line 27; every line naming PER-006 carries "proto-persona".
- Two to five alternatives, one that looks irrational, each with when it works, when not, evidence type and verdict: pass (A to D; A, slower on purpose, is the odd one).
- No alternative deceives; a struck one shown with its honest version: pass (clash 7).
- The test has every field and a guardrail; changes one thing; its disproof is forbidden by the hypothesis and readable at its size; what the data cannot see is named: fail on one change only (finding 4). The disproof holds: a named yes that leaves half its non-bookers still in doubt, or standard weeks where under a quarter name doubt, cannot both sit with "the doubt ... is the pain a named yes removes".
- Shared shape, what not to do, output contract; `evidence` matches; subject not edited: pass. IDEA-001's last change is RUN-2026-12-21-1's pronoun fix, not this run.
- `status: in-review`, a person as owner, the track-record row exists: pass (the behavioural-read row of 2026-12-20, call kept, note naming this rework).

## Findings
1. Major. Claims. Clashes, clash 3 outcome (line 86), and What not to do, fourth line (line 115). Clash 3 closes PER-002's condition with "the split stays out, because the strategy will not run "rotas, staff management or accounting"", and What not to do says "Do not split a group across guides". DEC-001, which this review links and whose research brief it proposes to supply the method for (REV-001-C1), reads the same strategy line the other way for a split the office makes itself. Evidence: DEC-001, clash 1 outcome, "changed option: linked departures under one organiser payment, each opened by guides or the outfitter from their own calendar and capped at its own guide's limit; Waypoint never assigns a guide. Tested in research against a single capped departure"; DEC-001-C1 puts that option in the research brief's scope; DEC-001, Round 2, records PER-002 shifting to "I don't need Waypoint to choose or schedule my second guide" with one deposit across departures it sets up side by side. PER-002's condition in the read returns is a split "across my guides", the office's own. A rung 2 decision outranks the review's reading. A reader acting on line 115 could strike DEC-001-C1 from the brief. Fix: in clash 3, say A cannot meet the condition because no linked departure exists today, and that DEC-001-C1 tests the strategy-safe form in the same brief; narrow line 115 to "Waypoint does not choose, assign or schedule guides, and issues no invoice with statements (DEC-001-C6)", keeping the strategy quote as its `[E]`.
2. Minor. Claims. Two "(read returns)" pointers carry words the returns do not hold. Line 62: "PER-003 and PER-002 each said they would probably not notice B or C, because both sit on the traveller's side". PER-002 gave the traveller's side as its reason for B only; on C it said "I would barely notice it, and it would not change what I do", because "Up to the seats left" is only as true as its last manual update. Line 66: the reframing in quote marks, "let an organiser know the whole group is in, and that a guide has said yes to them", against the pass's "I want to know my whole group is in, and that a guide has said yes to us."; and "let me choose which groups I take" against "I want to choose which groups I take". Evidence: read returns, PER-002 answers 3 and 4, and the behavioural pass, section 3; `standards/artifact-frontmatter.md`, "A quote is word for word". Fix: give PER-002's own reason on C; quote the reframing as the pass wrote it, or drop the quote marks and keep the pointer.
3. Minor. Labels. The same claim, that people wrongly believe seats go one at a time, is `[I]` at line 73 ("part of the problem is what people think Waypoint can do") and `[A]` at line 78 and in the Summary (line 144). Line 73's reasoning rests on line 70's `[A]` that every checkout path takes several seats, and does not say so, so it reads as settled. Verdict row C (line 59) then acts on it "now", and REV-001-C2 (line 104) blocks nothing, while DEC-001-C5 still asks "why travellers report booking seats one at a time when a booking can hold several". Support's own reply, "Explained seats are booked individually", is the other reading. Evidence: lines 70, 73, 78 and 144; DEC-001, Changes required, C5; `standards/output-contract.md`, "A figure said twice reads the same". Fix: label line 73 as the assumption it rests on, or name line 70's `[A]` in its reasoning; make C2 wait on a check of each checkout path (web and both apps), or name that check as its first step.
4. Minor. Definition of done. The smallest honest test, Intervention (line 125). Named-yes weeks pass the yes on "as soon as the guide or office says yes"; standard weeks pass it on "in its usual words", with no timing. "Held the same in both arms" lists who is asked, who sets up the listing and the reply wording, not how fast support relays the answer. A faster relay in one arm is a second change, and reply speed is the condition A's own verdict row turns on (line 57). Evidence: experiment.md, Intervention, "One change per test"; behavioural-read step 6, "the intervention changes one thing". Fix: add "support relays the guide's answer as soon as it arrives, in both arms" to the held-the-same list, and count relay times by arm beside reply times.

## Unverifiable
- The council transcript of RUN-2026-12-08-1 was not read, as it is cited by DEC-001 and not by the review. PER-002's round 2 shift in finding 1 is taken from DEC-001's own record of it.
- Each persona brief pastes its persona file by name, not text. That each pass got the whole file is taken on the returns file's word.
- Whether every checkout path takes several seats: no workspace file says, and the review holds it as `[A]`.
- Seen in passing, not graded: DEC-001 carries change log lines dated 2026-12-20 and 2026-12-21 while its `updated` reads 2026-12-10, and the 2026-12-21 line names no run. Whether RUN-2026-12-21-2 made that edit cannot be told from the files read. DEC-001 is a linked decision, not REV-001's subject.

## Assumptions to state
- Support can run two reply scripts by alternate week without one leaking into the other's weeks; the strategy counts three support agents.
- In standard weeks the organiser hears the guide's yes before paying, as in ticket 48412, so both arms sit before payment.
- Outfitter requests can be told apart from solo-guide requests when they arrive, so they can be counted apart.
- The one question reaches each organiser after they have decided, and in both arms at the same point.
- Guides and offices accept their name and their limit being passed to an organiser before booking.

## Contract
- Baseline: 40 figures (40 traced, 0 wrong, 0 untraced); 87 labelled claims (35 evidence: 6 at level 1, 12 at level 2, 16 at level 3, 1 at level 5; 39 inference; 13 assumption; 0 unsupported); 31 read-returns pointers; 7 of 10 rubric rows pass; all 8 earlier findings fixed; 1 major, 3 minors.
- Trade-off: the cheapest fix is to reword clash 3's outcome and line 115 so DEC-001-C1's linked departures stay in the brief. It costs the review its clean close on PER-002's condition, which stays open for the research brief instead.
- Confidence: high. Every figure and label was checked against a file read in full, and the done-when and reversibility file were read this time. It would drop to medium if Sam Rivera reads the strategy's "No rotas" as ruling out linked departures, which would turn finding 1 into a clash between DEC-001 and the strategy rather than a fault in the review.
- Check date: 2026-12-22, the re-grade after the doer's fix.

## Skill lessons
What let each finding through.

- Finding 1, behavioural-read: step 1 reads `decisions/` for earlier attempts, but nothing asks the doer to check a clash outcome or a "do not" line against the changed options and changes of a linked decision. Add to method.md's Clashes and What not to do rows: any outcome or "do not" that touches a linked decision's change names that change and agrees with it, or raises the clash.
- Finding 1, verify-before-send: the first grade's fix for its finding 8 named the strategy's "No rotas" line as the reason the split stays out, without checking DEC-001's clash 1. A grader's fix that supplies a reason must check it against the decisions the output links, as a claim would be checked. Worth a line in corrections.md if it is seen again.
- Finding 2, behavioural-read: method.md asks each pointer to name its pass or persona, but not that the words under it are the returns' own. Add: words beside a pointer say only what the pass or persona said, and quote marks hold its exact words; the reframing's "not X but Y" form quotes the pass exactly or drops the marks.
- Finding 3, behavioural-read: step 8's audit checks each `[E]` against its file. Add: a claim made in more than one place carries the same label in each, an `[I]` that rests on an `[A]` names it in its reasoning, and a change marked "now" waits on any `[A]` it rests on or names the check that clears it first.
- Finding 4, behavioural-read: step 6's one-change test asks what differs between the arms. Add: list what is held equal, including when each shared step happens, not only who does it and in what words.

GRADE: fail LIGHT: red
