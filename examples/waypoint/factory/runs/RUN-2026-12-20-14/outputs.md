# Outputs of RUN-2026-12-20-14

## Outputs
- `prds/PRD-001-guide-calendar-sync.md`: I, J and K applied exactly as drafted below, and L, the citation in rule 14's fifth sentence. Applied 2026-12-20.
- `prds/PRD-001-guide-calendar-sync.md`: M, N and O applied exactly as drafted below, then `status: approved`, with a change log line for the approval. Applied 2026-12-20.
- `factory/runs/RUN-2026-12-20-14/grader.md`: the fresh grade, pass, amber, 2 minors.

## Sam Rivera's answer
Word for word, through the coordinator: "Yes to I, J and K, exactly as drafted in RUN-2026-12-20-14. Also fix the citation you spotted: in rule 14, '(PRD-001 D7)' after the deletion date becomes '(PRD-001 D8)', if D8 holds that date; show me the line before and after in outputs.md."

D8 holds that date: "PRD-001 D8 · The pilot starts by 12 May 2027 at the latest, which leaves a week to read it before 30 June; past 12 May the bet goes back to the verdict, not a shorter pilot." D7 holds the threshold, not the date, so L went in.

## What each change answers
- Your ask on rule 14: I rewrites its third sentence. A time still marked tentative now counts as never firmed up at the first read that works which finds it gone from the feed or shown free, whichever comes first, which is the read at which rule 5 stops holding it as busy. It counts once: a time shown free is no longer a busy time, so nothing of it is left to count again.
- Rule 14's test: also in I, its last sentence adds a tester who marks the time free.
- The Goals note: J says when a tentative time counts as never firmed up, so the note no longer reads as if only a deletion counts.
- K is the change log line. Its quote will be your answer, word for word.

The sweep found no other line that says when the second count rises. The Goals row names rule 14's counts as its source and needs no change. Rule 5 already says "until it leaves the feed or a read shows it free". Labels do not change, so the evidence share stays 0.52.

## The drafts

### I · Rule 14, third and last sentences

Before:
> 14. During the pilot, Waypoint keeps two counts for each pilot guide, and no times: the closures their busy times make, one each time a busy time closes a departure; and the closures from tentative times that never firmed up. A tentative time firms up when a later read shows it busy at the same start and end, and is then stored as busy. When a time still marked tentative leaves the feed at a read that works, the second count goes up by the closures it made. Removing a feed (rule 7), a guide leaving (rule 11) and untying a company feed (rule 12) delete the busy times but not these counts, and a tentative time deleted that way is not counted as never firmed up. Nothing in Waypoint shows the counts, and they are deleted once the week-six read is done, by 30 June 2027 at the latest (PRD-001 D7). A tester whose tentative time closes two departures and who then deletes it from their calendar finds the second count up by two; a tester who removes the feed instead finds it unchanged.

After:
> 14. During the pilot, Waypoint keeps two counts for each pilot guide, and no times: the closures their busy times make, one each time a busy time closes a departure; and the closures from tentative times that never firmed up. A tentative time firms up when a later read shows it busy at the same start and end, and is then stored as busy. When a read that works finds a time still marked tentative gone from the feed or shown free, whichever comes first, the second count goes up by the closures it made; that is the read at which rule 5 stops holding it as busy. Removing a feed (rule 7), a guide leaving (rule 11) and untying a company feed (rule 12) delete the busy times but not these counts, and a tentative time deleted that way is not counted as never firmed up. Nothing in Waypoint shows the counts, and they are deleted once the week-six read is done, by 30 June 2027 at the latest (PRD-001 D7). A tester whose tentative time closes two departures and who then deletes it from their calendar finds the second count up by two, and so does a tester who marks that time free in their calendar; a tester who removes the feed instead finds it unchanged.

### J · Goals and success metrics, the note on the tentative row's assumptions, last sentence

