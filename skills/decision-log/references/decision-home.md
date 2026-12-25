# The decision's home

Where each decision lives, which shape it takes, and how to read the log before a new call. This skill defines no shape of its own: it points to the two the factory already has, so every file in `decisions/` reads the same way whichever skill wrote it.

## Which home, which shape

| The decision was reached by | Its home | Its shape |
|---|---|---|
| A council (convene-council, or idea-to-verdict through it) | `decisions/DEC-n-<slug>.md` | [decision-record.md](../../convene-council/references/decision-record.md) |
| A grill in PRD mode, and other decisions rest on none of it | The PRD's Decisions section, as `PRD-n D<k>` | the Decisions entry in write-prd's [prd-format.md](../../write-prd/references/prd-format.md) |
| A grill, and it is a root decision (scope, a metric, a rule about money, safety or personal data, anything another decision rests on) | `decisions/DEC-n-<slug>.md`, with the PRD entry naming the file | "Root decisions and their files" in grill-me's [grill-record.md](../../grill-me/references/grill-record.md) |
| A person in any other way: a meeting, an owner's ruling on stories, a call recorded after the fact | `decisions/DEC-n-<slug>.md` | the same root decision shape, with `station` set to the station of its subject, or `none` |

Both shapes hold the same core: context in labelled lines, the options with what each gives up, the choice, who decided and when, confidence, a check date with what is read, a status, links and a change log. A council record adds the roster, findings, clashes and changes required; a root decision file stays short. When a file is missing any core part, say which, and add it before anything else.

## One home, and pointing at it

- **Cite by id and one-line call.** An idea, PRD, story or review that relies on a decision names its id and, at most, its call in one line. It never copies the context, options, confidence or check date, because those are the parts that change, and a copy does not change with them.
- **A PRD entry for a root decision** is one line that ends by naming the file. The file holds the options and the context. When the entry and the file disagree, the file holds, and the entry goes on the impact list.
- **A restatement found without an id** (the same call written out in a story or a deck) goes on the impact list as a proposal to replace it with a pointer.
- **Numbers.** Take the next `DEC` number through the files adapter: the highest existing plus one, never reused, even from a reversed decision.

## Status, in two places

| Where | Values | Who sets it |
|---|---|---|
| Frontmatter `status` | `draft`, `in-review`, `approved`, `superseded`, as `standards/artifact-frontmatter.md` sets | `approved` only by the owner; `superseded` by this skill, with a link to the file that replaced it |
| The decision's own status (the body's status line, or a council record's sign-off block) | `held`, `reversed`, `superseded`; a council record reads `proposed` until signed | the person; this skill writes what they decided |

A reversed decision has no frontmatter value of its own, so its frontmatter reads `superseded`, linking the file that reversed it, and its body status line reads `reversed`. That keeps the frontmatter check whole and lets check-factory find reversals by the status line.

## Reading before a call

Before any decision is written, by this skill or by one that calls it:

1. List `decisions/` by frontmatter: id, title, status, links, updated.
2. Pick out every file whose title, links or subject touch the same question. Read the PRD's Decisions section and change log for the subject, and the track-record rows for those ids.
3. Order them: **reversed first, then superseded, then held, then draft or in-review.** Reversals first because they show where judgement on this question has already been wrong.
4. For each, one line: the id, its call, its status and date, and how the new call relates to it: the same, narrower, contradicts it, or rests on it.

A new call that contradicts a held decision is not recorded until the person says whether it supersedes that one. A new call that is the same as a held decision is not recorded twice: point at the existing file.

In the Waypoint example, a question about when a moved departure is checked finds PRD-002 D6 (reversed) first, then D11 (held), which reverses it and holds the call as it now stands.

## Read-back mode

Show the log in this order, one line each, and write nothing:

1. Reversed decisions, with the lesson from their track-record row.
2. Superseded decisions, each with the file that replaced it.
3. Open rows whose check date is on or before today: the call, its confidence, and what was to be read.
4. Held decisions with a check date in the next 30 days.
5. Drafts and decisions in review, waiting for their owner's sign-off, oldest first.

Asking the person for outcomes on due rows is check-factory's job: name the rows and offer it.
