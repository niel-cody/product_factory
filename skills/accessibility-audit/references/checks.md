# The ten checks and the finding format

Work in this order. **Needs** says what a check cannot run without: B a browser you can drive, S the page source, P a picture. Numbers are WCAG 2.2 success criteria, with their level. A criterion not listed here may still apply; look it up before you cite it.

| # | Check | Do this | A problem looks like | Criteria | Needs |
|---|---|---|---|---|---|
| 1 | Keyboard only | Put the mouse away. Finish the flow with Tab, Shift+Tab, Enter, Space, arrows and Escape. Press Enter in every field and on every tick box: it can send the form | A control you cannot reach or work; focus you cannot get out of; no way past a repeated menu | 2.1.1 A, 2.1.2 A, 2.4.1 A | B |
| 2 | Focus order and visibility | Tab again, watching where focus goes. Open and close every dialog | Focus jumps about, vanishes, hides behind a sticky bar, or is lost when a dialog closes | 2.4.3 A, 2.4.7 AA, 2.4.11 AA | B |
| 3 | Names, roles, states | Read the accessibility tree, or the source, for every control, image and heading | A button with no name, two that share one, an open or chosen state shown only by looks, a heading that is only big text | 1.1.1 A, 1.3.1 A, 2.5.3 A, 4.1.2 A | B or S |
| 4 | Announced changes | Trigger every message that appears without a page load: saved, refused, loading, results found. After a full page load, 4.1.3 does not apply: check that the message is in view and that focus or the page title says what happened | The message shows but is not in a live region and does not take focus. A setting that moves the page by itself | 3.2.1 A, 3.2.2 A, 4.1.3 AA | B or S |
| 5 | Contrast | Measure with `scripts/contrast.mjs`. Look for meaning carried by colour alone | Text under 4.5:1; large text under 3:1 (24 px, or 18.66 px bold, and up); control edges, icons or focus under 3:1 where they are needed to use it | 1.4.1 A, 1.4.3 AA, 1.4.11 AA | B, S or P |
| 6 | Zoom and reflow | Set zoom to 200%, then the window to 320 CSS px wide. Then widen the text spacing: lines 1.5, paragraphs 2, letters 0.12, words 0.16 times the font size | Text cut off or overlapping; content lost; scrolling sideways to read a line (maps, wide tables and similar are allowed) | 1.4.4 AA, 1.4.10 AA, 1.4.12 AA | B |
| 7 | Target size | Measure small controls. Look for anything that only works by dragging | Under 24 by 24 CSS px, with none of the exceptions (enough space round it, a link in a sentence, an equal control elsewhere); a drag with no other way | 2.5.7 AA, 2.5.8 AA | B or S |
| 8 | Motion and timing | Wait on each page. Look for time limits, movement and flashing | A limit that cannot be extended; movement over five seconds that cannot be paused; more than three flashes a second | 2.2.1 A, 2.2.2 A, 2.3.1 A | B |
| 9 | Errors and labels | Submit each form empty, then wrong | An error not in words or not beside its field; a label that is only placeholder text; asked twice for the same thing; no chance to check before paying or deleting | 3.3.1 A, 3.3.2 A, 3.3.3 AA, 3.3.4 AA, 3.3.7 A, 3.3.8 AA | B; S in part |
| 10 | Words | Read titles, headings and links alone, out of context | "Click here"; one thing with two names; a page title that does not say the page; no page language | 2.4.2 A, 2.4.4 A, 2.4.6 AA, 3.1.1 A, 3.2.4 AA | S or P |

Sound or video on a page adds captions and a transcript or description (1.2.1 to 1.2.5) and a way to stop sound that starts by itself (1.4.2 A).

Two traps:

- Good advice is not always a criterion. If nothing at A or AA covers it, write `advice, no criterion` and never cite a near miss. A 44 px target and animation that respects reduced motion are AAA.
- Text in a control that cannot be used yet has no contrast minimum. Check that it truly cannot be used.

## The audit file

```markdown
# Accessibility audit: <flow or release>

**Top line:** <the worst thing a person cannot do, and how many findings there are>
Build: <name and version>, <date>. Means: <browser and version, source, screenshots>.
Checked: <flows, pages, states>.
This lists the problems found. It does not show that there are no others.

## Findings
| Id | Severity | Page and element | What a person cannot do | Criterion | How it was seen | Smallest fix |

## Results by check
| Check | <flow 1> | <flow 2> |

## Not tested
- <what>: <why>, <who could test it>

## Scan
<tool, version, results confirmed, false alarms; "a scan finds a minority of the problems"; or "no scan was run">

## Contract
Baseline, trade-off, confidence, check date: one line each.
```

Ids run A01, A02 and on, and are never reused, so `tests-to-bugs` can cite them.

## A worked finding

An example in the finding format, from Waypoint's prototype for PRD-002, whose design review noted that four buttons share one name.

| Id | Severity | Page and element | What a person cannot do | Criterion | How it was seen | Smallest fix |
|---|---|---|---|---|---|---|
| A01 | high | `clashes.html`, the four "This is my Waypoint booking" buttons | A guide using a screen reader cannot tell which clash a button marks, so they can put the wrong date back on sale | 2.4.6 AA | Tabbed through the page; all four are read out with the same name `[E: designs/PRD-002/clashes.html]` | Add the date and time to each button's accessible name |

A weak version of the same finding: "Buttons need better labels (4.1.2)." It names no person and no harm, and the criterion is wrong: each button does have a name, it just does not describe which clash.