Before:
> The tentative row rests on three assumptions: a tentative mark is part of the busy and free times DEC-002-C1 allows, though neither DEC-002-C1 nor the strategy names it [A]; the three kinds of feed in the cause review, a guide's own calendar, another marketplace's calendar and an outfitter's booking system, mark tentative times in a form the read can use, which the engineering estimate settles with the feed formats (Q3) [A]; and a tentative time that firms up keeps its start and end, since nothing else ties one read to the next [A]. A time that moves as it firms up counts as never firmed up, so the share can read high; closures from tentative times deleted under rules 7, 11 and 12, or still tentative at week six, count only in the whole, so it can also read low. [I]

After:
> The tentative row rests on three assumptions: a tentative mark is part of the busy and free times DEC-002-C1 allows, though neither DEC-002-C1 nor the strategy names it [A]; the three kinds of feed in the cause review, a guide's own calendar, another marketplace's calendar and an outfitter's booking system, mark tentative times in a form the read can use, which the engineering estimate settles with the feed formats (Q3) [A]; and a tentative time that firms up keeps its start and end, since nothing else ties one read to the next [A]. A tentative time counts as never firmed up when a read that works finds it gone from the feed or shown free (rule 14). A time that moves as it firms up counts the same way, so the share can read high; closures from tentative times deleted under rules 7, 11 and 12, or still tentative at week six, count only in the whole, so it can also read low. [I]

### K · Change log, a new line, as applied with Sam Rivera's words

