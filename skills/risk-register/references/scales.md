# The scales and the swap test

Every risk is rated on the same two scales, so two registers can be read side by side. The examples are invented.

## Likelihood

| Rating | Means |
|---|---|
| High | It has already happened on this flow, or nothing in the normal path stops it |
| Medium | Something unusual but believable has to happen first: a retry, a phone offline, two actions at once |
| Low | It needs several conditions together, or someone acting on purpose against a control |

## Impact

| Rating | Means |
|---|---|
| High | Someone loses money, or money is held when it should not be; personal data reaches the wrong person; a rule is breached; someone is hurt; a customer cannot trade |
| Medium | Numbers wrong until someone fixes them; a manual workaround at scale; a promise missed |
| Low | An inconvenience with a clear workaround |

Rate the worst plausible case on this flow, not the worst imaginable one, and not the average.

## Source label

One per row: `[E: path]` when a signal, rule or decision shows the risk, `[I]` when it is reasoned from the subject, `[A]` when nothing backs it. An `[A]` on a high-impact risk gets an early date.

## Controls

- **Exists today** cites the rule, decision or process that stops or catches it. A control in someone's head, or in a PRD rule not yet built, does not exist today: write "planned" and cite the rule.
- **No control** comes with the cheapest one you would propose and what it costs: build time, a manual step, a slower flow.
- **Accepted risk** is one the owner chose to leave, with who and when. The skill never accepts a high-impact risk; a person does.

## The swap test

Put any other PRD in place of this one. If the risk reads just as true there, drop it.

| Risk as first written | Result |
|---|---|
| Personal data could be exposed in a breach | Cut: true of any PRD |
| Payments could fail | Cut: true of any PRD |
| A checkout under way when a calendar read closes the departure still completes, so a traveller pays for a time the guide sold elsewhere | Kept: names this flow |

If a cut risk hides a real flow, rewrite it against that flow and test it again.

## Order and confidence

High impact with no control first, then by impact, then by likelihood. The register's confidence is one band with what would change it, and no higher than the shakiest high-impact rating it rests on.
