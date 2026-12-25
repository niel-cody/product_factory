---
id: RUN-2026-12-21-14-lens-return-money-f7
type: run
title: Lens return, money, for RISK-001 flow F7 and the balance
status: draft
station: grill
owner: Sam Rivera
links: [RISK-001, PRD-001]
sources: [prds/PRD-001-guide-calendar-sync.md, prds/PRD-001-grill.md, context/glossary.md, context/product-brief.md, context/strategy.md, .factory/config.yaml, decisions/DEC-014-departed-guide-departures-close.md, decisions/DEC-015-who-records-a-leaver.md, decisions/DEC-025-checkout-completes-at-a-leaving.md, signals/2026-11-24-support-thread-export.md, signals/2026-11-18-guide-interviews.md, signals/2026-11-20-competitor-pricing.md]
updated: 2026-12-21
graded: none
light: amber
---

# Lens return, money, for RISK-001 flow F7 and the balance

The money lens's return on F7, a guide leaving an outfitter account, and on the balance charged on a departure that leaving closes. Run as one sub-agent from `lens-brief-money-f7.md` alone. It read no other lens's brief or return, no RISK-001 row, and nothing else in this run folder. Rows are numbered M1 to M5 here; the merge gives them their R numbers.

## How it was read

- **Questions:** the finance seat's challenge questions and what would make it say no (`councils/seats/finance.md`), in place of the fallback money questions.
- **Industry rules:** none named. The config names "marketplaces", which has no starter in this install. Read instead: the strategy's constraints on money rules and the season freeze, and the signals PRD-001 cites. [E: .factory/config.yaml] [E: context/strategy.md]
- **Sections read:** PRD-001 rule 11, D9, D12, D13, D21, D22 and D28, the Risks section's money line, the grill record's rows G9, G12, G13, G21 and G22, and the root decisions DEC-014, DEC-015 and DEC-025.
- **Scales and the swap test:** `skills/risk-register/references/scales.md`. Every row names rule 11 or a decision on it, and the balance or payout step on F7.

## The money on F7, traced

1. **At booking.** The traveller pays the deposit, 25% of the fare by default, and Waypoint keeps it in a client money account until the departure ends. [E: context/glossary.md] We cannot pay a guide before the trip has run. [E: context/strategy.md]
2. **The guide leaves.** No money moves. Bookings already made stand, the departure closes to new bookings until the office names another guide, and nothing in rule 11 tells the traveller. [E: prds/PRD-001-guide-calendar-sync.md]
3. **The balance date.** The rest of the fare is charged 14 days before departure by default; guides can move the due date on multi-day trips. [E: context/glossary.md] It is charged whether or not another guide has been named, and PRD-001 does not name the balance. [I]
4. **The office names a guide.** No money moves. The booking runs as before. [I]
5. **The office never names one.** Either someone cancels, and no rule in PRD-001 or the glossary says which refund a guideless departure gets, or the date passes and the payout, the fare less 12% commission three working days after the departure ends, goes to the account. [E: context/glossary.md] [I]

Sizes, for scale: the average booking is £214 [E: context/product-brief.md], so its balance at 75% is about £160 [I]. One traveller in the support export was charged a £612 balance they did not expect. [E: signals/2026-11-24-support-thread-export.md]

## Rows

Ordered as the scales set: high impact with no control first, then by impact, then by likelihood.

