# Agent playbook: who does what, why, and how it is tested

The split follows folders so two agents rarely touch the same file. It is a starting choice,
not a ranking of the tools. Swap owners in tasks.md if one is out of quota or works badly.

| Agent | Owns | Why this one | Its work is tested by |
| --- | --- | --- | --- |
| Claude | content/, llm.js, grader.js, API contract, backend review | Grading rules and prompts need careful reasoning across the whole spec | Codex review, merge-rule tests with mocked AI |
| Codex | Docker runner, security review | A well-bounded task with clear pass/fail checks | Claude review, timeout and syntax-error tests |
| Kiro | models, CRUD endpoints, spec upkeep | Built around requirements, design and task files | Claude or Codex review, Supertest tests |
| Cursor | client/ | In-editor loop suits quick UI changes you want to watch | Antigravity browser check, build |
| Antigravity | UI checks, end-to-end test | It can drive a browser to confirm a flow works | Codex review, running the test twice |

## How to run one task
1. `git switch main && git pull` (or merge the last reviewed branch locally).
2. `git worktree add ../T2.2 -b feat/T2.2-runner` then open that folder in the agent.
3. `npm install && npm run setup:hooks`
4. Paste:

       Read AGENTS.md, docs/specs/ and .kiro/specs/. Do task T2.2 only.
       First tell me your plan and the files you will touch. Then build it with tests,
       run npm run verify, show the output, and write the hand-off note.

5. Give the diff to the reviewer agent:

       Review branch feat/T2.2-runner against task T2.2 and AGENTS.md. Run npm run verify
       and the task checks. Report problems with file and line. Do not edit code.

6. You merge. Only one person (you) merges into main.

## Testing layers
| Layer | What | When |
| --- | --- | --- |
| Lint and unit | `npm run lint`, `npm test` | Every task |
| API | Supertest per endpoint, including bad input | Backend tasks |
| Content | Good and weak solutions give expected results | Phases 2 and 4 |
| AI | Mocked replies, bad JSON, timeout, prompt injection | Phase 3 |
| UI | Browser walkthrough at phone and laptop width | Each UI task |
| End to end | Demo script twice from a clean reset | Phase 5 |

## When something fails
Ask the same agent for 2-3 likely causes and how to confirm each before any edit. After two
failed fixes, return to the last good commit and start a fresh chat with the hand-off note.
