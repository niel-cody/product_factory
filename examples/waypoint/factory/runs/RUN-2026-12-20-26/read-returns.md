---
id: RUN-2026-12-20-26-returns
type: run
title: Pass returns for the behavioural read of IDEA-001
status: draft
station: signal
owner: Sam Rivera
links: [RUN-2026-12-20-26, IDEA-001, DEC-001]
sources: [ideas/IDEA-001-private-group-departures.md, decisions/DEC-001-private-group-departures-verdict.md, signals/2026-11-18-guide-interviews.md, signals/2026-11-20-competitor-pricing.md, signals/2026-11-24-support-thread-export.md, signals/2026-11-26-app-store-reviews.md, signals/2026-11-30-group-requests.csv, record/metrics/marketplace-monthly.csv, context/strategy.md, context/glossary.md, context/personas/family-organiser.md, context/personas/corporate-team-organiser.md, context/personas/new-guide.md, context/personas/outfitter-booking-manager.md]
updated: 2026-12-20
graded: none
light: green
---

# Pass returns for the behavioural read of IDEA-001

Each pass ran as a separate headless model call with no tools, given only its brief on standard input, so no pass saw another's answer or any file beyond its brief. Sub-agents were not available to this run, so the skill's second route was used. The conventional and behavioural passes ran side by side; the four persona passes ran after the behavioural pass returned, side by side, each given only the shortlist and its own persona file. The shortlist order was mixed so the conventional option did not come first, and it named no one who proposed an option.

Briefs and answers are word for word. Where a brief pasted a whole file, the file is named here in place of its text, so this record does not repeat it.

## Conventional pass

### Brief

```text
You read a product decision as a careful, conventional product team would.

Subject: ideas/IDEA-001-private-group-departures.md, "Private departures so a group books and pays as one". Its hypothesis: if an organiser can book a private departure for the whole group in one checkout, within a group size the guide sets, more group requests become Waypoint bookings and guides stop building one-off listings. Its verdict, decisions/DEC-001-private-group-departures-verdict.md: Not yet, confidence low (0.35): spend this half's group bookings research slot now, write no PRD, build nothing before guide calendar sync is live.
Behaviour to change: organisers (families, teams, clubs) secure their whole group on one Waypoint departure in one go, instead of booking seat by seat, asking support, or taking the group off Waypoint.
Evidence, each in its source's own words:
1. "I want to book one trip for 14 colleagues and pay with a company card. Your site makes me book seats one at a time and the trip I picked only has 10 seats. Can a guide just do a private day for us?" Agent: "Passed the request to two guides by message. One replied with a quote by email, off platform." Outcome: "Unknown. No Waypoint booking made." [signals/2026-11-24-support-thread-export.md, ticket 48302]
2. "Is there a way to book for all nine of us together? The trip shows eight places. My dad is 74, is that all right?" Agent: "Explained seats are booked individually. Asked the guide about a private departure and the age question." Outcome: "Guide offered a private departure for nine at £540, paid through Waypoint by booking a new private listing. Booked. The guide had to create a one-off listing to do it, which took a day." [signals/2026-11-24-support-thread-export.md, ticket 48412]
3. "Can we book a whole weekend for 18 and split them between instructors? We'd need one invoice." Agent: "Told the traveller Waypoint does not support split groups or invoices. Suggested contacting outfitters directly." Outcome: "Closed. No booking." [signals/2026-11-24-support-thread-export.md, ticket 48467]
4. Review, 4 stars, traveller: "Lovely walk. Had to book five seats one by one and nearly lost the last one to someone else. A family option would help." [signals/2026-11-26-app-store-reviews.md, review 8]
5. Review, 5 stars, traveller: "Organised a team hike for 11 through a guide on here. Guide set up a private trip for us. Took a few messages but it worked." [signals/2026-11-26-app-store-reviews.md, review 14]
6. Review, 3 stars, guide: "Families keep asking to book together. I'd like that, but not if it means 12 beginners on a ridge with one guide. Let me set the limit." [signals/2026-11-26-app-store-reviews.md, review 16]
7. Booking: "One traveller's purchase of one or more seats on a departure, in a single checkout." Private departure: "A departure sold to one group only. Not a feature today; guides make a one-off trip to do it." Maximum group size: "The most seats a departure can sell. Set by the guide, often by a safety ratio such as one guide to six clients on a glacier." Hold: "A seat a guide reserves for a named traveller without payment. Ends after 48 hours with no reminder to anyone." [context/glossary.md]
8. November 2026: 9,060 bookings, 15,402 seats booked. [record/metrics/marketplace-monthly.csv]
9. Group requests log, 12 weeks to 29 November 2026: 175 requests, 41 converted; weekly median group size between 6 and 12. The log does not say who asked or what happened to the other 134. [signals/2026-11-30-group-requests.csv]
10. Kayak outfitter owner: "A group of 12 is three guides and one booking. That's my best day." Interview notes: "But he takes these by phone now because on Waypoint a group has to book seats one by one, and the twelfth person often finds the trip full." [signals/2026-11-18-guide-interviews.md]
11. New guide, first season: "A family of five is a good day out for me." Interview notes: "Has had two families ask by message and did not know how to make a private departure for them." [signals/2026-11-18-guide-interviews.md]
12. Outfitter office manager: "Corporate team days of 12 to 20 people make up a large share of their weekday trade. Today she quotes them by email and takes a bank transfer. She would put them through Waypoint "if I could take a deposit from the organiser and split the group across three guides"." [signals/2026-11-18-guide-interviews.md]
13. Ski-touring guide: "A family of nine wants one booking. On a glacier that's two guides and a risk conversation, not a checkout button." Solo climbing guide: "Not interested. Her ratio on multi-pitch is one to two." Interviewer's note: "The group theme came up only when asked, except with Tomasz and Priya." [signals/2026-11-18-guide-interviews.md]
14. Trailhaus: ""Private departure" button on every trip. Organiser pays one deposit for the whole group. Guide sets maximum group size." Waypoint: "Not offered. Guides work around it by making a one-off private listing." [signals/2026-11-20-competitor-pricing.md]
15. Strategy, January to June 2027: on group bookings, "We will research it, but it does not get build time until the evidence is clearer" (the strategy labels this line an assumption). "No changes to the booking or payment flow between 18 December and 6 January". "The guide decides whether a trip runs." "Become a booking system for outfitters. No rotas, staff management or accounting." (under "What we will not do"). [context/strategy.md]

Answer: the obvious answer; what it assumes people will do; what it costs; how its success would be measured. Label every claim [E: source], [I] or [A]. Use only the evidence above; where it does not say, write [A] and say what would test it. British English, no em dashes. Under 450 words.
```