| # | Flow and section | What goes wrong | Who is hurt and how | Likelihood | Impact | Control today | Proposed control and its cost |
|---|---|---|---|---|---|---|---|
| M1 | F7, rule 11 and D12, with the Balance row of the glossary | A booking made before the guide left sits on a departure rule 11 has closed. If no guide is named by the balance date, the balance is charged on schedule, for a departure with no guide. On a multi-day trip whose guide moved the due date, the charge can fall days after the leaving, or have fallen already. | The traveller pays about three quarters of the fare, about £160 on an average booking [I], for a trip nobody is named to lead, and is not told why the trip may not run. Waypoint holds more client money it may have to refund, and support takes the "is this a mistake?" ticket an unexpected balance already brings. [E: signals/2026-11-24-support-thread-export.md] | Medium [I]: needs a guide to leave and the office not to name another before the balance date. After the reminder at two working days, nothing in rule 11 prompts the office again, and how long offices take is not measured until DEC-014's check on 2027-06-30. [E: decisions/DEC-014-departed-guide-departures-close.md] | High [I]: money taken and held for a departure that may not run, which the scale rates High. No money is lost while it stays in the client money account, unless M2 follows. | No control. PRD-001 does not name the balance, and rule 4, D6 and D22 leave the payment flow as it is. The client money account keeps the balance from the outfitter until the departure ends [E: context/strategy.md], but does not stop it being taken. | Cheapest: the office's list shows, against each departure closed under rule 11, its bookings and the date their balance falls due, and the reminder repeats each working day once that date is a week away. Cost: two fields and a reminder rule; no change to the payment flow. Stronger: the balance waits on any departure closed under rule 11 until a guide is named. Cost: a change to the payment flow, which PRD-001 keeps as it is, barred by the season freeze until 7 January, and a path for charges taken late. |
| M2 | F7, rule 11, D12 and D13, with the Payout row of the glossary and the strategy's money rules | A departure closed under rule 11 reaches its date with no guide named, and nobody cancels it. Its bookings stand, so nothing marks the trip as not run. If the payout reads only the date the departure ends, as the glossary's Payout row describes it, the fare less commission goes to the outfitter account three working days later. | Travellers have paid the full fare for a trip that did not run and must claim it back. Waypoint has paid out client money against its own rule that a guide is not paid before the trip has run [E: context/strategy.md], and must recover it from the outfitter. | Low [I]: needs the office to leave the departure past the list and the reminder through its date, and no booked traveller or guide to raise it first. | High [I]: money paid out when it should be held, against a rule the business says it is bound by; the strategy labels that rule an assumption about its licence. [E: context/strategy.md] | No control. PRD-001 names neither the balance nor the payout, and rule 11 gives a departure that is never reassigned no end. | Cheapest for the pilot: a daily list to support of departures closed under rule 11 that are within 14 days of their date, and support cancels and refunds any still unnamed on the day. Cost: one report and a support step per case; no build to the payout. Lasting: the payout holds any departure still closed under rule 11 at its start time and sends it to support. Cost: one condition on the payout run, after the season freeze. |
| M3 | F7, rule 11 and D21's reasoning, with the Cancellation policy and Weather cancellation rows of the glossary | No rule says which refund a booking on a guideless departure gets. The glossary gives a full refund for a weather cancellation, and the guide's cancellation policy sets the refund when a traveller cancels. Rule 11 tells the traveller nothing, but the guide who left keeps the traveller relationship, as D21 has it, so a traveller who hears from the guide and cancels does so as a traveller, under the policy. | A traveller who cancels inside a strict policy's window can get nothing back, as one traveller did at 10 days on a strict trip [E: signals/2026-11-24-support-thread-export.md], on a departure Waypoint knew had no guide. Waypoint takes the refund dispute. | Medium [I]: needs the traveller to hear of the leaving and cancel before the office acts, which the guide's relationship with the traveller makes believable. | High [I]: a traveller loses money on a trip the outfitter could not staff. | No control. Support and the guide refund by goodwill today [E: signals/2026-11-24-support-thread-export.md], which is not a rule. | Cheapest: support's guidance says any booking on a departure closed under rule 11 is refunded in full on request, whoever cancels. Cost: one line of guidance and a support step per case. Lasting: such a booking is refunded in full whoever cancels, as a weather cancellation is. Cost: one rule in the refund logic and its wording. |
| M4 | F7, rule 11, D13 and D12, with the Commission row of the glossary | A guide records their own leaving (D13), or the office does, and every departure naming that guide stops selling at once. When the guide records it, nothing in rule 11 tells the office at once: the list shows it, and the reminder comes after two working days. | The outfitter loses fares and Waypoint loses its 12% on each [E: context/glossary.md] until the office names someone. In a busy month this lands on accounts the strategy aims to keep: one outfitter whose busiest month is October gets about 30% of its bookings from Waypoint and has considered leaving. [E: signals/2026-11-18-guide-interviews.md] [E: context/strategy.md] | Medium [I]: freelance guides work for other outfitters too [E: signals/2026-11-18-guide-interviews.md], so leavings are believable, and the office learns of a guide's own record only from its list until the reminder. | Medium [I]: lost sales on the departures that named the guide, until the office acts; no money taken or held wrongly. | DEC-014 names the trade-off, that those departures sell nothing until the office names another guide, and Sam Rivera chose it on 2026-12-20. The reminder after two working days (rule 11, D12). [E: decisions/DEC-014-departed-guide-departures-close.md] | Tell the office at once when a guide records their own leaving, with the departures it closed and the bookings on them. Cost: one message, as rule 11 already sends the guide when the office records it. |
| M5 | F7, D22 and D28 | A checkout under way when the leaving is recorded completes, and its deposit is taken on a departure that now has no guide. D22 sends no new notice, so the office's list shows the departure closed but not that a booking arrived after the close. That booking then meets M1 and M2. | The traveller pays a deposit after the departure lost its guide. The office may miss that booking when it names a guide or cancels. | Low [I]: needs a checkout to be under way in the moment the leaving is recorded. DEC-025 counts these at week six, if booking records keep when each departure closed (open: Q12). [E: decisions/DEC-025-checkout-completes-at-a-leaving.md] | Medium [I]: the deposit is held and refundable; the harm is a booking nobody acts on. | D22: the office's list shows the departure closed for that reason. D28: booking records count checkouts completed after a close, if Q12 holds. [E: prds/PRD-001-guide-calendar-sync.md] | Covered by M1's cheapest control if the list counts every booking on the departure, those made after the close included. Cost: none beyond M1. |

