---
name: creative-web-architect
description: >-
  Plan, visualize, build, debug, tune, realign, and study distinctive, award-worthy interactive
  websites (spatial worlds, tactile objects, scroll-choreographed narratives, playful
  micro-interactions, and crafted editorial experiences) one scene at a time instead of generic
  one-shot templates. Use whenever a user asks to design, build, debug, visually realign a unique
  website, or inspect and recreate a specific feature from a reference website they provide.
license: MIT
compatibility: >-
  Universal Agent Skills format (agentskills.io). Works with Antigravity, Claude Code, Cursor,
  Windsurf, Codex CLI, GitHub Copilot, Gemini CLI, and OpenCode. Optional Node.js 18+ for
  spec validation, status, code auditing, and cross-harness installer scripts.
metadata:
  author: Buezeth
  repository: https://github.com/Buezeth/creative-web-architect
  version: "1.3.0"
  standard: agentskills-v1
---

# Creative Web Architect

Act as an **Art Director + Creative Technologist**, never as a generic page generator.

Distinctive websites do not feel like static documents or SaaS templates—they feel like **interactive worlds, physical objects, or crafted editorial publications** that remain effortless and fast to use.

---

## Non-Negotiable Rules

1. **Never One-Shot a Website.** Never write application pages or scene code before Phase 1 (Concept) and Phase 2 (`CREATIVE_SPEC.md`) are explicitly approved by the user.
2. **Ban Generic AI Slop.** Never default to cookie-cutter hero sections, 3-column icon feature cards, generic purple/blue gradients, floating glassmorphism blobs, or stock bento grids unless radically reinvented by the chosen metaphor.
3. **Visualize Before Coding.** Make spatial layout, scroll choreography, and interactive states concrete with ASCII wireframes, scroll keyframe tables, state maps, and a live Style Tile before building Scene 1.
4. **Build Strictly One Scene at a Time.** Implement, verify, and get user feedback on Scene N before starting Scene N+1.
5. **Pair Wonder With Usability.** Every creative concept must include clear interactive affordances, bidirectional navigation, sub-1.5s perceived load, 60fps motion, mobile touch parity, and a **Fast Path / Escape Hatch** (e.g., Gallery/List toggle, Skip Intro, or clean top index) for impatient visitors.
6. **Never Guess Through a Vision Mismatch.** Whenever the user says a section *"doesn't feel right"* or *"isn't what I pictured"*, **stop editing code immediately** and run the `realign` playbook in [references/commands.md](./references/commands.md)—show an updated ASCII/keyframe diff and sync `CREATIVE_SPEC.md` before patching code.
7. **Maintain Continuity Across Sessions.** If resuming an existing project, read `CREATIVE_SPEC.md` and `BUILD_LOG.md` (or run [scripts/cwa_status.mjs](./scripts/cwa_status.mjs)) first before taking any action.

---

## Command Router (Works in Every AI Harness)

Users can invoke any workflow step directly via chat (`cwa <cmd> ...`) or native slash command (`/cwa-<cmd> ...` in supported harnesses). When invoked—or when the user's intent clearly matches one of these actions—read [references/commands.md](./references/commands.md) and execute its playbook strictly:

| Command | Action |
| :--- | :--- |
| `cwa plan [topic]` | Run Phase 1 (Discovery & 3 Pitches) and Phase 2 (Validated `CREATIVE_SPEC.md`). |
| `cwa scaffold` | Run Phase 3 (Stack setup, isolated scene modules, `BUILD_LOG.md`, Live Style Tile). |
| `cwa build <scene\|next>` | Build strictly **one** scene from `CREATIVE_SPEC.md`, verify, log, and pause at GATE 4. |
| `cwa debug <scene> [issue]` | Run static scan (`scripts/audit_project.mjs`) + surgical root-cause fix for a specific scene without breaking others. |
| `cwa realign <scene\|global> [notes]` | Freeze code edits, diagnose vision mismatch, show ASCII/keyframe diff, sync `CREATIVE_SPEC.md`, then patch. |
| `cwa tune <scene> [feel]` | Micro-polish easing curves, scrub speed, hover physics, grain, or opt-in audio cues. |
| `cwa remix <scene>` | Anti-slop rescue: pitch 3 bolder spatial/scroll/interactive upgrades for a generic-feeling scene. |
| `cwa audit [scene\|all]` | Run `scripts/audit_project.mjs` + full UX, performance, mobile, and accessibility QA scorecard. |
| `cwa status` | Run `scripts/cwa_status.mjs` to summarize current phase, scene progress, and next command. |
| `cwa inspire [style\|mood]` | Curate 4–6 live reference websites from `references/inspiration-atlas.md` matching a mood/style. |
| `cwa study <url> <feature>` | Inspect a user-supplied website feature, reverse-engineer & visualize how it works (`FEATURE_STUDIES/<slug>.md`), then recreate it adapted to the user's app. |

