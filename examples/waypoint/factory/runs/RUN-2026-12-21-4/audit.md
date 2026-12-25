---
id: RUN-2026-12-21-4-audit
type: run
title: Self-audit of the second rework of the behavioural read
status: draft
station: signal
owner: Sam Rivera
links: [RUN-2026-12-21-4, REV-001, DEC-001]
sources: [ideas/REV-001-group-booking-behavioural-read.md, factory/runs/RUN-2026-12-21-2/grader.md, factory/runs/RUN-2026-12-20-26/read-returns.md, decisions/DEC-001-private-group-departures-verdict.md, ideas/IDEA-001-private-group-departures.md, context/strategy.md, context/glossary.md, signals/2026-11-24-support-thread-export.md]
updated: 2026-12-21
graded: none
light: green
---

# Self-audit of the second rework of the behavioural read

File audited: `ideas/REV-001-group-booking-behavioural-read.md`. Labels after the rework: 36 evidence, 40 inference, 16 assumption, 92 in all; 36 / 92 = 0.391, written 0.39 (was 0.40). `--unlabelled` lists 30 lines; each was read, and none states a fact without a label: the question and scope lines, the roster row, the run note, pointer lines, ranked changes, test design fields, the check date and next steps.

## The major: agree with DEC-001

DEC-001's clash 1 ended in a changed option, linked departures under one organiser payment, each opened by the guides or the outfitter from their own calendars and capped at its own guide's limit, with Waypoint never assigning a guide, and DEC-001-C1 puts it in the research brief's scope. PER-002's condition in the returns is a split "across my guides", its own, which is that form. The review agrees with DEC-001 rather than raising a clash, because nothing in the returns or the signals argues against it, and the strategy line the review quoted is the same line DEC-001 read when it settled the form: what it rules out is Waypoint running rotas, not an office linking its own departures.

## Findings and what changed

| # | Where | Before | After | Reason |
|---|---|---|---|---|
| 1 | Clash 3 outcome | "for the owner: the split stays out, because the strategy will not run ... [E: context/strategy.md]; so A is unlikely to move PER-002's team days ... [I]"; floor "yes, the strategy" | "agrees with DEC-001-C1: A cannot meet the condition, because no linked departure exists today; DEC-001-C1 puts the strategy-safe form ... in the same research brief [E: decisions/DEC-001-private-group-departures-verdict.md]; the test counts outfitter requests apart, so the brief shows how far A gets without it [I]"; floor "yes, the strategy, for Waypoint choosing or assigning guides" | method.md: an outcome touching a linked decision's change names it and agrees, or raises the clash. |
| 1 | What not to do, fourth line | "Do not split a group across guides or issue one invoice ..." | "Do not let Waypoint choose, assign or schedule guides, or issue invoices with statements, ..." with the strategy quote as its `[E]`, then a line naming DEC-001-C1 and DEC-001-C6, `[E: decisions/DEC-001-private-group-departures-verdict.md]` | The old line could be read as striking DEC-001-C1 from the brief. |
| 2 | Under the verdict table | "PER-003 and PER-002 each said they would probably not notice B or C, because both sit on the traveller's side" | PER-003's reason for both; PER-002's traveller's-side reason for B, and for C its own words, "barely notice", and its reason that "Up to the seats left" is only as true as its last manual update | PER-002 gave the traveller's side for B only. |
| 2 | The reframing | "let an organiser know the whole group is in, and that a guide has said yes to them"; "let me choose which groups I take, at a size I can lead safely" in quote marks | the pass's exact words, "I want to know my whole group is in, and that a guide has said yes to us." and "I want to choose which groups I take, at a size I can lead safely."; the read's own framing, "Not one checkout for the organiser", without quote marks | Quote marks hold exact words or go. |
| 3 | Felt, the belief; Compared; Summary | `[I]` at the belief line, `[A]` in Compared and in the Summary, the belief line not naming the `[A]` it rests on | One label, `[I]`, in each place the belief appears, each naming the assumption that every checkout path takes several seats; the belief line gives the other reading, that support's reply is right if a path does not; the Summary drops the belief, so it is said in one form only | A claim in more than one place carries one label; an `[I]` on an `[A]` names it. |
| 3 | Verdict row C; REV-001-C2; Next step | "the support reply part now"; C2 a change with no check; "whether support's reply changes now" | Row C: "once a check of each checkout path clears it (REV-001-C2)". C2's first step is the check of each path, web and both apps, which DEC-001-C5 also asks; the reply changes only if every path takes several seats; it goes to both arms or neither. Next step: "once each checkout path is checked" | Step 8: a "now" change resting on an `[A]` names the check that clears it first. |
| 4 | Test, Intervention | named-yes weeks relayed "as soon as the guide or office says yes", standard weeks "in its usual words", no timing | The one change is the words of the relay. Held the same, timing included: support asks the guide or office on the working day the request arrives; relays the answer as soon as it arrives and before anything is paid; tells the guide or office its answer goes to the organiser; listing set-up as today; C2 both arms or neither; the one question seven days after the yes is relayed | Step 6: the test lists what is held equal, when each shared step happens included. |
| 4 | Guardrail; Size; Check date | reply times only | reply times and support's relay times counted by arm, to show the timing stayed equal | The grade's fix. |

