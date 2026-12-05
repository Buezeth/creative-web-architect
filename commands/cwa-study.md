---
description: Inspect a user-supplied reference website & feature, reverse-engineer how it works, document and visualize it (FEATURE_STUDIES/<slug>.md), and recreate it adapted to the user's app.
---

Activate the `creative-web-architect` skill and execute **Playbook 11 (`study`)** from `references/commands.md` using `references/feature-deconstruction.md` and `assets/FEATURE_STUDY.template.md`.

Reference website URL & feature to recreate: `$ARGUMENTS`

Remember:
- Inspect the feature using the strongest tool available in this harness (live browser if available, otherwise public web info or an interactive choice prompt to pick how the user wants to share visuals/behavior—never bypass logins/CAPTCHAs and never invent unseen behavior).
- Reverse-engineer the **engineering mechanic** (never clone branding, copy, or proprietary assets) and note UX/performance flaws in the original to improve upon.
- Write and validate `FEATURE_STUDIES/<feature-slug>.md` (with Layer Anatomy ASCII diagram, Visual State Progression ASCII storyboard, Motion Keyframe table, and Brand Adaptation plan), then present an interactive approval/edit choice (`ask_question` / `AskUserQuestion`, with built-in `Other`) and **STOP at the FEATURE STUDY GATE** before coding.
- After approval, recreate the feature cleanly inside the user's app, audit with `scripts/audit_project.mjs`, and pause with an interactive review choice (Approve, Tune, Realign, Debug, or `Other`).
