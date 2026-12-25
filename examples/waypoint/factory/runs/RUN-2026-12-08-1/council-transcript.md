# Council transcript, RUN-2026-12-08-1

The full council for DEC-001, word for word as each member returned it. This is a simulated session: Waypoint, Sam Rivera and every member are invented. Each member ran as a separate, independent model pass with no tools, given only its own brief: the shared decision and evidence below, plus its own persona file in full. Round 2 and round 3 briefs added the member's earlier answer and the other side's position without its name.

Written by the chair before round 1: the success criteria and the roster in `decisions/DEC-001-private-group-departures-verdict.md`.

## The shared brief

```text
Decision: Should IDEA-001, "Private departures so a group books and pays as one", go to a PRD now, wait at the idea stage for named evidence, or be dropped? Sam Rivera, product manager at Waypoint, decides.
Options:
  A. Go: write a PRD for private group departures now.
  B. Not yet, research now: spend this half's one research slot for group bookings on this idea (the strategy gives group bookings research and no build time from January to June 2027).
  C. Not yet, wait: leave it until the availability work (guide calendar sync) has landed, and do not spend the research slot on it this half.
  D. No: drop the idea.
Subject: ideas/IDEA-001-private-group-departures.md. Waypoint is a marketplace where travellers book seats on departures run by outdoor guides. Today a traveller booking for a family, a team or a club cannot book the group as one exclusive departure. The idea: an organiser books a private departure for the whole group in one checkout and pays once, within a maximum group size the guide sets. Guides today build a one-off listing by hand to do it. There is no research brief on this idea yet.
Evidence:
  1. 175 group requests reached Waypoint in the 12 weeks to 29 November and 41 converted (23%); weekly requests rose from 54 in the first four weeks to 68 in the last four. The log does not say who asked or what happened to the other 134. [signals/2026-11-30-group-requests.csv]
  2. The weekly median group size ran from 6 to 12, and was above six in 11 of 12 weeks. [signals/2026-11-30-group-requests.csv]
  3. Three of the 15 support tickets flagged for product review were group requests: a family of nine converted only after the guide spent a day building a one-off private listing (£540); a team of 14 wanting to pay by company card got an email quote off Waypoint, outcome unknown; a university club of 18 wanting one invoice and a split across instructors was lost. [signals/2026-11-24-support-thread-export.md]
  4. Families and teams often work round it and book anyway: the family of nine booked through the one-off listing; a family that booked five seats one by one gave four stars; a team of 11 booked a guide's private trip and gave five stars ("took a few messages but it worked"). [signals/2026-11-24-support-thread-export.md; signals/2026-11-26-app-store-reviews.md]
  5. One family "had to book five seats one by one and nearly lost the last one to someone else". [signals/2026-11-26-app-store-reviews.md]
  6. Three of six guides interviewed want group bookings: a kayak outfitter owner ("A group of 12 is three guides and one booking. That's my best day"), who takes groups by phone because the twelfth person often finds the trip full; a new guide who had two families ask and did not know how to make a private departure; an outfitter office manager. [signals/2026-11-18-guide-interviews.md]
  7. Three of six guides are against or cautious, for safety and capacity: a climbing guide whose multi-pitch ratio is one to two ("a group of eight is four guides she does not have"); a ski-touring guide ("A family of nine wants one booking. On a glacier that's two guides and a risk conversation, not a checkout button"; glacier limit six clients per guide, often four; would accept groups of up to four); a trek leader whose hut capacity caps any group at 12 and whose trekking club already books whole departures. [signals/2026-11-18-guide-interviews.md]
  8. One guide review: "Families keep asking to book together. I'd like that, but not if it means 12 beginners on a ridge with one guide. Let me set the limit." [signals/2026-11-26-app-store-reviews.md]
  9. Two outfitters take team days off Waypoint by phone, or by email quote and bank transfer. For one, team days of 12 to 20 are a large share of weekday trade, and the office manager would put them through Waypoint "if I could take a deposit from the organiser and split the group across three guides". [signals/2026-11-18-guide-interviews.md]
  10. In the interviews the calendar theme came up unprompted in five of six; the group theme came up only when asked, except with the two outfitters. [signals/2026-11-18-guide-interviews.md]
  11. Competitor Trailhaus has a "Private departure" button on every trip: the organiser pays one deposit and the guide sets the maximum group size. SummitSeat does not offer it. Nobody knows how much Trailhaus's version is used. [signals/2026-11-20-competitor-pricing.md]
  12. Double-bookings were 656 of 24,975 bookings in the same 12 weeks (2.6%), rising from 2.4% in the first four weeks to 2.8% in the last four. [signals/2026-11-30-booking-funnel.csv]
  13. The 175 group requests are 0.7% of the 24,975 bookings in those 12 weeks; at each week's median group size they ask for about 1,580 seats, against 46,223 seats booked from September to November, about 3%. [signals/2026-11-30-group-requests.csv; signals/2026-11-30-booking-funnel.csv; record/metrics/marketplace-monthly.csv]
  14. A Waypoint booking is already "one traveller's purchase of one or more seats on a departure, in a single checkout", and bookings averaged 1.7 seats in November, yet travellers report booking seats one at a time. [context/glossary.md; record/metrics/marketplace-monthly.csv]
  15. Strategy, January to June 2027: three bets (read the guide's calendar; tell travellers what can stop a trip; make money plain for new guides). Group bookings are an open question: "We will research it, but it does not get build time until the evidence is clearer." The team is nine engineers, two designers, one product manager. [context/strategy.md]
  16. Strategy, what we will not do: become a booking system for outfitters (no rotas, staff management or accounting); take on the safety call for a guide ("The guide decides whether a trip runs"). Deposits sit in a client money account until the departure ends. No changes to the booking or payment flow between 18 December and 6 January. [context/strategy.md]
  17. The corporate team organiser on the user panel is a proto-persona (evidence 0.31), and no persona books for a club. [context/personas/README.md]
```

