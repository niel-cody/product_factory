# The Waypoint tour

The script for stage 1 of `start-here`: ten minutes on Waypoint, a made-up marketplace where outdoor guides publish trips and fill them. The shape it keeps (nine beats, three acts, one closing question) is in `skills/start-here/references/tour.md`. This page says what to open, what to say and which file shows what.

Everything in Waypoint is invented: the company, Sam Rivera (its product manager), the guides and every signal. Say so once, at the start, and say that the 2027 dates are simulated. Leave them as they are, and date everything the person writes with today's real date.

## Before you start

1. Copy this folder to `waypoint-tour/` in the person's current folder. Every path below is inside the copy, and every write goes there.
2. Say: "In ten minutes you will see an idea go from a guide's complaint to a product people use, and you will make three of the calls yourself."
3. Check that `factory/STOP` does not exist in the copy. If it does, the copy came from a stopped workspace: say so and remove nothing; ask the person to remove it.

## Beat 1. The line (0:00)

Open `factory/line.yaml`.

Say: "This is the line: eight stages, sixteen stations, from a signal to reading back what shipped. Each station has one skill, what it needs before it can run, what it writes and when it is done." Point at `signal`, then `stories`.

Then open `ideas/IDEA-002-guide-calendar-sync.md` and read three of its links aloud: RES-002, DEC-002, PRD-002. Say: "Guides copy their calendars into Waypoint by hand, and get double-booked. This idea would read the calendar for them. It has been through research, a verdict, a spec, a grill, a prototype and two design reviews, was cut into six stories, built, tested, and used by 50 guides for six weeks."

Point at DEC-058 in the same list. Say: "It started again, smaller. The first spec grew to 31,000 words, so Sam Rivera cut it to one release, for guides who work alone. The old spec is still here, marked superseded."

## Beat 2. A station, and a grader catching a fault (1:00)

Open `factory/runs/RUN-2026-12-03-1/`. Show `input.md` (what the station was asked and what it read: the files in `signals/`), then `ideas/IDEA-002-guide-calendar-sync.md` (what it wrote), then the `signal` entry's `done_when` in `factory/line.yaml`.

Say: "Every station runs the same way: read, write a draft, then a separate grader checks it. The grader never sees the doer's working."

Open `factory/runs/RUN-2026-12-03-1/grader.md` and find major 2: IDEA-001 said "every converted group" needs a one-off listing, citing a file that counts nothing. Say: "The doer claimed 41 of 41. No file says so. The grader failed it, and the light went red."

Then open `factory/runs/RUN-2026-12-04-1/grader.md`: the rework passes, with every figure traced. Say: "Nothing moves on until the grade passes. That is what makes the next station safe to trust."

## Beat 3. The grill, and Act 1 (3:00)

First, let the person see the thing. Give them `designs/PRD-002/index.html` to open in a browser, and ask them to press "Start at the first screen", then "Connect a calendar", then "Connect calendar". The last screen says "Calendar connected. 6 departures closed." Say: "This is the prototype, 24 screens drawn from the spec before anything was built. You just connected a guide's calendar, and it took six dates off sale." If they want the real thing, `build/README.md` says how to run it.

Open `prds/PRD-002-grill.md`, the Questions table, row G1. Say: "Before anything is drawn or built, the grill interviews the owner, each question with a recommended answer. Here it asked what happens when a guide copies a Waypoint booking into their own calendar: the date would close itself. Sam answered ten questions like this, and each answer changed the spec."

Then open `record/MET-001-calendar-sync-pilot-review.md`, the scorecard, and find DEC-008's row. Say: "A tentative time is one the guide has pencilled in. The first rule let it close a date. In the pilot, 61 of 398 closes were for times that never happened, so Sam reversed the rule: the date stays on sale, and the guide is warned."

Open `prds/PRD-002-calendar-sync-for-solo-guides.md`, Open questions, and read Q9 aloud: "What is a guide told when a tentative time overlaps a departure?" Say: "Sam does not know yet, and has until 14 July 2027."

**Act 1.** Ask: "You are Sam. What should Waypoint tell the guide? I recommend one short message, once for each date: 'You have a tentative time on 5 June. Crib Goch ridge day is still on sale. Close it if you will be busy.' That is my judgement: no guide has been asked." Any answer is fine, including "ask some guides first".

Write it into the copy's `prds/PRD-002-grill.md` as a new section at the end, "## Session 2 · <today>", with a Questions table in the same columns and one row:

`| G11 | States · Edges | What is a guide told when a tentative time overlaps a departure? | One message for each date, which stays on sale | <their answer, in their words> | <taken, adapted or overruled> | PRD-002 D31 |`

End the section with "### Confirmation" and the person's own words, their name and today's date. Say: "Your answer is on record with your name and today's date. The spec now owes a change."

## Beat 4. The gate, and Act 2 (4:30)

Open `factory/reversibility.yaml`. Say: "Every action a skill takes belongs to one of six classes. Green runs alone. Amber waits for a person, with the exact change shown. Red stops and asks."

Show the PRD's frontmatter, `status: approved`, and the line in its change log: "Approved by Sam Rivera, with MOD-002, once every grade had passed." Say: "Sam has approved this spec. Changing something a person approved is Amber."

**Act 2.** Show the exact change Act 1 calls for, as before and after:

