# The PRD format

A PRD in the factory is short and decides things. It says what the product will do and why, at the level a person can test, and leaves how it is built to the people who build it.

## Size

A newcomer reads a PRD top to bottom in ten minutes, so it has limits. `scripts/check-prd-size.mjs <file>` checks the numbers and exits 1 when one is over.

- **The body is 2,500 words or fewer.** The body is everything but Decisions and Change log. Claim labels are not counted.
- **A rule is one behaviour in 60 words or fewer, in plain words.** A second behaviour is a second rule.
- **A decision is one line**, also 60 words or fewer. The reasons live in the grill record.
- **A PRD is one release**: the smallest set of people and behaviour that tests the headline bet.

Over the limit, cut the release, not the words. Trimming words from too many rules leaves too many rules, each harder to read. Ask which people or behaviour could ship first and still test the bet, move the rest to a later PRD, and leave one line behind.

The examples use Waypoint, the invented marketplace in `examples/waypoint/`, and take their figures from its files. A real PRD takes every number from its own sources.

## Sections, in order

| # | Section | Required | What it holds |
|---|---|---|---|
| 1 | In one line | yes | The capability and the outcome, in one sentence. Sits under the title, before any heading |
| 2 | What this PRD decides | yes | What is settled here, and who owns what is not: technical calls (engineering), commercial calls (whoever owns price and budget), legal calls |
| 3 | Problem | yes | What happens today, to whom, how often, and what it costs. Evidence-labelled |
| 4 | Why | yes | The governing thought, its supporting lines, and the stage table (`why-and-validation.md`) |
| 5 | Users | yes | Personas from the panel by name, the anti-persona where it matters, and who else is touched |
| 6 | Goals and success metrics | yes | One headline metric, guardrails, each with baseline, target and source |
| 7 | Scope | yes | The release in one line (who, what, the bet it tests), then one bullet per capability |
| 8 | Non-scope | yes | Real exclusions, each with where it went, and what waits for a later release, one line each |
| 9 | Rules | yes | The load-bearing rules as a numbered list, each testable, then the who may change it table |
| 10 | Risks | when touched | Touch points on money, health, personal data, safety or regulation, and the link to the risk register. The rows live in the register; this section points to it |
| 11 | Dependencies | yes | What this needs from other teams, systems or PRDs, including what makes each metric measurable |
| 12 | Order | optional | The build sequence and what can run side by side. No dates |
| 13 | Open questions | yes | The register, below |
| 14 | Decisions | yes | Empty at first; `grill-me` fills it |
| 15 | Change log | yes | One line per change after the first draft |
| 16 | Related | yes | Links to the idea, verdict, research, grill record, model, designs |

An optional section is used only when the decision needs it. Each one has to earn its heading.

## The bar, section by section

- **In one line.** Capability plus outcome: "Waypoint reads the busy times in a solo guide's own calendar and closes the departures they overlap, so fewer travellers book a seat the guide cannot honour." If it reads like a slogan, rewrite it.
- **What this PRD decides.** Name the owners of what it does not decide. A PRD gets rejected for dodging questions it was never meant to answer; this section stops that. The person's answers to the outline go here, quoted word for word: `Sam Rivera answered: "..." [E: Sam Rivera, 2027-03-08]`. Where a decision file already quotes the answer, give the call in one line and cite the file.
- **Problem and Why are separate.** Problem says what is wrong now. Why says why fixing it is worth it, and how we will know. A sentence that could sit in either belongs in Why.
- **Users.** Each persona goes by its id and descriptive name from the panel, such as "PER-001, the solo guide whose real calendar lives elsewhere", never a first name, because a first name reads as a real person and hides which file to check. Mark a proto-persona as "(proto-persona: under 60% evidence)" the first time it appears, because a reader weighs it differently.
- **Scope bullets.** One or two sentences on what a person can now do. The edge cases are rules, so they go under Rules, once. A bullet is a decision, not a claim, so it carries a label only where it leans on a source.
- **Non-scope.** "Writing Waypoint bookings into the guide's calendar. Back to Sam Rivera after the pilot." Things that wait are named, never specified: "Outfitter accounts: a later PRD." A PRD with no non-scope has not decided anything.
- **Rules.** Only the rules that make the feature wrong if broken: a refusal, a limit, a money or safety rule. Each one a tester can run. Numbers are never reused, because stories cite them. For example (rules written for this page):
  - Weak: one paragraph on overlap, trip length, touching times, time zones and tentative times.
  - Better: "1. A busy time closes every departure of that guide it overlaps." "2. Times that only touch do not overlap." Each is one behaviour, and each can be cited alone.