## Round 1

### PER-005

**Verdict:** pass with changes. Take it forward to research, not to a PRD.

**Option you back:** B

**Why, in your own terms:** I want all of us booked together, and losing the last seat while I pay for the first four is a real worry. But I have always found a way round it and still booked. What would really put me off is a ruined day: driving hours to be cancelled at 7am, or turning up with the children to find no booking. So spend the research slot finding out whether families like mine would pay one deposit for the group. Don't build it yet.

**Claims:**
- A family had to book five seats one by one and nearly lost the last one to another traveller. They still gave four stars. [E: signals/2026-11-26-app-store-reviews.md]
- A family of nine booked only after the guide spent a day building a one-off private listing. [E: signals/2026-11-24-support-thread-export.md]
- The checkout already lets one traveller buy several seats, and bookings averaged 1.7 seats in November. Yet families report booking one seat at a time. Research should find out whether we cannot see the multi-seat option or whether the departure simply does not have enough seats. [E: context/glossary.md] [E: record/metrics/marketplace-monthly.csv] [I]
- The group requests log does not say who asked, so nobody knows how many of the 175 were families rather than teams or clubs. [E: signals/2026-11-30-group-requests.csv]
- My family is four to nine people. Some guides would cap groups at four or six on hard ground, and one review asks to let the guide set the limit. A guide-set maximum fits what I need for most trips. [E: signals/2026-11-18-guide-interviews.md] [E: signals/2026-11-26-app-store-reviews.md] [I]
- The guide decides whether an older or younger member can come, and I accept that. [E: signals/2026-11-24-support-thread-export.md]
- Families commit travel and hotel costs early. A group deposit only matters to me if I know what can stop the trip and what that costs me. [A]
- The research should ask parents directly whether they would pay one deposit for the whole group, how far ahead they book, and what they did when a trip had too few seats. [A]

**What would make you say no:** research shows families book together fine once they find the multi-seat checkout, so the real gap is seats on the departure and not a private departure.

**What would change your mind:** parents telling us they stopped booking, or went elsewhere, because they could not book the whole family as one group.


### PER-006

**Verdict:** pass with changes. Take it forward as research this half, not as a PRD.

**Option you back:** B

