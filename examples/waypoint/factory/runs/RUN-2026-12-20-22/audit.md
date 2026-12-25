---
id: RUN-2026-12-20-22-audit
type: run
title: Self-audit of the PRD-001 risk register's labels
status: draft
station: prd
owner: Sam Rivera
links: [RUN-2026-12-20-22, PRD-001]
sources: [prds/PRD-001-guide-calendar-sync.md, prds/PRD-001-grill.md, decisions/DEC-007-checkout-under-way-completes.md, context/glossary.md, signals/2026-11-18-guide-interviews.md, signals/2026-11-24-support-thread-export.md, signals/2026-11-30-booking-funnel.csv]
updated: 2026-12-20
graded: none
light: amber
---

# Self-audit of the PRD-001 risk register's labels

File audited: `prds/RISK-001-guide-calendar-sync.md`, one line at a time with each cited file open. Labels after the audit: 24 evidence, 35 inference, 5 assumption, 64 in all; evidence 24 / 64 = 0.375, written 0.38.

## Lines changed

| Where | Before | After | Reason |
|---|---|---|---|
| Output contract, Baseline | Double-bookings were 2.8% of bookings in the four weeks to 29 November ... `[E: prds/PRD-001-guide-calendar-sync.md]` | Double-bookings were 230 of 8,337 bookings in the last four weeks of the funnel export, about 2.8% ... `[E: signals/2026-11-30-booking-funnel.csv]` | Cite the signal, not the summary. The CSV's last four weeks sum to 8,337 bookings and 230 double-bookings. |
| Header, controls, qualification check | Waypoint checks each guide's qualification and insurance at sign-up and every year. `[E: context/glossary.md]` | Waypoint checks each guide's qualification certificate and insurance at sign-up and once a year, as support explains it to travellers. `[E: signals/2026-11-24-support-thread-export.md]` | The glossary is a summary; ticket 48426 holds the words. The strategy line says the same but labels it `[A]`, so it cannot back an `[E]`. |
| R4, Confidence | no file measures how often the window bites, as DEC-007 says `[E: decisions/DEC-007-checkout-under-way-completes.md]` | no file in the workspace measures how often the window bites (no label, inside a labelled row) | DEC-007 labels that line `[I]`, so it cannot back an `[E]`. |
| R3, Likelihood | ... as with guides who lead in more than one country | ... a departure in a zone other than the one the guide's calendar keeps | No file shows one guide leading in more than one country. |
| R9, Risk and Impact | from guides who lead in more than one country; departures run in Wales, Scotland, England, France and Norway `[E: signals/2026-11-24-support-thread-export.md]` | possibly under more than one country's rules (`[I]`); the trips in support's November export run in North Wales, Scotland, the Lake District, Chamonix and Norway `[E: ...]` | The export names places, not countries; the country count is inference. |
| R6 and R13, Likelihood | the PRD's own Launch test expects some feeds to drop | the PRD's own Launch test allows up to 10 of 50 pilot feeds to stop reading by week six before it calls a kill | The kill signal is fewer than 40 of 50; it allows drops, it does not expect them. |
| R10, Impact | travel and hotels are not covered when a trip does not run `[E: ...]` | when a trip did not run support told one family that travel and hotels are not covered `[E: ...]` | Ticket 48266 is one weather cancellation; the line said a general rule the export does not state. |
| R7, Likelihood | an outfitter that can have 11 freelance guides | an outfitter with 11 freelance guides | The interview names one outfitter with 11, not a range. |
| R11, Likelihood | took two booked boys along | took the two booked teenagers along | Ticket 48390 is a parent booking for two teenagers. |
| R2, Confidence | one outfitter keeps qualification records for all 11 of its guides | one office manager keeps qualification records for all 11 of the outfitter's guides | The interview says the office manager keeps them. |
| Header, Subject | no label | `[E: prds/PRD-001-guide-calendar-sync.md]` after the version sentence | A claim about the subject's status, from its frontmatter. |
| Flows, kinds ruled out | no label | `[I]` after the money clause | Reading every section and finding no change is inference. |
| Output contract, Trade-off | R1 and R2 add build to an estimate that does not exist yet (Q3). | R1, R2 and R3 add build to an estimate that does not exist yet (Q3). `[I]` | R3's setting is build too; the sentence is inference. |

