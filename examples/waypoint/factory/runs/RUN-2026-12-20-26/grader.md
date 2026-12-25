---
id: RUN-2026-12-20-26-grade
type: run
title: Grade for REV-001 at station signal
status: draft
station: signal
owner: Sam Rivera
links: [REV-001]
sources: [ideas/REV-001-group-booking-behavioural-read.md, factory/runs/RUN-2026-12-20-26/read-returns.md, ideas/IDEA-001-private-group-departures.md, decisions/DEC-001-private-group-departures-verdict.md, signals/2026-11-18-guide-interviews.md, signals/2026-11-20-competitor-pricing.md, signals/2026-11-24-support-thread-export.md, signals/2026-11-26-app-store-reviews.md, signals/2026-11-30-group-requests.csv, record/metrics/marketplace-monthly.csv, context/strategy.md, context/glossary.md, context/personas/README.md, context/personas/corporate-team-organiser.md]
updated: 2026-12-21
graded: none
light: green
---

# Grade for REV-001 at station signal

## Inputs
- Output: ideas/REV-001-group-booking-behavioural-read.md (about 3,600 words, one file)
- Done when: not read. `factory/line.yaml` was outside the files this grade was given. The skill sets no station of its own ("any") and the review takes the subject's station, signal, so the skill's definition of done carries the check (see Unverifiable).
- Definition of done: skills/behavioural-read/SKILL.md, with method.md, experiment.md, teach.md, the member file `councils/behavioural-read.md` and leadership-review's review-format.md for shape
- Sources read: every path in `sources` and every `[E: ...]` label, each read in full (IDEA-001, DEC-001, the five signal files, the monthly metrics, strategy, glossary, persona README); the pass returns the review cites, `factory/runs/RUN-2026-12-20-26/read-returns.md`; the frontmatter of PER-006's file for its share; the `status` lines in `decisions/` for the superseded-decision claim; the `id` lines in the workspace for uniqueness. No `input.md`, `outputs.md` or `audit.md` was opened.
- Destination: the workspace. Next actions: the caller copies this grade into the review's `graded` and `light` (write-workspace-draft, Green); the review goes to Sam Rivera, who decides REV-001-C1 and C2. Linking the review from IDEA-001 and DEC-001 is listed as Amber and not applied. Running the test on real organisers and changing support's reply are a person's steps, and the review says so.
- Plan: 32 numbers, 74 labelled claims (35 evidence, 33 inference, 6 assumption), 22 links (5 ids, 17 paths); passes run in sequence, because no sub-agents were available to this grader; the workspace check run on examples/waypoint, with `--unlabelled` on the review

## Checks
| Check | Result | Note |
|---|---|---|
| Done when | not checked | `factory/line.yaml` not in the files given; see Unverifiable |
| Definition of done | fail | the test's disproof cannot be read at its size, and its intervention changes more than one thing (findings 1 and 2); Summary over five sentences; Clash 2 drops PER-002's condition |
| Numbers | pass | 32 traced, 0 wrong, 0 untraced |
| Claims | fail | by level: L1 6, L2 12, L3 15, L4 0, L5 1, L6 1; unsupported 0; one minor (finding 7) |
| Labels | fail | evidence share stated 0.47, recomputed 35 of 74 = 0.47; three minors (findings 4 to 6) |
| Contract | pass | baseline with source, trade-off naming the held build, confidence low 0.35 with its cap and what moves it, check date 2027-03-02 with what is read |
| Frontmatter | pass | every required field present and valid; id unique in the workspace; title 56 characters, sentence case |
| Links | pass | IDEA-001, DEC-001, DEC-010, DEC-001-C2 and DEC-001-C7 exist; all 11 source paths, the member file link, the four persona files, the returns file and the outputs path exist; the workspace check passes |
| Voice | pass | no em dash, no banned word, British spelling, headings in sentence case |
| Destination | pass | ticket wording is already anonymised in the export and stays in the workspace; nothing Amber or Red is set to run without a person |

Definition of done, item by item:
- Behaviour, people and conventional answer each in one line; earlier attempts listed: pass (Convened, three bullets and Earlier attempts; DEC-010 is the only superseded decision, and it is about calendar sync).
- Felt problem beside the technical one, every claim labelled: pass, with one minor (finding 5).
- Passes ran apart, or the review says not; proto-personas marked beside every line: pass (headless calls with no tools, stated; PER-006 marked in the roster, under the verdict table and in clash 3; the returns show each persona brief carries only the shortlist and its file).
- Two to five alternatives, one that looks irrational, each with when it works, when not, evidence type and verdict: pass (A to D; A, slower on purpose, is the odd one).
- No alternative deceives; a struck one shown with its honest version: pass (clash 6).
- The test has every field, a guardrail and a disproof; what the data cannot see named: fail. Every field is filled, but the disproof fires on a result the hypothesis predicts and the size cannot read it (finding 1), and the intervention breaks experiment.md's one change per test (finding 2).
- Shared shape, what not to do, output contract; `evidence` matches the labels; subject not edited: fail on shape only (findings 3 and 8). What not to do has six lines; the contract is whole; 0.47 matches; IDEA-001 is unchanged since 2026-12-10 and does not yet link REV-001.
- `status: in-review`, a person as owner, the track-record row exists: pass (the behavioural-read row for REV-001, dated 2026-12-20, outcome open).

