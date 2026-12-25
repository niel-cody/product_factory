---
id: RUN-2026-12-20-22
type: run
title: PRD-001 risk register, run alone
status: draft
station: prd
owner: Sam Rivera
links: [PRD-001, PRD-001-grill, DEC-002, DEC-007]
sources: [prds/PRD-001-guide-calendar-sync.md, prds/PRD-001-grill.md, context/strategy.md, context/glossary.md]
updated: 2026-12-20
graded: pass
light: amber
---

# PRD-001 risk register, run alone

## Asked
"Run the risk register on PRD-001", 20 December 2026, for Sam Rivera's workspace. This is a test run of `risk-register`; the doer plays no person and speaks for nobody.

## Station
prd (stage define), skill `risk-register`, run alone by name rather than called by `write-prd`. The line names it as the prd station's `also`, with `also_if` "the idea touches money, health, personal data, safety or regulation". PRD-001 touches personal data and regulation by its own Risks section, so the also_if holds. The register's `station` is `prd`, the station that owns the subject.

## Inputs passed
- subject: `prds/PRD-001-guide-calendar-sync.md`, PRD-001 at `approved`, `updated: 2026-12-20`, graded pass in RUN-2026-12-20-14
- every decision and grill record it links: `prds/PRD-001-grill.md`, `decisions/DEC-002` to `DEC-019` (DEC-010 superseded by DEC-014)
- strategy constraints: `context/strategy.md`; terms: `context/glossary.md`
- the signals the subject cites, in its `sources`
- earlier registers on the subject: none. No file with `type: risk` exists in the workspace, in `prds/` or `models/`.
- vertical starter: `.factory/config.yaml` names `vertical: marketplaces`, but `verticals/` holds no `marketplaces` folder, so there is no `risks.md` to read. The strategy's constraints and the signals stand in, as the skill's map says for the case with no starter.
- seat files: `councils/seats/finance.md`, `security-and-privacy.md`, `legal-and-risk.md`, `operations.md` and `customer-success-and-support.md` are present and used. Safety has no seat and uses the fallback questions in `skills/risk-register/references/lenses.md`.
- scales and the swap test: `skills/risk-register/references/scales.md`
- teach: false, so no teach notes.

## Gate
- Writing the register while it is `draft`: write-workspace-draft, Green.
- Every high-impact risk with no control: the gate's default, Amber, queued for Sam Rivera.
- Any change to PRD-001, which is approved: amend-approved-artifact, Amber. The skill never changes the subject; the change is drafted in `outputs.md` and stops there.
- Autonomy level 1.

## Step 1: the subject and its version
PRD-001, "Guide calendar sync, a read of busy and free times", status approved, updated 2026-12-20, graded pass, owner Sam Rivera. Its Risks section stands in for this skill with four touch points and one register row (the data protection review, DEC-002-C7, Q2). Earlier register rows to review: none.

## Step 2: the flows
Each flow with its section. Kinds looked for: money, personal data, permission, promise to a customer, harm to a person.

