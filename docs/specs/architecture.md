# Architecture and API contract

React app -> Express API -> (MongoDB, Docker runner, Gemini API).
Only the API talks to the other three.

## Data model
| Collection | Fields |
| --- | --- |
| users | name, role (joiner, senior) |
| tasks | title, brief, starterCode, skills[], testFile, kind (assess, retest) |
| attempts | userId, taskId, code, testResults[], checks[], questions[], answers[], status |
| gaps | userId, skill, evidence, source (code, answer), status (open, closed) |
| lessons | gapId, explanation, example, practiceQuestion |

## Endpoints
| Endpoint | Request | Response |
| --- | --- | --- |
| GET /api/health | | `{ok}` |
| GET /api/tasks/:id | | `{id,title,brief,starterCode,skills}` |
| POST /api/attempts | `{userId,taskId,code}` (code max 20 KB) | `{id,testResults:[{name,skill,passed,message}]}` |
| POST /api/attempts/:id/questions | | `{questions:[{id,text}]}` |
| POST /api/attempts/:id/answers | `{answers:[{questionId,text}]}` | `{report:[{skill,verdict,evidence,reason}]}` |
| GET /api/users/:id/gaps | | `{gaps:[{id,skill,status,source,evidence,lesson}]}` |
| POST /api/gaps/:id/lesson | | `{explanation,example,practiceQuestion}` |
| GET /api/dashboard | | `{joiners:[{id,name,state}],gapsBySkill:{}}` |

Errors: `{error:{code,message}}`. verdict is `shown`, `gap` or `not_assessed`.

## Rules for gaps
- A failed test or code check always opens a gap.
- A weak answer on a passed skill opens a gap with source `answer`.
- A retest closes a gap only if that skill has tests and all pass; an `answer` gap also needs
  a good follow-up answer.

## Runner limits
No network, 256 MB, 0.5 CPU, 64 processes, read-only filesystem, non-root, 15 s timeout.