## The sweep, beyond the grade

| Class | Where found | Before | After |
|---|---|---|---|
| Disagrees with a linked decision | Test, Audience | "Split and invoice asks are tagged "run the group for me"" | asks for Waypoint to allocate guides, run rotas or issue invoices with statements are tagged "run the group for me", as DEC-001-C2 sets; an office's ask to split across its own guides is tagged apart, as DEC-001-C1's linked departures |
| Disagrees with a linked decision | Summary, last sentence | the sharpest risk, a split across guides, "which no reply fixes" | adds that DEC-001-C1 tests linked departures in the same brief |
| Disagrees with a linked decision | Persona line for PER-002 | "changes nothing on A unless ..." | "would change what it does on A only if ..., carried whole as clash 3" |
| Disagrees with a linked decision | Every other line naming DEC-001 | checked | the conventional "do not, yet" and the build line agree with DEC-001-C7; the guide's limit agrees with DEC-001-C1's caps; C4 reuses DEC-001-C2; nothing else touches a DEC-001 change |
| Words beyond the returns | Verdict row, conventional | "calendar sync is live under it"; "While the strategy gives groups no build time"; "doubt about whether a guide will take the group" | "guide calendar sync is live first" and "the strategy withholds build time" (conventional pass); "doubt, a fear of the group being split" (behavioural pass) |
| Words beyond the returns | Verdict row A | "When guides or offices reply within a day, so the yes reassures rather than delays" | "When guides reply within a day, because a named guide's yes "signals care and gives the reassurance organisers want"", the pass's words |
| Words beyond the returns | Verdict row B | "When someone answers the ask quickly"; "When the guide does not know what to do with it" | "When guides reply promptly"; "When guides do not know how to respond", the pass's words |
| Words beyond the returns | Verdict row C | "When the group fits the seats left and did not know one checkout takes several"; "When the group is bigger than the departure" | "When the multi-seat path is only hard to find"; "When the group exceeds the seats on sale", the pass's two readings |
| Words beyond the returns | Verdict row D; What not to do, holds | "When an organiser needs days to collect names"; "a hold is one more entry to keep in step" | "For organisers who need time to collect the group"; "a hold is another entry to keep in step across its booking system, paper diary and Waypoint" |
| Words beyond the returns | Clash 2 | "a one-off listing is one more thing to copy by hand" | "one more thing to copy into the master and the diary", PER-002's words |
| Words beyond the returns | Clash 3 | "because a yes or no alone does not" | "; a yes or no alone does not", without the added "because" |
| Words beyond the returns | Clash 5 | "makes a clash with a phone booking bigger" | "a group taking several seats at once makes a clash with a phone booking bigger, not smaller" |
| Words beyond the returns | PER-005 condition line | "A might help it most "if a confirmed request means ..."" | "A might help with turning up to find the guide has no record of it, "if ..."", which is the problem PER-005 tied the condition to |
| Words beyond the returns | REV-001-C2, Asked by | "Behavioural pass; the support export" | "The read, from the behavioural pass's step 2 and the support export", because the pass did not propose the reply change |
| Words beyond the returns | every other pointer and quote | checked word by word against `read-returns.md` | PER-005, PER-006, PER-003 condition lines, clash 1, clash 4, clash 7 hold as written |
| `[I]` on an `[A]` not named | Convened, conventional answer | "IDEA-001's own hypothesis read as a plan. [I]" | names that IDEA-001 labels its hypothesis an assumption |
| `[I]` on an `[A]` not named | Test, Comparison | "so ski season falls on both sides alike [I]" | "the ski season the strategy expects, a line it labels an assumption" |
| `[I]` on an `[A]` not named | Assumptions, the freeze line | "falls outside the freeze" | names the strategy's freeze as a line it labels an assumption |
| `[I]` on an `[A]` not named | Summary, first sentence | "because the strategy holds group build time and the pain may not be the number of checkouts. [I]" | names both: the strategy's line it labels an assumption, and the pain as an assumption the test reads |
| `[I]` on an `[A]` not named | Confidence, Trade-off | "the checkout build stays held, as the strategy and DEC-001-C7 already hold it [I]" | names the strategy's line as an assumption |
| One claim, two labels | "the pain is doubt" | checked | `[A]` in the felt problem, Compared, the hypothesis and the Summary; the Summary's first sentence names it as the assumption it is |
| "Now" on an `[A]` | "do not, now" (option D) and the holds line | checked | both say not to do something, so no check is needed before them |
| A second difference between the arms | Intervention | the one question's timing unset; whether guides know they will be named unset | the one question seven days after the yes is relayed in both arms; guides and offices told in both arms their answer goes to the organiser |
| A second difference between the arms | Intervention, C2 | "the reply wording of REV-001-C2" in both arms | C2's wording in both arms or neither, since C2 now waits on its check |
| A second difference between the arms | Assumptions under the test | none on staff or naming | three `[A]` lines from the grade's list: support's three agents keep the two scripts to their weeks; outfitter requests can be told apart on arrival; guides and offices accept being named with their limit |