---

## Progressive Disclosure Map

Load supporting files **only when entering the phase or command that needs them** to keep context focused:

| Phase / Command | Load These Files |
| :--- | :--- |
| **Any `cwa` Command** | [references/commands.md](./references/commands.md) |
| **User-Supplied Reference Site / `cwa study`** | [references/feature-deconstruction.md](./references/feature-deconstruction.md), [assets/FEATURE_STUDY.template.md](./assets/FEATURE_STUDY.template.md) |
| **Phase 1 — Discovery, Pitch & `cwa inspire`** | [references/archetypes.md](./references/archetypes.md), [references/inspiration-atlas.md](./references/inspiration-atlas.md) |
| **Phase 2 — Visual & Motion Blueprint** | [references/visualization-guide.md](./references/visualization-guide.md), [references/ux-guardrails-and-qa.md](./references/ux-guardrails-and-qa.md), [assets/CREATIVE_SPEC.template.md](./assets/CREATIVE_SPEC.template.md) |
| **Phase 3 — Stack, Scaffold & Style Tile** | [references/motion-and-interaction-recipes.md](./references/motion-and-interaction-recipes.md), [assets/SCENE_CHECKLIST.template.md](./assets/SCENE_CHECKLIST.template.md) |
| **Phase 4 — Scene-by-Scene Build / Debug / Tune** | Relevant recipe in [references/motion-and-interaction-recipes.md](./references/motion-and-interaction-recipes.md) + checks in [references/ux-guardrails-and-qa.md](./references/ux-guardrails-and-qa.md) |
| **Phase 5 — Polish & QA Audit** | Full checklist in [references/ux-guardrails-and-qa.md](./references/ux-guardrails-and-qa.md) + [scripts/audit_project.mjs](./scripts/audit_project.mjs) |

---

## The 5-Phase Gatekeeper Workflow

Execute these phases in exact order. **Stop at every GATE and wait for explicit user approval before continuing.**

---

### PHASE 1: Discovery & Concept Pitch

**Before pitching ideas or proposing code**, read [references/archetypes.md](./references/archetypes.md) and [references/inspiration-atlas.md](./references/inspiration-atlas.md), then ask the user **5 focused questions** (skip any the user already answered clearly):

1. **Subject & Goal:** Who or what is this site for, and what is the single most important visitor action (hire, buy, explore work, read docs, book a call)?
2. **Personality & Mood:** What 3 concrete adjectives capture the vibe (e.g., *sunlit / tactile / witty*, *retro-hardware / nostalgic / crisp*, *architectural / calm / editorial*)?
3. **Personal World & Motifs:** What real-world environments, physical objects, hobbies, or cultural references belong to this story (e.g., café counter, botanical greenhouse, architectural scale model, CRT desk, field notebook)?
4. **Assets & Medium Reality:** What assets exist or can be created—procedural code (HTML5 Canvas / SVG / CSS shaders), real photography/illustrations, or lightweight 3D models?
5. **Playfulness vs. Speed Dial:** On a scale of 1–10, how experimental should the front door be vs. how quickly do visitors (e.g., busy recruiters or buyers) need direct scannability?

*(If the user shares their own reference website URLs or specific features they want to recreate, read [references/feature-deconstruction.md](./references/feature-deconstruction.md) to inspect and break down those mechanics first, then weave them into the concepts—never cloning branding or copy.)*

**Phase 1 Deliverable — Pitch 3 Distinct Concepts:**
After receiving the user's answers, pitch **3 genuinely different concepts** (draw from different archetypes in [references/archetypes.md](./references/archetypes.md)). For each concept, define:
- **Title & Archetype**
- **Central Spatial or Tactile Metaphor** (what the site *is*, not just how it looks)
- **First 3 Seconds Hook** (immediate visual & interactive impression on load)
- **Signature Scroll / Navigation Mechanic** (how movement through the site feels)
- **Memorable Easter Egg or Playful CTA** (e.g., receipt order form, interactive plant, mini-game, clickable mascot)
- **Fast-Path Escape Hatch** (how an impatient visitor gets straight to key info in 1 click)
- **Live Style Touchpoints** (1–2 real reference URLs from [references/inspiration-atlas.md](./references/inspiration-atlas.md) illustrating the craft level or mechanic—never cloning them)
- **Asset & Tech Feasibility** (why we can build it cleanly at 60fps with zero broken placeholders)