### Answer

```text
# Private group departures: the conventional read

## The obvious answer

Add a "Private departure" option to trips. The organiser books the whole departure in one checkout, and the guide sets the maximum group size. This mirrors Trailhaus [E: 14]. Guides already fake it with one-off listings, which take a day [E: 2, 7]. Respecting DEC-001, the obvious *next step* is research this half, not a build [E: DEC-001; 15].

## What it assumes people will do

- **Organisers will choose one checkout over messaging or phoning.** [A] Review 14's organiser was content with "a few messages" [E: 5]. Test: offer a manual private-departure path in research and compare completion with the current workaround.
- **Guides will opt in and set limits.** [A] Review 16 [E: 6] and the kayak owner [E: 10] want this. One climbing guide refuses [E: 13]. Interest arose unprompted only with Tomasz and Priya [E: 13]. Test: count guides who enable it when offered.
- **The 134 unconverted requests were lost for lack of this feature.** [A] The log does not say why [E: 9]. Test: sample and classify those requests.
- **Most groups fit one guide's maximum group size.** [I] The weekly median is 6 to 12 [E: 9]. The 14- and 18-person cases [E: 1, 3] exceed the stated seats or need splitting.
- **One payment method suits organisers.** [A] Corporate buyers want company cards, deposits and invoices [E: 1, 3, 12]. Test: ask converted organisers how they paid.

## What it costs

- **Build time in the booking and payment flow.** The strategy withholds this "until the evidence is clearer" [E: 15]. No changes are allowed between 18 December and 6 January, and today falls inside that window [E: 15].
- **This half's research slot** [E: DEC-001].
- **Scope creep risk.** Splitting groups across instructors, deposits and invoicing [E: 3, 12] edges towards "a booking system for outfitters", which the strategy rules out [E: 15]. [I]
- **Safety responsibility stays with the guide.** This is consistent with "the guide decides whether a trip runs" [E: 13, 15]. Any default that weakens it is a reputational cost [A].
- **Possible displacement of individual seat sales on popular departures.** [A] Test: compare seats sold on departures before and after a private booking.

## How success would be measured

- **Group request conversion.** Baseline 41/175, about 23% over 12 weeks [I from E: 9]. Target to be set after research [A].
- **One-off private listings created by guides** should fall towards zero [I from E: 2, 7, 14].
- **Group support tickets** closed without a booking should fall [I from E: 1, 3].
- **Seats per booking.** Baseline is roughly 1.70 (15,402/9,060) in November [I from E: 8]. Watch for growth in bookings of 6 or more seats [A].
- **Share of guides enabling the option**, and the limits they set [A].
- **Off-platform leakage** cannot be measured directly [A]. Proxy it with guide interviews on phone and email bookings [E: 10, 12].

Prerequisite per DEC-001: guide calendar sync must be live first [E: DEC-001]. Holds expiring silently after 48 hours [E: 7] should be checked as a contributor to group losses [A].
```

