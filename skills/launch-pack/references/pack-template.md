# Pack template

Files in `launch/REL-n/`, beside `facts.md` and `notes.md`. Each takes the standard frontmatter with `type: release`, `station: launch`, `links` to the PRD, and every cited file in `sources`. They carry no `evidence` share: the sources sit in the claims table.

The rows below are examples drawn from Waypoint's PRD-002, to show the shape. Calendar sync has not shipped in that workspace.

## pack.md (500 words)

```markdown
# Launch pack: calendar sync pilot

## Size

Invited. 50 solo guides can use it. Agreed by Sam Rivera, 2027-05-07.
Left out: the one-pager, because guides outside the pilot cannot have it yet.

## Message

- **Who it is for:** solo guides who keep their real dates in their own calendar.
- **The problem:** they copy busy dates into Waypoint by hand, and skip it in busy weeks.
- **What it does:** closes the departures their calendar shows they cannot run.
- **Proof today:** none yet. This pilot is the test.
- **The honest limit:** some calendars take a few hours to show changes.

## Claims

| # | Claim, as written | Kind | Source |
|---|---|---|---|
| C1 | You copy your busy dates into Waypoint by hand | problem | signals/2026-11-18-guide-interviews.md |
| C2 | Waypoint closes the departures your calendar overlaps | does | F1 |
| C3 | We expect double-bookings among pilot guides to halve. We will know by 30 June 2027 | expected | PRD-002, Goals and success metrics |
| C4 | Some calendars take a few hours to show changes | limit | K1 |

## Rollout

| Step | Who gets what | Date | Owner | Only if |
|---|---|---|---|---|
| 1 | Support: the enablement sheet | Ask | Ask | The sheet is approved |
| 2 | 50 invited guides: the invitation | Ask | Sam Rivera | Support has read the sheet |

**How to stop.** Signal: ... Who decides: ... What is switched off: ... What people are told: ...

## Output contract

| Baseline | Trade-off | Confidence | Check date |
|---|---|---|---|
```

`Kind` is `problem`, `does`, `proof`, `expected` or `limit`. A `does` claim cites an F row from `facts.md`, never the PRD, because a PRD says what was meant.

## announcement.md (200 words)

1. The problem, in one or two sentences the reader would say themselves.
2. What they can do now.
3. How to start, as one action. Take the words from the first screen they meet, and say what they need in hand before they open it.
4. The limit, under a heading that says so ("What it does not do").
5. Who to ask.

An invitation also says why this person was asked, what we would like from them, how long it runs, and what happens at the end.

## one-pager.md (350 words)

Headings: Who it is for · The problem · What it does · What we know so far · What it does not do · How to get it. "What we know so far" holds proof with its number and date. If there is none, it holds the "We expect..." line.

## enablement.md (400 words)

```markdown
## Questions and answers

| They ask | You say |
|---|---|

## Who it is not for
## What not to promise

| Do not say | Because | Say instead |
|---|---|---|
| "Your dates are always up to date" | Some calendars run hours behind | "Some calendars take a few hours to show changes" |

## When it fails

| What they see | What to do | Who to pass it to |
|---|---|---|
```

- Five to eight questions, the likeliest first, taken from signals and known faults. Include the awkward one: "Why can't I have it?"
- An answer about privacy names everything that role can see. Read it off their screen, or the PRD's list of who may see what, never from memory. "Only" is a promise.
- An answer to "why is it slow?" or "why is it wrong?" names the known limit behind it.
- "What not to promise" starts from the PRD's rules and non-scope. In Waypoint, PRD-002 rule 22 bars any traveller page from saying availability is "synced, live or real time".
- "When it fails" has a row for every known fault.

After a cut to fit the limit, read the line again as a stranger. A cut that drops a "when", a "who" or a "before" changes the advice.

## Lines that need rewriting

| Before | After | Why |
|---|---|---|
| "Say goodbye to double-bookings" | "We expect double-bookings among pilot guides to halve. We will know by 30 June 2027." | Nobody has measured it |
| "Guides love it" | Cut, or cite the count who said so | No source |
| "Works with every calendar" | "Works with a calendar that gives you a link to share" | The limit is in the rules |