**Why, in your own terms:** I want one booking, one payment and one invoice for the whole team. If I can't get that, I book the guide directly. But I'm a proto-persona built mostly from Sam Rivera's beliefs, so nobody should write a PRD for me yet. Spend the research slot finding out whether people like me really exist and what we really need. My own validation plan is ready to be that research.

**Claims:**
- A team of 14 asked to pay by company card, got an email quote off Waypoint, and the outcome is not known. [E: signals/2026-11-24-support-thread-export.md]
- A team of 11 got a guide's private trip on Waypoint and gave five stars, but it "took a few messages". [E: signals/2026-11-26-app-store-reviews.md]
- One outfitter's office manager would move weekday team days of 12 to 20 onto Waypoint "if I could take a deposit from the organiser and split the group across three guides". [E: signals/2026-11-18-guide-interviews.md]
- Both interviewed outfitters take team days off Waypoint, by phone or by email quote and bank transfer. [E: signals/2026-11-18-guide-interviews.md]
- 134 of 175 group requests did not convert, and the log does not say whether any were teams. [E: signals/2026-11-30-group-requests.csv]
- Group requests are 0.7% of bookings and about 3% of seats. [E: signals/2026-11-30-group-requests.csv]
- I am a proto-persona at evidence 0.31, and no persona books for a club. [E: context/personas/README.md]
- My lead time, my budget holder, how I pay and my bad weather morning are Sam Rivera's answers, not evidence. [A]
- The strategy gives group bookings research and no build time from January to June 2027. [E: context/strategy.md]
- Trailhaus offers a private departure button with one deposit, but nobody knows how much it is used. [E: signals/2026-11-20-competitor-pricing.md]
- What I need goes beyond a "private departure" button. I need an invoice, a company card and a split across guides. The split edges towards the staff rotas the strategy rules out. [I]
- My validation plan covers the right questions: three or more organisers of team days for 10 or more, five questions about past behaviour, done by 2 March 2027. It can be run in this half's slot. [I]
- Waiting for calendar sync (option C) answers a guide question. It does not tell you whether team organisers book through Waypoint at all. [I]

**What would make you say no:** If the interviews show organisers go straight back to last year's outfitter and never look on Waypoint, there is no booking here for me to make.

**What would change your mind:** If three or more real organisers describe asking on Waypoint and leaving for want of one booking and one invoice, I would back A after the slot.


### PER-002

Verdict: pass with changes

Option you back: B

Why, in your own terms: Team days of 12 to 20 are a large share of our weekday trade, and today I quote them by email and take a bank transfer because Waypoint cannot take them as one. I would move them onto Waypoint, but only if I can take one deposit from the organiser and split the group across guides; a private departure that only fills one guide's boat is no use to me. My first ask is still the calendar feed, so spend the research slot, not build time, and aim it at deposits, splitting across guides and a guide-set limit, not a PRD yet.

Claims:
- Team days of 12 to 20 are a large share of one outfitter's weekday trade and go off Waypoint by phone or email quote and bank transfer. [E: signals/2026-11-18-guide-interviews.md]
- The office manager would put them through Waypoint "if I could take a deposit from the organiser and split the group across three guides". [E: signals/2026-11-18-guide-interviews.md]
- Groups booking seats one by one means the twelfth person often finds the trip full. [E: signals/2026-11-18-guide-interviews.md]
- The calendar came up unprompted in five of six interviews; groups came up unprompted only with the two outfitters. [E: signals/2026-11-18-guide-interviews.md]
- Double-bookings rose from 2.4% to 2.8% of bookings over the 12 weeks. [E: signals/2026-11-30-booking-funnel.csv]
- The strategy gives group bookings research this half and no build time. [E: context/strategy.md]
- A whole-group private departure taken while Waypoint still cannot see my master calendar would turn a one-seat clash into a whole-day clash. [I]
- Splitting a group across guides must stop short of rotas and staff management, which the strategy rules out. [E: context/strategy.md]
- Nobody has named the 134 group requests that did not convert, so we do not yet know how many were team days like mine. [E: signals/2026-11-30-group-requests.csv]
- The corporate organiser on the other side of the deal is only a proto-persona. [E: context/personas/README.md]
- Outfitters with two or three guides may not want this the way we do. [A]