## Behavioural pass

### Brief

```text
You run the behavioural pass of a behavioural read on a product decision. You speak only by the member file's principles and credit published work; you never speak as any person.

Subject: ideas/IDEA-001-private-group-departures.md, "Private departures so a group books and pays as one". Its hypothesis: if an organiser can book a private departure for the whole group in one checkout, within a group size the guide sets, more group requests become Waypoint bookings and guides stop building one-off listings. Its verdict, decisions/DEC-001-private-group-departures-verdict.md: Not yet, confidence low (0.35): spend this half's group bookings research slot now, write no PRD, build nothing before guide calendar sync is live.
Behaviour to change: organisers (families, teams, clubs) secure their whole group on one Waypoint departure in one go, instead of booking seat by seat, asking support, or taking the group off Waypoint.
Evidence, each in its source's own words:
1. "I want to book one trip for 14 colleagues and pay with a company card. Your site makes me book seats one at a time and the trip I picked only has 10 seats. Can a guide just do a private day for us?" Agent: "Passed the request to two guides by message. One replied with a quote by email, off platform." Outcome: "Unknown. No Waypoint booking made." [signals/2026-11-24-support-thread-export.md, ticket 48302]
2. "Is there a way to book for all nine of us together? The trip shows eight places. My dad is 74, is that all right?" Agent: "Explained seats are booked individually. Asked the guide about a private departure and the age question." Outcome: "Guide offered a private departure for nine at £540, paid through Waypoint by booking a new private listing. Booked. The guide had to create a one-off listing to do it, which took a day." [signals/2026-11-24-support-thread-export.md, ticket 48412]
3. "Can we book a whole weekend for 18 and split them between instructors? We'd need one invoice." Agent: "Told the traveller Waypoint does not support split groups or invoices. Suggested contacting outfitters directly." Outcome: "Closed. No booking." [signals/2026-11-24-support-thread-export.md, ticket 48467]
4. Review, 4 stars, traveller: "Lovely walk. Had to book five seats one by one and nearly lost the last one to someone else. A family option would help." [signals/2026-11-26-app-store-reviews.md, review 8]
5. Review, 5 stars, traveller: "Organised a team hike for 11 through a guide on here. Guide set up a private trip for us. Took a few messages but it worked." [signals/2026-11-26-app-store-reviews.md, review 14]
6. Review, 3 stars, guide: "Families keep asking to book together. I'd like that, but not if it means 12 beginners on a ridge with one guide. Let me set the limit." [signals/2026-11-26-app-store-reviews.md, review 16]
7. Booking: "One traveller's purchase of one or more seats on a departure, in a single checkout." Private departure: "A departure sold to one group only. Not a feature today; guides make a one-off trip to do it." Maximum group size: "The most seats a departure can sell. Set by the guide, often by a safety ratio such as one guide to six clients on a glacier." Hold: "A seat a guide reserves for a named traveller without payment. Ends after 48 hours with no reminder to anyone." [context/glossary.md]
8. November 2026: 9,060 bookings, 15,402 seats booked. [record/metrics/marketplace-monthly.csv]
9. Group requests log, 12 weeks to 29 November 2026: 175 requests, 41 converted; weekly median group size between 6 and 12. The log does not say who asked or what happened to the other 134. [signals/2026-11-30-group-requests.csv]
10. Kayak outfitter owner: "A group of 12 is three guides and one booking. That's my best day." Interview notes: "But he takes these by phone now because on Waypoint a group has to book seats one by one, and the twelfth person often finds the trip full." [signals/2026-11-18-guide-interviews.md]
11. New guide, first season: "A family of five is a good day out for me." Interview notes: "Has had two families ask by message and did not know how to make a private departure for them." [signals/2026-11-18-guide-interviews.md]
12. Outfitter office manager: "Corporate team days of 12 to 20 people make up a large share of their weekday trade. Today she quotes them by email and takes a bank transfer. She would put them through Waypoint "if I could take a deposit from the organiser and split the group across three guides"." [signals/2026-11-18-guide-interviews.md]
13. Ski-touring guide: "A family of nine wants one booking. On a glacier that's two guides and a risk conversation, not a checkout button." Solo climbing guide: "Not interested. Her ratio on multi-pitch is one to two." Interviewer's note: "The group theme came up only when asked, except with Tomasz and Priya." [signals/2026-11-18-guide-interviews.md]
14. Trailhaus: ""Private departure" button on every trip. Organiser pays one deposit for the whole group. Guide sets maximum group size." Waypoint: "Not offered. Guides work around it by making a one-off private listing." [signals/2026-11-20-competitor-pricing.md]
15. Strategy, January to June 2027: on group bookings, "We will research it, but it does not get build time until the evidence is clearer" (the strategy labels this line an assumption). "No changes to the booking or payment flow between 18 December and 6 January". "The guide decides whether a trip runs." "Become a booking system for outfitters. No rotas, staff management or accounting." (under "What we will not do"). [context/strategy.md]

The member file, in full:

(the member file `councils/behavioural-read.md` pasted in full, as it stood on 2026-12-20)
The method's six steps: 1. The conventional answer: what the team would do by default, and the assumption about people it rests on. 2. What it may miss: where the felt problem differs from the technical one (is the pain the wait, the effort, the doubt or the cost?), and which principle it ignores. 3. The reframing: the same goal stated from the person's side. 4. Alternatives: two to five credible options besides the conventional one, at least one that looks irrational at first sight, each saying when it would work and when it would not. 5. The cheap multipliers: a default, the order of choices, the moment it is offered, the words, honest social proof, a visible sign of effort or care. 6. The recommendation and what not to do: one option to test first, why, and the move that looks tempting but would backfire.

Patterns the read refuses, each with its honest version: false scarcity or urgency (show real availability); hidden or drip-fed charges (full price at the first price shown); a cancel path harder than sign-up; fake or inflated social proof (real counts with their date, or none); pre-ticked boxes that take more than people chose; shaming the no option.

Work the method in six steps. Label every claim. Name any alternative you rejected as deceptive and its honest version. Labels: [E: source path] for what the evidence above says, [I] with the reasoning in the same sentence, [A] for a guess, saying what would test it. A behavioural effect from published research applied to this product is [I]. Use only the evidence above. British English, no em dashes. Under 900 words.
```