The grade's other assumption, that standard weeks also relay before payment, is now a held-equal step in the Intervention, not an assumption. No pass was re-run; every pointer still reads `factory/runs/RUN-2026-12-20-26/read-returns.md`.

## After the grade

The grade, `grader.md` in this folder: pass, green, with four minors. Each is fixed here, as a fix after a pass. The rules section of `skills/behavioural-read/references/experiment.md` was re-read as it now stands: read the guardrail per booking or case by case where the hypothesis expects more of what it counts; carry a clash that changes who answers for a subgroup into the intervention and the ethics line; ethics is three tests, for each person on every side.

### The four minors

| Minor | Where in REV-001 | Before | After |
|---|---|---|---|
| 1. Named yes not set for outfitter trips | The smallest honest test, Intervention | named-yes weeks: "the guide's name, that the guide has said yes to this group on this date, and the most the guide will take", for every trip | the same for a guide's trip; for an outfitter trip, where the office answers (clash 2): the office's name, the leading guide's name only where the office gives one, that the office has said yes to this group on this date, and the most the office will take. Standard weeks and the relay step carry "the guide's or office's answer" |
| 1. Named yes not set for outfitter trips | Ethics check | "the named yes states only what the guide said" | "the named yes states only what the guide or the office said, and for an outfitter trip names a guide only where the office gives one" |
| 2. Guardrail as raw counts between arms | Guardrail measure | guide cancellations "counted, which must be no higher in named-yes weeks"; and zero groups above a guide's maximum | the hard line first, zero groups above a guide's set maximum; every cancellation by a guide or office of a test group booking, in either arm, read case by case with its reason (group larger than agreed, or the yes promised more than meant); not compared as counts, because the hypothesis expects more bookings in named-yes weeks and about 10 group bookings an arm makes one cancellation read as a gap, labelled `[I]`; reply and relay times unchanged |
| 3. Clash 2 set PER-002's concierge answer against A | Clashes, clash 2, Side B | "PER-002: at an outfitter the guide does not say yes, the office does, and a one-off listing is one more thing to copy into the master and the diary (read returns, PER-002)" | "PER-002, of the concierge option:" the exact quote "at an outfitter the guide does not say yes; I do", then the review's own step, labelled `[I]`: it applies that half to A, and the listing half goes to REV-001-C3. Outcome adds that the named yes carries the office's answer |
| 3. Clash 2 set PER-002's concierge answer against A | Ranked changes, REV-001-C3 | the later listing test, asked by the behavioural pass | adds: for an outfitter trip it also reads the office's cost, PER-002's answer on the concierge option that a one-off listing is one more thing to copy into the master and the diary (read returns, PER-002); asked by adds PER-002 |
| 4. Ethics missing the objection test and a no to the one question | Ethics check | what organisers get, the named yes, a guide's no, no deception | three tests by name. Would not object: organisers are not told the words alternate by week; both arms get at least ticket 48412's reply before anyone pays, `[I]`; that they would not object rests on that, `[A]`; guides and offices are told before they answer that their answer, name and limit may go to the organiser, and that they would not object rests on the listed assumption that they accept it, `[A]`. No deception, as above. Opting out costs nothing: a guide's or office's no, and an organiser who does not answer the one question, which comes after the yes and changes nothing about the booking |