What would make you say no: if the research slot or any engineering time is pulled away from reading the guide's calendar to work on groups.

What would change your mind: if research showed most lost group requests come from team days that need several guides and a deposit, I would back a PRD as soon as calendar sync lands.


### PER-003

Verdict: pass with changes

Option you back: B

Why, in your own terms: Two families asked me to come as a group and both bookings went nowhere because I did not know how to make a private departure, so this is a real booking I lose. But my bigger worries are getting a trip listed and knowing when the deposit reaches me, and those already have this half's build time. Spend the research slot now, so that by July we know whether this needs a new feature or just a clear way for a guide like me to do it, and so the guide sets the limit from day one.

Claims:
- A new guide had two families ask and did not know how to make a private departure. [E: signals/2026-11-18-guide-interviews.md]
- Today the only route is a one-off listing built by hand, which took one guide a day for a family of nine. [E: signals/2026-11-24-support-thread-export.md]
- Group requests rose from 54 to 68 a month across the 12 weeks, but the log does not say who asked or why 134 did not convert. [E: signals/2026-11-30-group-requests.csv]
- A booking can already hold several seats, yet travellers book them one at a time, so part of this may be people not finding what already exists. [E: context/glossary.md]
- The safety call has to stay with the guide, as a guide's review says: "Let me set the limit." [E: signals/2026-11-26-app-store-reviews.md]
- The strategy gives group bookings research and no build time from January to June 2027, so a PRD now would sit unbuilt. [E: context/strategy.md]
- For me, the group theme matters less than listing and money; in interviews it mostly came up only when asked. [E: signals/2026-11-18-guide-interviews.md]
- A new solo guide will mostly be asked by families of six to twelve, not corporate teams of 20. [I]
- If the research only talks to outfitters, it will design for team days and miss guides like me. [I]
- A short help note on making a private day could recover some of my lost family bookings before anything is built. [A]

What would make you say no: if the research slot went to outfitter team days with deposits and invoices split across three guides, which is not my job and edges towards a booking system for outfitters.

What would change your mind: if the research found most lost group requests were new guides who simply did not know how to take them, I would back a cheap help and listing fix over a full feature.


### PER-007

**Verdict:** pass with changes

**Option you back:** B

**Why, in your own terms:**
I pay 12% on every fare, and my best day, a team of 12 on three guides, never reaches Waypoint because I take it by phone. A private departure is how that commission would come to you. But what decides whether I stay listed is clashes in my busiest month. A group of 12 sold on a calendar you cannot read would be twelve clashes at once. So research it now with outfitters like mine, and build nothing until guide calendar sync has landed. The research slot costs me nothing; build time taken from the calendar work would.

**Claims:**
- My team days of 12 to 20 are a large share of weekday trade and go by phone or by email quote and bank transfer. My office manager would put them through Waypoint "if I could take a deposit from the organiser and split the group across three guides". [E: signals/2026-11-18-guide-interviews.md]
- "A group of 12 is three guides and one booking. That's my best day." The twelfth person often finds the trip full when booking seat by seat. [E: signals/2026-11-18-guide-interviews.md]
- Clashes in my busiest month already put leaving Waypoint for that month on the table, and a site that reads my calendar would win me even at 15% against your 12%. [E: signals/2026-11-18-guide-interviews.md] [E: signals/2026-11-20-competitor-pricing.md]
- Double-bookings rose from 2.4% to 2.8% of bookings over the same 12 weeks, so calendar comes first. [E: signals/2026-11-30-booking-funnel.csv]
- The strategy gives group bookings research and no build time from January to June 2027. It also freezes changes to the booking and payment flow from 18 December to 6 January. [E: context/strategy.md]
- Trailhaus already lets the organiser pay one deposit with a guide-set maximum. That matters to me only once my calendar is safe. [E: signals/2026-11-20-competitor-pricing.md]
- Splitting a group across three guides sits close to the rota and staff management the strategy will not do. The research has to find where that line falls for an outfitter. [I]
- The research should talk to outfitters with five or more guides and the owners who decide where to list, not only to travellers. The group request log does not say who asked or why 134 did not convert. [I]
- I would not list private departures on any trip where I could not set the group maximum myself, trip by trip. [A]

