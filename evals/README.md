# Evals

Two evals guard the skills. A change that drops either score does not merge.

## Routing eval

`routing-eval.json` holds plain-language requests, weighted to near-miss pairs (two skills a request could plausibly go to). Each request names the skill that should get it.

### Running it

1. `node scripts/eval-routing.mjs packet` writes `evals/runs/packet.md`: the current skill listing (names and descriptions only) and the numbered requests, with no expected answers.
2. Three fresh judges each read only the packet and answer with one skill name per request. Use three separate sub-agents or three fresh sessions. Never give a judge two packets at once, the answers, or your notes.
3. Save each judge's answers as `evals/runs/judge-1.json`, `judge-2.json`, `judge-3.json`: `{ "R01": "write-prd", ... }`.
4. `node scripts/eval-routing.mjs score` takes the two-of-three majority for each request, scores it, writes a dated run file and `evals/runs/latest.json` with the listing hash.

`npm run check` fails when the skill listing or the requests have changed since `latest.json`, or when the score is under the pass mark of 93%.

## Quality eval

`quality-eval.json` holds realistic situations, each naming the skill meant to answer it. `npm run eval:quality` scores two things:

1. Whether that skill's Output contract section asks for the four parts of `standards/output-contract.md`: baseline, trade-off, confidence and check date.
2. Where the situation names a `proof`, an output the skill made in an example, whether that output carries all four.

Every skill that makes a call needs a situation. `npm run check` fails when a part is missing. It reads words, not judgement: a separate grader still reads the output against `standards/grader-rubric.md`.
