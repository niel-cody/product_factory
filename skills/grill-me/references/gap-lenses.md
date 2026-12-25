# The gap lenses

The second pass in PRD mode. Pass one checks that the plan is coherent. Pass two puts each rule through the questions a tester would raise later. A missing decision found here costs one question; found in testing it costs a comment on a story, and found in production it costs a bug.

`story-to-tests` puts the same five questions to every acceptance criterion and uses the same names, so a tester can see at a glance what the grill has already settled.

## What it covers

- Every rule of this release, and every row of the who may change it table. Behaviour that waits for a later release is parked, not walked.
- Every rule the person adds or changes outside a session, before the next handover, because a rule nobody walked is the same gap whoever wrote it.
- It starts once pass one has settled, and runs twice at most: once over the rules, once over those the first pass added. If the second pass still adds rules, the release is too big: apply the stopping rule in the skill.

## The five lenses

For each rule, go through the lenses top to bottom. The examples use Waypoint's guide calendar sync.

| Lens | The question for the rule | Waypoint example |
|---|---|---|
| **Refusals** | What gets blocked, and what stays untouched when it does? Think of limits, permissions, and two settings that disagree | A traveller picks a date the guide's calendar shows as busy. Is the date hidden, or shown and then turned down, and what message does the traveller see? |
| **Edges** | Nothing, empty, one, exactly the limit, one past it, very large, fractions | A busy event ending on the very minute a trip begins. A trip that crosses midnight. A guide who has not connected a calendar |
| **Who and where** | Every role, every place, a person allowed in one place but not another, every channel and what happens when someone answers on it (rings the number, replies to the email). Begin with the who may change it table: a role with no row, or a row with no refusal, is the question | May the operations lead disconnect a guide's calendar? What does a second guide on the same trip see? |
| **States and timing** | Archived or deleted, already under way, two people acting together, something changing between two steps, a failure part way through | The guide's calendar turns busy while a traveller is paying. The calendar connection expires. The guide removes the event after the date was blocked |
| **Knock-on effects** | The effect on money, stock and other records, and on anything that leaves the product: a receipt, a message, a report, a payout | A date gets blocked after the booking is paid. Does the booking stand, and who refunds whom? |

## Asking

- **Read before asking.** Go through the PRD, its decisions, its research, any domain model in `models/` and the designs in `designs/PRD-n/`. Where a source already settles a lens, skip the question.
- **Answered elsewhere means edit the PRD.** If a research note, a design annotation or a sibling PRD's decision settles a lens, copy the answer into the PRD with a link back. Stories are written from the PRD alone, so an answer that lives only elsewhere is still a gap.
- **Drop lenses quietly.** When a lens clearly does not fit (edges on a wording rule, who and where on a sum everyone sees alike), move on without mentioning it. Do not list skipped lenses.
- **Use the engine's one-question rule.** Open with the rule and the lens, as in `Rules 3 · States and timing:`. Then the options, your recommendation and its trade-off. Lens questions are narrow, so keep them brief.
- **One question can settle many rules.** If a single lens hits several rules (an expired calendar connection affects every blocking rule), ask it once and list each rule the answer covers.
- **Worst consequences first.** Money, safety and personal data come first, then what customers see, then what staff see. If the person wants to stop, defer the rest to an owner; never drop them.

## Logging answers

- **Treat every answer as a decision** and log it the same way as other grill answers: a new line in the PRD's Decisions section on the next free number.
- **In the grill record**, lead with the lens: `States and timing, Rules 3: a booking already paid stays booked and the guide is alerted (PRD-002 D6).`
- **In the PRD**, the answer becomes a rule of its own, or corrects one, in 60 words or fewer. Never add a clause to a rule to hold a second case. A change log line records the edit. A new refusal or limit that a screen has to show also goes to `prd-to-prototype`, so the design keeps up.
- **A deferred lens question** goes into the PRD's open questions register with its owner, date, what it blocks, and the rule and lens it belongs to. A tester who meets it later then reads it as known and open rather than a fresh gap.

## Done when

Every rule of the release has been through the lenses, and every lens that fits is answered, settled from a source, or deferred to an owner with a date.
