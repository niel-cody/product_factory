# The Product Factory

**The product team you never had.**

A free, open-source factory of AI skills from Pixie Dust Industries. It takes a product person from a raw idea to research, a tested spec, a prototype, build-ready stories, tests, a launch and a measured result, in any industry, with any AI agent, and with a person signing off everything that counts.

Do the product work you have always wanted to do.

## The five-minute start

You need an AI agent that can read and write files in a folder: Claude Code, Codex, Gemini CLI, OpenCode, Cursor or similar.

In Claude Code, run the two plugin commands under [Install](#install) and go to step 3. In any other agent, start here.

1. **Get the files.** Clone this repo, or download it as a zip and unzip it.

   ```bash
   git clone https://github.com/niel-cody/product_factory.git
   ```

2. **Open your agent in the folder.** Start your agent with `product_factory` as its working folder. It reads `AGENTS.md` and finds the skills under `skills/`.

3. **Say "start here".** The `start-here` skill gives you a ten-minute tour on the worked example, a travel marketplace called Waypoint, before it asks you anything. Then it sets up your own workspace and takes one real idea of yours to a graded PRD.

4. **Or watch the line run.** Say "run the line on IDEA-002 in examples/waypoint". The chief reads where the idea stands, works the next station, has a separate grader check it, and stops when a person has to sign.

That is all. No account, no server, no key beyond the one your agent already uses.

### Using the skills without installing anything

Every skill is a folder with a `SKILL.md` and a `references/` folder. Any agent can use one by reading it:

- In any agent: "Read `skills/write-prd/SKILL.md` and follow it for my idea."
- In a chat app with no file access: paste the `SKILL.md` and the reference files it links to, then your request.

Installing (below) only saves you pointing at the file.

## Install

In Claude Code it is a plugin: two commands, then say "start here". Two of the other paths are free. Grilling, councils and grading are better on frontier models; the skills still run on smaller ones, with weaker judgement. Each skill's `tested-on` field says which models it was proven on.

| Agent | How |
|---|---|
| Claude Code (plugin) | `/plugin marketplace add niel-cody/product_factory`, then `/plugin install product-factory@pixie-dust-industries`. |
| Gemini CLI (free tier) | Clone the repo, run `gemini` in it, and say "read AGENTS.md" first. |
| OpenCode (any model) | Clone the repo and run `opencode` in it; it reads `AGENTS.md` itself. |
| Codex, Cursor and others | Clone the repo and open it; `AGENTS.md` points the agent at the skills. |

`npm run package` builds zips for chat apps and for agents that read `.agents/skills/`. You need them only if your agent cannot open a folder.

## How it works

Work moves along a line of stations, from first signal to measured outcome. Each station has a skill, its inputs, its output and its evidence of done. A grader that is not the doer checks every output. Every action carries a light: Green runs alone, Amber waits for you, Red stops and asks. The loop closes on a person.

```
signal → research → verdict → PRD → grill → model → prototype → design review
       → stories → test basis → ready → build → verify → launch → measure → read-back
```

Your work lives in plain files in your own folder: context, signals, ideas, PRDs, stories, runs and a track record. Nothing leaves it unless you say so.

## What is here

| Folder | What it holds |
|---|---|
| `skills/` | One folder per skill |
| `line/` | The default line, gate and config a new workspace copies |
| `standards/` | How skills and artifacts are written and graded |
| `examples/waypoint/` | The worked example: a travel marketplace, from first signal to measured result. Start with its `TOUR.md` |
| `examples/ledgerline/`, `examples/carecall/` | Two small examples, in money and in health: one idea each, signal to stories |
| `verticals/` | Starters for nine industries: segments, rules that set off a risk review, metrics and words, each with its source |
| `adapters/` | How the line reads and writes files and tools |
| `runner/` | Runs the line without a chat window, or makes an empty workspace. It changes nothing unless you say so |
| `councils/` | How a council of lenses tests a decision |

## Licence

Apache-2.0. See `LICENSE` and `NOTICE`.
