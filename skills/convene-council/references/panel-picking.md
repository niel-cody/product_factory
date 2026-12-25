# Picking who sits

How the chair builds the roster for one decision, and the brief each member receives. The rules behind it are in [chair.md](../../../councils/chair.md).

## Where members come from

| Kind | Where | What to read |
|---|---|---|
| User panel | `context/personas/`, the panel listed in its `README.md` | Grid position, goals, frustrations, measures, `evidence`, `last_validated` |
| Buyer and blocker seats | `context/personas/` | Who pays, who signs, who can say no. A persona file with `Pays`, `Signs` and `Can say no` lines is a full seat brief |
| Anti-persona | `context/personas/` | Who the product is deliberately not for |
| Design lenses | `councils/lenses/*.md` | Protects, challenge questions, says no when |
| Leadership seats | `councils/seats/*.md` | The same headings |
| Behavioural read | `councils/behavioural-read.md` | The same headings |

Look in the workspace's own `councils/` folder first, then the factory's (`../../../councils/` from this file). A workspace file overrides the factory file of the same name.

Test personas (the rushed expert, the keyboard-only user and the rest) do not sit on decisions. They exist for testing a build, not for judging whether to make one.

## Which members a decision needs

Seat a member when the decision touches what it protects. Read the subject, then work down this table.

| The decision touches | Seat |
|---|---|
| What a user does, sees, pays or gets | The personas whose grid cell it touches. On a two-sided product, at least one from each side |
| A screen, flow, prototype or screenshot | Three lenses that fit the subject, and up to two more for context. Accessibility sits on any flow the public uses |
| Price, revenue, cost, or a commitment of build time | The chief executive, finance and product seats, and the buyer seat |
| Personal data, health, money moving, safety or regulation (check the vertical starter's `risks.md`, if one exists) | Legal and risk, and security and privacy. These hold hard floors |
| How it is built: a platform change, an integration, the data model | Engineering, data and operations seats |
| How it is sold, set up or supported | Sales, and customer success and support seats |
| Perceived value, price framing, naming, adoption, habits, retention | The behavioural read. Leave it out of pure feasibility or compliance calls, where it adds noise |
| A risk of drifting toward the wrong customer | The anti-persona, sitting for one question only (its wording is in the brief below) |

## Size

- **Four to eight members.** Fewer than four rarely produces a real clash. More than eight produces repeated answers that bury the clash table; cut members whose stake another member already covers. Still over eight? Keep the seats with a hard floor, one persona from each side and the seat that pays; then cut data, then sales, then the behavioural read, and name each seat cut in the roster.
- **Two members with different stakes is the floor.** Below it, do not convene: name what is missing and offer `build-personas`.

## Marks on the roster

| Mark | When | Effect |
|---|---|---|
| Proto-persona | `evidence` under 0.6. If the field is missing, recount the claim labels; a persona with no labels is a proto-persona | Written in the roster and beside every finding it gives. Its view counts as an assumption: it can raise a clash, not settle one |
| Stale | `last_validated` more than 90 days ago | Noted in the roster. It still sits |
| Brief incomplete | A lens or seat file missing one of the five headings in chair.md. A persona seated as buyer or blocker whose file has `Pays`, `Signs` and `Can say no` lines is complete | Noted in the roster. It still sits |
| Not in the room | A member type the decision needs with no file, or a grid cell it touches with no persona | Listed under the roster, and fed into the confidence cap |

## The roster table

| Member | Kind | File | Mark | Why seated |
|---|---|---|---|---|
| (id and name) | persona, lens, seat or behavioural read | a link to the file | proto-persona, stale, or blank | the stake, in one line |

Under it: **Left out**, one line each with the reason, and **Not in the room**, one line each with what it would have added.

Read each persona's `evidence` share and `last_validated` date to set its marks, then leave the figures in the file. A decision that copies them goes wrong as soon as the file is revalidated, and the grader fails the mismatch (RUN-2026-12-09-1). Any roster line that says something is true, such as why a member was left out or that no member is stale, is a claim and carries `[E: path]`, `[I]` or `[A]`.

## The member brief, round 1

Give each member this and nothing more.

```
You sit on a council as <member>. Answer only as this member, from the file below.

Decision: <one sentence>
Options: <A>, <B>, ...
Subject: <path>, with a short summary
Evidence, each in its source's own words:
  1. "<the words, copied exactly>" [<source path>]
  2. ...

Your file:
<the member file, in full>

Answer in this shape:
Verdict: pass | pass with changes | fail
Option you back: <one of the options>
Why, in your own terms: <two to four lines>
Claims: each labelled [E: source], [I] or [A]
What would make you say no: <one line>
What would change your mind: <one line>
```

A persona answers in its own voice, from its own working day. A lens answers by its principle and names the part of the subject it is judging. A seat answers by its challenge questions.

The brief quotes each source word for word, so a member cannot pass a paraphrase back as if a file said it. Summarise only in the subject line.

**The anti-persona's question.** Add this line to its brief, with the product's name and the anti-persona's own name filled in: "Would this option make <product> more like the tool you want, and so pull it toward people like you, whom it has chosen not to serve? Answer yes, partly or no, and say what in the option does it." It answers that and nothing else.

## The member brief, round 2

Add this to the round 1 brief and the member's own round 1 answer:

```
Other members hold:
- <one side's position and reason, without names; "held by three members" where more than one holds it>
- <each further side, one line each, when the panel splits more than two ways>
Hold, shift or concede. Give one reason.
```

A member facing several others gets every side they clash with, once each, in one brief, never one brief per opponent.

## The member brief, round 3

Add the changed option or the new evidence, with its source, and ask the same question as round 2. Send it only to the members in the clash it might settle.
