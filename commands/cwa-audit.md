---
description: Run automated creative-performance static scans (scripts/audit_project.mjs) and the full UX, performance, mobile, and accessibility QA audit.
---

Activate the `creative-web-architect` skill and execute **Playbook 8 (`audit`)** from `references/commands.md`.

Target scope (scene path or `all`): `$ARGUMENTS`

Remember:
- Run `scripts/audit_project.mjs` first and resolve all `[FAIL]` findings.
- Verify Fast-Path escape hatch, bidirectional Back links, reactive previews, `< 1.5s` perceived load, offscreen loop pausing, mobile touch, and `prefers-reduced-motion`.
- Output a structured Pass/Warn/Fail QA Scorecard and update `BUILD_LOG.md`.
- If any `[FAIL]` or `[WARN]` findings remain, offer an interactive choice prompt (`ask_question` / `AskUserQuestion`, with built-in `Other`) to auto-fix all, fix blockers only, or review manually first.
