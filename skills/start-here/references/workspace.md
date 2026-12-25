# The workspace

What set-up creates. Show this tree to the person before writing anything, with any change their answers made, and create only what is missing.

```
<workspace>/
├── .factory/config.yaml       adapters, product name, owner, vertical starter, teach mode
├── context/
│   ├── product-brief.md       what the product is, for whom, why now
│   ├── strategy.md            goals, bets, constraints, what we will not do
│   ├── glossary.md            the product's own words
│   ├── segments.md            written by build-personas
│   └── personas/              written by build-personas
├── signals/                   raw input: notes, transcripts, tickets, reviews, CSVs
├── ideas/
├── research/
├── prds/
├── models/
├── designs/
├── stories/
├── tests/
├── launch/
├── decisions/
├── record/
│   ├── track-record.md        every call, read back on its check date
│   └── metrics/               CSV exports or snapshots
└── factory/
    ├── line.yaml
    ├── reversibility.yaml
    └── runs/                  one folder per run
```

Empty folders get a `.gitkeep`, so git keeps the shape.

## Where each file comes from

| File | Source | Rule |
|---|---|---|
| `factory/line.yaml` | copy of `line/line.yaml` | Then shaped by the role and product, with the diff shown |
| `factory/reversibility.yaml` | copy of `line/reversibility.yaml` | Left at the defaults. `promotions: []` |
| `.factory/config.yaml` | copy of `line/config.yaml` | Filled from the interview |
| `record/track-record.md` | written fresh | The header row only, plus the set-up row |
| `context/*.md` | written from the interview and signals | Outline shown first |

The `line/` folder sits at the root of the factory install, two levels above this skill.

## The config, filled in

| Field | From | Default if not answered |
|---|---|---|
| `product` | interview, product branch | none: ask, because every file names it |
| `owner` | interview, who is setting up | the person running set-up |
| `vertical` | matched starter folder, if one exists | `custom` |
| `adapters.ideas`, `docs` | tools branch | `files` |
| `adapters.designs` | tools branch | `html` |
| `adapters.metrics` | tools branch | `csv` |
| `adapter_targets` | tools branch: the repo, project or page an outside tool writes to, for each slot that uses one | left out |
| `teach` | asked at the end | `true` for a founder or a newcomer, `false` otherwise |
| `autonomy_level` | fixed | `1` |
| `setup_role` | first question | `pm` |

Optional, any mode: `pronouns`, a map from a person's name to the pronouns they have stated (`"Ana Ruiz": "she, her"`). A line that names the person may then use the pronouns listed for them. Without an entry, every file writes the person's name, or they, and the workspace check fails on he, him, his, himself, she, her, hers or herself, except inside backticks or a quote, or on a line whose evidence label cites a file that holds the word.

Team mode adds `station_owners`, a map from station id to a person, and `amber_approvers`, the people who may approve Amber actions, and writes `context/conventions.md` (see `roles.md`).

## The track record header

```markdown
# Track record

| Date | Skill | Artifact | Call | Confidence | Check date | Outcome | Note |
|---|---|---|---|---|---|---|---|
```

## Context file frontmatter

Each context file is an artifact of type `context` with a `CTX` id, `station: context`, the person as owner, and `sources` listing every signal it cites. An interview answer about the person's own work (their team, their prices, what they decided) is quoted word for word and labelled `[E: Name, YYYY-MM-DD]`, as `standards/artifact-frontmatter.md` sets out. A belief about customers, the market or the future is `[A]` even when the person said it, because their saying so is evidence of the belief, not of the fact. An honest assumption beats a dressed-up guess.

| File | Holds |
|---|---|
| `product-brief.md` | The product in one line; who uses it and who pays; the problem; why now; stage (idea, early, live, scaling) |
| `strategy.md` | The goal for the next six to 12 months and its measure; two or three bets; constraints; what we will not do |
| `glossary.md` | The product's own words, each with a plain meaning, taken from signals where people use them. `[E]` only where a source says what the word means; read from use, it is `[I]` |

## An existing workspace

If `.factory/config.yaml` already exists, set-up is a resume. Read the config, list what is missing against the tree, and offer to fill only that. A change to a file that already exists is shown as a diff and waits as Amber.
