# The build brief

The last part of a story, under `## Build brief`, for engineers and coding agents. A person who hits a gap asks. A coding agent guesses. The brief closes the gaps that matter in about 150 words, and those words count towards the story's 700.

It adds what the criteria do not say. If a line repeats a criterion, cut it. The story outranks the brief where the two differ.

## The five parts

| Part | Holds |
|---|---|
| **What to build** | One to three sentences on what changes, in the product's own words. When the code has been read, name the module to start in. Otherwise leave the place to the builder, and never invent a name |
| **Must hold** | Up to five limits that are easy to break while building: a never rule, a permission, a gate, data that may not be kept. Each in a few plain words, with its rule id. A limit a criterion already states is left out, unless it holds beyond that case |
| **Tests to write first** | One line per test: its level, the criteria it covers, what it shows, and the wrong result that fails it |
| **Do not touch** | Nearby behaviour or code this story leaves alone |
| **Done** | Who approves the tests before the build, by name, that every test passes in the build checks, and who signs off |

## Tests to write first

For a solo guide's calendar closing a departure (an example):

- Weak: "Unit: test the overlap logic."
- Better: "Unit, AC2: a busy time that ends as the departure starts leaves it open. Fails if E2 closes."

How to choose them:

- **Every criterion is in at least one test.** Unit tests carry the rules and boundaries. Integration tests carry what is stored and every caller of the rule. One end-to-end test at most, because they are slow and fail for reasons this story did not cause.
- **"Fails if" comes from an example row**, never from the code. If no row gives the wrong answer to reject, the story is missing one: add it.
- **Names open with the story and criterion**, such as `STORY-091 AC2`, so a check can match tests to criteria.
- **Test data** is made inside the test from the example rows. Never use live customer data.
- **People approve the tests.** An agent cannot approve tests it wrote. With no tester named, the owner approves alone, and Done says so.

## Rules for builders

- An approved test stays as approved. Before changing, skipping or loosening one, write the reason in the build notes.
- "It passes" counts once the build checks show it.
- A session that ends unfinished leaves a note: criteria passing, failing and not begun, files changed, how to run the tests, and any question it met.