## Evidence lines checked against their files

| Line | Backing words in the cited file |
|---|---|
| Header, Subject `[E: prds/PRD-001...]` | frontmatter: "status: approved", "updated: 2026-12-20", "graded: pass" |
| Header, Rule 4 | "A read never cancels, moves or refunds a booking. ... the clash is shown to the guide and, on an outfitter account, the office." |
| Header, Rule 1 | "Waypoint stores only the start and end of each busy time from a feed, and whether the feed marks it tentative. A tester who connects a feed with titled events, descriptions, locations and attendees finds none of them in anything Waypoint stores, shows or exports." |
| Header, Rule 6 | "the busy times from its last good read stay blocked, the guide is told that the feed failed and when it was last read" (Scope, When a feed breaks) |
| Header, Rule 8 | "No traveller-facing page uses the words synced, live or real time about a guide's availability." |
| Header, Rule 10 | "no feed is read until the office has seen the list of departures it has not chosen for ... The office is reminded after two working days" |
| Header, Order 4 | "Pilot with 50 guides, six weeks, only once the data protection answer is written in (open: Q2)." |
| Header, DEC-007 | "support counts mid-checkout clashes in its pilot record" (Decision) |
| Header, qualification check | Ticket 48426: "Explained Waypoint checks each guide's qualification certificate and insurance at sign-up and once a year." |
| R2 Impact `[E: context/glossary.md]` | "Qualification: A guiding award that lets a guide lead a given activity" |
| R2 Confidence `[E: interviews]` | Priya N.: "Office manager at a climbing and hill walking outfitter in Snowdonia with 11 freelance guides"; "Keeps qualification records for all 11 guides." |
| R4 Impact `[E: support export]` | "Money refunded for double-bookings in this set: £76, £38, £62, £84, £70, £110, a total of £440"; all six double-booking tickets carry a refund. |
| R5 Likelihood `[E: interviews]` | "Spends 'about six hours a week' copying availability"; "October is half-term and the busiest month." |
| R5 Impact `[E: context/glossary.md]` | "Balance: The rest of the fare. Charged 14 days before departure by default." |
| R7 Likelihood `[E: interviews]` | "with 11 freelance guides" |
| R9 Impact `[E: support export]` | Trips in North Wales (48211, 48390), west coast of Scotland (48240), Lake District (48266, 48451), Chamonix (48377, 48426, 48502), Norway (48335, 48359, 48488). |
| R10 Impact `[E: support export]` | Ticket 48266, a family of four: "Travel and hotels are not covered." |
| R11 Likelihood `[E: support export]` | Ticket 48390: "He had a full group from a school. He was kind and took the boys anyway for an hour"; "parent booking for two teenagers"; tag double-booking. |
| R11 Impact `[E: context/glossary.md]` | "Maximum group size: ... Set by the guide, often by a safety ratio" |
| R12 Likelihood `[E: interviews]` | "Each guide also keeps a personal calendar, because they are freelance and work for other outfitters too." |
| R16 Likelihood `[E: support export]` | "Of the traveller tickets, 251 (36%) were about availability, a guide cancellation or a double-booking." (October, 702 traveller tickets) |
| R17 Impact `[E: interviews]` | Margaux L.: "I'm losing bookings to protect myself from double-bookings." |
| R19 Likelihood `[E: interviews]` | "Office manager ... with 11 freelance guides. Handles all bookings, guide rotas, waivers and refunds." |
| Baseline `[E: funnel CSV]` | weeks 2026-11-02 to 2026-11-23: bookings 1,996 + 2,052 + 2,121 + 2,168 = 8,337; double-bookings 48 + 57 + 62 + 63 = 230 |

