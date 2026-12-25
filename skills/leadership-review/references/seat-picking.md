# Picking the seats

Which leadership seats sit on a review, what each needs from the workspace to answer, and the brief each one gets. The seat files are in `councils/seats/` (`../../../councils/seats/` from this file). Read the workspace's own `councils/seats/` first: a file there overrides the factory's file of the same name.

## The core five

These sit on every review, because every investment call asks whether the problem is real, whether it serves the strategy, what it costs, whether it can be built and whether customers will use it.

| Seat | File | Its ground |
|---|---|---|
| Product | [product.md](../../../councils/seats/product.md) | The problem, the persona, coherence, the measure |
| Chief executive | [chief-executive.md](../../../councils/seats/chief-executive.md) | The strategy, focus, what is turned down |
| Finance | [finance.md](../../../councils/seats/finance.md) | Cost, return, payback, money in the flows |
| Engineering | [engineering.md](../../../councils/seats/engineering.md) | Size, unknowns, dependencies, what it makes harder |
| Customer success and support | [customer-success-and-support.md](../../../councils/seats/customer-success-and-support.md) | Set-up, adoption, the queue |

## Conditional seats

Seat one only when the subject touches its ground. Read the subject and work down the table; quote the line that triggers each seat in the roster's "Why seated" column.

| Seat | Sits when the subject touches | File |
|---|---|---|
| Sales | Price, packaging, contract terms, a deal in flight, a promise made to a customer | [sales.md](../../../councils/seats/sales.md) |
| Legal and risk | Rules, contracts, regions, claims made to customers, money, health or safety | [legal-and-risk.md](../../../councils/seats/legal-and-risk.md) |
| Security and privacy | Personal data, data read from another system, permissions, who acts for whom | [security-and-privacy.md](../../../councils/seats/security-and-privacy.md) |
| Data | Metrics, tracking, an experiment, a claim that rests on a number | [data.md](../../../councils/seats/data.md) |
| Operations | Service delivered in the real world, a rota or process change, on-call, physical safety | [operations.md](../../../councils/seats/operations.md) |

Seat no more than eight. If more qualify, cut the seat whose ground another seated seat already covers for this subject, and say so under Left out.

In the Waypoint example, a review of PRD-002 seats the core five, plus security and privacy and legal and risk, because the feature reads a guide's own calendar and the PRD leaves what data protection law asks to an outside adviser. Data sits too, because the headline rests on small numbers: about 21 double-bookings in six weeks at the old rate. That is eight seats, the most allowed. Sales is left out, because the PRD changes no price or term.

## Context each seat needs

A seat argues from what the workspace holds. Before briefing, check each seat has its minimum. A seat without it still sits, marked **context thin** in the roster and beside each of its findings, and its findings default to `[A]` unless it cites a source.

| Seat | Minimum it needs | Where it usually lives |
|---|---|---|
| Product | The problem with a source, the persona, a success metric | the idea, the PRD, `context/personas/` |
| Chief executive | The strategy's goals and "will not do" lines | `context/strategy.md` |
| Finance | Any cost, price or revenue figure with a source | `record/metrics/`, the PRD, signals |
| Engineering | A size or an estimate, or the dependencies named | the PRD, `models/`, decisions |
| Customer success and support | Support or churn signal on the problem | `signals/` |
| Sales | Lost-deal or buyer signal, or a buyer persona with `Pays`, `Signs` and `Can say no` lines | `signals/`, `context/personas/` |
| Legal and risk | The regions served and the flows that touch money, data or safety | the PRD, the vertical `risks.md` |
| Security and privacy | The data fields and the roles in the flows | the PRD's rules and who may change what |
| Data | A baseline with a source, or the event that would give one | `record/metrics/`, the PRD's goals |
| Operations | Who acts in the real world after the product does | the PRD, `context/glossary.md` |

Two or more core seats context thin: cap the review's confidence at low and say the workspace cannot yet support a leadership call, naming what to gather.

## The brief

Give each seat this and nothing more.

```
You sit on a leadership review as the <seat> seat. Answer only from your seat's ground, using the file below.

Question: <one sentence>
Subject: <path>, with a two-line summary
Evidence, each in its source's own words:
  1. "<the words, copied exactly>" [<source path>]
  2. ...
Earlier decisions this touches: <ids, each with its status and its decision line word for word>

Your seat file:
<the file, in full>

Answer in this shape:
Judgement: pass | pass with changes | fail
In one line: <your call, in your seat's terms>
Findings: each labelled [E: source], [I] or [A]
Required changes: each with the section it touches and why
Confidence: low, medium or high, and what would move it
Evidence type: mostly evidence | mostly inference | mostly assumption
What would make you say no: <one line>
```

Quote sources word for word, so a seat cannot pass back a paraphrase as if a file said it. Summarise only in the subject line.

## When seats cannot run apart

Run order of preference: a sub-agent per seat; a headless call per seat with no tools; one pass after another in one context. In the last case, each pass is told to set aside every earlier answer, no answer is revised after another is read, and the review says, in these words, "The seats did not run independently", with the reason. A reader weighs agreement between seats that read each other as weaker evidence than agreement between seats that did not.
