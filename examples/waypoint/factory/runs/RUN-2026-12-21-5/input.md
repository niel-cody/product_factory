---
id: RUN-2026-12-21-5
type: run
title: Leadership review of the named-yes support test in REV-001
status: draft
station: signal
owner: Sam Rivera
links: [REV-001, REV-002, IDEA-001, DEC-001, DEC-002]
sources: [ideas/REV-001-group-booking-behavioural-read.md, ideas/IDEA-001-private-group-departures.md, decisions/DEC-001-private-group-departures-verdict.md, decisions/DEC-002-guide-calendar-sync-verdict.md, context/strategy.md, context/glossary.md, context/product-brief.md, context/personas/README.md, signals/2026-11-18-guide-interviews.md, signals/2026-11-20-competitor-pricing.md, signals/2026-11-24-support-thread-export.md, signals/2026-11-26-app-store-reviews.md, signals/2026-11-30-group-requests.csv, signals/2026-12-14-double-booking-cause-review.md, record/metrics/marketplace-monthly.csv]
updated: 2026-12-21
graded: fail
light: red
---

# Leadership review of the named-yes support test in REV-001

## Asked

The coordinator, 21 December 2026: run `leadership-review` on `ideas/REV-001-group-booking-behavioural-read.md`, which recommends no group checkout build yet and a test instead: on alternate weeks from 7 January to 17 February 2027, support relays a named guide's or office's yes to organisers who ask to book a group. The question for the seats: "Should Waypoint spend support's time on this test in January and February 2027, as REV-001 designs it?" Sam Rivera decides.

Half 1 only: steps 1 to 3, then hand the briefs back for step 4. Do not answer any seat, start no model from the shell, edit none of IDEA-001, DEC-001 or REV-001, and commit nothing.

## Station

None on the line: `leadership-review` is a job skill (`station: "any"`). The subject, REV-001, sits at station signal, so this run and the review it will write carry `station: signal`, as review-format.md sets for a subject on the line.

## Skill

`skills/leadership-review/SKILL.md`, with `references/seat-picking.md`, `references/review-format.md` and `references/teach.md`. Seat files from `councils/seats/`; the workspace has no `councils/` folder, so no override applies. `teach: false` in `.factory/config.yaml`, so no teach notes.

## Inputs read

- The subject, REV-001, in full, and everything it links: IDEA-001 and DEC-001.
- Every source REV-001 lists: the five signals it cites, the requests log, `record/metrics/marketplace-monthly.csv`, `context/strategy.md`, `context/glossary.md`, `context/personas/README.md`.
- For the seats' minimums: `context/product-brief.md` (regions served, booking value, revenue) and `signals/2026-12-14-double-booking-cause-review.md` (how the support lead's reviews use agents' time).
- `record/track-record.md`: the REV-001 and DEC-001 rows.
- `decisions/`, reversed and superseded first. No decision is reversed. DEC-010 is the one superseded decision; it is about a guide leaving an outfitter under calendar sync and does not touch this question. Then every other file by its status line and title, and the three that bear on groups or on support's time in full: DEC-001, DEC-002 and DEC-009.
- No vertical `risks.md`: the workspace's vertical is `marketplaces`, and `verticals/` in this install holds no folder for it.

## Gate

- Green, write-workspace-draft: this `input.md` and the eight briefs in `briefs/`. Later, the review in `ideas/` beside its subject, `seat-returns.md`, `audit.md` and the track-record row.
- The review never edits REV-001, IDEA-001 or DEC-001. Any change it asks for goes in its ranked list, owned by Sam Rivera.
- Running the test on real organisers, guides and offices is publish-or-send (Red), a person's step. The review advises on whether to spend the time; it launches nothing.
- Autonomy level 1.

## Step 1: the question

**Should Waypoint spend support's time on REV-001's named-yes test, on alternate weeks from 7 January to 17 February 2027, as REV-001 designs it?** Sam Rivera, the owner of REV-001, IDEA-001 and DEC-001, decides.

