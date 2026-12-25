# Claude

Read `AGENTS.md` first. It holds every rule for this repo.

Claude-only notes:

- Use sub-agents for independent work, and always for the grader and the routing-eval judges. Give a judge or grader only what the rubric allows it to see, never your working notes.
- Skills install as a plugin from `.claude-plugin/`. The plugin has no version field: it versions by commit.
- `user-invocable: false` hides steps and scheduled skills from the slash menu. Do not add `disable-model-invocation`.
