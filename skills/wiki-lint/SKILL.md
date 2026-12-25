---
name: wiki-lint
description: >-
  The brain's regular tidy: finds broken links, pages nobody can reach, lines with no source, old
  pages, two pages for one thing and claims that now conflict, fixes the safe ones and proposes the
  rest. Use for "tidy the brain", "check the wiki for broken links", "is the brain out of date",
  "clean up our notes pages". Do NOT use for the weekly look at calls and personas (use
  check-factory) or to add a source (use wiki-ingest).
license: Apache-2.0
metadata:
  tier: scheduled
  stage: learn
  station: "any"
  status: new
  tested-on: claude-opus
user-invocable: false
---

# Tidy the brain

## What it is

A script finds what is broken, then you read for what a script cannot see. It does the wiki clean-up that every team means to do.

**The one principle: mend the links, never the meaning.** A repair that changes what a page says goes to a person, because a tidy page with a lost disagreement is worse than an untidy one.

## The map

| Reads | Writes |
|---|---|
| Everything in `brain/` | Missing index lines, broken links with one clear target, and a source note's missing links to pages that cite it |
| The folders `brain/README.md` lists as `source_folders`, for files not read yet | One line in `brain/log.md` |
| Other markdown in the workspace, for a claim label that cites the brain | Any other repair in `brain/`, only after a yes |

All through the files adapter. The rules it checks: [page format](../wiki-ingest/references/page-format.md). Each check, and how to do it without the script: [checks](references/checks.md).

## Mode

- **Runs alone (Green, `write-workspace-draft`):** the three safe repairs and the log line.
- **Waits for a person:** splitting or merging pages, rewording a line, closing a question, and moving a line to "Disagrees". Show the exact change.
- **Red (`delete`):** a merge that removes a page. Name the file and wait.
- **On a schedule** (monthly, or after five new sources) it makes the safe repairs, logs the rest and stops. **On a dry run** it runs the script without `--fix` and writes nothing.

## Workflow

1. **Check the stop switch.** If `factory/STOP` exists, say so and write nothing. Done when it is checked.
2. **Run the script.** From the workspace folder, run `node <path to the wiki-lint skill>/scripts/lint.mjs .`, giving the full path of the folder that holds this file. A FAULT breaks a rule. A NOTE is for a person to weigh. Done when you have its list.
3. **Make the safe repairs.** Run the same command with `--fix` added. It adds missing index lines, adds a source note's missing links to the pages that cite it, and mends a broken link only when one file in the brain has that name. Read each line it added: the summary it copied may not say enough. Done when the script shows no safe repair left.
4. **Sort what is left.** For each fault, draft the repair. For a line with no source, look for it in the page's own sources: if one says it, propose the link; if none does, propose taking the line out. Never attach a source that only comes close. Done when each fault has a drafted repair or a question.
5. **Read for meaning.** Start with pages changed since the last tidy in the log, and the pages they link to. Look for:
   - **Conflicts** not under "Disagrees": two lines that cannot both be true of the same people and period.
   - **Two pages for one thing:** pages that share most of their sources, or whose summaries could swap.
   - **Questions now answered:** each open question against the sources read since it was written.
   - **Summaries that have drifted** from the lines under them.
   - **People:** a name, or more about one person than the line needs.

   In a large brain, give each page type to a sub-agent that returns findings only; without them, go type by type. Done when each kind has findings, or "none".
6. **Report and ask once.** Give what was fixed, then proposals in one numbered list, each with the change and your recommendation, then the old pages and unread files. Apply only what gets a yes. Log it, and run the script again. Done when the log has its line and the script's last result is in the report.

## Definition of done

- The script ran, and its last result is reported as it stands, faults included.
- Only the three safe repairs were made without a yes.
- All five kinds of meaning problem were looked for, and each is reported or said to be none.
- No line, page or disagreement was removed without a yes that names it.
- The log says what was repaired and what is waiting.

## Output contract

This skill makes no call: it proposes repairs, and a person decides. It adds no row to the track record.

## Teach notes

What each step does, why it matters and what to watch for: [teach notes](references/teach.md).
