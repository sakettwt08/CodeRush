# Tasks

Order matters: finish a phase and merge it before starting the next. Tasks in the same phase
touch different paths and can run in parallel (use one `git worktree` per agent).
Every task also needs `npm run verify` to pass. "+deps" means it may edit its workspace
`package.json` and `package-lock.json`.

## Phase 1: foundation (hours 0-3)
- [ ] T1.1 Kiro: Mongoose models, seed script (idempotent), GET /api/tasks/:id.
      Paths: server/src/, server/test/, +deps. Reviewer: Claude.
      Check: seeding twice makes no duplicates; response has no testFile.
- [ ] T1.2 Cursor: router, Tailwind, task page showing title and brief (mock data until T1.1).
      Paths: client/, +deps. Reviewer: Antigravity.
      Check: build passes; page renders at phone and laptop width.

## Phase 2: editor and runner (hours 3-8)
- [ ] T2.1 Claude: sample codebase, task brief, 8-10 hidden tests named `[skill] ...`,
      good and weak solutions. Paths: content/. Reviewer: Codex.
      Check: good solution passes all; weak fails only the expected skills.
- [ ] T2.2 Codex: runner image, services/runner.js, POST /api/attempts.
      Paths: runner/, server/, +deps. Reviewer: Claude. Needs: T2.1.
      Check: infinite loop times out; syntax error is readable; no container left running.
- [ ] T2.3 Cursor: Monaco editor, Run button, results list. Paths: client/, +deps.
      Reviewer: Antigravity.

## Phase 3: gap report (hours 8-14)
- [ ] T3.1 Claude: services/llm.js (Zod, timeout, one retry, MOCK_LLM), services/grader.js,
      questions and answers endpoints. Paths: server/, +deps. Reviewer: Codex.
      Check: a code comment asking to pass all skills changes nothing; bad API key is handled.
- [ ] T3.2 Cursor: questions screen and report screen. Paths: client/. Reviewer: Antigravity.

## Phase 4: teach and retest (hours 14-18)
- [ ] T4.1 Claude: lesson notes per skill, login retest task and tests.
      Paths: content/. Reviewer: Codex.
- [ ] T4.2 Kiro: lesson endpoint, gap closing rules, gaps endpoint.
      Paths: server/. Reviewer: Codex. Needs: T4.1.
      Check: failed retest keeps gap open; skill with no tests never closes.
- [ ] T4.3 Cursor: lesson screen and before/after view. Paths: client/. Reviewer: Antigravity.

## Phase 5: dashboard and demo (hours 18-22)
- [ ] T5.1 Kiro: GET /api/dashboard, `reset` script. Paths: server/, package.json.
      Reviewer: Claude.
- [ ] T5.2 Cursor: dashboard, name picker, loading/empty/error states. Paths: client/.
      Reviewer: Antigravity.
- [ ] T5.3 Antigravity: Playwright end-to-end test of the demo script.
      Paths: e2e/, package.json, package-lock.json, eslint.config.js. Reviewer: Codex.
      Check: passes twice in a row after reset, with MOCK_LLM=1.
- [ ] T5.4 Codex: security review (secrets, leaked tests, sandbox limits). Report only.
      Paths: hand-off note. Reviewer: Claude.
