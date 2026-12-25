# The charter guide

Scenarios check what someone thought of. A charter is a short, timed look for what nobody did. It has a mission, so it is not aimless clicking, and an end, so it does not eat the week.

## The shape

```markdown
### X01: Break the held seat (R2)
- Mission: find out whether a traveller can pay for a date that closed without being told
- Time box: 20 minutes; used 20
- Tried: paid with the date closed before, during and after the payment page opened; pressed back after paying; two tabs on one held seat
- Seen: the message shows on the page every time; missing from the email twice. F03
- Left: a hold that ends while the payment page is open
```

At most 90 words each. The time box is 15 to 30 minutes for a person. For an agent, count actions instead: 30 to 40. A charter that found nothing still gets written up, because "we looked here" is a result.

## Pick three to five

1. **Start with the risk register.** Take the rows with high impact whose control is part of this build. Aim at the control and try to get round it.
2. **Then the seams.** Where one story hands over to the next, each was tested alone and the join was not.
3. **Then the table below.** Pick what this release could plausibly get wrong, and leave the rest.
4. **Play a test card** from `context/personas/` in at least one, such as the slip of the finger. Name the card.

Say which high-impact risks got no charter, and why.

## Where to aim

The examples are for Waypoint's PRD-002, calendar sync for solo guides.

| Aim | Try | On Waypoint |
|---|---|---|
| Seams | Finish one story's flow and go straight into the next | Remove a calendar while a clash from it is still listed (rules 13 and 20) |
| Nobody watching | Jobs that run by themselves, messages, counts | A read that fails overnight: does the guide get one message, or one after every try (rule 19)? |
| Interruption | Back, refresh, two tabs, slow or no network, double click, closing halfway | Two tabs: remove the calendar in one, reopen a departure in the other |
| Boundaries | None, one, the most allowed, one more, exactly on the line | A busy time ending at 09:00 against a 09:00 departure (rule 11) |
| Wrong role | Each other role, by the screen and by a saved link | A support agent opens the guide's calendar page: is a busy time all they see? |
| Clock and time zone | Midnight, month end, the night the clocks change, a device in another zone | An all-day entry for a guide whose phone is an hour ahead of the meeting point (rule 12) |
| Odd input | Very long text, other alphabets, emoji, leading spaces, a pasted web page | A calendar link with a space at the end (rules 2 and 3) |
| Old records | Things made before this release | A departure closed by hand before the calendar was connected (rule 16) |

## While exploring

- **Change one thing at a time**, or you will not know which change did it.
- **Follow the odd thing for five minutes**, then note it and return to the mission. If it deserves more, it is the next charter.
- **Watch what should not change**: totals, other people's records, messages sent.
- **Start clean before calling it a finding.** Your own earlier clicks can cause a strange result.
- **A finding worth checking every time** is offered to `story-to-tests` as a new scenario. It is not added to the basis here.
