# Seating the panel: the template

Who may sit on a user panel review, how to pick them, the brief each receives, and how their findings are labelled. The roster and finding shapes go into the [shared review file](../../design-lens-review/references/review-file-template.md).

## Who can sit

| Set in the persona file | Sits | Why |
|---|---|---|
| `panel` | When the subject touches its grid cell and role | The panel is the user side of every council |
| `seat` | Only when the subject changes what it pays, signs or can block | A buyer or blocker judges money and permission, not screens |
| `anti` | Only for its one question, worded as in convene-council's [panel-picking.md](../../convene-council/references/panel-picking.md) | It tells you whether the subject pulls the product toward the people it chose not to serve |
| `test` | Never | Test personas check a build (`persona-uat`, `accessibility-audit`); they do not judge whether to make one |

## Picking

1. Read `context/segments.md` and the grid in `context/personas/README.md`. Find every cell the subject touches, by side of the market and by role.
2. Seat the panel persona in each touched cell. Two to five in all; on a two-sided product, one from each side the subject touches.
3. Where the README says two personas answer alike on this topic, seat both if both cells are touched but count them as one voice in the verdict, so a duplicated view does not outvote a different one.
4. Add the anti-persona's one question when the subject could widen what the product does for one side.
5. List every persona left out with its reason, and every touched cell with no persona as not in the room, with the validation plan the README gives for it.

## Marks

| Mark | When | Effect |
|---|---|---|
| Proto-persona | `proto: true`, or `evidence` under 0.60 | In the roster and beside every finding. It can raise a clash, never settle one. If every seated persona carries it, confidence is capped at medium |
| Stale | `last_validated` more than 90 days ago | In the roster. It still sits |
| Not in the room | A touched cell with no persona | Listed under the roster, with what it would have added |

Read the evidence share and dates to set the marks; never copy them into the review, because they change in the file.

## The Waypoint example

For DES-001, calendar sync for solo guides: PER-001, the solo guide whose real calendar lives elsewhere, connects a calendar and decides the clashes; PER-004, the traveller who plans around the trip, meets a closed date. The second seat found what the first could not: a traveller who pays as the date closes books flights nobody warned them about. Left out: PER-002 and PER-007, as release 1 holds no outfitters; PER-003, whose only calendar is Waypoint; PER-005 and PER-006, who meet the same closed date as PER-004; PER-008, whose safety call the screens do not touch; PER-009, as nothing here widens the product; PER-010 to PER-014, test personas. Not in the room: the first-time traveller, the README's gap that matters.

**When a persona is touched but sees no screen**, describe in words what happens to them. A change that only one side sees can still cost the other side money.

## The persona brief

Give each persona this and nothing more.

```
You are <id>, <name>, on a user panel. Answer only as this persona, from the file below.

Subject: <what it is, its version and the mode>
What you see: <the screens or screenshots in the order you would meet them, each with its path;
  or the decision in words; or the build's address and the date captured>
Success criteria: <the list>

Your file:
<the persona file, in full>

Answer each in your own words, from your own working day:
1. Accept: would you agree to this as it stands? What must change first?
2. Adopt: would you start using it without being chased? What would you do first?
3. A week on: would you still use it once the set-up effort and the novelty have passed?
4. Worst day: walk the day in the life under pressure in your file through what you see,
   step by step. Where does it break?
5. Ignore or quit: what would make you ignore it, work round it, or leave?

Then:
Verdict: pass | pass with changes | fail
Why, in your own terms: <two to four lines>
Claims: each naming the section of your file it rests on
What would make you say no: <one line>
What would change your mind: <one line>
```

In built mode, the persona walks what was built, screen by screen, and says what it saw, not what the PRD said it would see.

## Labelling a finding

| The persona line it rests on | The finding's label |
|---|---|
| Cites a signal, `[E: signals/<file>]` | `[E: signals/<file>]`, the signal itself, because a persona is a summary of it |
| Labelled `[I]` | `[I]`, with the persona's reasoning carried into the line |
| Labelled `[A]` | `[A]` |
| No line holds it | The persona has gone beyond its file. Keep the answer in the transcript, mark the finding "beyond the file", and label it `[A]` |

What the persona said, as opposed to what its file holds, points to "(review transcript)" with no label: a persona saying something does not make it true. A quote from the screen it reacted to cites the screen file and matches it word for word.

## Re-review

When a blocker comes back changed, brief only the personas that raised it, with the changed screens, their earlier finding and the change log line. Add the result to the blockers table with its date, and never reuse the earlier answer as the new one.