## Confidence, owner and review

| # | Confidence | What would change it | Owner | Review |
|---|---|---|---|---|
| M1 | Medium (0.5): the brief and the glossary say the balance is charged regardless; how long offices take is not measured | DEC-014's count of how long each departure stayed closed before a guide was named | Sam Rivera, owner of PRD-001 and DEC-014 | 2027-02-26, the PRD's first gate |
| M2 | Low (0.35): that the payout reads only the date is inferred from the glossary's Payout row | The engineering lead saying what the payout run reads before it pays | Sam Rivera | 2027-02-26 |
| M3 | Low (0.4): no file says which refund a cancelled guideless departure gets | Support's refund guidance, if it already covers this case | Sam Rivera | 2027-02-26 |
| M4 | Medium (0.5): the trade-off is chosen; no file sizes leavings | The pilot's count of departures closed by a leaving and how long each stayed closed (DEC-014) | Sam Rivera | 2027-06-30, DEC-014's check |
| M5 | Medium (0.5): rests on Q12 for its count | Q12's answer | Sam Rivera | 2027-02-26, as Q12 |

Register band for this lens: low (0.35), no higher than M2, the weakest high-impact rating it rests on. The engineering lead saying what the balance and payout runs read would raise it.

M1, M2 and M3 are high impact with no control, so each goes Amber to Sam Rivera; the skill accepts none of them.

## The seat's verdict

The finance seat says no when a flow can take, hold or lose a customer's money with no record and no way to put it right. F7 does not meet that outright: the balance and the payout are recorded and can be refunded or recovered. It comes close on M2, where the way to put it right is recovering paid-out money from an outfitter. The seat's other no, a case that pays only on an untested assumption with no cap, does not apply: each departure's exposure is capped at the fares on it. [I]

The question the seat asks that F7 cannot answer today: what happens to the money on a departure that is closed under rule 11 and never reassigned. PRD-001 gives that departure no end, and both money steps after it, the balance and the payout, run on dates. [I]

## Considered and cut

- **A held seat refused after a leaving (D21).** No money moves: the payment is refused and the hold ends unpaid. Who tells the traveller is for the operations lens.
- **A payout to the guide who left.** If payouts on an outfitter account followed the named guide, one could go to the leaver. No file says they do, and the office manager interviewed says each departure pays out to the company. [E: signals/2026-11-18-guide-interviews.md] Not raised; asking whether payouts follow the account or the named guide would settle it.
- **A second charge when a guide is named after the balance is taken.** No step in F7 charges again. Not raised.
- **Commission, tax or revenue recognition.** F7 changes no fare, commission or fee. Not raised.
- **"The balance charge could fail."** Reads true of any PRD. Cut by the swap test.