Earlier decisions it touches:

| Decision | Status | Why it touches the question |
|---|---|---|
| DEC-001 Private group departures, verdict | File in-review; decision status proposed; unsigned | The test runs inside the group research slot DEC-001 recommends, and REV-001 assumes DEC-001 is signed and the research brief written before 7 January 2027. DEC-001-C2 (support tagging) and DEC-001-C3 (organiser interviews in the validation plans due 2 March 2027) fall in the same weeks; DEC-001-C5 is the checkout question REV-001-C2 waits on; DEC-001-C7 holds any build until calendar sync is live |
| DEC-002 Guide calendar sync, verdict | Approved; decision status held; signed by Sam Rivera on 2026-12-20 | DEC-002-C6 asks the support lead to repeat the double-booking cause review on January 2027's tickets and read it by 2027-02-26: support's time in the same weeks as the test, for the strategy's bet 1 |

Read and not touched: DEC-009 (held) binds engineering's estimate by 5 March 2027 and the pilot start by 12 May 2027; the test asks for no build, so it does not compete with either unless REV-001-C2's checkout check needs engineering time. DEC-003 to DEC-008 and DEC-010 to DEC-032 are calendar sync rulings on feeds, closures and counts. The review does not reopen DEC-001's Not yet: the question is only whether support's time goes to REV-001's method for the slot DEC-001 recommends.

## Step 2: the seats

Eight seats: the core five and three conditional seats. The conditional table qualified four; operations is cut under the cap of eight, as below.

| Seat | Kind | File | Mark | Why seated (the subject's words that put it on the seat's ground) |
|---|---|---|---|---|
| Product | core | `councils/seats/product.md` | | Core. The problem and the measure: "fewer organisers who get that yes will leave without booking for doubt" (Hypothesis) |
| Chief executive | core | `councils/seats/chief-executive.md` | | Core. Focus and what is turned down: "do not drop IDEA-001, and do not build its checkout yet" (Summary), in the peak season the strategy names, beside bet 1's January cause review |
| Finance | core | `councils/seats/finance.md` | | Core. The cost of the call: "Support's time on every group request for six weeks [A]" (Confidence, trade-off) |
| Engineering | core | `councils/seats/engineering.md` | | Core. Size and dependencies: "it builds nothing and changes replies support already sends" (Summary), with REV-001-C2's "First, check that each checkout path, web and both apps, takes several seats in one checkout" |
| Customer success and support | core | `councils/seats/customer-success-and-support.md` | | Core, and the team whose time is asked: "Support's three agents can run the two reply scripts by alternate week without one leaking into the other's weeks. [A]" |
| Legal and risk | conditional | `councils/seats/legal-and-risk.md` | | Claims made to customers and safety: "organisers are not told that the reply's words alternate by week"; "the named yes states only what the guide or the office said"; "The hard line: zero groups booked above a guide's set maximum" |
| Security and privacy | conditional | `councils/seats/security-and-privacy.md` | | Personal data and who acts for whom: "support tells the organiser the guide's name, that the guide has said yes to this group on this date, and the most the guide will take"; for an office, "the leading guide's name only where the office gives one" |
| Data | conditional | `councils/seats/data.md` | | An experiment resting on numbers: "Alternate weeks: named-yes weeks against standard weeks, three weeks each"; "the standard error of the gap is about 9 points" |

### Left out and why

- Sales: not seated. The test changes no price, package or contract term, no deal is in flight, and the one statement to organisers reports what a guide or office said, a claim made to customers that legal and risk sits on.
- Operations: qualifies, and cut under the cap of eight because seated seats already cover its ground for this subject. The process change is support's ("Support's three agents can run the two reply scripts by alternate week"), which is customer success and support's ground. The safety line, no group above a guide's limit, is legal and risk's ground (health or safety). Nothing changes in the real world on the day: "the guide or office sets up any one-off listing as today".
- Not in the room: none. Every seat the question needs has a file.

### Context check

