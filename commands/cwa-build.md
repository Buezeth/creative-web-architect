---
description: Build strictly ONE scene from CREATIVE_SPEC.md (e.g., /cwa-build 01 or /cwa-build next), self-verify 60fps & UX guardrails, update BUILD_LOG.md, and pause for critique.
---

Activate the `creative-web-architect` skill and execute **Playbook 3 (`build`)** from `references/commands.md`.

Target scene: `$ARGUMENTS` (default to `next` unbuilt scene in `BUILD_LOG.md` if empty).

Remember:
- Build strictly ONE scene and do not modify unrelated approved scenes.
- Implement GPU-composited motion, clear affordances, mobile touch parity, and `prefers-reduced-motion` simultaneously.
- Update `BUILD_LOG.md`, then use an interactive next-step choice prompt (`ask_question` / `AskUserQuestion`: Approve & build next, Tune, Realign, Remix, Debug, plus built-in `Other` custom feedback) and **STOP at GATE 4** for user critique.
