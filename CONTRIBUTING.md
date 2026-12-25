# Contributing

Thank you for helping. The factory gets better when product people tell it where it got things wrong.

## Ways to help

- **A skill got it wrong.** Open the "A skill got it wrong" issue form. Run `log-correction` first: it drafts the report on your machine from your run, with private details stripped, so you never paste your own work into a public issue.
- **A new industry.** Run `build-vertical` to write a starter for your industry, then open a pull request.
- **Share a run.** Post a scrubbed run in Discussions under "Show your run". The best are featured in `examples/community/`.
- **A bug in the site or runner.** Use the bug issue form.

## Pull requests

1. Read `AGENTS.md` and `standards/skill-standard.md`.
2. New skills are written with `write-skill`, so they start to the standard.
3. Run `npm run check`. Every check must pass. The scrub is skipped on your machine: it needs a private list, and the maintainer runs it.
4. If you changed a skill's description, re-run the routing eval (`evals/README.md`) and commit the run. A change that drops the score does not merge.
5. Write in the house voice: British English, no em dashes, no buzzwords, sentence case.
6. Add a line to `CHANGELOG.md`.

## Corrections

Contributed corrections live in each skill's `references/corrections.md`: date, what was wrong, what it became. When the same correction turns up twice, it is written into the skill as a check, and its log line points to that check.

## Licence

By contributing you agree your work is licensed under Apache-2.0.