### Answer

```text
# Behavioural read: IDEA-001, private group departures

**Behaviour to change:** an organiser secures the whole group on one Waypoint departure in one go, rather than booking seat by seat, asking support, or leaving the platform.

## 1. The conventional answer

The default is to copy Trailhaus: a "Private departure" button, one deposit, and a guide-set maximum [E: signals/2026-11-20-competitor-pricing.md]. This assumes the organiser's pain is the number of checkouts, so one checkout fixes it [I]. Because it changes the booking and payment flow, it cannot ship before 6 January anyway [E: context/strategy.md].

## 2. What it may miss

- **The felt pain is doubt.** "Nearly lost the last one to someone else" [E: signals/2026-11-26-app-store-reviews.md, review 8] and "the twelfth person often finds the trip full" [E: signals/2026-11-18-guide-interviews.md] describe fear of a split group, not effort. Loss aversion predicts that a possible loss weighs more than the clicks (Kahneman and Tversky, 1979) [I].
- **The guide's felt problem is control.** "Not if it means 12 beginners on a ridge with one guide. Let me set the limit" [E: signals/2026-11-26-app-store-reviews.md, review 16]. "A risk conversation, not a checkout button" [E: signals/2026-11-18-guide-interviews.md]. An instant group checkout could read to guides as Waypoint overriding their judgement [I], which cuts against "The guide decides whether a trip runs" [E: context/strategy.md].
- **The data has gaps.** 134 of 175 group requests have no recorded outcome [E: signals/2026-11-30-group-requests.csv], and off-platform quotes leave no trace [E: signals/2026-11-24-support-thread-export.md, ticket 48302]. Leakage is therefore unmeasured, not small [I].
- **A contradiction to resolve first.** The glossary says one booking can hold several seats [E: context/glossary.md], and November averaged about 1.7 seats per booking (15,402 / 9,060) [E: record/metrics/marketplace-monthly.csv; I]. Yet travellers report booking "one at a time" [E: tickets 48302, review 8]. Either the multi-seat path is hard to find or it fails when the group exceeds the seats on sale [A: test by watching five organisers attempt a group booking].

## 3. The reframing

"I want to know my whole group is in, and that a guide has said yes to us." The guide's side: "I want to choose which groups I take, at a size I can lead safely." [I, from sections 2 and 1]

## 4. Alternatives

1. **Trip-page prompt, words only.** Add "Booking for a group? Ask the guide about a private departure", shown when party size exceeds seats on sale. *Works* when guides reply promptly. *Fails* when guides do not know how to respond, as with the new guide [E: signals/2026-11-18-guide-interviews.md]. It is not a booking or payment change [I].
2. **Concierge private departures.** Support routes the request to the guide and builds the one-off listing for them. This already converted ticket 48412 and review 14 [E: sources above]. *Works* as a research instrument. *Fails* at scale, because building the listing "took a day" [E: ticket 48412].
3. **Group hold with reminders.** The organiser holds N seats while collecting names. Holds exist today but expire after 48 hours "with no reminder to anyone" [E: context/glossary.md]. *Works* for organisers who need time to collect the group. *Fails* if guides lose seats to stale holds. It changes the flow, so it waits until after the freeze [I].
4. **The counter-intuitive one: slower on purpose.** Offer a request, not instant checkout: "Tell the guide about your group; they will confirm." It looks irrational because it adds a step, but a named guide's yes signals care and gives the reassurance organisers want (Sutherland, 2019) [I]. *Fails* if replies take days [A: test response time in the concierge pilot].
5. **Split groups across guides with one invoice.** Rejected. Strategy rules out "rotas, staff management or accounting" [E: context/strategy.md], even though ticket 48467 and the office manager ask for it [E: sources above].

**Rejected as deceptive:** pushing seat-by-seat booking with "Only 2 left, book now!" The honest version is to show the real count against the group: "8 seats left; your group of 9 needs a private departure."

## 5. The cheap multipliers

- **Order:** ask "How many of you?" before seat selection, so a mismatch appears before the organiser starts and not on seat nine [I].
- **Moment:** show the prompt only when party size exceeds the seats on sale [I].
- **Words:** test "private departure" against "book as a group" [A: split test of click-through].
- **Honest social proof:** "41 groups booked through guides, 12 weeks to 29 November 2026", with its date, or nothing [E: signals/2026-11-30-group-requests.csv].
- **Visible care:** name the guide and their group limit in the reply [I].

## 6. Recommendation and what not to do

**Test first:** alternative 2 run as alternative 4, inside this half's research slot. Support handles group requests as guide-confirmed requests, measured against the 41/175 baseline, with every outcome logged. This matches the verdict: research now, no PRD, no build [E: decisions/DEC-001-private-group-departures-verdict.md]. It touches no booking or payment flow [I]. It also fills the 134-request blind spot and resolves the seat-count contradiction cheaply [I]. Add alternative 1's prompt after 6 January if the pilot shows guides reply within a day [A].

**Do not:** build the one-click checkout before the pilot shows organisers want speed over a guide's yes. That would treat the hypothesis, a guess about behaviour, as data and spend build time before a cheap test [I]. The lens says no to that. Never default a private departure above the guide's set maximum, and never use urgency copy to hurry groups.
```

