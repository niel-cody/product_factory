# Notes template

Two files in `launch/REL-n/`, under the REL number the build brief and the verdict already use. Their ids are `REL-n-facts` and `REL-n`, so no two files share one. Both take the standard frontmatter with `type: release`, `station: launch`, `links` to the PRD and the stories, and `sources` listing every file a row cites. Neither carries `evidence`, because a release file makes no labelled claims: its sources sit in the facts table.

The rows below are examples from Waypoint's PRD-002, to show the shape. Calendar sync has not shipped in that workspace.

## facts.md

```markdown
# Facts: calendar sync pilot

Verdict: Amber, 2027-05-06, on build 41 (tests/REL-n-verdict.md)
Owner's answer: "Go on. Tell support about the slow calendars." Sam Rivera, 2027-05-07

## What shipped

| # | Story | What someone can now do | State | Who can see it | Build link | Tests | Source |
|---|---|---|---|---|---|---|---|
| F1 | STORY-n | Connect their own calendar by pasting its link | shipped | 50 invited solo guides | build 41 | pass | stories/STORY-n-connect.md |
| F2 | STORY-n | See when each calendar was last read | shipped, not visible | nobody: switched off | build 41 | pass | stories/STORY-n-last-read.md |
| F3 | none | Connect a calendar on an outfitter's account | not shipped | nobody | none | none | prds/PRD-002-calendar-sync-for-solo-guides.md, Non-scope |

## Known faults

| # | What goes wrong | Who meets it | What to do meanwhile | Source |
|---|---|---|---|---|
| K1 | Some calendars take a few hours to show changes | Guides on those calendars | Close the date by hand | PRD-002 rule 18 |

## Groups

| # | What the reader can now do | Rows | Why it matters to them | Source |
|---|---|---|---|---|
| G1 | Stop copying dates by hand | F1 | One guide spends about 40 minutes a week on it | signals/2026-11-18-guide-interviews.md |

## Output contract

| Baseline | Trade-off | Confidence | Check date |
|---|---|---|---|
```

Rules for the table:

- **Row ids never change.** A story pulled on release day keeps its id and changes state.
- **Who can see it** is a group of people and, where known, a count. "Everyone" needs a source too.
- **Tests** is the result on the build in the next cell along, not on an earlier one.
- Something people will expect but that was never in the release gets a `not shipped` row, so the notes can say so.
- Keep each cell under 20 words.

## notes.md

Keep the three level-two headings as written: the script finds each version by its heading. Something not live may be named only under a heading that says so, such as "What it does not do" or "Known faults".

```markdown
# Release notes: calendar sync pilot

## For customers

You no longer have to copy your busy dates into Waypoint by hand. <!-- F1 -->

### What changed

- Paste your calendar's link into your guide calendar, and Waypoint closes the departures you are too busy to run. <!-- F1 -->

### What to do

Open your guide calendar and choose "Connect a calendar". <!-- F1 -->

### What it does not do

- It does not work on outfitter accounts. <!-- F3 -->
- Some calendars take a few hours to show changes. If a date cannot wait, close it by hand. <!-- K1 -->

## For the team

### Live
### Not live
### Known faults
### Who to ask

## For support

### What people will ask

| They ask | You say |
|---|---|
| Why is my departure still open? | Some calendars take a few hours to show changes. Close it by hand for now. <!-- K1 --> |

### Known faults
```

## A withdrawal

Same two files. The verdict line reads `Verdict: none needed, withdrawal`. The state is `withdrawn`, and the table gains the decision that gives the reason. Put what ends and the date in the first sentence, the reason in the second. Then say what happens to what people already have: if calendar sync ended, PRD-002 D9 keeps closed departures closed, and a guide would need to hear that before anything else.

## Before and after

| Before | After | Why |
|---|---|---|
| "Implemented calendar ingestion with 30-minute polling" | "Waypoint reads your calendar every 30 minutes" | Says what the reader gets |
| "Various improvements to availability" | Cut, or name the one a reader would notice | It tells nobody anything |
| "Outfitter support is coming soon" | "It does not work on outfitter accounts" | No decision sets a date |