**What would make you say no:** private departures built before calendar sync, so one group sale can wipe out a day I already sold elsewhere.

**What would change your mind:** research showing few outfitters of five or more guides run team days, or that the split across guides cannot be done without Waypoint running my rota. If so, I would back C.


### PER-008

**Verdict:** pass with changes

**Option you back:** B

**Why, in your own terms:**
I don't pay or sign, but I can refuse any group above my ratio. A PRD written now would lock in a checkout before anyone has asked guides how the limit should work, and a checkout button is not a risk conversation. Groups are wanted, though, and today they arrive by phone and one-off listings where I have less control, not more. So spend the research slot now, with the guide's limit and the safety call as fixed constraints from day one.

**Claims:**
- Half the guides interviewed are against or cautious on safety and capacity grounds: one to two on multi-pitch, six per guide on a glacier (often four), and a hut cap of 12. [E: signals/2026-11-18-guide-interviews.md]
- Guides will accept group booking only if they set the limit: "Let me set the limit." [E: signals/2026-11-26-app-store-reviews.md]
- The strategy says the guide decides whether a trip runs, so any group feature that sets group size for us is out of bounds. [E: context/strategy.md]
- Group requests are rising, from 54 to 68 per four weeks, with median sizes above six in 11 of 12 weeks. That is above glacier and multi-pitch ratios. [E: signals/2026-11-30-group-requests.csv]
- Groups already reach guides off-platform by phone, email quote or hand-built listings, with no structured ratio check. [E: signals/2026-11-24-support-thread-export.md]
- Trailhaus already lets the guide set the maximum group size, so the pattern I need exists in the market. [E: signals/2026-11-20-competitor-pricing.md]
- The strategy gives group bookings research but no build time this half, which rules out A. [E: context/strategy.md]
- Waiting for calendar sync (C) does nothing for my safety floor, while groups keep arriving by side channels in the meantime. [I]
- The research must answer my open gap: do guides want to approve each group, or only set a limit by terrain? [A]
- A group above one guide's ratio needs a second guide. That is a staffing question, and the strategy will not let Waypoint take it on. Research should test whether groups can be capped to one guide's ratio rather than split across guides. [I]

**What would make you say no:** any design or brief where Waypoint, the organiser or a default sets the group size or approves the group instead of the leading guide.

**What would change your mind:** research showing guides would rather keep groups off-platform than have them, or that a guide-set limit cannot be made binding at checkout. That would move me to D.


### PER-009

Verdict: pass with changes (on taking this idea forward)

Option you back: B

Why, in your own terms: A private departure booked in one checkout, capped by a size the guide sets, keeps Waypoint as a channel and does not give me what I want. What pulls Waypoint towards me is what tends to come with it: splitting the group across guides, one invoice for the club, a deposit for the office, and the whole fare up front. A PRD written now would likely absorb those requests. Research spent this half can separate the channel need from the office need before anyone builds anything, so I back B, provided the brief keeps my asks out.

Claims:
- The idea as framed is a checkout and a guide-set limit, which sits inside reading the guide's offer and not running their office. [E: ideas/IDEA-001-private-group-departures.md] [I]
- The outfitter office manager would bring team days onto Waypoint only "if I could take a deposit from the organiser and split the group across three guides". That split is a rota in all but name. [E: signals/2026-11-18-guide-interviews.md] [I]
- The university club of 18 wanted one invoice and a split across instructors, which are two of my jobs. [E: signals/2026-11-24-support-thread-export.md]
- The strategy rules out rotas, staff management and accounting, and says "the guide decides whether a trip runs". [E: context/strategy.md]
- Deposits sit in a client money account until the departure ends, so the whole fare up front for an organiser or outfitter is not on offer. [E: context/strategy.md]
- Group bookings get research and no build time from January to June 2027, so A spends build attention the strategy has not given. Even scoping it without me would invite the office asks onto the page. [E: context/strategy.md] [I]
- C also passes my test, but it leaves the requests unsorted, and they keep arriving sounding like PER-002's. Weekly requests rose from 54 to 68. [E: signals/2026-11-30-group-requests.csv] [I]
- The research brief should log every group request as either "book the group as one" or "run the group for me" (split across guides, per-guide payouts, invoices, statements), and treat the second kind as out of scope. [A]
- Of the evidence on this idea, the two outfitters are the voices closest to me. The families, the team of 11 and the new guide are not me. [E: signals/2026-11-18-guide-interviews.md; signals/2026-11-26-app-store-reviews.md] [I]

