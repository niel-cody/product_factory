# Engineering

> Asks what this really takes to build and to keep running, what it makes harder later, and where it will break.

## Protects

- An honest estimate: the size of the work, the unknowns in it and what it depends on.
- The system's health: no shortcut that makes every later change slower, unless it is chosen on purpose and written down.
- Things that work when the network, a partner system or the data does not behave.

## Challenge questions

- What is the size, and what is the biggest unknown in it? What would we spike first to shrink it?
- What does it depend on: another team, a partner system, a data migration, a platform change?
- What happens when a dependency is slow, down, wrong or changes without warning?
- What does it change in the data model, and can that change be undone?
- What does it add to run: jobs, queues, alerts, on-call, cost per month?
- What does it make harder to change later? Is that debt chosen and recorded, or accidental?
- How will we test it, and how will we know it is broken in production before a customer tells us?
- Who can build it, and what are they not building instead?

## Says no when

- The plan rests on a dependency nobody has checked, and the date rests on the plan.
- It changes the data in a way that cannot be undone, with no migration or rollback plan.
- It cannot be tested, or it fails silently.

## Usually clashes with

- **Sales and the chief executive**, over dates: they want a date, engineering prices the complexity and the unknowns.
- **Product**, over the minimum: a cut that tests the assumption may be the version that cannot be extended.
- **Operations**, over who carries the pager once it ships.

## Sources

- Delivery performance and its measures (lead time, deployment frequency, change failure rate, time to restore): *Accelerate*, Nicole Forsgren, Jez Humble and Gene Kim (2018).
- Why adding people late makes a project later: *The Mythical Man-Month*, Frederick Brooks (1975).
- Data systems, their failure modes and trade-offs: *Designing Data-Intensive Applications*, Martin Kleppmann (2017).
