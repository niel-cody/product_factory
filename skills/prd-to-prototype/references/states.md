# States and the plan

How to find every state a flow needs, and the shape of the plan shown before any screen is built.

## The state list

Walk every flow through every row. Skip a row only with a reason in the plan ("no loading state: nothing is fetched").

| State | What the screen shows | Ask of the PRD and stories |
|---|---|---|
| First use | Nothing set up yet: what the person sees before they have done anything | What does the screen offer, and what does it say the feature is for? |
| Empty | Set up, with nothing to show | Is "nothing" good news or a fault, and does the screen say which? |
| Loading or waiting | The system is working, or waiting on someone else | How long, and what can the person do meanwhile? |
| Normal | The common case, with realistic data | Which figures and names does a real day hold? |
| Partial | Some of it worked, or some of it is missing | Which part does the person act on, and how do they tell the parts apart? |
| Error | The system failed | What is the person told, and what stays as it was? |
| Refused | A rule or a permission turns the person away | The refusal words, from the PRD's who may change it table |
| Stale | The information may be out of date | How old is too old, and how does the screen show its age? |
| Success | The action worked | What changed, and where else does the change show? |
| Undo or remove | The person backs out | What comes back, and is anything lost? |
| Edges the rules create | Every boundary a rule names: a time at the edge, a limit, a role, someone who leaves | One state per edge that changes what the screen shows |

## After every action

Reviews find the same gaps in most prototypes: the action is drawn, and what follows it is not. For each button that changes something, ask:

1. **Does the screen say what it will do before it is pressed?** Above all when it spends money, puts something on sale, or cannot be undone. Learning it on the next screen is too late.
2. **What does the person see when they go back?** The list and the home screen show the wait, the new count and the new state, not the old ones.
3. **Where is the way back later?** An undo that lives only on the screen after the press is gone when the mistake is noticed.
4. **What if they do half of it?** Two items, one done: say what is done, what is left and what is still true.

And for anything that fails or changes by itself: does the screen the person looks at most say so, or only a settings page?

## Where states come from

- **Each rule.** Ask what changes on a screen when the rule applies. A rule that changes nothing visible needs no state; say so in the plan.
- **Each row of the who may change it table.** Every refusal is a refused state, with its words quoted from the table.
- **Each story criterion that names what someone sees.** It is a state, or a check on a state already planned. Cite it beside the state.
- **Each decision the PRD or a story builds to.** It may add or change a state.

A state the PRD implies but does not describe becomes a question with a recommended answer. The screen shows the recommended answer inside the drafted marker, and its note names the question, so a reviewer sees a proposal, not a rule. Never write a new rule into a screen: the PRD's owner decides rules.

## Reading the work

- The PRD wins over a story. Build to the PRD and note the conflict with both lines cited.
- A story that cites a decision later than the PRD records is built to that decision, and the note says so.
- A rule the stories split across several stories is still one rule: plan its states once and cite every story.

## The plan

Show it before building. Flows go in the order a user meets them, grouped by who uses them, with each actor's first contact first.

| # | Flow (actor) | State | Shows | Words | Question |
|---|---|---|---|---|---|
| 1.1 | Connect a calendar (solo guide) | first use | Rules 1 and 2 | drafted | Q-P1 |
| 1.3 | Connect a calendar (solo guide) | refused: link cannot be read | Rule 3 | drafted | |
| 2.4 | Decide on clashes (solo guide) | edge: a marked time has changed | Rule 24 | PRD for the button; the rest drafted | Q-P7 |
| 3.1 | Run the guide calendar (solo guide) | refused: reopen while busy | Rule 15 | PRD for the refusal | |
| 4.2 | Look after connected calendars (solo guide) | partial: one calendar cannot be read | Rules 17 and 18 | drafted | Q-P10 |

That excerpt is from the Waypoint example, PRD-002. Q-P10 reads: "How a guide replaces a broken link without putting closed departures back on sale. Recommended: tell them to connect the new link first, then remove the old one. No rule changes."

Under the table:

- **Conflicts:** each with the PRD line, the story line and which was built.
- **Questions:** each with the gap, the recommended answer, and the screens that assume it.
- **Not shown:** any criterion no screen can show (a stored count, a rule about what is kept), with the reason, so the trade-off is visible.
- **Size:** the number of screens. One release fits in 24; a state that differs from another by one word shares its screen, and the note says so. Past 24, offer to build in parts by actor, each part complete; the front file lists the parts not yet built, and confidence stays below high until they are.

## A plan a reviewer can trust

- Every flow reaches an end state: success, a refusal with a way forward, or a clear stop.
- Every actor the PRD names appears in at least one flow, or the plan says why not.
- Every refusal row in the PRD has a state.
- No state exists only because it looked good: each cites what it shows.
