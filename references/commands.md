# Creative Web Architect — Command Playbooks

This reference defines the exact operational protocol for every `cwa` command. When a user invokes a command (via `/cwa-<cmd>`, `cwa <cmd>`, or natural language matching a command's intent), follow its playbook strictly—never skip confirmation gates.

> **Interactive Prompting Rule (All Playbooks):** Whenever a playbook asks discovery questions, clarifies missing parameters (`debug`, `tune`, `realign`, `remix`, `inspire`), or pauses at **any GATE or next-step decision** (GATE 1–4, Realignment, Remix, Audit, Status, Feature Study), **use your harness's native interactive multiple-choice question tool** (`ask_question` in Antigravity, `AskUserQuestion` in Claude Code, or equivalent) instead of walls of open-ended text or making users memorize command names. Keep prompts to **1–4 quick questions max**, put `(Recommended)` first, rely on the UI's built-in **"Other"** input for custom user answers (never duplicate `"Other"` if the tool adds it), and fall back to compact lettered choices (`1A, 2B...`) only in text-only harnesses.

---

## Command Summary

| Command | Alias / Usage | Purpose |
| :--- | :--- | :--- |
| **`plan`** | `cwa plan [topic]` | Run Phase 1 (Discovery & 3 Concept Pitches) and Phase 2 (Validated `CREATIVE_SPEC.md`). |
| **`scaffold`** | `cwa scaffold` | Run Phase 3 (Right-sized stack, isolated scene architecture, `BUILD_LOG.md`, Live Style Tile). |
| **`build`** | `cwa build <scene\|next>` | Build **one** specified scene from `CREATIVE_SPEC.md`, self-verify, update `BUILD_LOG.md`, pause for critique. |
| **`debug`** | `cwa debug <scene> [symptom]` | Diagnose and fix visual, scroll, FPS, state, or mobile bugs inside a specific scene without breaking others. |
| **`realign`** | `cwa realign <scene\|global> [feedback]` | **Rectify a mismatch in the user's vision.** Stop guessing, pinpoint the exact visual/feel delta, redraw ASCII/keyframe diff, update `CREATIVE_SPEC.md`, then patch code. |
| **`tune`** | `cwa tune <scene> [feel]` | Micro-polish motion pacing, easing curves, scroll scrub speed, hover spring, grain, or audio cues when layout is right. |
| **`remix`** | `cwa remix <scene>` | Anti-slop rescue: pitch 3 bolder tactile/spatial/interactive upgrades when a working scene still feels too generic. |
| **`audit`** | `cwa audit [scene\|all]` | Run static code checks (`scripts/audit_project.mjs`) + manual UX/performance/accessibility QA pass. |
| **`status`** | `cwa status` | Inspect `CREATIVE_SPEC.md` & `BUILD_LOG.md` (`scripts/cwa_status.mjs`) and show current progress + next recommended command. |
| **`inspire`** | `cwa inspire [style\|mood]` | Curate 4–6 live reference websites from `references/inspiration-atlas.md` matching a mood/style, with what to study & UX cautions. |
| **`study`** | `cwa study <url> <feature>` | Inspect a user-supplied website & specific feature, reverse-engineer how it's made, visualize it (`FEATURE_STUDIES/<slug>.md`), and recreate it for the user's app. |

---

## Playbook 1: `plan`
*Goal: Turn a fuzzy website idea into an approved concept and a validated visual blueprint.*

1. Check if `CREATIVE_SPEC.md` already exists. If it does, use an interactive choice prompt to ask whether to refine the existing spec or start a fresh concept.
2. Execute **Phase 1** from `SKILL.md` (load `references/archetypes.md` and `references/inspiration-atlas.md`, ask **3–4 quick interactive multiple-choice discovery questions** via `ask_question` / `AskUserQuestion` with custom `Other` input, pitch 3 distinct concepts across different archetypes, then present an interactive concept selector and **STOP at GATE 1**).
3. Once approved, execute **Phase 2** (load `references/visualization-guide.md`, `references/ux-guardrails-and-qa.md`, and `assets/CREATIVE_SPEC.template.md`; generate `CREATIVE_SPEC.md`).
4. Run `node <skill-dir>/scripts/validate_spec.mjs CREATIVE_SPEC.md` and fix every `[FAIL]` item.
5. **STOP at GATE 2:** Walk through `CREATIVE_SPEC.md` concisely, then use an interactive choice prompt to let the user pick: *(Recommended) Approve spec & proceed to `cwa scaffold`*, *Tweak palette, typography, or visual tokens*, *Adjust scene wireframes or scroll choreography*, or *Revisit concept direction* (plus built-in `Other` for specific edits).

---

## Playbook 2: `scaffold`
*Goal: Establish the technical foundation and visual Style Tile before building Scene 1.*

1. Verify `CREATIVE_SPEC.md` exists and is approved. If missing, instruct the user to run `cwa plan` first.
2. Execute **Phase 3** from `SKILL.md`:
   - Propose and install the minimal right-sized stack (if no framework exists yet or optional libraries like Lenis smooth scroll / Web Audio micro-clicks are undecided, ask 1–2 quick interactive questions first; skip if already obvious from the project).
   - Scaffold isolated scene folders (`src/scenes/Scene01.../`), `src/styles/tokens.css`, tactile grain overlay, reduced-motion utility, and persistent Fast-Path navigation shell.
   - Create `BUILD_LOG.md` from `assets/SCENE_CHECKLIST.template.md`.
   - Build the **Live Style Tile** (`?preview=style-tile` or `/style-tile`).
3. **STOP at GATE 3:** Show how to preview the Live Style Tile in the browser, then use an interactive choice prompt to let the user pick: *(Recommended) Approve Style Tile & build Scene 01 (`cwa build 01`)*, *Tweak palette, contrast, or surface texture*, *Tweak typography pairing or scale*, or *Adjust motion curves or hover affordances* (plus built-in `Other` for custom tweaks).

---

## Playbook 3: `build <scene|next>`
*Goal: Build strictly ONE scene cleanly, verified against the spec.*

1. Read `CREATIVE_SPEC.md` and `BUILD_LOG.md`.
2. Resolve target scene:
   - If `next` (or omitted): select the first uncompleted scene in `BUILD_LOG.md` (if all scenes are already complete, use an interactive choice to launch `cwa audit all` or pick a specific scene to revisit).
   - If a number/name is given (e.g., `02`, `Scene 02`, `Gallery`): load that scene's exact wireframe, copy, affordances, and keyframe table from `CREATIVE_SPEC.md`.
3. Announce scope briefly (scene goal, motion recipe from `references/motion-and-interaction-recipes.md`, mobile fallback).
4. Implement **only that scene** (and its minimal route/composition wiring). Never refactor unrelated approved scenes.
5. Run typecheck/build and (if available) `node <skill-dir>/scripts/audit_project.mjs <scene-dir>`.
6. Update `BUILD_LOG.md` for that scene.
7. **STOP at GATE 4:** Ask the user to inspect scroll feel, affordances, and mobile behavior, then use an interactive choice prompt so they can pick their next step in 1 click (with built-in `Other` for custom feedback):
   - *(Recommended) Approve Scene N & build Scene N+1 (`cwa build next`)* — or *Run Phase 5 Final Polish Audit (`cwa audit all`)* if this was the final scene
   - *Tune motion & feel (`cwa tune`)*
   - *Realign vision (`cwa realign`)*
   - *Remix bolder (`cwa remix`)*
   - *Debug a glitch (`cwa debug`)*

---

## Playbook 4: `debug <scene> [symptom]`
*Goal: Fix broken layout, janky animations, scroll traps, Canvas/3D glitches, or state bugs without collateral damage.*

Follow this strict 5-step diagnostic loop:

1. **Scope & Read Context:** If the scene or symptom wasn't provided, use a quick 1–2 question interactive prompt (listing built scenes from `BUILD_LOG.md` if scene is missing, and a multi-select symptom list if symptom is missing: *Scroll / pin jump or drift*, *Animation lag / low FPS*, *Canvas / SVG / 3D blurriness or missed clicks*, *Interactive control / preview state not updating*, *Mobile / touch layout glitch* — plus built-in `Other`). Then read the scene's spec in `CREATIVE_SPEC.md`, its log entry in `BUILD_LOG.md`, and the scene's source files only.
2. **Run Automated Static Scan:** Run `node <skill-dir>/scripts/audit_project.mjs <scene-path>` to immediately catch common creative-web culprits:
   - Missing `gsap.context()` / `gsap.matchMedia()` cleanup (causes duplicate pins on HMR/resize)
   - Layout-thrashing transitions (`top`/`left`/`width`/`height`/`transition: all`)
   - Unthrottled `requestAnimationFrame` or missing `IntersectionObserver` offscreen pause
   - Uncapped `devicePixelRatio` causing 4K Canvas/WebGL lag
   - Raw `.gif` assets stalling frames
3. **Classify Root Cause** (check these high-frequency failure buckets):
   - **ScrollTrigger / Pin Drift:** Parent has `overflow: hidden` (use `overflow-x: clip`), `transform` ancestor breaking `position: fixed`, late-loading images/fonts shifting heights (call `ScrollTrigger.refresh()` after font/image load), or Lenis not synced to `ScrollTrigger.update`.
   - **Canvas / SVG Blurriness or Missed Clicks:** Missing DPR scaling (`ctx.setTransform(dpr, 0, 0, dpr, 0, 0)`), stale `getBoundingClientRect()` coordinates after scroll/resize, or overlay element stealing `pointer-events`.
   - **Stale / Non-Reactive UI State:** Selector/variant state not bound to visual preview canvas/component, or memoized callback capturing old state.
   - **Mobile / Touch Failure:** Hover-only interactions without tap fallback, pinned scroll trap on `< 768px`, or `100vh` mobile browser bar jump (use `100svh` / `100dvh`).
4. **Apply Minimal Surgical Fix:** Explain the exact root cause in 2–3 sentences, apply the smallest clean fix isolated to that scene, and verify typecheck/build (and browser inspection if available).
5. **Log & Confirm:** Record the root cause + fix in `BUILD_LOG.md` under that scene's notes, then use a quick interactive choice prompt (*Fixed — continue workflow (Recommended)*, *Still glitchy — investigate further*, or *Tune feel (`cwa tune`)*, plus `Other` for remaining symptoms).

---

## Playbook 5: `realign <scene|global> [feedback]`
*Goal: Recover gracefully when the AI misunderstood the user's vision—NEVER guess blindly or churn code repeatedly.*

Whenever the user says *"this isn't what I pictured"*, *"it feels off"*, or invokes `cwa realign`:

### Step 1: Freeze Code Edits & Acknowledge the Gap
- **Do NOT edit application code yet.**
- Summarize in 3 bullet points what the current implementation is actually doing visually and interactively.

### Step 2: Pinpoint the Exact Mismatch Axis
If the target scope (`global` vs. specific scene) or disconnect isn't already clear, use a **1–2 question interactive prompt** (`ask_question` / `AskUserQuestion`, letting the built-in `Other` field capture custom notes or reference URLs):
- *(If target scene/scope was omitted)* **Which scope needs realignment?** — *Global aesthetic / tokens / overall vibe* or built scenes from `BUILD_LOG.md`.
- *(Multi-select)* **Where does the disconnect live?**
  1. **Metaphor / Concept** — Core physical/spatial idea feels wrong
  2. **Spatial Composition / Density** — Too crowded, too sparse, wrong focal hierarchy, or wrong proportions
  3. **Aesthetic / Mood / Palette / Typography** — Too dark/bright, too corporate, wrong texture or font voice
  4. **Motion & Scroll Feel** — Too slow, too chaotic, too rigid, or wrong scroll mechanic
  5. **Interaction & Usability** — Confusing affordances, missing shortcut, or unexpected click/drag behavior

*(If helpful, also pull 2–3 contrasting reference URLs from `references/inspiration-atlas.md` so the user can point to an exact live visual benchmark instead of describing vibes in prose.)*

### Step 3: Propose a Visual Diff BEFORE Coding
Present **2 concrete realignment options** (Option A: Targeted Correction, Option B: Bolder Alternative). For the recommended option, show:
- **Updated ASCII Spatial Wireframe** (showing the exact visual shift vs. before)
- **Before → After Delta Table** (`Dimension | What Was Built | New Aligned Direction`)
- **Updated Motion / Affordance Summary**

> **REALIGNMENT GATE — STOP:** Use an interactive choice prompt to let the user pick **Option A (Recommended)**, **Option B**, or enter custom wireframe/direction tweaks via `Other` before touching any code.

### Step 4: Sync Truth First, Then Patch Code
1. **Update `CREATIVE_SPEC.md` first** so the corrected art direction, tokens, wireframe, or motion rules become the single source of truth (preventing future scenes from drifting back to the old misunderstanding!).
2. **Record the Vision Decision** in `BUILD_LOG.md` under `Vision Realignment Log`.
3. **Rebuild / Patch ONLY the affected scene(s)** (or global tokens/Style Tile if `global`) cleanly to match the updated spec.
4. **Verify & Confirm:** Ask the user to confirm the live result now matches their mental picture.

---

## Playbook 6: `tune <scene> [feel]`
*Goal: Elevate a structurally correct scene from "works" to "feels handcrafted and tactile."*

1. If the target scene or desired feel adjustment wasn't specified, ask a quick **1–2 question interactive prompt** (scene picker from `BUILD_LOG.md` if omitted, plus a multi-select feel picker with built-in `Other` custom input):
   - *Snappier & faster pacing (tighten durations / shorter scroll pin)*
   - *Smoother, silkier easing & softer scroll scrub*
   - *More tactile hover, spring, or magnetic micro-interactions*
   - *Subtler or richer surface texture (grain, vignette, shadows)*
   - *Add or refine opt-in Web Audio micro-clicks*
2. Inspect the scene's current easing curves, durations, scroll pin length (`end: "+=..."`), stagger delays, hover physics, grain opacity, and micro-feedback.
3. Adjust **feel parameters only** (do not break layout structure or copy):
   - Replace stiff or generic easing with bespoke curves from `CREATIVE_SPEC.md`.
   - Tighten sluggish intros/loaders (`< 1.2s`) and overly long scroll pins (`100%–200%`).
   - Add subtle tactile details: magnetic hover pull, gentle idle sway, crisp cursor pill labels, or opt-in Web Audio micro-clicks.
   - Ensure `prefers-reduced-motion` remains calm and unaffected.
4. Summarize the exact parameter changes made (e.g., `scrub: 1.5 -> 0.5`, `duration: 1.1s -> 0.65s`) and offer a quick interactive follow-up (*Feels great — continue (`cwa build next`)*, *Push adjustments further*, or *Dial back / tweak another feel knob*, plus `Other`).

---

## Playbook 7: `remix <scene>`
*Goal: Rescue a scene that works technically but looks or feels like a generic template.*

1. If no target scene was specified, use an interactive choice prompt listing built scenes from `BUILD_LOG.md` to pick which scene to remix. Read the scene's current code and compare it against the **Anti-Slop Contract** in `CREATIVE_SPEC.md` and the 6 archetypes in `references/archetypes.md`.
2. Identify *why* it feels generic (e.g., predictable 3-column card grid, static form, flat fade-in, missing metaphor callback).
3. Pitch **3 concrete, self-contained creative upgrades** for *this scene alone*:
   - **Upgrade 1 (Editorial/Typographic):** Stronger asymmetry, scale contrast, or tactile framing.
   - **Upgrade 2 (Scroll/Motion):** Scrub-linked choreography, reveal mask, or camera shift.
   - **Upgrade 3 (Playful/Interactive):** A memorable micro-interaction, tactile object, or Easter egg tied to the site's central metaphor.
4. **STOP & Wait:** Use an interactive choice prompt (`ask_question` / `AskUserQuestion`) to let the user select Upgrade 1, Upgrade 2, Upgrade 3, or a hybrid (with custom direction via `Other`).
5. Update that scene's section in `CREATIVE_SPEC.md`, implement the upgrade cleanly at 60fps, and update `BUILD_LOG.md`.

---

## Playbook 8: `audit [scene|all]`
*Goal: Mechanical + Art-Direction quality gate (used per scene or as Phase 5).*

1. Run `node <skill-dir>/scripts/audit_project.mjs <target-path>` and resolve all `[FAIL]` findings.
2. Walk through the applicable checklist in `references/ux-guardrails-and-qa.md`:
   - Perceived load `< 1.5s` and skippable preloader
   - Fast-Path toggle / escape hatch reaches every section in 1–2 clicks
   - Bidirectional Back buttons + `Esc` key from every zoomed/detail view
   - Live reactive previews on all variant/filter controls
   - Offscreen Canvas/WebGL/rAF pausing
   - Mobile (`390px`) touch usability & `prefers-reduced-motion: reduce`
   - Clean typecheck and production build
3. Output a structured **Pass / Warn / Fail QA Scorecard** and update `BUILD_LOG.md`.
4. If any `[FAIL]` or `[WARN]` items remain (or optional polish items exist), use an interactive choice prompt: *(Recommended) Fix all `[FAIL]` & `[WARN]` findings now*, *Fix `[FAIL]` blockers only*, or *Leave as-is — review manually first* (plus `Other`).

---

## Playbook 9: `status`
*Goal: Instant clarity on project state—especially when resuming a conversation.*

1. Run `node <skill-dir>/scripts/cwa_status.mjs` in the project root (or manually inspect `CREATIVE_SPEC.md` and `BUILD_LOG.md` if Node is unavailable).
2. Report concisely:
   - Current Phase & Gate status
   - Approved vs. Pending scenes
   - Any open critiques or recorded vision realignments
   - The **exact recommended next `cwa` command** to keep momentum.
3. Follow immediately with a 1-click interactive next-step choice (putting the recommended next action first, e.g., *(Recommended) `<next command>`*, *Tune or realign an existing scene*, *Run QA audit (`cwa audit`)*, or *Just checking status — stay paused*, plus `Other`).

---

## Playbook 10: `inspire [style|mood]`
*Goal: Build a shared visual vocabulary using real, live reference websites before planning, remixing, or realigning.*

1. Read `references/inspiration-atlas.md`.
2. Based on the user's requested style, mood, or industry (or if blank, use a **multi-select interactive question** to let the user pick 1–2 style/mood categories from the Atlas, plus custom input via `Other`):
   - Select **4–6 real reference URLs** from matching style categories plus **1 unexpected wildcard** that could create a memorable hybrid.
   - Include **2–3 relevant live discovery directories** from the Atlas (e.g., Godly, Hoverstat.es, Minimal Gallery, Codrops) if they want to browse further.
3. For each recommended website, briefly call out:
   - **Live URL**
   - **What to Study** (layout structure, scroll mechanic, micro-interaction, or typographic craft)
   - **What to Avoid** (any speed, affordance, or mobile caveat)
4. Use a **multi-select interactive question** listing the top standout mechanics/ingredients from those curated sites (plus `Other` for their own picks) so the user can check off 2–3 ingredients to synthesize into an original direction in `cwa plan`, `cwa realign`, or `cwa remix` (never clone a single site).

---

## Playbook 11: `study <url> <feature>`
*Goal: Turn any user-supplied website feature into a documented, visualized engineering blueprint—then recreate and adapt it cleanly inside the user's own app.*

1. Read `references/feature-deconstruction.md` and `assets/FEATURE_STUDY.template.md`.
2. **Inspect the Feature (Harness-Adaptive):**
   - If your harness has a live browser tool, open `<url>`, locate `<feature>`, and inspect Idle, Mid-Interaction, Settled, and Mobile states (plus DOM/CSS/Canvas/WebGL mechanics). Never bypass logins, paywalls, or CAPTCHAs.
   - If browser access isn't available or the site is gated, use public documentation/source info if accessible—or use an interactive choice prompt to let the user pick how to proceed: *Share 2–3 screenshots (Before / During / After)*, *Describe the interaction step-by-step*, or *Design a best-practice version from the mechanic name & refine together* (plus `Other`) so you never hallucinate unseen behavior.
3. **Reverse-Engineer & Document (`FEATURE_STUDIES/<feature-slug>.md`):**
   - Fill every section of `assets/FEATURE_STUDY.template.md`: Engineering mechanism (rendering medium, trigger, layout/math trick), UX flaws in the original we will improve, **Layer & Anatomy ASCII Diagram**, **Visual State Progression ASCII Storyboard (Desktop + Mobile)**, **Motion/Physics Keyframe Table**, and **Brand & App Adaptation Plan** (adapting strictly to the user's own palette, typography, copy, and assets—zero cloned identity).
   - Validate the blueprint with:
     ```bash
     node <skill-dir>/scripts/validate_spec.mjs --study FEATURE_STUDIES/<feature-slug>.md
     ```
4. **FEATURE STUDY GATE — STOP:** Walk the user through the mechanics, ASCII layer/state diagrams, and adaptation plan, then use an interactive choice prompt: *(Recommended) Approve blueprint & build the feature in my app*, *Adjust motion feel, triggers, or mobile adaptation first*, or *Change where/how it integrates with my app & tokens* (plus `Other`). Do not write code until confirmed.
5. **Recreate, Audit & Integrate:**
   - Implement the feature inside an isolated component/scene using the user's app design tokens (`CREATIVE_SPEC.md` if present, or their existing codebase styling).
   - Run typecheck/build and `node <skill-dir>/scripts/audit_project.mjs <feature-path>`.
   - Log the recreated feature in `BUILD_LOG.md` (if present) and pause with an interactive review choice: *(Recommended) Approve & keep feature*, *Tune motion feel (`cwa tune`)*, *Realign visuals (`cwa realign`)*, or *Debug a glitch (`cwa debug`)* (plus `Other`).
