---
description: Diagnose and surgically fix layout, scroll-pin, FPS, Canvas/3D, reactive-state, or mobile bugs in a specific scene without breaking neighboring scenes.
---

Activate the `creative-web-architect` skill and execute **Playbook 4 (`debug`)** from `references/commands.md`.

Target scene & symptom: `$ARGUMENTS`

Remember:
- If the scene or symptom wasn't provided in `$ARGUMENTS`, use a quick 1–2 question interactive prompt (`ask_question` / `AskUserQuestion`, with built-in `Other` custom input) to pick the scene and symptom before diving in.
- Scope strictly to the affected scene and run `scripts/audit_project.mjs` on it first.
- Explain the exact root cause before applying a minimal surgical fix.
- Verify build/typecheck, log the root cause + fix in `BUILD_LOG.md`, and offer an interactive confirmation choice.