## Findings
1. Major. Definition of done. The smallest honest test, What would disprove it (line 125), with Success measure (line 122), Size or duration (line 124), What not to do (line 110) and Confidence (line 141). The disproof cannot be read as written. Its second clause, "most routine-week requests still end off Waypoint or with no booking", holds at any routine-week conversion under 50%. The baseline is 41 of 175 converted, so 134 of 175 (77%) end without a Waypoint booking today, and a routine week that doubled conversion to 46% would still count as disproof. Its first clause, "Routine weeks convert no better", reads a rate the review itself says cannot be read: line 110 says "Do not report the six-week conversion as a rate", and line 124 says about 45 a side is "Too few to read a gap under about 15 points as real". Line 141 still has confidence rise "if routine weeks convert clearly above". Evidence: signals/2026-11-30-group-requests.csv sums to 175 requests and 41 converted; experiment.md, Size or duration must say "why that is enough to tell a real change from noise", and its rule "Small before big" says a group too small to read is run "as a short qualitative test first and say so". Fix: say the test is qualitative at this size, in Size, Success measure, disproof and Confidence alike; state the disproof in terms the sample can read (the tagged reasons in unconverted routine-week requests, the one question to each unconverted organiser, guide and office replies), and restate or drop the second clause against the 23% baseline.
2. Major. Definition of done. The smallest honest test, Intervention (line 119) and Hypothesis (line 118). The intervention changes more than one thing against today's reply. Support sets up the one-off private listing, which today the guide does, and the organiser gets a named guide's yes and limit before paying, with REV-001-C3 folded in. The hypothesis credits the lift to doubt, "not the number of checkouts", but neither arm changes the number of checkouts, and a lift could come as well from the guide's saved day. Today's arm also already asks the guide at times. Evidence: ticket 48412, "Asked the guide about a private departure", and "The guide had to create a one-off listing to do it, which took a day" (signals/2026-11-24-support-thread-export.md); experiment.md, Intervention "One change per test", and the rule "A test that changes the words and the default together cannot say which worked." Fix: hold the listing set-up the same in both arms and vary only the guide-confirmed, named reply; or keep the routine as one bundle, take the mechanism out of the hypothesis's "because", and read the mechanism from the one question to each unconverted organiser and the guide calls.
3. Minor. Definition of done. Summary (line 133). Six sentences, where the shared shape sets three to five. Evidence: leadership-review's review-format.md, Summary, "Three to five sentences, answer first". Fix: fold the two sentences on what the requests log cannot see into one.
4. Minor. Labels. What not to do, first line (line 106), and Size or duration (line 124). Each `[E: context/strategy.md]` rests on a strategy line the strategy itself labels `[A]`: "it does not get build time until the evidence is clearer [A]" and "No changes to the booking or payment flow between 18 December and 6 January [A]". DEC-001 and both pass briefs add "the strategy labels this line an assumption"; the review drops it. Not higher than minor, because each line reports what an approved strategy says, which is true at level 2. Evidence: context/strategy.md, Open questions and Constraints; `standards/output-contract.md`, "A line its file labels [I] or [A] cannot back an [E]". Fix: add the strategy's own label beside each, as DEC-001 does, or label the two lines `[I]` and recount the share (33 of 74, 0.45).
5. Minor. Labels. Felt, the yes (line 72) and Size or duration (line 124). Two `[I]` lines give no reasoning in their sentence. "The organiser wants a person's answer before paying, not only a seat. [I]" is also a guess about a feeling, which step 2 sets as `[A]` with what would test it. "Too few to read a gap under about 15 points as real" shows no working; it recomputes to about 15 one-sided (two shares near 23%, 45 a side, a standard error of about 9 points), so the figure holds but the reader cannot see how. Evidence: `standards/artifact-frontmatter.md`, "An [I] claim gives its reasoning in the same sentence"; behavioural-read step 2. Fix: tie the first to the ticket's words or make it `[A]` with its test; add the working to the second in one clause.
6. Minor. Labels. Left out and why (lines 43 and 47). The test-card line carries no label, and the workspace check lists it; the PER-004 line puts an inference ("so the behaviour does not touch it") under an `[E]`. Evidence: review-format.md, Left out and why, "One line per seat not seated, with the reason, each labelled"; artifact frontmatter, one claim per label. Fix: label the test-card line `[I]` with DEC-001's roster as its reasoning; split the PER-004 line into its `[E]` and its `[I]`.
7. Minor. Claims. Verdict table, option D (line 60), and What not to do, last line (line 111). "offices that must keep one more entry in step" and "an office said a hold is one more entry to keep in step" are PER-002's persona answer, not an outfitter office in a signal. A reader skimming takes them as signal. Evidence: read returns, PER-002, "A hold is another entry to keep in step across the booking system, the paper diary and Waypoint"; no signal file holds an office saying this. Fix: name PER-002 in both lines.
8. Minor. Definition of done. Clashes, clash 2 (line 85). The clash carries PER-002's point on who says yes, and closes as "changed option", but leaves out PER-002's condition on the request itself: "It would only change what I do if confirming lets me split the group across my guides; a yes or no alone does not." The strategy rules the split out, so the recommendation is unlikely to move outfitter team days, and the review does not say so. Evidence: read returns, PER-002, answer 1; method.md, Clashes covers "a persona whose reaction contradicts the recommendation". Fix: add the split condition to clash 2, or a row of its own, with outcome for the owner and the strategy's "No rotas" line as the reason it stays out.

