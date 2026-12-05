---
description: Show Creative Web Architect project status — current phase, approved vs. pending scenes, open critiques, and recommended next command.
---

Activate the `creative-web-architect` skill and execute **Playbook 9 (`status`)** from `references/commands.md`.

Extra context: `$ARGUMENTS`

Remember:
- Run `scripts/cwa_status.mjs` in the project root (or inspect `CREATIVE_SPEC.md` and `BUILD_LOG.md` directly).
- Report current phase, scene completion status, recorded vision realignments, and the exact recommended next `cwa` command, followed by a 1-click interactive next-action choice prompt (`ask_question` / `AskUserQuestion`, with built-in `Other`).
