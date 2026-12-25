# House style

How the Product Factory writes: skills, artifacts, docs, site copy and commit messages. The grader checks every output against this page.

## The voice

- **British English.** Organise, colour, programme (a plan), licence (the noun), centre.
- **No em dashes.** Use a full stop, a colon, a comma or brackets. Readers take the em dash as a sign nobody wrote the text with care.
- **Short declarative sentences.** One idea each. If a sentence needs a semicolon, it is usually two sentences.
- **Concrete nouns and real numbers.** "Bookings fell from 412 to 388 in a week" beats "bookings declined". Use only numbers that are generated or measured, and say where each came from.
- **Sentence case** for every heading, title, button and label.
- **Second person for instructions** ("Run the line"), **first person plural for beliefs** ("We think the loop closes on a person").
- **Answer first.** The first line says what the reader most needs. Context comes after.

## Words we do not use

leverage, seamless, empower, unlock, supercharge, game-changing, 10x, AI-powered, revolutionary, cutting-edge, best-in-class, synergy, robust (as praise), delve, journey (for a process), world-class.

Write the plain thing instead. "Lets you" beats "empowers you to". "Works with" beats "seamlessly integrates with".

## Claims and evidence

- Every claim in an artifact is labelled with how it is known: **evidence** (with a link to its source), **inference** (reasoned from evidence, with the reasoning), or **assumption** (believed, not yet tested).
- A guess is never dressed as research. If nothing supports a line, it is an assumption, and it says so.
- Quote real people only from signals, and strip anything that identifies them.

## Formatting

- Headings in sentence case. No title case, no full stops in headings.
- Tables for anything with more than two attributes per item.
- Lists for parallel items. Prose for reasoning.
- Dates as `20 December 2026` in prose and `2026-12-20` in data.
- Numbers: words for one to nine in prose, digits for 10 and above, digits always for measures and money.
- Bold sparingly, for the one phrase a skimming reader must not miss.

## Names

- **Pixie Dust Industries** is the house. **The Product Factory** is what it ships.
- Never "PDI" or any acronym for the house in prose. Package ids are the only exception.
- People in examples are invented. Personas are composites and never carry a real person's name.
- **A pronoun only where a file states it.** Write a person's name, or they, unless a file in the workspace states their pronouns, because a guess can be wrong about the very person who reads it. A line about someone a signal describes may keep the pronoun the signal gives them; a persona is a composite, so it is always they.

## Commit messages

Imperative mood, sentence case, no full stop, under 72 characters on the first line: "Add the files adapter". The body, if any, says why.

## The test

Read the text aloud. If a sentence sounds like a brochure, rewrite it as you would say it to a colleague across a desk.