> - 2026-12-20 · Rule 14 and Goals and success metrics (the note on the tentative row's assumptions): a time still marked tentative counts as never firmed up when a read that works finds it gone from the feed or shown free, whichever comes first, the read at which rule 5 stops holding it as busy; rule 14's test adds a tester who marks the time free. Minor 1 of the pass in RUN-2026-12-20-13, drafted at Sam Rivera's word; shown before and after, he answered: "Yes to I, J and K, exactly as drafted in RUN-2026-12-20-14." RUN-2026-12-20-14.

### L · Rule 14, fifth sentence, the citation after the deletion date

The line before (rule 14 as I left it):
> 14. During the pilot, Waypoint keeps two counts for each pilot guide, and no times: the closures their busy times make, one each time a busy time closes a departure; and the closures from tentative times that never firmed up. A tentative time firms up when a later read shows it busy at the same start and end, and is then stored as busy. When a read that works finds a time still marked tentative gone from the feed or shown free, whichever comes first, the second count goes up by the closures it made; that is the read at which rule 5 stops holding it as busy. Removing a feed (rule 7), a guide leaving (rule 11) and untying a company feed (rule 12) delete the busy times but not these counts, and a tentative time deleted that way is not counted as never firmed up. Nothing in Waypoint shows the counts, and they are deleted once the week-six read is done, by 30 June 2027 at the latest (PRD-001 D7). A tester whose tentative time closes two departures and who then deletes it from their calendar finds the second count up by two, and so does a tester who marks that time free in their calendar; a tester who removes the feed instead finds it unchanged.

The line after:
> 14. During the pilot, Waypoint keeps two counts for each pilot guide, and no times: the closures their busy times make, one each time a busy time closes a departure; and the closures from tentative times that never firmed up. A tentative time firms up when a later read shows it busy at the same start and end, and is then stored as busy. When a read that works finds a time still marked tentative gone from the feed or shown free, whichever comes first, the second count goes up by the closures it made; that is the read at which rule 5 stops holding it as busy. Removing a feed (rule 7), a guide leaving (rule 11) and untying a company feed (rule 12) delete the busy times but not these counts, and a tentative time deleted that way is not counted as never firmed up. Nothing in Waypoint shows the counts, and they are deleted once the week-six read is done, by 30 June 2027 at the latest (PRD-001 D8). A tester whose tentative time closes two departures and who then deletes it from their calendar finds the second count up by two, and so does a tester who marks that time free in their calendar; a tester who removes the feed instead finds it unchanged.

Its change log line, above K:
> - 2026-12-20 · Rule 14, fifth sentence: the deletion date cites PRD-001 D8, which holds it, in place of D7. Sam Rivera asked for it, word for word: "Also fix the citation you spotted: in rule 14, '(PRD-001 D7)' after the deletion date becomes '(PRD-001 D8)', if D8 holds that date; show me the line before and after in outputs.md." RUN-2026-12-20-14.

## After your yes
I to K went in exactly as drafted, nothing wider, as run-the-line step 8 allows for an exact change approved after a pass with Amber ("On a yes, hand that exact change back to the station's skill to apply, nothing wider, then continue"). On their own they would not need a fresh grade. L is wider than the change that waited: it is your own edit after the pass, and the same step says "A rework or a person's edits run in a new run folder with a fresh grader". write-prd's own steps say nothing about a change after a pass. So PRD-001 needs a fresh grader in this folder, as a separate pass, before you approve it. STORY-019 now quotes rule 14 as applied, L included.

## Grade
The fresh grader for L ran in this folder: pass, light amber, no blockers, no majors and 2 minors (`grader.md`). Minor 1 is the tentative row's name; minor 2 is one citation in the Scope line. Check date 2027-01-19.

## The minors of the fresh grade, drafted
Drafted first, PRD-001 unchanged until your yes; applied after it, as your answers below record. Each is the grader's own fix, and neither changes a label, so the evidence share stays 0.52.

### M · Goals and success metrics, the tentative row, Metric cell (minor 1)
Rule 14's first count holds only "the closures their busy times make"; closures by hand (rule 13) and for a departed guide (rule 11) are in no count. The Source cell already reads "the second over the first".

Before:
> | Closures from tentative times that never firmed up, as a share of all closures among pilot guides | diagnostic | none: calendar sync is not built [E: context/glossary.md], so no feed has been read [I] | one in ten or fewer; above that, rule 2 is looked at again (PRD-001 D7) | the two pilot counts by guide (rule 14): the second over the first, summed over the pilot guides | Sam Rivera, at week six of the pilot |

After:
> | Closures from tentative times that never firmed up, as a share of all closures made by busy times among pilot guides | diagnostic | none: calendar sync is not built [E: context/glossary.md], so no feed has been read [I] | one in ten or fewer; above that, rule 2 is looked at again (PRD-001 D7) | the two pilot counts by guide (rule 14): the second over the first, summed over the pilot guides | Sam Rivera, at week six of the pilot |

### N · Scope, Read busy and free times only, second sentence (minor 2)
The closing citation covers descriptions and locations, which DEC-002-C1 does not name; the same sentence already credits DEC-002-C1 with "event titles and attendees" in its first clause. The grader offers two fixes: drop the trailing citation, or move it after "attendees" in the first clause. Recommended: drop it, since that clause names DEC-002-C1 already and a second citation there would only repeat it.

Before:
> - **Read busy and free times only.** From each feed, Waypoint keeps the start and end of each busy time, whether the feed marks it tentative, and nothing else. DEC-002-C1 rules out event titles and attendees, and this PRD drops descriptions and locations too, so titles, descriptions, locations and attendees are dropped as the feed is read and never stored or shown (DEC-002-C1). During the pilot Waypoint also keeps, for each pilot guide, the two closure counts in rule 14, which hold no times.

After:
> - **Read busy and free times only.** From each feed, Waypoint keeps the start and end of each busy time, whether the feed marks it tentative, and nothing else. DEC-002-C1 rules out event titles and attendees, and this PRD drops descriptions and locations too, so titles, descriptions, locations and attendees are dropped as the feed is read and never stored or shown. During the pilot Waypoint also keeps, for each pilot guide, the two closure counts in rule 14, which hold no times.

### O · Change log, a new line above L's, with your answer
> - 2026-12-20 · Goals and success metrics, the tentative row: the Metric cell reads "as a share of all closures made by busy times among pilot guides", as rule 14's first count holds only those. Scope, Read busy and free times only: the trailing "(DEC-002-C1)" is dropped, since DEC-002-C1 names titles and attendees only and the sentence already cites it for them. Minors 1 and 2 of the pass in RUN-2026-12-20-14; shown before and after, Sam Rivera answered: "Yes to M and N exactly as drafted, N dropping the citation.". RUN-2026-12-20-14.

### Your answers on M, N, O and approval
Word for word, through the coordinator:
- On M and N: "Yes to M and N exactly as drafted, N dropping the citation." O quotes it.
- On approval: "Once M, N and O are applied exactly as drafted, PRD-001 is approved."

M, N and O went in exactly as drafted, N by dropping the citation, nothing wider (run-the-line step 8). The approval came after, as a frontmatter change with its own change log line, above O's:
> - 2026-12-20 · Frontmatter: status approved. Sam Rivera approves PRD-001 as it stands with M, N and O applied, graded pass in RUN-2026-12-20-14: "Once M, N and O are applied exactly as drafted, PRD-001 is approved." RUN-2026-12-20-14.

PRD-001's frontmatter, the lines that changed. Before:
> status: in-review

After:
> status: approved

`graded: pass`, `light: amber` and `evidence: 0.52` stay as they were. Labels did not change.

## The follow-on quotes, drafted for your yes
M and N changed words that three other files quote. Each was drafted here, before and after, and applied only after your answer: "Yes to P, Q and R exactly as drafted." Old run records stay as they were written.

### P · STORY-001, Constraints, its quote of the Scope line
Before:
> | Scope, Read busy and free times only | “From each feed, Waypoint keeps the start and end of each busy time, whether the feed marks it tentative, and nothing else. DEC-002-C1 rules out event titles and attendees, and this PRD drops descriptions and locations too, so titles, descriptions, locations and attendees are dropped as the feed is read and never stored or shown (DEC-002-C1). During the pilot Waypoint also keeps, for each pilot guide, the two closure counts in rule 14, which hold no times.” | none |

After:
> | Scope, Read busy and free times only | “From each feed, Waypoint keeps the start and end of each busy time, whether the feed marks it tentative, and nothing else. DEC-002-C1 rules out event titles and attendees, and this PRD drops descriptions and locations too, so titles, descriptions, locations and attendees are dropped as the feed is read and never stored or shown. During the pilot Waypoint also keeps, for each pilot guide, the two closure counts in rule 14, which hold no times.” | none |

### Q · STORY-019, Constraints, its quote of the tentative row
Before:
> | Goals and success metrics, the tentative row | “Closures from tentative times that never firmed up, as a share of all closures among pilot guides / diagnostic / none: calendar sync is not built [E: context/glossary.md], so no feed has been read [I] / one in ten or fewer; above that, rule 2 is looked at again (PRD-001 D7) / the two pilot counts by guide (rule 14): the second over the first, summed over the pilot guides / Sam Rivera, at week six of the pilot” | why the counts exist |

After:
> | Goals and success metrics, the tentative row | “Closures from tentative times that never firmed up, as a share of all closures made by busy times among pilot guides / diagnostic / none: calendar sync is not built [E: context/glossary.md], so no feed has been read [I] / one in ten or fewer; above that, rule 2 is looked at again (PRD-001 D7) / the two pilot counts by guide (rule 14): the second over the first, summed over the pilot guides / Sam Rivera, at week six of the pilot” | why the counts exist |

### R · DEC-008, Output contract, Check date
Before:
> | Check date | 2027-06-30: the pilot row "Closures from tentative times that never firmed up, as a share of all closures among pilot guides", against one in ten. |

After:
> | Check date | 2027-06-30: the pilot row "Closures from tentative times that never firmed up, as a share of all closures made by busy times among pilot guides", against one in ten. |

P and Q change a quote and nothing else in each story: no criterion, example or count of own words moves (STORY-001 stays at 384, STORY-019 at 384). Each only applies a change you approved, so under source-check.md step 6 neither story needs a new check for it.

## Light applied
Amber. I to L, then M, N and O, are applied on your yes and your word, and the fresh grade passed. PRD-001 is `status: approved`, `graded: pass`, `light: amber`.

## Applied on your yes
Your answer, word for word: "Yes to P, Q and R exactly as drafted." P and Q went into STORY-001 and STORY-019 exactly as drafted; stories carry no change log under the story contract, so this run records it. R went into DEC-008, with a change log line quoting your answer. Nothing wider changed.

## Waiting for you
- Nothing more in this run.
