# Intake rules

How to read each kind of signal, run a sweep, check the persona panel and close the loop.

## Reading each kind of signal

| Signal | What to pull out | Trap |
|---|---|---|
| Interview notes, transcripts | The moment it went wrong, what they did instead, what it cost them, their own words | Taking the request ("I want an export") as the problem |
| Support tickets and threads | What they were trying to do, what stopped them, how often the same thing comes up | Counting one person's five replies as five people |
| Reviews | The job they hired the product for and where it let them down | Star ratings with no text carry no problem; count them, do not quote them |
| CSVs and exports | The figure, the rows and filter that produce it, the date of the export | A share of the wrong base; an export of unknown age |
| Notes from colleagues | Who said it originally, and whether they were there | Second-hand signal is strength 1 until the original source is found |
| A summary inside a signal (the author's own tally, patterns table or conclusions) | Nothing new: it points at the items it sums | Triaging it as more evidence counts the same items twice; triage the items, and note the summary as a repeat of them |

**Stripping identifying details.** Keep the words that carry the problem. Remove names, emails, phone numbers, order numbers, exact addresses and any detail that points at one person, replacing them with a role: "a guide running two-day hikes", not the guide's name. Personas are composites and the workspace may be shared.

**One level down.** A request names a solution. Ask what the person was trying to get done when they asked for it, and log that. "We want an export of bookings" may sit on "I re-type every booking into my accounts each Sunday". If the signal does not say, log the request as an open question, not as the problem.

## A sweep

1. List the unprocessed signals (step 1 of the workflow). A row held at an earlier sweep counts as unprocessed.
2. Extract every candidate first and show them as one table before writing anything. The unit is one item: one ticket, one review, one interview, one figure from a CSV. A CSV gives at least one row per column that could hold a problem, and a row for any period where two columns that should agree do not. When an item speaks to more than one theme, split it into a row per theme, so no theme is lost inside a row about another.

| Signal | Problem | Persona | Closest idea | Action | Draft title (characters) |
|---|---|---|---|---|---|
| signals/2026-11-24-support-thread-export.md, ticket 48240 | Availability on Waypoint goes stale, so booked trips are cancelled | Guide selling on several channels | IDEA-002 | attach | n/a |
| signals/2026-11-26-app-store-reviews.md, review 20 | Travellers are not told a trip can be cancelled for too few people | Traveller booking a multi-day trip | none | create | Show travellers what can stop a trip before they book (53) |
| signals/2026-11-26-app-store-reviews.md, review 2 | None: praise for a trip | n/a | none | ignore | n/a |

3. Write the table to `factory/runs/RUN-<date>-<n>/triage.md`, with a one-line reason beside every ignore, so the next sweep does not read the same file again and so a person can overrule an ignore later.
4. Process each row through steps 3 to 8 of the workflow.
5. End with counts: signals read, attached, created, held, ignored, persona proposals raised. Count them from the table, and make every count in the prose match. A held row cites the signal it holds and the person's choice, never a run's `input.md`.

**Held** is the fourth outcome: the signal is in scope, but the person chose to put it off. Name the theme it waits under. It is not settled, so the next sweep reads it again.

**A rework** after a failed grade is a new run. Write the corrected triage table into the new run folder, and open it with a line naming the table it supersedes, for example "This corrects `factory/runs/RUN-2026-12-03-1/triage.md`, which stays as it was graded." Never edit a table a grader has already read.

**Ignore** only when the signal holds no problem (praise, a star rating alone), is out of the product's stated scope in `context/strategy.md`, or repeats a signal already cited by the same idea. Never ignore a signal because it is inconvenient to an idea.

## The persona check

Every signal is read against the persona it maps to. Three outcomes:

- **Consistent.** Nothing to do. The signal may later add to the persona's `evidence_count`, but only `build-personas` or a person changes that field.
- **Contradicts.** Draft a proposed change and append it to the persona file's `## Comments` section. If that file is under grading, or is not yours to edit, write the same block in the run record instead and say where it is in the triage counts:

```markdown
## Comments
- 2026-12-20, feedback-to-idea, proposed change (waits for a person):
  Line: "Sets availability once at the start of the season." [A]
  Proposed: "Copies availability into Waypoint by hand from a calendar kept elsewhere." [E: signals/2026-11-18-guide-interviews.md]
  Evidence: 5 of 6 guides interviewed copy availability by hand; three named the time it takes.
  Effect: the persona's evidence share rises from 0.55 to 0.60, so it is no longer a proto-persona (that line is under 0.60).
```

The change itself is applied only when a person says yes, because every council and test persona is built from this file. On a yes, edit the line, update `last_validated` and `evidence_count`, and note the date beside the comment.

- **Outside the panel.** The signal comes from someone no persona covers. Note it in your hand-back as a possible gap for `build-personas`, with the signal path. Do not invent a persona to hold it.

**Citing a persona.** Where an idea leans on a persona line, cite the signal that line rests on, not the persona file. Persona files are drafts built from signal, so the signal is the stronger source and the one a grader can check.

## Closing the loop

**The reply line.** One plain sentence the person can send to whoever raised the signal: what happened to it, and where it now lives. "Thanks, this is now logged with two similar reports under our calendar sync idea (IDEA-002)." Sending it is a Red action, so it is a draft in the hand-back, never sent by the skill.

**Next step.** A new idea with strength 1 or 2 goes to `research-brief`, because it needs more than one voice before a council can weigh it. An idea at strength 4 or 5 with research already attached can go to `idea-to-verdict`.

**Signal that compounds.** When a signal carries knowledge beyond one idea (a competitor named in several complaints, a rule several people mention), say so in the hand-back and name the other ideas it touches, so the evidence is not stuck on one file.