- **Words on screen.** When a rule adds, drops or renames something the product keeps about a person, change the screen words that tell them in the same edit, with when it is deleted. A new count or mark the screen does not name breaks the promise the screen makes.
- **Options.** Where a choice is still open for its owner, letter the options, give each a line and its risk, mark the product recommendation, and name who decides.

## Goals and success metrics

| Metric | Kind | Baseline | Target | Source | Read by |
|---|---|---|---|---|---|
| Double-bookings per 100 bookings, all 50 pilot guides, connected or not | headline | 3.5 (43 of 1,240, 12 weeks to 21 February) `[E: signals/2027-02-26-pilot-guides-booking-data.csv]` | 1.75 or lower over six weeks | booking data by guide | `metrics-review`, by 2027-06-30 |
| Departure days open, all pilot guides | guardrail | 2,150 in 12 weeks `[E: signals/2027-02-26-pilot-guides-booking-data.csv]` | no fall (open: Q6) | booking data by guide | Sam Rivera, at week six |

- Measure behaviour or money, never a vanity count.
- A baseline nobody has yet reads `baseline unknown`, with who measures it, how and by when, and an open question.
- A metric that needs data nobody collects yet names that dependency, or it is an aspiration, and says so.

## Who may change it

Under Rules, list every setting or action this PRD adds, one row each. Giving a permission by mistake is a breach, so each one is stated rather than taken for granted.

| Setting or action | Can change it | Can view, not change | Shown to anyone else |
|---|---|---|---|
| Connect or remove a calendar | the guide | support agents: the site's name, and when it was last read | Anyone else who tries sees "Only the guide can connect or remove this calendar." |
| Busy times | nobody | the guide | Support agents see only "Busy (connected calendar)". |

- **Roles, not personas.** A persona is who it is for; a role is what the system lets someone do. Take role names from `context/glossary.md`. A role no source names is an open question.
- **Refusal words on every row where someone can be turned away**: the words the person sees. A row nobody can change, like the second above, may leave them out, because nobody is refused.

## The open questions register

| # | Question | Blocks | Owner | Needed by | Confidence |
|---|---|---|---|---|---|
| Q6 | A read that works also lowers departure days open. How large a fall means harm? | The departure days guardrail | Sam Rivera | 2027-04-30 | low (0.4): the pilot count (rule 23) helps tell them apart |

- Numbers are never reused. An answered row leaves the register and its number joins one closing line, `Answered: Q3 (D1), Q5 (D3).`, or, once the list is long, the line points to the grill record.
- Each place a question holds up says so beside it: `open: Q6`.
- One register. "To confirm later" anywhere else in the PRD is a row, or points at one.
- A sign-off the PRD needs (a legal review, a safety check, the risk register) is a row until its outcome is written down. The row names who does the work and by when, not who might.

## Decisions

`grill-me` adds one line per product decision, numbered for this PRD: the call, who and when, the status, and the file for a root decision.

```
- **PRD-002 D2 · A seat held before a close can still be paid for.** Sam Rivera, 2027-03-10, session 1, G2. Held. DEC-060.
```

The why, the evidence and what was turned down stay in the grill record, or in the `decisions/` file for a root decision. Status is `held`, `reversed` or `superseded`. A reversed decision stays in the list, because the record learns most from reversals.

## Change log

After the first draft, the body always reads as current truth. Each change adds one line, newest first: `2027-03-18 · Rule 28: a new or moved departure waits for the next read (D11). Q7 answered.` The old wording lives in the grill record and the file's history.

## Order, not dates

No release dates in the body, because a stale date gets quoted as a promise. State the order, what each step needs first and what can run side by side. Three kinds of date are allowed: when an open question needs its answer; a date a decision sets, cited to it; and a commitment already made to a customer, with its source.

## Skeleton

```
---
id: PRD-002
type: prd
title: Calendar sync for solo guides
status: draft
station: prd
owner: Sam Rivera
links: [IDEA-002, DEC-002, DEC-058, RES-002]
sources: [decisions/DEC-002-guide-calendar-sync-verdict.md, signals/2027-02-22-second-cause-review.md, signals/2027-02-26-pilot-guides-booking-data.csv]
evidence: 0.71
updated: 2027-03-08
graded: none
light: green
---
# Calendar sync for solo guides

**In one line:** <capability, and the outcome it causes>.
```

Then the sections in the table above, in order, each a level-two heading.