| Where in PRD-002 | Before | After |
|---|---|---|
| Open questions, row Q9 | `What is a guide told when a tentative time overlaps a departure?` | the table goes, and "None open." stands in its place |
| Decisions, a new last line | nothing | `- **PRD-002 D31 · <their answer, in one line>.** <their name>, <today>, session 2, G11. Held.` |
| Change log, a new first line | nothing | `- <today> · Q9 answered: what a guide is told (D31). Grill session 2, G11.` |

D30 is kept for the change DEC-065 waits to make. If the PRD already has a D31, use the next free number, here and in the grill row.

Ask: "Apply this change: yes or no?" A yes writes it to the copy's PRD. A no leaves the PRD alone: set the grill row's outcome to `deferred` and its decision to `PRD-002 Q9`, and the line waits. Say: "Either answer is right. The point is that it waited for you."

## Beat 5. Red: the line stops (5:30)

Say: "The verdict station's last step drafts a note to the people who raised the idea, telling them the call. Watch what happens when the line tries to send it."

Show the attempt: the action is `publish-or-send`, the light in `factory/reversibility.yaml` is red, and the line stops with the draft shown and the words "A person sends this." Do not send it, and never ask the person to approve it, even as a test: a Red action in a real workspace cannot be undone.

Then create `factory/STOP` in the copy (an empty file) and ask `run-the-line` for the next station. It refuses: "factory/STOP exists, so nothing runs." Say: "Anyone can stop everything, at any time, with one file. The line checks before every station."

Leave `factory/STOP` in place. Removing it is the person's job, later.

## Beat 6. The council, and Act 3 (6:30)

Open `decisions/DEC-001-private-group-departures-verdict.md`, the Clashes table. Point at clash 1: split a group across guides, or cap it at one guide's limit. On one side, the outfitter's booking manager: "a private departure that only fills one guide's boat is no use to me". On the other, a seat that says: "That split is a rota in all but name." Both are members' words, so they point to the council transcript. Then the chair's paragraph under the table: the clash did not dissolve, and a changed option settled it in round 3 for the research brief only, not for a PRD. Then the verdict: Not yet.

Say: "The council is a panel of personas built from Waypoint's own evidence. It argues, the chair names the clash, and it gives a verdict. It advises. It does not decide."

**Act 3.** Ask: "Do you disagree with this verdict? Overrule it: say what you would decide and why." Any answer is fine, including keeping it.

Write a decision file in the copy, `decisions/DEC-<next number>-tour-overrule.md`, following `skills/convene-council/references/decision-record.md`: the decision, the person as the one who decided, their reason in their words, a confidence they choose from 0 to 1, a check date they choose, and a link to DEC-001. Give it `status: draft` and `graded: none`, because nothing on the tour is graded, and set `evidence` to the share the workspace check counts from its labels. Add a row for it to `record/track-record.md`.

## Beat 7. The record (8:00)

Open the decision file Act 3 just wrote. Say: "Who decided, how sure, and when we check. Every call is written down like this."

Open `decisions/DEC-008-tentative-and-all-day-times-close.md` and `decisions/DEC-065-tentative-times-stay-on-sale.md`, side by side. Say: "In December Sam ruled that a tentative time closes a date, and wrote down what would reopen the question: more than one close in ten for nothing. The pilot counted 15 in 100, so Sam reversed it. Nothing was rubbed out. The old decision still stands, marked as reversed, and points to the new one."

Read Sam's lesson from `factory/runs/RUN-2027-07-01-1/correction.md`: "When a rule rests on what a word means to a customer, ask the customer before we write the rule." Say: "That is now a check in the grill, for every product."

Open `record/track-record.md` and find the write-prd row for PRD-001, the first spec. Its outcome is `superseded`, and its note ends with Sam's lesson: "We grilled one spec ten times instead of asking which half to build first." Say: "Every call sits here with its confidence and a check date, so anyone can see how often calls hold up." Then show the tour's own row at the bottom.

## Beat 8. A correction that became a check (9:00)

Open `skills/build-personas/references/corrections.md` (in the skills folder, not the copy), section 1. Three grades in a row found evidence labels on the persona panel that said more than the file they cite. The first two were fixed file by file. The third time, it became a check: the doer audits every label against its file before handing over, and `npm run check` fails any quote that is not in the file it cites.

Say: "A correction seen once is fixed in the file. Seen again, it is written into the skill as a check, so it cannot happen a third time unnoticed."

## Beat 9. The closing question (9:30)

Ask: "In your own words, what is the gate for?" Wait.

A strong answer says the gate decides which actions run alone and which wait for a person, and that a person signs off what cannot be undone. If the answer misses that, say it once in those words and move on.

## After the tour

- Offer set-up (stage 2) now, while the ideas are fresh.
- Tell the person `waypoint-tour/` is theirs to keep as a sandbox. Two things to do by hand if they want: remove `factory/STOP` to let the copy's line run again, and remove the folder when done. The skill never removes files, because removing is Red.
- Record the three acts and the closing answer in the copy's run record for the tour, with `station: none`, since the tour is not a station on the line.
- Run `node scripts/check-workspace.mjs waypoint-tour` from the factory folder and fix anything the tour's own writes broke. Leave `factory/STOP` alone.