| Seat | Minimum it needs | Found in | Mark |
|---|---|---|---|
| Product | Problem with a source, persona, success metric | Support export, reviews, interviews; PER-005 and PER-006 (proto) in the personas README; 41 of 175 in the requests log | met |
| Chief executive | Strategy goals and "will not do" lines | `context/strategy.md` | met |
| Finance | Any cost, price or revenue figure with a source | £540 for the one-off listing (ticket 48412); £214 average booking value and £233k net revenue (product brief, monthly metrics); 12% commission (glossary) | met |
| Engineering | A size, an estimate or the dependencies named | REV-001 names its dependencies: REV-001-C2's check of each checkout path, DEC-001 signed, the freeze to 6 January | met |
| Customer success and support | Support or churn signal on the problem | Three group tickets in the support export; the support lead's October counts | met |
| Legal and risk | Regions served; flows touching money, data or safety | UK, Ireland, the Alps and Norway (product brief); the test's flow in REV-001 | met; no vertical `risks.md` exists |
| Security and privacy | Data fields and roles in the flows | REV-001's Intervention row: guide's or office's name, leading guide's name, the yes, the date, the most they will take, the organiser's answer; roles support, guide, office, organiser | met |
| Data | A baseline with a source | 41 of 175 converted in the requests log | met |

No seat is context thin, so no cap from thin context applies. The gaps the seats will meet are named here so the review can carry them: the workspace holds no figure for support's hours per group request, for an agent's cost, or for support's load in January and February; REV-001 itself labels support's time an assumption. Neither metrics file has a January or February row. The test's weekly flow rests on a requests log that ends on 29 November.

The skill says to show the roster with the outline of the review and go on unless the person changes it. No person is in the loop at this step, so both go back to the coordinator with the briefs, and Sam Rivera sees them in the review's Convened and Left out sections.

### Outline of the review

`ideas/REV-002-leadership-review-of-the-support-test.md`, type review, station signal, owner Sam Rivera, links REV-001, IDEA-001, DEC-001 and DEC-002, sections in review-format.md's order: Convened (question, how the seats ran, roster); Left out and why; Verdict table, then one subsection per seat in roster order; Clashes (floors marked; any unanimous result gets the strongest case against, raised by the review); Ranked changes (`REV-002-C1` onwards, each with where, asked by, blocks and owner); Summary (proceed, proceed with changes or stop); Confidence (baseline, trade-off, band and number capped no higher than DEC-001's 0.35 and REV-001's 0.35, check date); Next step. One track-record row with outcome `open`.

## Step 3: the briefs

One brief per seat in `briefs/`, from seat-picking.md's template:

- `briefs/product.md`
- `briefs/chief-executive.md`
- `briefs/finance.md`
- `briefs/engineering.md`
- `briefs/customer-success-and-support.md`
- `briefs/legal-and-risk.md`
- `briefs/security-and-privacy.md`
- `briefs/data.md`

Each holds the question, the subject with a two-line summary, the evidence in its source's own words with its path, the earlier decisions with their status and lines word for word, the seat's own file in full and the answer shape. Nothing from another seat and none of this file.

Shared by every brief: 26 items in REV-001's own words (every row of The smallest honest test, the line on running it as a person's step, the seven assumptions it rests on, changes C1, C2 and C4, and its Confidence table), then the strategy's group bookings, team and season lines, the support lead's October counts, the group-request tag count, tickets 48302, 48412 and 48467 line by line, and the requests log in full.

Added per seat, for its ground:

