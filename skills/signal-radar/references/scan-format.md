# Scan format

Both files are dated logs, not artifacts on the line, so they carry no id. A row's link stands in for its evidence label; label any claim outside a row as `standards/artifact-frontmatter.md` sets out. A link is a web address or a workspace path with the row, ticket or section.

## Strength of one item

| Strength | The item is |
|---|---|
| 1 | One person, once; or something passed on second-hand; or a company's claim about itself |
| 2 | One person's first-hand account of what happened, with detail; or two people in one source |
| 3 | Three or more separate people in one source |
| 4 | A count over a stated period, with how it was counted |
| 5 | Five or more separate people who left or did not buy, each giving this as the reason; or one confirmed breach of a safety or legal rule |

These steps follow the ladder in `feedback-to-idea`, which rates a whole idea. This one rates a single item. Never add items up into a score. Count only people who say it: a reason you read into a note does not raise the level. The same rows get the same strength in every file.

A page that copies another page is the same item. Find the first one and link that.

## The independence test

Two kinds of source agree only when different people are behind them. A person who raises a ticket, gives an interview and leaves a review is one voice three times. For each pair, check:

1. **Dates and details.** Could the review be about the event in the ticket?
2. **Who was asked.** Were the people interviewed picked from those who had complained?
3. **Where the count comes from.** A count of tickets and a ticket from that count are one source. Two counts over the same weeks may hold the same cases.
4. **The same problem.** Two people who use the same word may want different things.

Write the reason they are different people. If the files cannot show it, write "cannot tell", monitor the candidate, and name the one question that would settle it.

## One idea

```markdown
# Signal on IDEA-<n>, <date>

**Answer:** <stronger, weaker or unchanged, and why, in two lines>
**Baseline:** <the idea's strength and newest source today>
**Confidence:** <band, and what would change it>  **Trade-off:** <what this did not look at>  **Check date:** <date>

## For
| Item | Link | Date | Strength and why |

## Against
| Item | Link | Date | Strength and why |

## Already in the idea
<One line: what was found again and not counted.>

## Not reached
<Source, reason, what it might hold.>

## Files in the window
<Every file in signals/ and record/metrics/: how it was used, or "nothing on this".>
```

## A gap scan

```markdown
# Gap scan, <date>

**Answer:** <what is missing from the backlog, in two lines>
Window: <from> to <to>. Last scan: <date, or none>. Next scan: <date>.

## Already known
| Idea or theme | State | New evidence in this scan |

## Candidates
| Candidate | Closest match | Items: link, date, strength | Different people? | Ending | Review date |

## Raised
<For each: the problem in one line, baseline, trade-off, confidence, check date, and the paths for feedback-to-idea.>

## Sources
<Searched, with how many rounds. Not reached, with the reason. Items cut for length.>

## Files in the window
| File | How it was used, or "nothing on this" |
```
