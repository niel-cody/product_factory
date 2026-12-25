# What the five new rules cost, 18 March 2027

Written by the engineering lead for Sam Rivera, in answer to PRD-002 Q7. One engineer, on top of the five weeks in the estimate of 4 March.

| Rule | What it adds | Days |
|---|---|---|
| 24 | The guide marks a busy time as their own Waypoint booking | 3 |
| 25 | One message after each read that finds new clashes | 1.5 |
| 26 | The list of what will reopen, before a calendar is removed | 1.5 |
| 27 | The same list, before a second guide joins | 0.5 |
| 28 | Checking a new or moved departure at once, not at the next read | 2.5 |

- **All five** come to nine days. Starting on 22 March, and allowing for three bank holidays, the build ends on 11 May. The pilot has to start by 12 May, so there is no slack at all.
- **Without rule 28** the build ends on 7 May. The next read catches a new or moved departure within 30 minutes anyway.
- I would drop rule 28 for the pilot. I would not drop rule 24: in our test calendars, 6 of 20 held a copy of a booking made on another site.
