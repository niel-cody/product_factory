# The session guide

How to write a goal, what a persona is given, and how the runner behaves.

## Writing a goal

| | Goal | Why |
|---|---|---|
| Weak | "Connect your calendar and check that a busy time closes the departure." | It names the feature, the step and the answer |
| Weak | "Use the calendar page." | Nobody wakes up wanting to |
| Better | "A past client just booked you for Saturday by text. Make sure nobody else can take that day." | It is their problem, and they choose the way |

The better one comes from PER-001's Jobs to be done, on Waypoint's PRD-002. The end state, for the runner only: Saturday's departure takes no new bookings, checked on the traveller's page.

Two more for the same release:

| Persona | Goal | End state |
|---|---|---|
| PER-004, the traveller who plans around the trip | "You have held a place on Saturday's climb. Pay for it and sort out your travel." | They paid, and noticed they should check with the guide before booking travel (rule 30) |
| PER-012, keyboard-only (test, proto-persona) | "Stop taking bookings for next Sunday, without touching the mouse." | Sunday's departure is closed, by keyboard alone |

## The set-up

Give the persona what they would have in life, no more: an account in the state theirs would be in, the date, the device on their card, and facts they would know, such as the client's name. Write anything else they need to be told in the log, because each one is a thing the build did not tell them.

One account per persona, and invented data. Two on one account trip over each other.

## The brief

Give each persona this and nothing more.

```
You are the person in the file below. Stay in character and act only on what this person
knows. You have not seen this product's plans, and nobody will tell you how it works.

Open only the build, at the address below. Do not open any other file, page source or tool.

What you want: <the goal>
What you have: <the account, the date, the device, the facts they would know>
The build: <address, or "you will be shown one screen at a time">

Take one action at a time, as this person would: send one, read the screen it leads to, then choose
the next. The runner logs what you do and what the screen shows, so do not explain yourself or write
the session up.

Stop when you believe you are finished, or at the point where this person would really give up.
Do not keep going to be helpful. Then answer, in a line each, for each thing you wanted:
- Finished, or gave up
- The words on the screen that told you so, or that stopped you
- What you would do next in real life

Your file:
<the persona file, in full>
```

For a test persona, the card's "Rules for the tester" apply. A broken rule makes the result "finished with help" at best.

## The log

The runner keeps `uat-log.md`, from the browser tool's own record where there is one. For each session: the brief, then a numbered row per action with what was done and the words on the screen after it, then the closing answers. Ask only for actions, screen words and results. A request to think aloud, or for the session word for word, can be stopped by a model provider's safeguards, and an agent's account of its own reasoning is not evidence about people.

Have the tool that presses the buttons write the rows, never the persona, and hide anything a practice copy adds that the real product lacks, such as a clock. Say so in the log.

Read stumbles from the rows: going back, pressing the same thing twice, a refused entry, a visit to a page that did not help, stopping early.

## The runner

- **Say nothing while they are working.** Do not explain, agree or correct.
- **One hint per goal**, and only after they say they would stop. Point to a place, not an answer: "have another look at the top of the page". Write it in the log.
- **Stop a session at 40 actions**, or 15 minutes with a person, and record "gave up: ran out of time".
- **A fault in the build is not the persona's failure.** If the page breaks, record what they saw and did, and note the fault for `tests-to-bugs`.
- **Actions sent in batches.** An agent that sends several actions before reading a screen could not have stumbled between them. Keep the end state, say so in the report, and take no finding, or absence of one, from those rows.
- **Out of character.** If a persona names something only the team would know, or keeps going long past the patience in its file, stop, throw the session out, say so in the log, and start a fresh one.