## Unverifiable
- Done when: the station's `done_when` lives in `factory/line.yaml`, which was outside the files given for this grade. Not counted as a finding: the output does not cite it.
- Light class: `factory/reversibility.yaml` was not read either. The light is Red on this fail whatever the class.
- Subject unchanged: DEC-001 carries a 2026-12-20 maintenance line ("The roster's Evidence column is removed") that names no run. Whether this run made it cannot be told from the files read; the version history would settle it. IDEA-001 is unchanged since 2026-12-10.
- The persona briefs paste each persona file "as it stood on 2026-12-20" by name, not text. That each pass got the whole file is taken on the returns file's word.

## Assumptions to state
- Every checkout path, web and both apps, takes several seats in one checkout. REV-001-C2's new reply and both arms of the test rest on it; the behavioural pass held this open as `[A]` with a test (watch five organisers try a group booking), and DEC-001-C5 still asks why travellers report booking one seat at a time. Review 8, which says so, came from the Android store.
- Group requests keep arriving at about 15 a week in January and February; the log ends on 29 November and the test runs in ski season.
- A request is assigned to the week it arrives, and a request answered as today does not carry into a routine week.
- Guides and offices agree to support setting up a one-off listing on their account.
- DEC-001 is signed and the research brief written before 7 January 2027; DEC-001 still awaits Sam Rivera's sign-off.
- Support's routine and one-off listings fall outside the freeze on the booking and payment flow, which runs to 6 January.

## Contract
- Baseline: 32 numbers (32 traced, 0 wrong, 0 untraced); 74 claims (35 evidence: 6 at level 1, 12 at level 2, 15 at level 3, 1 at level 5, 1 at level 6; 33 inference; 6 assumption; 0 unsupported); 6 of 9 rubric rows checked pass (Done when not checked); 2 majors, 6 minors.
- Trade-off: the cheapest fix is to call the six-week test qualitative, restate its disproof against the 23% baseline, and hold listing set-up equal in both arms. It costs the review its rate read, so the 2027-03-02 read leans on tagged reasons and calls, not a conversion gap.
- Confidence: medium. Every number and evidence label traced to a file read in full; the station's done_when and the reversibility file were outside the files given, and reading them could add a finding.
- Check date: 2026-12-22, the re-grade after the doer's fix.

## Skill lessons
What in behavioural-read let each finding through.

- Findings 1 and 2: step 6 and the definition of done check that every field of the test is filled, not that it can be read. experiment.md's rules (one change at a time; small before big) sit below its field table, and nothing in the step makes the doer test the disproof against the baseline and the size. The behavioural pass also recommended "alternative 2 run as alternative 4", a bundle by design, and the skill does not ask the doer to separate a bundle before it becomes the intervention. Add to step 6 and the definition of done: the disproof must not fire on a result the hypothesis predicts; a sample too small to read makes the test qualitative, said in every field that reads it; and the intervention is one change, with anything else that differs held equal in both arms.
- Finding 3: method.md's Filling the review row for Summary drops review-format's three-to-five-sentence cap. Repeat the cap there.
- Finding 4: step 8 sends the doer to the output contract's audit, but the briefs carried the strategy's own `[A]` note and the review lost it. Name the rule in step 8: when an `[E]` cites a context file, check the label that file puts on the line.
- Finding 5: step 2 says a guess about a feeling is `[A]`, while method.md says a behavioural effect from research is `[I]`. The two blur on a line like "wants a person's answer". Say in step 2 that a feeling read from a quote is `[I]` only with the quote's words in the sentence, and that a statistical threshold shows its working.
- Finding 6: method.md's row for Left out and why does not repeat review-format's "each labelled". Add it.
- Finding 7: step 7 says passes' words point to "(read returns)" with no label, but does not ask the line to name the pass or persona. Add: name the pass or persona id beside every pointer.
- Finding 8: method.md lists a contradicting persona among the clashes, but does not ask for each persona's condition on the recommended option to be carried whole. Add: for each persona, its answer on the recommended option, condition included, goes into Clashes or the note under it.

GRADE: fail LIGHT: red