What would make you say no: if the PRD or research brief lists splitting a group across guides, per-guide allocation, a single organiser invoice with statements, or taking the whole fare up front as requirements.

What would change your mind: if research showed that outfitters only list group days when Waypoint assigns guides and issues invoices, I would fail B as well and back C. The idea would then be my request under another name.

Note on my file: the front matter says evidence 0.33, but "Evidence and gaps" still says 0.41. Sam should reconcile the two before the next grade.


## Round 2

Positions put to members, without names:

- Clash 1, side A (to PER-008, PER-009, PER-003): A private departure capped at one guide's ratio is no use for team days of 12 to 20. The point is one deposit from the organiser and the group split across two or three guides under one booking. Without the split, team days stay on the phone, and the research would shape a feature that the people who bring group trade will not use.
- Clash 1, side B (to PER-002, PER-007, PER-006): A group above one guide's ratio needs a second guide, and choosing and scheduling that guide is staffing, which the strategy says Waypoint will not do: a split across guides is a rota in all but name. Cap each private departure at the leading guide's own limit, keep splitting across guides out of scope, and let an outfitter run two departures side by side if it wants to.
- Clash 2, side A (to PER-003): The research slot should go to outfitters with five or more guides and the owners who decide where to list, because their team days are the group trade going off Waypoint.
- Clash 2, side B (to PER-002, PER-007): If the research only talks to outfitters, it will design for team days of 20 with deposits, invoices and splits across guides, and miss solo guides and families of six to twelve, who lose bookings because there is no simple way to take a group.

### PER-002

Position 1: shift. Reason: I don't need Waypoint to choose or schedule my second guide; I already decide which guides go on Waypoint, and the master calendar is mine. What I need is one deposit from the organiser covering two or three departures I set up side by side, so research should test linked departures under one payment rather than a split that Waypoint staffs.

Position 2: shift. Reason: I speak for outfitters, and our team days are only part of the 175 requests, whose median group was 6 to 12, so the research slot should cover solo guides and families as well as us. It should still keep the multi-guide team day in scope, because that is where whole bookings leave Waypoint for email and bank transfer.

Option you back now: B


### PER-007

**Position 1: shift.** Reason: I accept that Waypoint should not choose or schedule my second and third guide; I do that myself, and the strategy rules out rotas [E: context/strategy.md]. But a cap at one guide's limit, with no single organiser deposit across side-by-side departures, leaves my team day of 12 on the phone. So the research should test linked departures under one organiser payment, with guides assigned by me, not by Waypoint [I].

**Position 2: shift.** Reason: the evidence backs it. Median groups ran 6 to 12 [E: signals/2026-11-30-group-requests.csv], a family nearly lost its fifth seat [E: signals/2026-11-26-app-store-reviews.md], and a new guide had two families ask and did not know how to make a private departure [E: signals/2026-11-18-guide-interviews.md]. The research should cover them as well as outfitters. Outfitters still need a place in it, because they pay commission on the larger groups and can pull their whole business off Waypoint [E: signals/2026-11-18-guide-interviews.md].

**Option you back now: B**


### PER-006

**Position 1: shift.** Reason: I accept that choosing and scheduling a second guide is staffing, and I already said the split edges towards rotas, so capping a private departure at the lead guide's limit is a fair first scope. But two departures side by side gives me two bookings and two payments, which is the very thing I came for. A team of 12 to 20 is my normal size, and one outfitter's office manager tied moving team days onto Waypoint to splitting "across three guides" [E: signals/2026-11-18-guide-interviews.md]. So the research slot should test whether a capped departure still wins my booking, or whether I go back to the outfitter direct [I].