| # | Flow | Kind | Section |
|---|---|---|---|
| F1 | A checkout already started when a read closes the departure completes, and its deposit is taken | money | Rule 4; Scope, Tell the guide of a clash; PRD-001 D6; DEC-007 |
| F2 | A busy time lands on a departure that already has bookings: it closes to new bookings, the clash is shown to the guide and the office, and the read cancels, moves and refunds nothing | money, promise | Rule 4; Scope, Tell the guide of a clash |
| F3 | Busy times are read from each feed and stored as start, end and a tentative mark; titles, descriptions, locations and attendees are dropped as the feed is read | personal data | Rule 1; Scope, Read busy and free times only |
| F4 | The guide pastes the link to a feed; Waypoint keeps it so the feed can be read again; a link that cannot be read is refused and nothing saved | personal data | Scope, Connect a feed; who may change it, rows 1 and 2 |
| F5 | On an outfitter account the office connects the company feed and ties it to one guide; the outfitter account sees its guides' feeds against its departures | personal data, permission | Rules 3 and 12; PRD-001 D2, D4; who may change it, rows 5, 6 and 7 |
| F6 | Whoever holds the outfitter account's login makes the per-departure choice, ties feeds, names the guide on a departure, records a leaver and reopens hand closures | permission | PRD-001 D2, D13, D15, D16; who may change it, rows 3, 6, 7, 8, 9 and 10; Q10 |
| F7 | A guide leaves an outfitter account: their feed is removed, a company feed tied to them is untied, their busy times are deleted, and departures that still name them close until the office names another guide | personal data, permission, promise | Rule 11; PRD-001 D9, D12, D13 |
| F8 | The office names another guide on a departure | safety, permission | PRD-001 D15; who may change it, row 9; Rule 11 |
| F9 | During the pilot, two closure counts are kept for each pilot guide and deleted after the week-six read | personal data | Rule 14; PRD-001 D8 |
| F10 | A feed that cannot be read keeps the busy times of its last good read blocked; nothing reopens until a read works; the guide, and for a company feed the office, is told | promise | Rule 6; Scope, When a feed breaks; PRD-001 D10; Q3 |
| F11 | Nobody in Waypoint reopens a departure a busy time closed while the feed reads busy, the office and support included; tentative counts as busy | promise | Rules 2 and 5; PRD-001 D7; who may change it, row 4 |
| F12 | On an outfitter account no feed is read until the office has seen its undecided departures; an undecided departure closes when a busy time lands | promise | Rules 3 and 10; PRD-001 D3, D5; Scope, Choose per departure for an outfitter |
| F13 | Travellers see a seat closed by a busy time exactly as one closed by hand, and no traveller page says synced, live or real time | promise | Rule 8; Scope, Travellers see seats, not sync |
| F14 | Overlap is judged on real moments; all-day and zone-less busy times are read in the departure's local time | promise | Rule 2; PRD-001 D11, D17 |
| F15 | Guides are asked to write phone bookings into their own calendar | promise, manual step | Scope, Phone bookings go in the guide's own calendar; DEC-002-C3 |
| F16 | A freelance guide's personal calendar holds busy times from work for other outfitters, and only the guide connects it | personal data | PRD-001 D2; Risks, Regulation |

Ruled out, with where I looked:
- Payouts, commission and refund rules: no flow. Rule 4, Risks (Money) and PRD-001 D6 change no booking, payment, refund or payout, and Non-scope adds none. Refunds run only through a guide's cancellation, as today.
- A new login or role: none added (PRD-001 D2). Whether outfitter guides have logins at all is open (Q10), read under F6.
- The safety call on the day: not changed (Users, PER-008; Rule 4). Safety is read only where F2, F7 and F8 touch it.

## Step 3: the plan
| Lens | Seat file or questions | Flows |
|---|---|---|
| Money | `councils/seats/finance.md` | F1, F2 |
| Security and privacy | `councils/seats/security-and-privacy.md` | F3, F4, F5, F6, F7, F9, F16 |
| Legal and risk | `councils/seats/legal-and-risk.md` | F1, F3, F4, F5, F9, F13, F16 |
| Safety | fallback questions in `skills/risk-register/references/lenses.md` (no seat) | F2, F7, F8 |
| Operations | `councils/seats/operations.md` and `councils/seats/customer-success-and-support.md` | F1, F2, F5, F6, F7, F8, F10, F11, F12, F13, F14, F15 |

Every lens has at least one flow, so all five run. Vertical starter: named in config but not present; strategy constraints and signals used. Seat files found for four lenses.

This is a test run, so the plan is written here and the run goes on without waiting for a person to see it. In a live run the person sees this table and may change it before step 4.

## Step 4: how the lenses ran
No sub-agent tool was available to this doer, so the lenses ran one after another in one context, each return written to `lens-returns.md` before the next lens started. One departure from the skill's rule: the five seat files were read together while checking which existed, before any lens ran, so each lens had already seen the others' questions. The register header says "lenses ran in sequence" and the register's confidence takes this into account.