### The sweep, the same four classes

| Class | Where | Found | Changed |
|---|---|---|---|
| A subgroup whose answerer changed, not in the script | Hypothesis | "a named guide has said yes ... the most the guide will take" | "a named guide, or for an outfitter trip its office, has said yes ... the most the guide or office will take" |
| A subgroup whose answerer changed, not in the script | Success measure | "organisers who got a guide's yes" | "a guide's or office's yes" |
| A subgroup whose answerer changed, not in the script | What the data cannot see | the one question to "each organiser who got a guide's yes" | "a guide's or office's yes" |
| A subgroup whose answerer changed, not in the script | Intervention, held equal | "the guide or office is told its answer goes to the organiser" | told, before it answers, that its answer, its name and the most it will take may go to the organiser; the same in both arms, so still not a second difference |
| A subgroup whose answerer changed, not in the script | Audience; clashes 3, 6; persona conditions | outfitter requests counted apart; the split tagged apart; PER-005's condition is a family's, so a guide's trip | no change: no other subgroup's answerer changes in Clashes |
| A guardrail read as a raw count | Confidence, Check date | Check date read "the two guardrails" | "the hard line of no group above a guide's maximum, and every cancellation of a test group booking read case by case with its reason" |
| A guardrail read as a raw count | Success measure, Size | bookings per arm "as counts, not read as a rate"; the size line reads counts beside reasons | no change: these are the success counts, already not read as a comparison |
| A persona line in Clashes not naming the option it answered | Clash 4, Side B | "PER-006 (proto-persona): the checkout is the option most likely ..., and messages back and forth are friction" | "of the private departure checkout: it is the option most likely to stop it going to the guide directly and paying by bank transfer; and of the request option, A: if it turns into a few messages back and forth, that is the same friction one review describes" |
| A persona line in Clashes not naming the option it answered | Clash 5, Side B | "PER-002: a group taking several seats at once ..." | "PER-002, of the plain-words option, C: ..." |
| A persona line in Clashes not naming the option it answered | Clash 3; the four persona lines on A | each names A | no change |
| An ethics field missing a test | Ethics check | covered by minor 4; the guides' side of the objection test was also missing | guides and offices told before they answer what may go to the organiser, resting on the listed `[A]` that they accept it |

### Frontmatter, change log and share

- `graded: none` to `graded: pass`; `light: green` kept.
- One change log line naming the four minors and the sweep.
- Evidence share recounted, labels in backticks not counted: before, 36 `[E]`, 40 `[I]`, 16 `[A]`, 0.39; after, 36 `[E]`, 43 `[I]`, 18 `[A]`, 0.37. The three new `[I]` are clash 2's application to A, the guardrail's reason for not comparing counts, and the Ethics check's "no organiser gets less than today"; the two new `[A]` are the Ethics check's two "would not object" guesses.
- This run's `input.md` set to `graded: pass`, `light: green`; `outputs.md` holds the grade line.
