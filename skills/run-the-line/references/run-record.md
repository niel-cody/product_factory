# The run record

One folder per station worked: `factory/runs/RUN-<date>-<n>/`. The date is today as `YYYY-MM-DD`; `n` is one more than the number of run folders already dated today. Three files always sit in it, and some runs add more.

| File | Written by | Holds |
|---|---|---|
| `input.md` | The chief before delegating, or the skill when run alone | What was asked, the station, the skill and exactly what it was given |
| `outputs.md` | The chief after grading, or the skill when run alone | A path for every output, the grade, the light applied and what happened next |
| `grader.md` | verify-before-send | The grade table, findings and the exact grade line (see the end of this page) |
| `audit.md` | The doing skill, before handover | Every line its self-audit changed, with the reason (`standards/output-contract.md`) |
| A transcript | The doing skill, as it goes | Every turn of an interview or a council, word for word, such as `grill-transcript.md` |
| Named test results | The doing skill | Checks it ran, such as `calibration.md`, `safety-scan.md` or `triage.md`; these are outputs and may be cited |

This page is the one place these rules live. Station skills point here rather than repeat them.

`input.md` holds the run's id. Any other file in the folder that a skill writes as an output carries `run` frontmatter too, with the run's id and a suffix, so every file can be checked the same way: `grader.md` takes `-grade` (verify-before-send sets its shape), and a transcript, such as `grill-transcript.md` or `council-transcript.md`, takes `-transcript`. Write paths as code, workspace-relative, rather than as links, so the record reads the same from any folder.

## input.md

```markdown
---
id: RUN-2027-03-08-1
type: run
title: IDEA-002 at station prd
status: draft
station: prd
owner: Sam Rivera
links: [IDEA-002, DEC-058]
sources: [decisions/DEC-058-release-1-is-solo-guides-only.md]
updated: 2027-03-08
graded: none
light: green
---

# IDEA-002 at station prd

## Asked
Write the release 1 PRD, solo guides only, and its risk register. Sam Rivera, 8 March 2027.

## Station
prd (stage define), skill write-prd. also_if read as yes, so risk-register runs too: the idea
touches personal data ("Reading busy and free times only, never event titles or attendees",
quoted from IDEA-002).

## Inputs passed
- idea: `ideas/IDEA-002-guide-calendar-sync.md`
- needs: `decisions/DEC-002-guide-calendar-sync-verdict.md`, with its scope cut in `decisions/DEC-058-release-1-is-solo-guides-only.md`
- done_when: as in `factory/line.yaml`
- workspace: the workspace root

## Gate
- Action class of the station's write: write-workspace-draft
- Autonomy level: 1
```

`owner` is the workspace owner from `.factory/config.yaml`, because an agent never owns an artifact. When the run closes, set `graded` and `light` here to match the grader's last line and the light applied, and set `updated`.

## A transcript

A transcript takes the same fields as `input.md`:

- `id`: the run's id with `-transcript`, such as `RUN-2027-03-10-1-transcript`.
- `type: run`, a title naming the session and its subject, `status: draft`, and the run's `station`.
- `owner`: the workspace owner, as for `input.md`.
- `links`: the artifact the session worked on and the record it fed, such as `[PRD-002, PRD-002-grill]`.
- `sources`: every file the session read before or during its questions.
- `updated`, then `graded: none` and the run's `light`.

No `evidence` field, because a run makes no claims. Headings follow house style, with no full stops. A transcript is kept word for word: a later fix to its frontmatter or headings is noted under its title, and no turn is changed.

## outputs.md

```markdown
# Outputs of RUN-2027-03-08-1

## Outputs
- PRD-002: `prds/PRD-002-calendar-sync-for-solo-guides.md`
- RISK-002: `prds/RISK-002-calendar-sync-for-solo-guides.md`

## Grade
GRADE: pass LIGHT: green

## Light applied
Grader green; class write-workspace-draft green; applied green.

## What happened
Level 1: stopped after one station and showed the PRD and its register. Next station: grill.

## Waiting for you
Nothing.
```

For an Amber stop, "Waiting for you" holds the exact change: the file, the field or section, the text before and the text after, or the exact external write. The person approves that change and nothing wider.

## A skill run alone

A station skill a person calls by name, outside the chief, writes the same run folder in the same shape: `input.md` with the frontmatter above, and `outputs.md` with the same headings. Until a grader has run, the Grade section of `outputs.md` reads "Not graded yet". The skill then hands its output to verify-before-send, which writes `grader.md` into that folder, and the skill fills in the grade.

## After the grade

- **Pass:** copy `graded: pass` and the light applied into every output's frontmatter: `light: green` unless the class light is stricter.
- **Fail:** set `graded: fail` and `light: red` on every output, and record the grade in this run's `outputs.md`. The rework never goes in this folder. It opens a new run folder whose `input.md` links the failed run, and a fresh grader grades it there. A rework fixes every finding, then sweeps the whole output for each kind of fault the grade named, because a grade lists the lines it found, not every line like them. After a second fail, the person's own edits go in a further new folder with a fresh grader in the same way.

One folder holds one grade, so the trail reads in order. In the Waypoint example, PRD-002's grill failed in `RUN-2027-03-10-1`, its reworks failed in `RUN-2027-03-18-1` and `RUN-2027-03-22-1`, and it passed in `RUN-2027-03-24-1`.

## The light applied

| Grader says | Class light | Applied |
|---|---|---|
| pass, green | green | green |
| pass, green | amber | amber |
| pass, amber | green or amber | amber |
| any | red | red |
| fail, any light | any | red |

A class's light is its entry in `factory/reversibility.yaml` `classes`, unless `promotions` lists it as Green and the autonomy level is 3 or more. A class not listed takes `default`.

## Autonomy levels in the chief

| Level | After a pass and Green | After Amber | After fail or Red |
|---|---|---|---|
| 1 Copilot | Stop and show; the person says go on | Queue and stop | Stop and ask |
| 2 Line | Move to the next station | Queue and stop this idea | Stop and ask |
| 3 Trusted stations | Move on; promoted classes count as Green | Queue and stop this idea | Stop and ask |
| 4 Factory | As level 3 in chat; the runner handles the schedule | Queue for the weekly batch | Stop and ask |

## Reading the grader's line

Take the last non-empty line of `grader.md`. It must match exactly:

```
GRADE: (pass|fail) LIGHT: (green|amber|red)
```

Anything else (no line, extra words, a second grade) counts as fail and Red, and the chief says the grader's output could not be read. A grader that cannot be parsed is treated as a grader that said no, because the safe failure is a pause.
