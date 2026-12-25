# Teach notes: code-qa

One note per workflow step. In teach mode the skill adds the step's note after it runs.

## 1. Name the change

- **What it did.** Said in one sentence what is different for a user.
- **Why it matters.** If nobody can say it in a sentence, the change is doing more than one thing.
- **What to watch for.** Work no story asked for. It may be fine, but nobody has agreed it or tested it.

## 2. Follow who uses it

- **What it did.** Traced each changed part to the places that rely on it.
- **Why it matters.** Small changes to shared code break things far from where anyone is looking.
- **What to watch for.** "It's only a helper". Ask what the most harmful thing is that uses it.

## 3. Show the plan

- **What it did.** Listed the criteria and the riskiest paths before reading on.
- **Why it matters.** You know which paths matter to the business. The code does not say.
- **What to watch for.** A path you would lose sleep over that is not on the list.

## 4. Map criteria to tests

- **What it did.** Read what each test checks, not what it is called.
- **Why it matters.** "90% coverage" can sit beside a refusal that nobody has ever tested.
- **What to watch for.** Partly covered. The happy path is there and the refusal is missing.

## 5. Check the bar was not lowered

- **What it did.** Compared tests and criteria with the approved version.
- **Why it matters.** The quickest way to make a failing test pass is to change what it expects. People do it, and so do coding agents.
- **What to watch for.** An undeclared change. Ask about it before you assume anything.

## 6. Draft the missing tests

- **What it did.** Wrote each missing case with real values, at the lowest level that would catch it.
- **Why it matters.** An engineer can use a case with values in minutes. "Add more tests" gets nothing.
- **What to watch for.** Expected values copied from the code. They prove that the code does what it does.

## 7. After an incident

- **What it did.** Named the test that would have caught it, and why it was not there.
- **Why it matters.** The fix mends one fault. The reason it got through will let in the next.
- **What to watch for.** "We'll be more careful". Ask which test now fails if it comes back.

## 8. Check and hand off

- **What it did.** Had the report graded, and gave the drafts to the engineers.
- **Why it matters.** Engineers keep the tests they own. Tests handed down from outside get deleted.
- **What to watch for.** The same gaps in the next report. Agree who closes them.