| Seat | Items | Added for its ground |
|---|---|---|
| Product | 66 | PER-005 and PER-006 roster rows, the organiser row of the grid, PER-006's validation row; reviews 8, 14 and 16; the four guides' group lines; REV-001's club line and sharpest risk |
| Chief executive | 66 | The strategy's opening line, four goals, three bets and two "will not do" lines; the two validation rows due 2 March 2027; REV-001's first summary sentence |
| Finance | 65 | Monthly metrics in full; glossary rows for booking, deposit, fare, commission, payout and private departure; booking value and net revenue; the money rules; the office manager's group line; Trailhaus's group row |
| Engineering | 60 | Glossary rows for booking, private departure, maximum group size and hold; the product brief's traveller line; REV-001's technical and belief lines |
| Customer success and support | 62 | The support-load goal; the cause review's preparation and method lines; review 14; the new guide's rota and group lines; the office manager's routine and group lines |
| Legal and risk | 66 | Regions served; the safety call and money rules; the qualification check; glossary rows for maximum group size, weather cancellation and organiser; three guides' safety and group lines; review 16; REV-001's line on group size |
| Security and privacy | 69 | Glossary rows for guide, outfitter, traveller and organiser; the trip page line; the export's line on how names are handled; ticket 48318; the office manager's freelance guides lines; the calendar data rule |
| Data | 59 | IDEA-001's three lines on what the log holds and assumes; DEC-001's change line with its tagging threshold; monthly metrics in full; the product brief's seasonal line |

The briefs were built by a script that copies each item from its file, and a second pass checked every quote and every block against its file: 577 checked, none missing.

## Step 4: how the seats run

This doer cannot start sub-agents, so, as step 4 says, the briefs go back to the session that started it, one file per seat. Each seat should run as its own sub-agent given only its brief file: no tools beyond reading that file, no other brief, no answer from another seat, and no part of this file. Failing sub-agents, a headless model call per seat with no tools, the brief on standard input. Failing both, one after another, each told to set aside every earlier answer, with no answer revised after another is read; the review then says "The seats did not run independently" and why, and its confidence is capped at medium.

Each answer comes back word for word. Half 2 writes every brief and answer to `seat-returns.md` in this folder.

## What each answer must contain

The shape at the foot of every brief:

- **Judgement:** pass, pass with changes or fail.
- **In one line:** the seat's call in its own terms.
- **Findings:** each labelled `[E: source]`, `[I]` or `[A]`; an `[E]` names a path from its brief.
- **Required changes:** each with the artifact and section it touches, and why.
- **Confidence:** low, medium or high, and what would move it.
- **Evidence type:** mostly evidence, mostly inference or mostly assumption.
- **What would make you say no:** one line.

Step 4 is done only when all eight have returned all seven parts. An answer missing a part goes back to that seat alone, with its own brief and nothing else.

## Half 2

The coordinator, 21 December 2026: all eight answers are in `answers/`, each seat having read only its own brief; all eight judge pass with changes at medium confidence. Carry each word for word into `seat-returns.md`, then the clashes, the ranked changes, REV-002, `audit.md` and the track-record row. Do not grade, commit, push or start a model from the shell. Stop where a step waits for Sam Rivera.

- `seat-returns.md`: every brief and answer, word for word, each checked against its file.
- Step 5, clashes: six rows. Five are real and go to Sam Rivera; one is cosmetic and closed. Clash 5 is the case against, raised by the review because every seat passed with changes. No seat failed, so no floor blocks; clash 3 sits inside a safety floor, the live stop on the hard line.
- Step 6, ranked changes: 23, REV-002-C1 to C23. Every required change from every seat is in one of them; the six that carry a seat's stated no on safety, the law or money rank first.
- Step 7: `ideas/REV-002-leadership-review-of-the-support-test.md`, verdict proceed with changes, confidence low (0.35), capped at DEC-001's 0.35; check date 2027-03-02.
- Step 8, in part: `--unlabelled` read, every evidence line audited in `audit.md`, evidence recounted (0.39), track-record row added, workspace check passing. Not done, by instruction: verify-before-send. Not done, waiting for Sam Rivera: the owner's decision and clashes 1 to 5.
- Not applied: adding REV-002 to REV-001's `links`. REV-001 is not to be edited in this run, so this waits for Sam Rivera.
- Seats' figures checked: one overstated (data's three-week spread), corrected beside the seat's words in the review; the rest hold (`audit.md`).