## Other checks

- Every `[E]` path is in `sources`; every quote of three words or more is word for word in its file.
- `[A]` lines: R1 impact, R8, R9, R15 and R17 likelihood. Each says in the same cell what is assumed. Three high-impact rows rest on one (R1, R8, R9), so the register's confidence is held at low.
- Glossary words keep their meaning: "double-booking", "deposit", "balance", "qualification", "maximum group size", "outfitter".
- A figure said twice reads the same: 11 guides (R2, R7, R19), 251 of 702 (R16), 10 of 50 (R6, R13), review dates in the rows and in Waiting for a person.
- No line cites `input.md` or `lens-returns.md` as evidence.
- `node scripts/check-workspace.mjs examples/waypoint --unlabelled prds/RISK-001-guide-calendar-sync.md`: every line listed read; the header process lines, the flow rows (specification, each with its section), the Waiting lines and the cut reasons make no claim about people, the product or the world beyond what their rows cite. Workspace check: pass.
- No em dashes; headings in sentence case; `check.mjs voice scrub`: pass.

## Minors from the grade

The three minors of the pass in `grader.md`, fixed as the grade states them, with nothing wider. No label was added or removed, so evidence stays 0.38.

| Where | Before | After | Reason |
|---|---|---|---|
| Header, controls, broken feed | A broken feed keeps its last good read's blocks and the guide is told (Rule 6). | A broken feed keeps its last good read's blocks and the guide is told (Scope, When a feed breaks). | Minor 1: Rule 6's notice covers company feeds only; the notice for any feed is in Scope, When a feed breaks. |
| R6, Control today | The guide is told the feed failed and when it was last read (Rule 6), after a delay the engineering estimate sets (Q3) | The guide is told the feed failed and when it was last read (Scope, When a feed breaks), after a delay the engineering estimate sets (Q3) | Minor 1, as above. |
| Policy replies, first reply | If the calendar itself is wrong and you can't fix it today, you can disconnect it, but that opens every date it had closed, so check those dates first. | If the calendar itself is wrong and can't be fixed today, the guide can disconnect it from their own login (only the guide can), but that opens every date it had closed, so check those dates first. | Minor 2: row 2 of who may change it lets only the guide remove a guide's feed; the reply also goes to offices. |
| Policy replies, first reply | Waypoint follows your calendar so that a seat never sells on a time you've already given to someone else. | Waypoint follows your calendar to stop seats selling on times you've already given to someone else. | Minor 3: R4 and R6 show seats can still sell in those cases, so "never" was not true. |

Also in `outputs.md`, Waiting for the person, A: "accept the risk in his name" now reads "accept the risk in their name", because Sam Rivera's pronouns are not stated.

The sweep the rework rule asks for, on the coordinator's yes: the whole register checked for each kind of fault the grade named.

| Where | Before | After | Reason |
|---|---|---|---|
| R13, Control today | The guide is told of a failed feed (Rule 6); removing the feed lifts its blocks (Rule 7) | The guide is told of a failed feed (Scope, When a feed breaks); removing the feed lifts its blocks (Rule 7) | Same kind of fault as minor 1. |
| Output contract, Trade-off | each becomes an accepted risk, in his name and dated | each becomes an accepted risk, in their name and dated | Sam Rivera's pronouns are not stated. |

The sweep found no other Rule 6 citation for the guide's notice. The register's other Rule 6 references are about blocks staying closed, which Rule 6 does cover, and they are unchanged. No other reply offers an action that who may change it refuses, and no other line promises a seat never sells. Frontmatter: `graded: pass`, with `light: amber` unchanged, copied from `grader.md` as the run record's After the grade rule says.
