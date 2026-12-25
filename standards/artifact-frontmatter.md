# Artifact frontmatter

Every artifact in a workspace starts with this YAML block. The chief (`run-the-line`) reads the state of the line from frontmatter alone, so a field that is wrong here is wrong everywhere.

```yaml
---
id: PRD-003                    # type prefix + zero-padded number, unique in the workspace
type: prd                      # see the type table below
title: Guide calendar sync
status: draft                  # draft | in-review | approved | superseded | retired
station: grill                 # the station that last worked it
owner: Sam Rivera              # a person, never an agent
links: [IDEA-007, DEC-012]     # ids this artifact depends on or answers
sources: [signals/2026-12-02-guide-interviews.md]
evidence: 0.72                 # share of claims labelled evidence (types that make claims)
updated: 2026-12-19
graded: pass                   # pass | fail | none
light: amber                   # green | amber | red: the light the last action ran under
---
```

## Fields

| Field | Required | Rule |
|---|---|---|
| `id` | yes | Prefix from the type table, a hyphen, three or more digits. Grill records may add a suffix: `PRD-001-grill`. Basis and results files: `STORY-001-basis`, `STORY-001-results`. |
| `type` | yes | One of the types below. |
| `title` | yes | Sentence case, 65 characters at most. A title holding a colon goes in quotes, or the frontmatter will not parse. |
| `status` | yes | `draft`, `in-review`, `approved`, `superseded` or `retired`. |
| `station` | yes | A station id from the workspace's `factory/line.yaml`, or `context` for context files, or `none` for the run record of a skill that is not a station, such as `start-here`. `context` is set up before the line runs (personas, segments), so it has no entry in `line.yaml`; its done-when is the Definition of done in `skills/build-personas/SKILL.md`. |
| `owner` | yes | A person's name. An agent never owns an artifact. |
| `links` | yes | A list of ids. Each must exist in the workspace. May be empty. |
| `sources` | yes | A list of workspace-relative paths or URLs. Each path must exist, and every path an `[E]` label cites is listed. May be empty for context written from an interview. |
| `evidence` | for claim types | A number from 0 to 1: claims labelled evidence divided by all labelled claims. |
| `updated` | yes | `YYYY-MM-DD`. |
| `graded` | yes | `pass`, `fail` or `none`. |
| `light` | yes | `green`, `amber` or `red`. |
| `remote` | with an outside tool | The address of the copy in that tool, set by its adapter. Never an id. |

## Types and prefixes

| Type | Prefix | Folder | Makes claims |
|---|---|---|---|
| idea | IDEA | `ideas/` | yes |
| research | RES | `research/` | yes |
| verdict | DEC | `decisions/` | yes |
| prd | PRD | `prds/` | yes |
| grill | PRD (suffix `-grill`) | `prds/` | no |
| model | MOD | `models/` | yes |
| design | DES | `designs/` | no |
| review | REV | `designs/`, `tests/` for a build, or beside its subject | yes |
| story | STORY | `stories/` | no |
| test | STORY (suffix `-basis`, `-results`, `-coverage`) | `tests/` | no |
| bug | BUG | `tests/bugs/` | no |
| release | REL (suffix `-epic`, `-build`, `-verdict`, `-facts` and the launch pieces) | `launch/REL-n/`; the epic and the build brief in `stories/`, the verdict in `tests/` | no |
| decision | DEC | `decisions/` | yes |
| metric | MET | `record/` | yes |
| persona | PER | `context/personas/` | yes |
| context | CTX | `context/` | yes |
| risk | RISK | `prds/` or `models/` | yes |
| run | RUN | `factory/runs/` | no |

`bug`, `persona`, `context`, `risk` and `run` are additions to the core list so that every file the line writes can be checked the same way.

## Status rules

- `approved` needs `graded: pass` and an owner who is a person.
- `superseded` needs a link to the artifact that replaced it.
- An artifact in a station the line counts as done must be `graded: pass`. `npm run check` fails otherwise.

## Claim labels in the body

Claims are labelled inline so the evidence share can be counted. A label written to talk about labels, as in a test-age line, a change log line or this standard, goes in backticks, `[I]`, and is not counted; the workspace check fails a bare label in a change log:

- `[E: signals/2026-12-02-guide-interviews.md]` evidence, with its source
- `[I]` inference, with the reasoning in the sentence
- `[A]` assumption

`evidence` in the frontmatter is the count of `[E: ...]` over the count of all three labels, rounded to two places. It is counted, never typed from memory, so it matches the labels exactly: the workspace check recomputes it and fails on any mismatch beyond rounding, because a share near a line such as 0.60 decides what an artifact is.

What counts as a claim, and what an `[E]` may cite:

- **A claim is a line that says something is true about people, the product or the world.** Headings, change log lines, validation plan lines and question lines (open questions included) are not claims and carry no label.
- **Put the reasoning inside the labelled line.** An `[I]` followed by an unlabelled sentence that carries the reasoning hides a claim from the count.
- **Cite the file that holds the claim**, the one that makes it rather than one that repeats it. When a line joins two facts from two files, give each part its own label.
- **Cite the signal, not the summary.** A persona or idea that rests on a signal is a summary of it; cite the signal itself.
- **What a council member said is a record of the meeting, not evidence.** Point to it as `(council transcript)` with no label, so it does not count towards the evidence share. Only signals and other sources about the world earn an `[E]`. The same holds for a research lens's return: name the lens in words and point to `(lens returns)` with no label, and label the claim it carries from the source the lens cites.
- **A run's `input.md` is never evidence.** It holds the doer's working, which the grader never reads. Test results a skill produces go in their own named file in the run folder, such as `calibration.md`, `safety-scan.md`, a set-up's `interview.md` or a triage table; those files are outputs and may be cited.
- **A person's answer is evidence when it is written down where the grader can read it.** Quote it in the artifact word for word, as "Sam Rivera answered: ...", and label it with the person's name and the date: `[E: Sam Rivera, 2026-12-05]`. Only a first-hand fact about their own work is evidence this way; their belief about customers, the market or the future is `[A]`. A decision that outlives the artifact goes in `decisions/`.
- **A quote is word for word.** On a line that cites one text file, any quote of three words or more must appear in that file; `npm run check` fails otherwise. Mark a cut with `...`. A paraphrase carries no quote marks.
