# Instructions for any agent working in this repo

This repo is the Pixie Dust Industries Product Factory: a free, open-source factory of AI skills for product people in any industry. These instructions hold for every agent, whatever the client.

## If you are here to use the factory

Most people opening this folder want to do product work, not change the factory. For them:

- The skills are in `skills/<name>/SKILL.md`. When a request matches a skill's description, read that `SKILL.md` and follow it, reading the reference files it links to as it goes.
- Not sure which skill? Read `skills/factory-compass/SKILL.md`; it names the right one.
- New here, or "start here"? Follow `skills/start-here/SKILL.md`.
- The worked example is `examples/waypoint/`. Treat it as read-only during the tour; work on the person's own ideas in their own workspace folder.
- The rules below are for changing the factory itself.

## Read first (to change the factory)

1. `standards/` holds the rules every skill and artifact follows: `skill-standard.md`, `house-style.md`, `output-contract.md`, `artifact-frontmatter.md` and `grader-rubric.md`.
2. `line/line.yaml` is the line every workspace starts from.
3. `CONTRIBUTING.md` says how a change gets in.

## Rules

- **Run `npm run check` before every commit.** Fix what fails. Never skip or weaken a check.
- **House voice everywhere**: British English, no em dashes, no buzzwords, short plain sentences, sentence case. Commit messages too.
- **Skills follow `standards/skill-standard.md`**: seven sections in order, under 150 lines, description 300 to 450 characters (cap 500) with trigger phrases and do-NOT cases.
- **Skills never name a vendor in their workflow.** They work through adapters (`adapters/`). Files are the default.
- **Skills never assume an industry.** Industry knowledge lives in `verticals/`.
- **Every example is invented.** No real people, customers or companies in `examples/`.
- **A person owns every artifact.** An agent never appears as an owner.
- **Counts are generated, never typed.**
- **When a description changes, re-run the routing eval** (`evals/README.md`). `npm run check` fails until you do.
- **Never commit anything in `_private/`.** It is gitignored; keep it that way.

## Branches

`main` is what people install, so a push there reaches everyone who updates the plugin. Work on a branch and open a pull request. Nothing merges into `main` without the owner's yes.

The website is built from this repo but lives in its own.

## Layout

| Folder | What it holds |
|---|---|
| `skills/` | One folder per skill |
| `standards/` | The rules |
| `adapters/` | How skills reach each tool, one folder per adapter |
| `councils/` | Design lenses, leadership seats, the chair, persona templates |
| `verticals/` | Industry starters |
| `line/` | The defaults a new workspace copies |
| `examples/` | Complete example workspaces; Waypoint is the main one |
| `runner/` | The optional headless CLI |
| `evals/` | Routing and quality evals and their runs |
| `scripts/` | The checks and generators |

## What waits for a person

Merging into `main`, publishing a release or package, sending anything outside the repo, deleting outside the repo or rewriting published history, and spending money.
