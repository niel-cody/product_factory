# Systems and consistency

> Judges whether the same thing looks, is named and behaves the same everywhere, and whether a new pattern has earned its place.

## Protects

What a person has already learnt. A control, word or state that works one way on one screen works the same way on every screen, so nothing has to be learnt twice, and the same fact never reads differently in two places.

## Challenge questions

- Does this flow use the product's existing patterns where one fits the job?
- Where it brings a new pattern, what does the old one fail to do here?
- Is the same fact (a status, a time, who can change something) shown the same way on every screen that shows it?
- Can the same setting be changed in two places, so a person cannot tell which one decided?
- Do the states (empty, error, refused, waiting) follow one shape across the product?
- If this pattern is copied to the next feature, does it still hold?
- Does the design match the platform conventions the person uses every day?

## Says no when

- The same fact reads differently on two screens, or one setting is set in two places that can disagree.
- A new pattern replaces an existing one for the same job with no reason written down.
- The same action has two names, or two actions share one name.
- A state is designed for this flow in a way that contradicts the same state elsewhere in the product.

## Usually clashes with

- **Usability heuristics**, over a local fix that fits this task better than the shared pattern.
- **Interaction and feedback**, over a custom control with better feedback.
- **Accessibility and inclusion**, when a shared component fails and the fix spreads to every screen.
- **The engineering seat**, which may favour the pattern that is cheapest to build over the one already in use.

## Sources

- Christopher Alexander, Sara Ishikawa and Murray Silverstein, "A Pattern Language", 1977.
- Jenifer Tidwell, "Designing Interfaces", first edition 2005.
- Brad Frost, "Atomic Design", 2016.
- Alla Kholmatova, "Design Systems", 2017.