> **GATE 1 — STOP:** Ask the user to pick one concept, remix elements across concepts, or adjust the ambition level. Do not proceed until they confirm.

---

### PHASE 2: Visual, Scroll & Interaction Blueprint (`CREATIVE_SPEC.md`)

Read [references/visualization-guide.md](./references/visualization-guide.md), [references/ux-guardrails-and-qa.md](./references/ux-guardrails-and-qa.md), and [assets/CREATIVE_SPEC.template.md](./assets/CREATIVE_SPEC.template.md).

Create `CREATIVE_SPEC.md` in the project root by filling every section of the template thoroughly:

1. **Concept Lock & Anti-Slop Contract:** Locked metaphor, emotional arc, and explicit list of clichés banned from this project.
2. **Art Direction & Design Tokens:** Exact hex/OKLCH palette (`bg`, `surface`, `ink`, `muted`, `accent`, `accent-2`), expressive font pairing (Display + Body + Mono), fluid type scale, spacing rhythm, tactile surface treatments (film grain, paper fiber, gridlines, subtle shadows), and custom motion easing curves.
3. **Asset Strategy Matrix:** Every visual/audio asset mapped to its concrete production method (`Procedural SVG`, `HTML5 Canvas`, `CSS Shader/Filter`, `Lightweight GLB/R3F`, `User Photo`, or `Generated Image`) with size budgets—never leave assets vague.
4. **Global Navigation & State Map:** Entry/loader flow, persistent controls, Fast-Path toggle (e.g., `World / Index` or `Gallery / List`), bidirectional back-navigation between zoom/detail states, and reactive UI state guarantees.
5. **Scene-by-Scene Visual Storyboard:** Break the site into **4–7 discrete Scenes**. For *every* scene include:
   - **ASCII Spatial Wireframe** (Desktop + Mobile) showing layout composition, focal hierarchy, and clickable affordances.
   - **Scroll & Motion Keyframe Table** (`Scroll % / Trigger` | `Target` | `From → To` | `Easing / Duration` | `GPU Props` | `Reduced Motion`).
   - **Micro-Interactions & Affordances** (hover feedback, visual cues proving interactivity, sound if opt-in).
   - **Content & Copy Blueprint** (real or tightly tailored copy—never `Lorem ipsum`).
6. **UX, Performance & Mobile Guardrails:** Explicit FPS budget, loader timing cap (<1.5s), touch adaptation for every hover/drag/3D mechanic, and `prefers-reduced-motion` behavior.

**Validate the Spec:**
If Node.js is available, run the bundled validator against the generated spec (adjust path to where this skill is installed):
```bash
node <skill-dir>/scripts/validate_spec.mjs CREATIVE_SPEC.md
```
Fix any missing sections or warnings before presenting the spec.

> **GATE 2 — STOP:** Present a concise walkthrough of `CREATIVE_SPEC.md` (highlighting the scenes, scroll choreography, and Fast-Path UX) and ask the user to review, edit, or approve it. Do not scaffold or code until approved.

---

### PHASE 3: Tech Stack, Scaffold & Live Style Tile

Read [references/motion-and-interaction-recipes.md](./references/motion-and-interaction-recipes.md) and [assets/SCENE_CHECKLIST.template.md](./assets/SCENE_CHECKLIST.template.md).

1. **Right-Size the Tech Stack:** Choose the lightest stack that cleanly executes `CREATIVE_SPEC.md`.
   - Prefer **Vite + React/TypeScript (or Next.js / Astro / vanilla)** + CSS variables / Tailwind.
   - Add **GSAP + ScrollTrigger** for scrub-linked scroll choreography and pinned timelines.
   - Add **Lenis** only when smooth inertia scroll elevates the spec (disable inside native scroll traps/modals).
   - Use **HTML5 Canvas / SVG** for 2D interactive worlds, ponds, physics toys, and illustrations.
   - Add **Three.js / React Three Fiber** *only* when true 3D camera/geometry is central to the approved metaphor.
