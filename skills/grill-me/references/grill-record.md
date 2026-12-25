# The grill record

What a grill leaves behind. In PRD mode it is a file, `prds/PRD-n-grill.md`. In plain mode it is the same shape in the conversation, and each decision the person wants kept becomes a file in `decisions/`.

The record is the product of the grill. It is read by the people who build, by the council, and months later by whoever asks why the PRD says what it says. Keep every session in the same shape so they can be compared.

## Frontmatter (PRD mode)

```yaml
---
id: PRD-002-grill
type: grill
title: Calendar sync for solo guides grill record
status: draft
station: grill
owner: Sam Rivera
links: [PRD-002, DEC-059, DEC-060]
sources: [prds/PRD-002-calendar-sync-for-solo-guides.md, factory/runs/RUN-2027-03-10-1/grill-transcript.md]
updated: 2027-03-10
graded: none
light: green
---
```

A grill record makes no claims of its own, so it carries no `evidence` share. Its decisions carry their evidence into the PRD.

## One file, many sessions

The file holds every session for its PRD, oldest first, under `## Session 1`, `## Session 2` and on. A new session adds a section at the end and links back to the one before. Never rewrite an earlier session: it is the record of what was known and decided that day.

## A session, top to bottom

Cut down from Waypoint's `prds/PRD-002-grill.md`, which holds all ten questions.

```
## Session 1 · 2027-03-10

Mode: PRD · Subject: PRD-002 at draft · Answered by: Sam Rivera, in writing, in two rounds · Release: 50 invited solo guides · Branches: 10 walked, 0 open, 1 parked; 10 decided, 2 of them opened by the answers
Every turn, with each question's options and reasons: `factory/runs/RUN-2027-03-10-1/grill-transcript.md`.
Not settled here: the domain model and the screens.

### Questions
| G | Branch | Question | Recommended | Answer | Outcome | Decision |
|---|---|---|---|---|---|---|
| G1 | Rules 9, 13 and 15 · Knock-on effects | How does a departure keep selling when its own booking is copied into the calendar? | The guide marks it | As recommended; asked again if the time changes | adapted | PRD-002 D1, DEC-059 |
| G2 | Rule 14 · Knock-on effects | Can a seat held before a close still be paid for? | Yes, and the guide sees a clash | As recommended | taken | PRD-002 D2, DEC-060 |
| G6 | Rules 9 and 16 · States and timing | When is a moved or new departure checked? | At once, if it fits the five weeks | At once; if it does not fit, it returns with the cost | adapted | PRD-002 D6 |

### Decisions reached
- Held seats: still payable after a close, because they are today and the pilot leaves the payment flow alone (PRD-002 D2, root: `decisions/DEC-060-held-seat-can-be-paid.md`).
- Clashes: one message a read, so the guide acts soon without a flood (PRD-002 D3).

### Calls made for the owner (provisional, veto welcome)
- The clash message names departures, never busy times.

### Deferred, each with an owner
- What rules 24 to 28 cost, and whether they fit the five weeks: the engineering lead, by 2027-03-19. PRD-002 Q7, from G6.
- Carried without a question, with its owner and date: PRD-002 Q6.

### Parked, outside this release
- Outfitter accounts and the guides on them: Sam Rivera, by 2027-07-14, once the pilot is read.

### Assumptions now on the record
- Guides act on a clash message before the trip [A]. Tested in the pilot by support's record.

### Changes made to the PRD
- [x] Rules 1, 2, 5, 7, 13 to 15, 18, 20 and 21 changed; rules 24 to 28 added.
- [x] Q1 to Q5 answered; Q7 and Q8 added.

### Sharpest remaining risk
The five new rules have no price, and the pilot must start by 12 May 2027. Confidence the build still fits: low (0.4); the engineering lead's answer to Q7 settles it.

### Confirmation
"I have read the record and the PRD as it now stands. [...] This is what I decided." [E: Sam Rivera, 2027-03-10]
```

## The rules for each part

