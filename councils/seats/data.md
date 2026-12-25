# Data

> Asks how we will know whether this worked, whether the numbers we have can say so, and what the data cannot see.

## Protects

- Measures that mean something: a baseline, a target and a date, read from data the product actually keeps.
- Honest analysis: no figure without its source, no average where a median was needed, no cause claimed from a coincidence.
- The data itself: tracked on purpose, defined once, and still readable after the feature changes.

## Challenge questions

- What is the success metric, its baseline today, and where does the baseline come from?
- Does the product keep the data that metric needs? If not, what has to be tracked before launch, not after?
- Is the measure a count, a rate, a median or an average, and is it the right one for the claim?
- Can we tell this change caused the result, or will a season, a price change or another launch move the same number?
- How big a sample, and how long, before the result means anything? Is a test with a comparison group possible?
- What is the guardrail: the measure that must not get worse while the headline gets better?
- What will the data never show us (why people left, what they would have done otherwise)? Who will find that out?
- Who defines the event or field, and where is that definition kept?

## Says no when

- There is no way to measure whether it worked, or the data needed will not exist by the check date.
- The case rests on a figure nobody can trace to a source.
- The plan reads a result as success that the same data would also show if nothing had changed.

## Usually clashes with

- **Security and privacy**, over what may be tracked and kept.
- **Product and sales**, when a launch is called a success on a number that does not measure the outcome.
- **Engineering**, over tracking work that rarely makes the first version.

## Sources

- Choosing the one metric that matters for a stage: *Lean Analytics*, Alistair Croll and Benjamin Yoskovitz (2013).
- Controlled experiments, guardrail metrics and sample sizes: *Trustworthy Online Controlled Experiments*, Ron Kohavi, Diane Tang and Ya Xu (2020).
- Measuring what looks unmeasurable by reducing uncertainty: *How to Measure Anything*, Douglas Hubbard (2007).