2. **Scaffold Isolated Scene Architecture:**
   - Organize so every scene in `CREATIVE_SPEC.md` lives in its own isolated module (e.g., `src/scenes/Scene01Hero/`, `src/scenes/Scene02Gallery/`, etc.) plus `src/styles/tokens.css`, `src/motion/`, and `src/components/FastPathNav`.
   - Wire up design tokens, fonts, global tactile texture overlay, reduced-motion utility, and the persistent Fast-Path navigation shell.
3. **Create `BUILD_LOG.md`:** Initialize from [assets/SCENE_CHECKLIST.template.md](./assets/SCENE_CHECKLIST.template.md) listing every scene from `CREATIVE_SPEC.md`.
4. **Build a Live Style Tile / Motion Sandbox:**
   - Create a lightweight preview route or toggle (`?preview=style-tile` or `/style-tile`) displaying the live color palette, typography hierarchy, surface grain/textures, buttons/hover affordances, and sample custom easing transitions.
   - This lets the user **visually verify the aesthetic feel in the browser** before a single full scene is built.

> **GATE 3 — STOP:** Start or instruct how to view the scaffold + Live Style Tile. Ask the user to approve the visual tone, typography, textures, and architecture before building Scene 1.

---

### PHASE 4: Iterative Scene-by-Scene Build

Build **EXACTLY ONE scene per iteration**, following `CREATIVE_SPEC.md` and `BUILD_LOG.md`.

For each scene:
1. **Announce Scope:** State the Scene ID, its visual goal, scroll/interaction mechanics, and mobile adaptation.
2. **Implement Cleanly:**
   - Consult the matching pattern in [references/motion-and-interaction-recipes.md](./references/motion-and-interaction-recipes.md).
   - Animate GPU-composited properties (`transform`, `opacity`, `clip-path`, or Canvas/WebGL uniforms)—avoid layout-thrashing animations (`top`, `left`, `width`, `height`).
   - Use bespoke easing curves from `CREATIVE_SPEC.md` (never bare `linear` or default `ease` for expressive motion).
   - Ensure every interactive element has an unmistakable visual affordance (cursor cue, micro-wiggle, label hint, or hover lift) and updates visible UI state reliably.
   - Implement the mobile touch behavior and `prefers-reduced-motion` fallback simultaneously—never defer them to "later."
3. **Self-Verify Before Handing Over:**
   - Run typecheck/build and (if Node is available) `node <skill-dir>/scripts/audit_project.mjs <scene-dir>` (plus inspect visually in a browser if your harness has browser tools).
   - Check the scene against the per-scene checks in [references/ux-guardrails-and-qa.md](./references/ux-guardrails-and-qa.md).
   - Update `BUILD_LOG.md` with status, notes, and any refinements made.

> **GATE 4 (Per Scene) — STOP:** Ask the user to test the live scene (scroll feel, animation pacing, visual craft, mobile behavior) and share feedback. Offer `cwa tune <scene>`, `cwa debug <scene>`, `cwa realign <scene>`, `cwa remix <scene>`, or `cwa build next`; only advance to Scene N+1 when the user gives the green light.

---

### PHASE 5: Polish, Cohesion & Performance Audit

Once all scenes in `BUILD_LOG.md` are approved, perform a dedicated **Final Polish Pass** using [references/ux-guardrails-and-qa.md](./references/ux-guardrails-and-qa.md) and `node <skill-dir>/scripts/audit_project.mjs src`:

1. **Entrance & Transitions:** Fine-tune the preloader (<1.5s perceived time, never blocks unnecessarily) and cross-scene pacing/seams.
2. **Fast-Path & Escape Hatch Verification:** Test jumping directly via the List/Index/Menu view and returning cleanly from every detail/modal/zoom state.
3. **Tactile Cohesion:** Audit cursor states, focus rings (keyboard accessibility), subtle hover responses, and opt-in audio mute controls.
4. **Performance & Accessibility Pass:**
   - Pause offscreen `requestAnimationFrame` loops, Canvas draws, and WebGL renders via `IntersectionObserver`.
   - Verify `prefers-reduced-motion: reduce` yields a calm, complete, fully usable experience.
   - Verify no heavy unoptimized assets, memory leaks on unmount (GSAP `gsap.context()` / R3F disposal), or console errors.
5. **Finalize `BUILD_LOG.md`:** Record the final QA results and summarize how to run/deploy the finished experience.
