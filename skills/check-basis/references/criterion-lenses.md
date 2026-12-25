# The criterion lenses

The questions `check-basis` puts to each acceptance criterion. The five lenses carry the same names as the grill's [gap lenses](../../grill-me/references/gap-lenses.md), so a tester can see at a glance what the grill already settled for the PRD's rules. The grill asks them of rules; this step asks them of criteria, where a rule meets one case. The examples use Waypoint's STORY-026.

## Before you ask

- **Look for the answer first.** Read the story's brief, open questions and Out of scope, the PRD's decisions and the grill record. A lens a source already answers is no gap; a lens the story hands to another story by id is no gap here either.
- **Skip lenses that do not fit**, quietly. Edges on a wording rule, or who and where on a sum everyone sees alike, find nothing.
- **One gap, one id.** If one lens hits several criteria, write one gap and list each criterion it touches.

## The five lenses

| Lens | Ask of the criterion | STORY-026 |
|---|---|---|
| **Refusals** | Is there a negative? What must be refused, with what message, and what must not change when it is? | AC3 refuses a link it cannot read and saves nothing. It has words for a link that opens nothing, and `connect-refused.html` has them for a web page. A file that is not a calendar has none, so this is a decision for the owner |
| **Edges** | Zero, blank, one, exactly the limit, one over, very large, decimals, the first and last minute | E5 and E6 touch the start and the end, and E4 runs one minute over the end. No row runs one minute over the start. Rule 9 says what happens, so this is a criterion gap with an oracle |
| **Who and where** | Each role and each place: who may, who may not, and where a person allowed in one place is refused in another | AC1 names invited guides, and E12 tries one who is not. AC8 says what support sees. Who else may connect a calendar is handed to STORY-031, so no gap here |
| **States and timing** | Archived or deleted, already open, two people at once, something changing between two steps, failure part way through | AC4's calendar may read now and fail later. Rule 17 covers it and STORY-030 holds it, so no gap here |
| **Knock-on effects** | What happens to money, quantities and other records, and to anything that leaves the product: a receipt, a message, a report, a payout | AC5 closing a departure with bookings touches Rule 13. Out of scope hands clashes to STORY-028, so no gap here |

## Edges in full

For any criterion with a count, an amount, a time or a limit, check the basis or the story's examples hold a row for each that applies:

| Edge | Ask |
|---|---|
| Nothing | Zero, blank, not set, never connected |
| One | A single item, the smallest step |
| The limit | Exactly on it, one under, one over |
| Very large | Many items, a long name, a big amount |
| Fractions | Decimals, rounding, part units |
| Boundaries in time | Ends the minute the other starts; starts the minute it ends; all day; over several days; across midnight or a time zone |

An edge with no row and no oracle is a question. An edge whose result a rule settles is a criterion gap: propose the row with its values and the rule.

## Two more checks

- **Untestable wording.** "Quickly", "clearly", "where possible", "as needed" cannot fail a test. Propose a value with its oracle, or ask for one. "Refuses it at once" in AC3 passes: the refusal comes when the guide connects the link, not at a later read.
- **Arithmetic with no example.** A criterion with sums, times, quantities or money and no worked row is a gap even when the rule is clear, because the row is where a wrong sum shows. Propose the row, calculated from the rule, sum shown.

## Oracles

An oracle is a source that says what is expected without anyone deciding it now:

- the PRD: a rule, a scope line, a who may change it row;
- a decision in `decisions/` or the PRD's Decisions section;
- a screen in `designs/PRD-n/`, for what is shown and the words;
- a worked example in the story or a model;
- the product's own consistency: the same action giving the same result elsewhere, cited by where.

What a build does is never an oracle, because a test that expects the build's behaviour proves nothing. A gap with none of these is a decision for the owner.

## Ranking consequence

High: money, permissions, and what is stored, shown or exported about a person. Then what customers see, then what staff see. A gap that blocks several criteria ranks above one that blocks one.