- **Header line.** Mode, the subject and its status at the start, who answered, the release, and the branches: walked, open and parked, then how many this session decided and how many it opened after the map was shown. More opened than decided calls the stopping rule. A record with any open branch is not done. The line under it points to the transcript, which holds each question's options and reasons, so the table stays one line per question.
- **Questions.** One row per question asked, numbered G1, G2 and on for good: G numbers are never reused across sessions. Outcome is `taken`, `adapted`, `overruled`, `deferred` or `owner call` (a question another skill put to the owner). Every row names its decision number (`PRD-002 D3`, or a decision file); a deferred row names its open question. The workspace check fails a row that does neither. A question a source settled is not a row; it appears under Decisions reached with its source.
- **Decisions reached.** One line each, topic first, with the reason in a few words, ending with the decision's number. This is the home of the reason, because the PRD keeps only the call.
- **Calls made for the owner.** Where the person said "you decide", the recommendation stands as provisional and is listed here so they can veto it later.
- **Deferred.** Each with its owner, its date and the open question number it became in the PRD. A deferral with no owner or no date is an open branch. Open questions the PRD already carried with an owner and a date are listed here as carried, with no row under Questions, because asking them again only repeats who owns them.
- **Parked.** One line each: the question, an owner and a date. No options, no recommendation, no rule.
- **Assumptions.** Each labelled `[A]`, with what would test it.
- **Changes made to the PRD.** A ticked list of the edits applied. In plain mode, "Changes the plan needs", ranked by importance, unticked until the person acts.
- **Sharpest remaining risk.** One or two sentences, with a confidence and what would change it.
- **Confirmation.** Always the last section. The person's words, quoted and labelled with their name and the date, given after the last change. A later change needs a new confirmation below the old one, naming that change by item ("after S10-23") or round ("after round 4"). The workspace check fails a session without one.

## Plain mode

The same session shape, without frontmatter and without PRD numbers. Each decision the person wants kept is written as a decision file in the shape below, and the line in the record ends with its id.

## Root decisions and their files

A root decision is one that other decisions rest on, so it is read back on a date: scope, a success metric or a guardrail, a rule about money, safety or personal data, or any answer that touches a change line or hard floor of a decision the PRD honours. Every other answer lives in the PRD's Decisions section alone. When one session gives several answers on the same matter, such as three rules on one kind of personal data, they share one root file.

Each root decision is `decisions/DEC-n-<slug>.md`, with `type: decision`, `station: grill`, the person as `owner`, `links` to the PRD, the verdict it honours and any decision it supersedes, `sources` for every cited file, an `evidence` share and `graded: none`. The body, in order:

- **Decision.** The call in a few sentences. Then who decided and when: the session, the G number and the lens, and where the PRD carries it. Then a status line: `held`, `reversed` or `superseded`, its confidence and its check date.
- **Context.** The facts the call rests on, one labelled line each, quoting any change line or hard floor word for word.
- **Options.** A table: the option, what it means, what it gives up. A later question that amends the decision adds its own rows (`| G71 A |`).
- **The choice.** The option taken and the person's answer, quoted word for word from the transcript and labelled with their name and the date.
- **Output contract.** A table with baseline, trade-off, confidence and check date.
- **Change log.** Newest first, one line per edit, naming the run and why. These lines are metadata and carry no labels.

When a later answer reverses a root decision, keep the old file as decided: set `status: superseded`, link the new file and note when and why under the title. An answer that narrows or widens one amends the file, with a change log line, and sets it back to `graded: none`. An amendment on a later day adds a new track-record row; the earlier row stays as it was called.

## Amending the PRD (PRD mode)

- **Decisions first.** One line each in the PRD's Decisions section, numbered `PRD-n D<k>` with the next free number, in the shape `write-prd` sets (`../../write-prd/references/prd-format.md`).
- **Then the body.** Each section the decision changes reads as current truth, with `(D<k>)` beside the changed rule. An answer that adds something stored also changes every line that says what is stored.
- **Then the change log.** One line per change, newest first: `2027-03-10 · Rule 14: a seat held before a close can still be paid for (D2). Grill session 1, G2.` Say "on <owner>'s yes" only for a yes; for a change they made, say it is in their words.
- **Deferrals** become rows in the open questions register with owner, date, what they block and a confidence, and `open: Q<n>` beside each place they hold up.
- **Append, never insert.** No rule or row is renumbered, so a citation still points at the same line.
- **Root decisions** also get their own file, in the shape above, with a track-record row.
- **An approved PRD** gets the same edits, each shown as before and after, and saved only on a yes. A change to scope or to anything the designs rely on sets the PRD back to `in-review` and names the designs to check.
- **A release cut** moves whole rules out. Their text goes to the later PRD, their numbers are not reused, and one line under Non-scope says where they went.
