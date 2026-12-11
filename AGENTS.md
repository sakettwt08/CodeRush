# AGENTS.md: shared rules for every coding agent

Single source of truth for Claude, Codex, Cursor, AWS Kiro and Google Antigravity.

## Project
Skill-gap onboarding for engineers: find what a new joiner does not know, teach only that,
prove it with a retest. Demo scope: one junior backend role, one sample Express codebase,
1-2 tasks, five skills (`validation`, `error-handling`, `password-security`,
`rest-conventions`, `async`).

## Tech stack
| Area | Installed now | Planned (add only in the task that needs it) |
| --- | --- | --- |
| Language | JavaScript, ES modules, Node >= 22 | |
| Package manager | npm workspaces (`server`, `client`) | |
| Backend | Express 5 | Mongoose + MongoDB Atlas, Zod, dotenv |
| Frontend | React 19, Vite | React Router, Tailwind CSS, `@monaco-editor/react` |
| Tests | `node:test` + Supertest (server) | Playwright for end-to-end |
| Lint | ESLint (flat config) | |
| AI | | Gemini API via `@google/genai` |
| Code runner | | Docker sandbox |

Do not add TypeScript, another package manager or another framework.

## Commands (run from the repo root)
| Task | Command |
| --- | --- |
| Install | `npm install` |
| Enable the main-branch guard (once per clone) | `npm run setup:hooks` |
| Run API (port 4000) | `npm run dev:server` |
| Run web app | `npm run dev:client` |
| Tests | `npm test` |
| Lint | `npm run lint` |
| Build | `npm run build` |
| Everything, before finishing | `npm run verify` |
| Regenerate the Cursor rule after editing this file | `npm run sync:rules` |

## Folder structure
```
server/src/          app.js (exports app), index.js (listens)
  routes/ models/    HTTP endpoints, Mongoose schemas (planned)
  services/          runner.js, llm.js, grader.js (planned)
server/test/         server tests
client/src/          React app
runner/              Dockerfile for the sandbox (planned)
content/             sample codebase, tasks, hidden tests, lesson notes (planned)
docs/specs/          PRD, architecture and API contract
.kiro/steering/      Kiro-only guidance
.kiro/specs/         requirements, tasks, hand-off notes
```

## Core rules
1. Read `docs/specs/` and `.kiro/specs/` before writing any code.
2. Work on one task from `.kiro/specs/skill-gap-loop/tasks.md`. Never edit files outside that
   task's paths. Your own hand-off note is the only exception. If you need another change,
   write it in the note and stop.
3. Run `npm run verify` before finishing and report the real output.
4. Never commit directly to `main`. Branch as `feat/<task-id>-<short-name>`.
5. Never edit or delete a test to make it pass.
6. Secrets go in `server/.env` only. Never commit them or expose them to the client.
7. Changing an API shape or data model means updating `docs/specs/architecture.md` first,
   in its own commit, and saying so in the hand-off note.
8. Adding a dependency or editing a root file is allowed only if the task lists it.

## Product rules
- Tests decide pass/fail. The AI explains; it never overrides a test result.
- All AI calls go through `server/src/services/llm.js` and are validated with Zod.
- `MOCK_LLM=1` must keep the whole app usable without the API.
- Submitted code runs only inside the Docker sandbox. Never use `eval` or a plain child process.
- Hidden tests are never returned by any endpoint.

## Hand-off protocol
When you finish or stop a subtask, add one new file
`.kiro/specs/skill-gap-loop/handoff/<task-id>-<agent>.md` (copy `TEMPLATE.md`) or put the same
fields in the PR description. Tick the task in `tasks.md` only when its checks pass.

## Who does what
Default owners are in `tasks.md`. If another agent takes a task, change the owner there first.
No agent reviews its own work.