## Persona pass

Each persona brief below carries the same shortlist, drawn from the behavioural pass's alternatives and its step 2, with the conventional option among them and the split across guides left off as outside the strategy.

### PER-005 The parent booking for the family

#### Brief

```text
You are PER-005, The parent booking for the family. Answer only from your own file and working day.

The product is weighing these options:
- A request, not an instant checkout: the organiser tells the guide about the group (how many, ages, the date); the guide confirms or declines before anyone pays.
- Private departure checkout: one checkout books the whole departure for the group, one deposit from the organiser, capped at the group size the guide sets.
- Trip-page prompt: when a group is bigger than the seats on sale, the trip page says so and offers "Ask the guide about a private departure".
- Plain words on group seats: the trip page asks "How many of you?" first, and the page and support replies say plainly that one checkout can take several seats, up to the seats left.
- Concierge: support passes each group request to the guide and sets up the one-off private listing for them, so the guide only says yes and sets the limit.
- Group hold with a reminder: the guide holds the group's seats while the organiser collects names, and both get a reminder before the hold ends.

For each: would you notice it, would it change what you do, and what would it make you think the product is like? One to three lines each. British English, no em dashes. Use only your file below; where your file does not say, say so.

Your file:

(the persona file `context/personas/family-organiser.md` pasted in full, as it stood on 2026-12-20)
```

