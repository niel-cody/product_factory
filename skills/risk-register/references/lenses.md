# The lenses

Five lenses read the subject's flows, each only the flows it is assigned. If a lens has a leadership seat file in `councils/seats/`, that file's questions, and what would make it say no, replace the fallback questions below.

Industry rules come from the vertical starter's `risks.md` when the workspace names one: each lens reads the entries for its kind (money, data, regulation, safety) and asks whether any applies to a flow. Without a starter, the lens reads the strategy's constraints and the signals.

## Which lens reads which flow

| Lens | Reads a flow when | Seat in `councils/seats/`, if present |
|---|---|---|
| Money | Money moves, is held, is promised or could be charged, refunded or paid out wrongly | finance |
| Security and privacy | Personal data is stored, copied, shown or leaves; a permission or a login changes | security and privacy |
| Legal and risk | A law, a licence, a contract, a published policy or a region's rule applies | legal and risk |
| Safety | A person could be hurt, or a check that keeps them safe could be skipped | none; always the questions below |
| Operations | A promise is made to a customer, a manual step is added, or support must act | operations; customer success and support |

A flow can have more than one lens. A lens with no flow assigned does not run. Lenses that did not run or found nothing share one line in the register header.

## Fallback questions

### Money

- Where does money move, who holds it in between, and what rule says when it may move on?
- What happens to money already taken when the thing it paid for changes or fails?
- Can anyone be charged twice, refunded twice, or paid before the rule allows?
- What would a customer see on their statement that they would not expect?

Says no when money could be held, taken or paid out against a rule the business is bound by.

### Security and privacy

- What personal data does this store, copy or send, and is it more than the feature needs?
- Who can see it, and can that change without the data's owner knowing?
- Where can it leave the product (an export, a message, a log, another party)?
- What do the sender's name, number or subject line give away to someone else who sees the message?
- How is it deleted, and does every copy go?

Says no when personal data could reach someone who should not have it, or cannot be deleted when it must be.

### Legal and risk

- Which law, licence, contract or published policy does this flow touch, and in which regions?
- Does the subject promise anything the terms do not allow, or allow anything the terms forbid?
- Who in the business has said this is allowed, and where is that written?

Says no when a flow would breach a rule the business is bound by, or when nobody can point to where it was cleared.

### Safety

- Where could a person be hurt if this goes wrong, and who is that person?
- Who could miss care, help or a warning they needed because of this, and who would notice?
- Which safety check does the flow rely on, and can the flow skip or outrun it?
- Who decides on the day whether it is safe, and does the change take that call away from them?

Says no when a change could put a person in danger without a check that catches it first.

### Operations

- What does this promise a customer, and what happens when the promise is missed?
- What manual step does it add, who does it, and what happens at ten times the volume?
- What will support be asked, and do they have the answer?

Says no when a promise has no owner, or support learns about the change from a customer.

## The brief for a lens sub-agent

Give each lens exactly this, and nothing from another lens:

```
You are the <lens> lens on a risk register for <subject id> at <status>, updated <date>.
Your flows: <list, each with its section>.
Your questions: <the seat file's path, or the fallback questions in lenses.md>.
Industry rules: <the vertical starter's risks.md entries for your kind, or "none named">.
Scales and the swap test: skills/risk-register/references/scales.md.
Return each risk as one row: what could happen, in one sentence naming the flow and section;
likelihood and impact, each with its evidence or "judgement"; the control today, cited, or
"no control" with a proposed one and its cost. Worst first.
Return "nothing on these flows" with the reason if you find none.
Do not open any file outside the workspace and this skill's folder.
```

The lens returns go to `lens-returns.md` in the run folder, one section per lens. The flows and the cut risks go in the same file, not in the register.
