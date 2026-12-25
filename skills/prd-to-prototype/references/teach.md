# Teach notes: PRD to prototype

What each step does, why it matters, and what a strong product person watches for. Teach mode adds these after each step, and the site's Learn page for this station is built from them.

## 1. Find the PRD and its state

- **What it did:** read the PRD, its grill record, its decisions and its stories, and wrote down which version it is building from.
- **Why it matters:** a prototype built from last week's PRD tests decisions the team has already changed, and the review that follows argues about the wrong thing.
- **Watch for:** a grill with open branches. A screen built on an unsettled rule will be redrawn once the rule settles.

## 2. Settle what to build to

- **What it did:** noted every place a story and the PRD disagree, built to the PRD, and built to any later decision a story cites.
- **Why it matters:** conflicts surface here cheaply. Found in build, the same conflict costs a sprint.
- **Watch for:** a story that quietly widened scope. If the story asks for more than the PRD allows, that is a question for the PRD's owner, not a screen.

## 3. Plan the flows and states

- **What it did:** listed every flow in the order a user meets it, walked each through the full state list, and tied every state to the rule it shows, before drawing anything.
- **Why it matters:** the states nobody draws (waiting, refused, broken, out of date) are where people get stuck in real use. Listing them first means they get designed, not discovered.
- **Watch for:** a plan that is mostly normal states. If a flow has no error or refused state, ask what happens when it goes wrong.

## 4. Build the base screen

- **What it did:** built the first screen and the shared styles, with real data and the PRD's own words.
- **Why it matters:** every other screen is a copy of this one, so a fault here is copied forty times.
- **Watch for:** lorem ipsum or "Button". Placeholder text hides the hardest design question on the screen: what it should say.

## 5. Build each further state

- **What it did:** made each state a copy of the closest finished screen, changing only what differs.
- **Why it matters:** when two screens differ only by the state, a reviewer sees exactly what the state changes, and nothing else distracts.
- **Watch for:** the same departure on two dates, or a guide whose name changes between screens. Inconsistent data reads as a design fault.

## 6. Annotate

- **What it did:** gave each screen a note saying which rule it shows and what question it carries.
- **Why it matters:** a reviewer who knows which rule a screen shows can judge whether it shows it. Without the note, they judge the look.
- **Watch for:** notes that describe the screen ("this shows the calendar"). The note names the rule; the screen shows it.

## 7. Organise the map and the front file

- **What it did:** built the clickable map of every flow and state, and the front file that lists them with their questions.
- **Why it matters:** the map is how a reviewer, a guide in a test or an engineer finds their way round forty screens in a minute.
- **Watch for:** screens that exist but are not on the map. A state nobody can find is a state nobody reviews.

## 8. Verify

- **What it did:** checked every link, searched for placeholder text, checked nothing reaches the network, and checked the accessibility basics.
- **Why it matters:** a broken link in a review session stops the session. A prototype that needs the internet fails in the meeting room.
- **Watch for:** drafted words that look settled. If a reviewer cannot tell drafted from decided, they will approve words nobody chose.

## 9. Link and hand over

- **What it did:** linked the design from the PRD (with the person's yes on an approved PRD), wrote the track-record row and sent the work to the grader.
- **Why it matters:** the design review cannot start from a design nobody can find, and the PRD's readers need to know the screens exist.
- **Watch for:** questions left in the front file with no owner. Each one needs an answer before stories are written against those screens.