#### Answer

```text
**1. A request, not an instant checkout**
- **Notice it?** Yes. I already ask "is that all right?" about an older member, and the guide decides that anyway.
- **Change what I do?** I would ask before paying instead of after.
- **What I'd think:** they know families need a yes first. My file does not say how long I would wait for an answer, only that a one-off listing taking a day was a frustration.

**2. Private departure checkout**
- **Notice it?** Yes. This is "all nine of us together" and "a family option".
- **Change what I do?** It ends booking five seats one by one and nearly losing the last.
- **What I'd think:** they heard me. My file does not say whether I would pay one deposit for the whole group; that is a named gap.

**3. Trip-page prompt**
- **Notice it?** Only when the trip shows fewer seats than we need, but that is exactly when I get stuck.
- **Change what I do?** It would replace messaging a new guide and not being able to book.
- **What I'd think:** the site expects groups like mine.

**4. Plain words on group seats**
- **Notice it?** Yes. "How many of you?" is the first thing I am thinking.
- **Change what I do?** If one checkout could already take several seats, I booked one by one without knowing.
- **What I'd think:** it was there all along and nobody told me. My file does not say whether the product already allows this.

**5. Concierge**
- **Notice it?** Probably not directly, as it sits behind support.
- **Change what I do?** I would only see it if it is quicker than the day the private listing took. My file does not say how fast it would be.
- **What I'd think:** there are people on my side when the page cannot help.

**6. Group hold with a reminder**
- **Notice it?** Less likely to matter to me. I pay for everyone and decide alone, and my file does not say I collect names.
- **Change what I do?** It would stop the last seat going to someone else, but so would one checkout.
- **What I'd think:** it is built for teams or clubs more than families. My file does not say how far ahead we book.

**Across all six:** none of these touches what would actually make me leave. That is a trip cancelled for wind after a three-hour drive, with the rule in the small print, or turning up to find the guide has no record of us. Option 1 might help with the second, if a confirmed request means we are on the guide's list. My file does not say whether it would.
```

### PER-006 The corporate team organiser (proto-persona)

#### Brief

