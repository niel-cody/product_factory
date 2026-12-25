# The tour

Ten minutes, no set-up. The tour runs the line on Waypoint, a made-up marketplace where outdoor guides publish trips and fill them, and narrates each station as it goes. It teaches the six ideas in a fixed order, because each one leans on the one before.

`examples/waypoint/TOUR.md` is the script: what to open, what to say, which file shows what. This page is the shape every version of that script keeps. If the script and this page disagree on content, follow the script. If they disagree on order or on the three acts, follow this page and log a correction.

## Before you start

- Copy `examples/waypoint/` to `waypoint-tour/` in the current folder. Every write in the tour goes to the copy, so the committed example stays as it was.
- Say the promise in one line: "In ten minutes you will see an idea go from a guide's complaint to a product people use, and you will make three of the calls yourself."
- If the example is not reachable from this install, say so in one line and narrate the beats below without opening files. The tour still works; it is slower to believe.

## The beats

| # | Time | Idea | What the person sees | What they do |
|---|---|---|---|---|
| 1 | 0:00 | Line | `factory/line.yaml`: eight stages, sixteen stations, and IDEA-002 (guide calendar sync) part way along it. One line on why it started again smaller | Watch |
| 2 | 1:00 | Station | One station end to end: the signals it read, the idea it wrote, its `done_when`. Then the grader's file for a later station, failing a number the doer could not trace, and the fixed artifact passing | Watch |
| 3 | 3:00 | Station | The clickable prototype, opened by the person. Then the grill record for the PRD, and one open question with a recommended answer | **Act 1:** answer the grill question, recorded under Sam's name or one the person gives, never one found on the machine |
| 4 | 4:30 | Gate | `factory/reversibility.yaml`: three lights and six classes. An Amber action waiting with the exact change shown | **Act 2:** approve the Amber action |
| 5 | 5:30 | Gate | The launch station trying to publish an announcement. Red: the line stops and asks. Then `factory/STOP`, which halts everything | Watch the stop |
| 6 | 6:30 | Council | The council on IDEA-001 (group bookings): two members disagreeing, the chair naming the clash, the verdict Not yet | **Act 3:** overrule one verdict and say why |
| 7 | 8:00 | Record | The decision file the overrule just wrote: who decided, confidence, check date. Then a decision that was reversed and still stands in the list, and `record/track-record.md` | Watch |
| 8 | 9:00 | Correction | A skill's `references/corrections.md`: one correction seen twice, and the check it became | Watch |
| 9 | 9:30 | Close | One question | Say what the gate is for |

## The three acts

Each act writes to the tour copy, so the person sees their own call land in a file.

1. **Answer one grill question.** Show the question and the recommended answer. Any answer is fine. Write it into the copy's grill record and point out that the PRD now owes a change.
2. **Approve one Amber action.** Show the exact change, then ask for a yes or a no. Either answer teaches the gate: a yes applies the change, a no leaves the file alone and the line waits.
3. **Overrule one council verdict.** Ask which verdict they disagree with and why. Write a decision file with them as the person who decided, a confidence and a check date. The council advises; a person decides.

Never ask the person to approve the Red action, even as a test, because a Red action in a real workspace is one that cannot be undone. Show that the line stopped and move on.

## The closing question

Ask: "In your own words, what is the gate for?" Wait for the answer before saying anything.

A strong answer says the gate decides which actions run alone and which wait for a person, and that a person signs off what cannot be undone. If the answer misses that, explain it once in those words and move on. It is a check on the tour, not a test for the person, and a miss is logged as a correction to the script.

## After the tour

- Offer set-up (stage 2) straight away, while the ideas are fresh.
- Tell the person `waypoint-tour/` is theirs to keep as a sandbox, or to remove themselves when done. The skill never removes it, because removing files is a Red action.
- In teach mode, the Learn page for each station is the longer version of each beat.
