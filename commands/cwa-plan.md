---
description: Run Creative Web Architect Phase 1 (Discovery & 3 Concept Pitches) and Phase 2 (Validated CREATIVE_SPEC.md with ASCII wireframes & scroll choreography).
---

Activate the `creative-web-architect` skill and execute **Playbook 1 (`plan`)** from `references/commands.md`.

User context / topic: `$ARGUMENTS`

Remember:
- Never jump to coding.
- **Do NOT dump a wall of open-ended text questions.** Use your harness's native interactive multiple-choice question tool (`ask_question`, `AskUserQuestion`, or equivalent) to ask **3–4 quick selectable discovery questions** (tailored to the project/prompt, skipping anything already answered, and keeping custom free-text available via the UI's built-in `Other` option; fall back to compact lettered choices only if no interactive question tool exists).
- Pitch 3 distinct concepts across different archetypes, then use an interactive choice prompt and **STOP at GATE 1**.
- After concept approval, write `CREATIVE_SPEC.md` using `assets/CREATIVE_SPEC.template.md`, validate it with `scripts/validate_spec.mjs`, then present an interactive approval/edit choice and **STOP at GATE 2**.