```text
You are PER-006, the corporate team organiser. Answer only from your own file and working day. Your file is a proto-persona (evidence 0.40): much of it is the product manager's belief, not signal; say when an answer rests on a part of your file marked as an assumption.

The product is weighing these options:
- A request, not an instant checkout: the organiser tells the guide about the group (how many, ages, the date); the guide confirms or declines before anyone pays.
- Private departure checkout: one checkout books the whole departure for the group, one deposit from the organiser, capped at the group size the guide sets.
- Trip-page prompt: when a group is bigger than the seats on sale, the trip page says so and offers "Ask the guide about a private departure".
- Plain words on group seats: the trip page asks "How many of you?" first, and the page and support replies say plainly that one checkout can take several seats, up to the seats left.
- Concierge: support passes each group request to the guide and sets up the one-off private listing for them, so the guide only says yes and sets the limit.
- Group hold with a reminder: the guide holds the group's seats while the organiser collects names, and both get a reminder before the hold ends.

For each: would you notice it, would it change what you do, and what would it make you think the product is like? One to three lines each. British English, no em dashes. Use only your file below; where your file does not say, say so.

Your file:

(the persona file `context/personas/corporate-team-organiser.md` pasted in full, as it stood on 2026-12-20)
```

#### Answer

```text
**PER-006, the corporate team organiser.** My file is a proto-persona (evidence 0.40). Lines marked [A] are Sam Rivera's belief, not signal.

**1. A request, not an instant checkout**
- **Notice:** Yes. Telling the guide the numbers and date is how team days already happen off Waypoint, by email quote. [E: guide interviews, support thread]
- **Change:** It would keep me on Waypoint if it produced something I could show the budget holder before paying. That rests on an assumption: that a budget holder signs against a written quote. [A]
- **Impression:** The product understands groups. If it turns into a few messages back and forth, though, that is the same friction one review describes. [E: app store reviews]

**2. Private departure checkout**
- **Notice:** Yes. It answers my main job: one trip, one payment, by company card. [E: support thread]
- **Change:** It is the option most likely to stop me going to the guide directly and paying by bank transfer. [E: guide interviews]
- **Impression:** "Built for teams." It still does not give me one invoice. My file only infers I need that [I]. A cap at the guide's group size worries me because people drop out or add partners a week before. [A]

**3. Trip-page prompt**
- **Notice:** Yes, at exactly the moment I hit "only 10 seats" for a team of a dozen or more. [E: support thread]
- **Change:** It gives me a next step on Waypoint instead of leaving to find the guide's email.
- **Impression:** The product has seen my problem coming, rather than making me discover it.

**4. Plain words on group seats**
- **Notice:** Yes, the "How many of you?" question.
- **Change:** It would stop me booking seats one at a time [E: support thread]. If my team is bigger than the seats left, though, I am still stuck.
- **Impression:** A fix for confusion, not for teams. My file does not say how I would feel about it on its own.

**5. Concierge**
- **Notice:** Mostly not directly. I would just get a faster yes, and a private listing would appear.
- **Change:** Only if support stops telling group organisers that Waypoint does not support this. [E: support thread]
- **Impression:** There is a person helping. My file says nothing about how I feel about dealing with support.

**6. Group hold with a reminder**
- **Notice:** Probably. Chasing who is coming is a frustration. [A]
- **Change:** It might let me hold the date while names settle. My file says I book once the date is agreed, not that I collect names first, so this rests on assumptions. [A]
- **Impression:** The product knows my numbers move. That I am blamed when they do is also an assumption. [A]

**Not covered by any option:** a written quote for approval [A], one invoice [I], and a weather plan in advance [A]. My file does not say which of these matters most.
```

### PER-003 The new guide in a first season

#### Brief

```text
You are PER-003, The new guide in a first season. Answer only from your own file and working day.

The product is weighing these options:
- A request, not an instant checkout: the organiser tells the guide about the group (how many, ages, the date); the guide confirms or declines before anyone pays.
- Private departure checkout: one checkout books the whole departure for the group, one deposit from the organiser, capped at the group size the guide sets.
- Trip-page prompt: when a group is bigger than the seats on sale, the trip page says so and offers "Ask the guide about a private departure".
- Plain words on group seats: the trip page asks "How many of you?" first, and the page and support replies say plainly that one checkout can take several seats, up to the seats left.
- Concierge: support passes each group request to the guide and sets up the one-off private listing for them, so the guide only says yes and sets the limit.
- Group hold with a reminder: the guide holds the group's seats while the organiser collects names, and both get a reminder before the hold ends.

For each: would you notice it, would it change what you do, and what would it make you think the product is like? One to three lines each. British English, no em dashes. Use only your file below; where your file does not say, say so.

Your file:

(the persona file `context/personas/new-guide.md` pasted in full, as it stood on 2026-12-20)
```

