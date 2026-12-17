---
description: Run the supply-matcher tests and report results plainly
allowed-tools: Bash(npm test:*)
---

Run `npm test` in the project root and report the result.

- If everything passes, say how many tests passed.
- If anything fails, list each failing test by name with its assertion message. Do not hide, skip or soften failures.
- Do not edit tests to make them pass. If a failure looks like a real bug in `functions/`, say so and propose a fix, but do not apply it until asked.
- Never print values from `.env`.
