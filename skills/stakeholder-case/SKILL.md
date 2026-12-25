---
name: stakeholder-case
description: >-
  Works out the real people a decision touches: what each wants, was told and stands to lose, then drafts a one-page memo and the order to talk to them before the meeting. Use for "who do I need to bring round", "help me get buy-in for this", "who will push back", "write the memo for this decision". Do NOT use for a simulated panel (convene-council, leadership-review) or to record a decision already made (decision-log).
license: Apache-2.0
metadata:
  tier: job
  stage: all
  station: "any"
  status: new
  tested-on: claude-opus
---

# Stakeholder case

## What it is

The preparation before a decision meeting: who the decision touches, a one-page memo, and the conversations to have first. It speeds up the week a product person spends finding out who minds.

The one principle: **write nothing about a person that you would not show them.** Notes like these get forwarded. Record a person's job, their words and their stake, never their character, and the page still does its work when it reaches them.

A council argues with invented members. This skill prepares you for real ones. Do not swap a persona in for a real person here.

## The map

| Reads | Writes |
|---|---|
| The decision, and what it links, through the ideas or docs adapter | `REV-n-<slug>.md`, `type: review`, beside the decision, through the docs adapter: people, memo, order |
| `decisions/`, `context/strategy.md`, `signals/`, meeting notes the person names: what each was told or promised | One row in `record/track-record.md` |
| A finished council or leadership review on the same decision, for its objections | |

## Mode

| Action | Class | Light |
|---|---|---|
| Write the case and the memo as drafts | write-workspace-draft | Green |
| Write it through a docs tool other than files | write-external-tool | Amber: say who can open that space first |
| Send the memo, book a meeting, message anyone | publish-or-send | Red: the person does it |

The conversations are always the person's. Never write up one that has not happened.

## Workflow

1. **Pin the ask.** One sentence a person in the meeting could say yes or no to, who decides, and when. If the decision is already made, say so: the ask is then how it lands, not whether. If there is no proposal yet to say yes or no to, send it to `convene-council` or `idea-to-verdict`. Done when the ask, decider and date are written.
2. **Find the people.** Look for five kinds: who decides, who must do the work, who lives with the result, who can stop it, and who was promised something else. Name each by role; use a name only where two people share the role. Eight at most: join people whose stake and likely question are the same. Done when each kind has someone or the words "nobody found".
3. **Fill one row each from the record.** Use [the people table](references/people-and-memo.md). Words someone said are a quote with a source. What they were told is a source and a date, or "nothing on file"; a shared page they can read counts, because an old title is a promise nobody has taken back. What we think they want, ask or would be moved by is marked "Guess". Quote enough that the source's next line does not change the meaning. Done when every cell has a source, "Guess" or "nothing on file".
4. **Ask the person what the files cannot say.** At most three questions, one at a time: what has been said out loud, what was promised, who else must be there. Log each answer word for word, with its date, in `answers.md` in the run folder, and quote it in the case. Done when they are answered or marked open.
5. **Test the ask against the rows.** Look for a promise the ask breaks, work nobody has agreed to do, a date that someone's own words rule out, and any step planned before the meeting that the ask claims to need a yes for. Change the ask, or name the clash in the memo. Done when each is found or ruled out.
6. **Show the outline**: the ask, the people, the honest objection and who comes first. Go on unless the person changes it.
7. **Write the memo.** One page, 350 words at most, in the shape the reference gives. The objection is the strongest one a named role would make, in terms they would accept as fair. If people will ring someone for an answer, draft that reply too, in three sentences. Done when a reader could decide from the memo alone.
8. **Set the order of conversations.** First, whoever can stop this ask, which is not always who can stop the work after it. Then whoever must do the work, whoever loses most, whoever was promised something, and the decider last, with what changed. For each: what to ask, what would move them, and what you would change if they said no. If nothing would change, call it telling them, not asking. Done when each has a date before the meeting, or after it for people who are only being told.
9. **Read it as each person.** Take the rows one at a time and ask whether that person would call theirs fair. Rewrite any line they would not. Then hand it to `verify-before-send`. Done when the grade is written and the person has the memo to send.

After the conversations, add what was said, with the date, and correct the guesses.

## Definition of done

- The whole case is 900 words or fewer, the memo 350 or fewer, and there are eight people or fewer.
- The ask is one sentence with a decider and a date.
- Every quote is word for word with a source; every guess says "Guess".
- No line judges a character, a motive or a mood. No health, family or pay detail, and nothing told in confidence.
- The person who can stop it is first, or the page says why not.
- The memo says what it costs, and whom. "No impact", or "nothing before July", needs a source.
- Nothing was sent.

## Output contract

The memo recommends, so it carries a **baseline** (what happens today, sourced), a **trade-off** (what it costs whom), a **confidence** band with the conversation most likely to change it, and a **check date**, when the promises made in the memo are read back. One row goes in `record/track-record.md`.

## Teach notes

See [teach notes](references/teach.md).