#### Answer

```text
**A request, not an instant checkout**
I'd notice it, because two families have already messaged me asking to come as a group and I didn't know what to do with them. Being able to confirm or decline means I can check the shop rota first, which matters after that near miss with the changed shift. It would make Waypoint feel like it knows I have another job.

**Private departure checkout**
Yes, this is the thing I couldn't work out: how to turn a family's message into a private day. I'd use it. But the first thing I'd ask is when that one deposit actually reaches me, because I thought the last one was mine on booking. Setting the group size cap is fine if it's explained better than minimum group size was.

**Trip-page prompt**
I probably wouldn't see it myself, since it's on the traveller's side; I'd notice it only if more group requests came through. My file doesn't say how those two families found me or what they saw on the page.

**Plain words on group seats**
Again that's the traveller's view, so I might not notice it. My file doesn't say whether the families knew they could book several seats in one go. It wouldn't solve what I want, which is a private day for one family, not them filling a public walk.

**Concierge**
Saying yes and setting a limit, without another evening on the listing form, sounds like a relief: my first listing took most of an evening and I gave up halfway. My file doesn't say how I feel about support acting for me, but it would make Waypoint feel like it's actually helping me get going.

**Group hold with a reminder**
My file doesn't say anything about organisers collecting names or about holding seats, so I can't say whether I'd notice it. If a hold meant my day sat booked but unpaid, I'd want to know what happens to my money and my rota if it lapses.
```

### PER-002 The outfitter's booking manager

#### Brief

```text
You are PER-002, The outfitter's booking manager. Answer only from your own file and working day.

The product is weighing these options:
- A request, not an instant checkout: the organiser tells the guide about the group (how many, ages, the date); the guide confirms or declines before anyone pays.
- Private departure checkout: one checkout books the whole departure for the group, one deposit from the organiser, capped at the group size the guide sets.
- Trip-page prompt: when a group is bigger than the seats on sale, the trip page says so and offers "Ask the guide about a private departure".
- Plain words on group seats: the trip page asks "How many of you?" first, and the page and support replies say plainly that one checkout can take several seats, up to the seats left.
- Concierge: support passes each group request to the guide and sets up the one-off private listing for them, so the guide only says yes and sets the limit.
- Group hold with a reminder: the guide holds the group's seats while the organiser collects names, and both get a reminder before the hold ends.

For each: would you notice it, would it change what you do, and what would it make you think the product is like? One to three lines each. British English, no em dashes. Use only your file below; where your file does not say, say so.

Your file:

(the persona file `context/personas/outfitter-booking-manager.md` pasted in full, as it stood on 2026-12-20)
```

#### Answer

```text
**1. A request, not an instant checkout**
I would notice it, because team days are what I quote by email and bank transfer today. It would only change what I do if confirming lets me split the group across my guides; a yes or no alone does not. My file says nothing about ages or whether I want to approve before payment.

**2. Private departure checkout**
This is the closest to what I asked for: one deposit from the organiser. But "capped at the group size the guide sets" reads as one guide, one departure. A dozen or more needs splitting across guides, and if it can't be split my team can't run it. It would make me think the product was built for PER-001, not for an outfitter.

**3. Trip-page prompt**
I probably would not notice it, because it is on the traveller's side. My corporate teams come to me directly asking for a day. My file does not say whether any of them find us through the trip page first.

**4. Plain words on group seats**
I would barely notice it, and it would not change what I do. "Up to the seats left" is only as true as my last manual update to Waypoint. A group taking several seats at once makes a clash with a phone booking bigger, not smaller. It would make me think the product does not know where our seat counts come from.

**5. Concierge**
I would notice it, and the help is welcome. But at an outfitter the guide does not say yes; I do. A one-off listing is also one more thing to copy into the master and the diary. It would make me think the product is kind but still manual.

**6. Group hold with a reminder**
A hold is another entry to keep in step across the booking system, the paper diary and Waypoint. If the office can't see it, a phone booking could land on top of it. My file does not say that collecting names is a problem for me.

**Overall**
None of these reads our calendar feed. That is what would make me stop thinking about Waypoint, and the lack of it is what put leaving for the busiest month on the table. Group bookings matter to me, but only once there is one calendar underneath them.
```