**Option you back now:** B


### PER-008

**Position 1: shift.** Reason: I shouldn't have the research assume a one-guide cap, because a split across three guides, each within their own ratio, keeps my safety floor. The outfitter office manager says a deposit and a three-guide split is the condition for moving team days onto Waypoint [E: signals/2026-11-18-guide-interviews.md]. So the split goes into the research as a question, on two conditions: the leading guide or outfitter sets the per-guide ratio and the total cap, and Waypoint does not assign or roster the guides, which the strategy rules out [E: context/strategy.md].

**Option you back now:** B


### PER-009

Position 1: hold. Reason: The split across two or three guides is the rota, and that is my ask, not the channel's. An outfitter can already set a maximum of 20 on a departure and staff it from their own calendar, so one deposit and one booking need no split inside Waypoint. One office manager's condition is a claim to test in the research slot, not a reason to build the rota. [E: signals/2026-11-18-guide-interviews.md; context/strategy.md] [I]

Option you back now: B


### PER-003

Position 1: hold. Reason: My job is one family on one day with me as their guide, and a private departure up to my own limit does that; splitting a group across three guides under one booking is rota and staff work, which the strategy rules out.

Position 2: shift. Reason: Outfitters' team days are real lost trade and belong in the research, but the slot should also cover solo guides like me, where families of six to twelve ask and the booking is lost; an outfitter-only sample would design out the guides Waypoint is the shop window for.

Option you back now: B


## Round 3

The changed option, put to PER-009, PER-003 and PER-008 only:

> Changed option for the research brief to test: "linked departures under one organiser payment". The organiser makes one booking and pays one deposit for a group that spans two or three departures on the same day, which the guides or the outfitter have opened side by side from their own calendars. Each departure is capped at its own leading guide's limit, and each guide keeps the safety call for their departure. Waypoint never chooses, assigns or schedules a guide; if no second departure is open, the group cannot book above one guide's limit. The research tests this against a single private departure capped at one guide's limit, and logs each group request as either "book the group as one" or "run the group for me" (allocation, rotas, invoices with statements), with the second kind out of scope.

### PER-009

Position 1: shift. Reason: Linked departures that the guides or outfitter open from their own calendars keep the rota where it belongs, in their system, with Waypoint only reading it, so this no longer asks Waypoint to run anyone's office. I shift rather than concede because one organiser payment across several departures is where my asks could creep back in. The brief should keep these points:
- Waypoint does not place travellers on departures. The organiser or the outfitter decides who goes on which departure.
- Each departure pays out as it does today. There are no per-guide statements and no organiser invoice with statements.
- The deposit stays in the client money account until each departure ends, with no whole fare up front.

[E: context/strategy.md; signals/2026-11-18-guide-interviews.md] [I]

Option you back now: B


### PER-003

Hold, shift or concede: shift.

Reason: The changed option covers my job, because the research still tests a single private departure capped at my own limit, and I keep the safety call. Linking only works when guides have opened their own departures side by side, and Waypoint never assigns anyone, so it stays clear of rotas. My one condition is that the research includes solo guides like me, so the simple private day is not overshadowed by the linked version that outfitters want.

Option you back now: B


### PER-008

**Position: shift.** Reason: The linked departures option keeps my safety floor. Each departure is capped at its own leading guide's limit, each guide keeps the call on their own departure, and Waypoint never assigns or schedules a guide, which is what the strategy requires [E: context/strategy.md]. It also gives the outfitter the deposit and the split they asked for [E: signals/2026-11-18-guide-interviews.md]. The brief should test two things before I would call it settled:

- **Who places each traveller.** Who decides which travellers go on which linked departure? If the organiser does it at checkout, a guide can end up with the group's beginners without being asked. That is my open gap on approving each group versus only setting a limit [A].
- **What happens when one guide cancels.** If one guide cancels for conditions and the other does not, the guide who cancels must not come under pressure to run because the rest of the group is going [I].

**Option you back now:** B


No member changed the option it backed in any round, so the chair stopped after round 3.
