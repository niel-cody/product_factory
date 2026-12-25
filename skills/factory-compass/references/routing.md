# Routing table

Route by what the person has and wants, not by the words they use. Rows run ways in first, then workflows, jobs, steps and scheduled skills. Check the installed `skills/` folders before calling a skill installed, because a person may have a partial install.

## Installed now

| You have, or you want | Skill | Tier |
|---|---|---|
| "Where do I start", "which skill for this", "what can the factory do", "I'm new" | factory-compass | Way in |
| No workspace yet, "set this up for my product", "show me how it works" (the tour) | start-here | Way in |
| A rambling or dictated request aimed at a real result, "just sort it", "take this and run with it" | drive | Way in |
| "Run the line on IDEA-n", "what's next for this idea", "keep it moving", "where is everything up to" | run-the-line | Workflow |
| Raw feedback, notes, a support thread, reviews, "log this", "is this already an idea" | feedback-to-idea | Workflow |
| "Is this idea worth doing?", one idea taken to Go, Not yet or No | idea-to-verdict | Workflow |
| A decision, PRD or design to pressure-test with a panel, "convene the council", "who would object" | convene-council | Workflow |
| A grilled PRD to cut into build-ready work, "write the stories", "cut this into slices" | prd-to-stories | Workflow |
| "Who are our users really?", personas from interviews or notes, "build the panel", "refresh the personas" | build-personas | Job |
| A question that needs a cited brief from several angles, "research this", "what do we know about" | research-brief | Job |
| An idea with a Go, or a brief, that needs a spec, "write the PRD", "draft the spec" | write-prd | Job |
| A plan, PRD or decision to test by interview, "grill me", "poke holes in this" | grill-me | Job |
| "Would our users accept this?", the user panel on its own | user-panel-review | Job |
| A screen, flow or prototype to critique by design principles | design-lens-review | Job |
| "Can we sell, support and fund this?", the leadership view | leadership-review | Job |
| The behavioural or perceived-value read on a price, offer or nudge | behavioural-read | Job |
| A grilled PRD that needs clickable screens, "mock this up" | prd-to-prototype | Workflow |
| "What rules could this break?", terms and invariants tested with numbers | domain-model | Job |
| A PRD touching money, health, personal data, safety or regulation, "what could go wrong" | risk-register | Job |
| A story that needs a test basis and scenarios | story-to-tests | Workflow |
| Ready stories to hand to a coding agent or team, and track the build | stories-to-build | Workflow |
| A build to explore for faults | exploratory-qa | Job |
| A build walked through as each persona would use it | persona-uat | Job |
| "Is this accessible?", a screen or build checked for access | accessibility-audit | Job |
| Test results to turn into bugs and a release verdict | tests-to-bugs | Workflow |
| Which acceptance criteria have no tests in the code | code-qa | Job |
| "We shipped this, tell people", release notes | release-notes | Job |
| Announcement, one-pager and enablement for a launch | launch-pack | Job |
| "Did it work?", a scorecard against the PRD's success metrics | metrics-review | Job |
| "Record this decision", one decision written to the record | decision-log | Job |
| "That output was wrong, here's the fix", logging a correction | log-correction | Job |
| A story to list every claim it and its PRD make, with sources (inside story-to-tests) | build-basis | Step |
| A basis to check against its story and PRD, and the gaps the criteria leave open (inside story-to-tests) | check-basis | Step |
| A checked basis to turn into scenarios with exact expected values (inside story-to-tests) | write-scenarios | Step |
| A draft full of figures or claims that is nearly ready to share, "can you check this first", "are these numbers right" | verify-before-send | Step |
| "Run the checkup", "what's overdue", "did our calls hold", "can the factory do more alone" | check-factory | Scheduled |
| No starter for my industry, "set up a starter for my field" | build-vertical | Job |
| "File this so we remember it", a source to weave into the product brain | wiki-ingest | Job |
| "What do we already know about X?", a question for the brain | wiki-query | Job |
| The brain needs tidying: broken links, old pages, claims that disagree | wiki-lint | Scheduled |
| Signal for and against an idea, or problems nobody has logged yet | signal-radar | Scheduled |
| "Why do we win and lose?", from a CSV of closed deals | win-loss | Job |
| "What changed at our rivals?", a standing watch on their public pages | competitor-watch | Scheduled |
| A theme too big for one session, charted as a map of decisions | discovery-wayfinder | Job |
| A messy epic or parent item that needs a clear description and a definition of done | groom-epic | Job |
| Several decisions to put before leaders in one short pack | review-pack | Job |
| "Who do I need to bring round?", the memo and who to talk to first | stakeholder-case | Job |
| "Where should we invest?", "why is this stuck?", a strategy question argued through | strategy-frameworks | Job |
| "I want a skill that does X", a new skill written to the standard | write-skill | Job |

verify-before-send, build-basis, check-basis, write-scenarios and check-factory are hidden from the menu; a person reaches them by describing the job, as in the rows above.

## Chains worth knowing

| Situation | Chain |
|---|---|
| New to the factory, no workspace | start-here, then run-the-line on the first idea |
| A pile of raw notes | feedback-to-idea, then idea-to-verdict |
| An idea to a spec you trust | idea-to-verdict, write-prd, grill-me |
| A spec to build-ready work | grill-me, domain-model, prd-to-prototype, design-lens-review with user-panel-review, prd-to-stories, story-to-tests (run-the-line does this in order) |
| Anything about to leave the workspace | the producing skill, then verify-before-send |

The whole line, in order: signal, research, verdict, PRD, grill, model, prototype, design review, stories, test basis, ready, build, verify, launch, measure, read back. run-the-line walks it; name it whenever the person wants an idea moved rather than one job done.

## Near misses

| These sound alike | Tell them apart by |
|---|---|
| factory-compass or drive | Wants to know which skill (compass) or wants the result (drive) |
| drive or run-the-line | A loose request (drive) or an idea id to move down the line (run-the-line) |
| grill-me or convene-council | One person questioned on their own plan (grill-me) or a panel arguing a decision (convene-council) |
| research-brief or idea-to-verdict | Wants to know more (research-brief) or wants a go or no on an idea (idea-to-verdict) |
| start-here or factory-compass | Has no workspace (start-here) or has one and is lost in it (compass) |
| design-lens-review or user-panel-review | Judged by design principles (design-lens-review) or by the people who would use it (user-panel-review) |
| leadership-review or convene-council | The seats' view to read (leadership-review) or a decision the chair must record (convene-council) |
| grill-me or domain-model | Questions put to the person (grill-me) or rules walked with numbers (domain-model) |
| decision-log or log-correction | A call about the product (decision-log) or a fix to what a skill produced (log-correction) |
| wiki-query or research-brief | What our own sources already told us (wiki-query) or a question nobody has looked into (research-brief) |
| wiki-ingest or feedback-to-idea | A source to remember (wiki-ingest) or a problem to act on (feedback-to-idea) |
| signal-radar or competitor-watch | Looking for problems and evidence (signal-radar) or for changes on named rivals' pages (competitor-watch) |
| review-pack or stakeholder-case | A meeting with several decisions (review-pack) or people to win over on one (stakeholder-case) |
| discovery-wayfinder or grill-me | Many decisions over many sittings (discovery-wayfinder) or one plan in one sitting (grill-me) |
