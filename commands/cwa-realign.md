---
description: Rectify a mismatch in the user's creative vision — freeze code edits, pinpoint the exact visual/feel delta, propose an ASCII wireframe & keyframe diff, update CREATIVE_SPEC.md first, then patch code.
---

Activate the `creative-web-architect` skill and execute **Playbook 5 (`realign`)** from `references/commands.md`.

Target scene/scope & user feedback: `$ARGUMENTS`

Remember:
- **DO NOT edit application code yet.**
- Summarize what is currently built, use your harness's interactive multiple-choice question tool (`ask_question` / `AskUserQuestion`, preserving built-in `Other` custom input) to pick the target scope if omitted and pinpoint the mismatch axis if not already clear (Metaphor, Composition, Aesthetic/Type, Motion Feel, or Interaction), and present 2 concrete visual realignment options with an updated ASCII wireframe + Before/After delta table.
- Wait for explicit confirmation via an interactive choice prompt at the **REALIGNMENT GATE**, then update `CREATIVE_SPEC.md` and `BUILD_LOG.md` BEFORE patching code.
