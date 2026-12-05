# Feature Deconstruction & Recreation Guide

Use this reference whenever the user brings their **own reference website(s)** and asks to study, visualize, and recreate a specific feature, animation, layout trick, or interaction inside their own app (`cwa study <url> <feature>`, or during Phase 1 / Phase 4).

---

## Core Principle: Study Mechanics, Never Clone Identity

- **Reverse-engineer the engineering pattern** (layout geometry, scroll math, camera choreography, Canvas physics, easing curves, state machine).
- **Never copy proprietary assets, brand copy, logos, illustrations, or minified source code** from the reference site.
- **Upgrade weaknesses in the original:** If the reference feature is laggy on mobile, uses heavy `.gif` files, hides clickable affordances, or lacks `prefers-reduced-motion`, explicitly improve those in our recreation.

---

## Step 1: Harness-Adaptive Inspection Protocol

Inspect the target feature using the strongest capability available in your current AI harness:

1. **Tier A — Live Browser Tool Available (Best):**
   - Open the URL and navigate directly to the target feature.
   - Observe **4 states**: Initial / Idle, Mid-Trigger (hover, drag, scroll 25%/50%/75%), Settled / Active, and Mobile viewport (`390px`).
   - Inspect DOM hierarchy, sticky wrappers, `clip-path` / `transform` / `filter` rules, `<canvas>` or `<svg>` presence, and event triggers.
   - *Guardrail:* Never attempt to bypass logins, paywalls, or CAPTCHAs. If gated or blocked, tell the user and fall back cleanly to Tier C.
2. **Tier B — Web Search / Fetch Only:**
   - Check public HTML/CSS/documentation or case-study breakdowns of the feature. Never invent or hallucinate interactions you couldn't observe.
3. **Tier C — User-Provided Visuals (Universal Fallback):**
   - If the harness has no browser access or the URL is inaccessible, use an interactive choice prompt (`ask_question` / `AskUserQuestion`, with built-in `Other` input) to let the user pick how to proceed:
     - *Share 2–3 screenshots (Before / During / After)*
     - *Describe the interaction step-by-step* (e.g., *"When I scroll past X, Y zooms in while Z pins..."*)
     - *Design a best-practice recreation from the mechanic name & refine together*
   - Confirm your understanding of the mechanics before drafting the Feature Study.

---

## Step 2: Mechanic-to-Architecture Decoder

Use this lookup table to identify *how* a reference feature is built under the hood and pick the cleanest 60fps architecture for the user's app:

| Observed Feature | How It Usually Works Under the Hood | Clean 60fps Recreation Architecture |
| :--- | :--- | :--- |
| **Scroll-zoom portal / eye / card expansion** | Outer tall scroll track (`200vh–300vh`) + `position: sticky` viewport stage + scrub-linked `scale()` / `clip-path` | GSAP `ScrollTrigger` (`scrub: 0.6`, `pin: true` on desktop) wrapped in `gsap.matchMedia()`; static reveal on reduced motion |
| **Horizontal scroll gallery driven by vertical wheel** | Pinned viewport wrapper + wide flex/grid track translated along `translateX(-X%)` via scroll progress | GSAP `ScrollTrigger` horizontal `xPercent` tween on desktop; native swipeable scroll-snap carousel on mobile |
| **Scroll-tracking character / narrative thread** | Fixed/sticky SVG or sprite/Lottie layer whose `transform` + frame index map to global or section scroll progress | Scoped `ScrollTrigger` timeline driving GPU transforms + SVG path/group states (never layout `top`/`left`) |
| **Curved / infinite dragging gallery or carousel** | Wheel/pointer velocity + modulo wrap-around (`gsap.utils.wrap`) + radial/perspective `transform` or WebGL plane curve | Pointer/wheel momentum loop with `IntersectionObserver` pause; optional lightweight WebGL plane distortion only if needed |
| **Interactive habitat / physics cards / duck pond / drawing toy** | Single `<canvas>` with pointer hit-testing, simple spring/verlet integration, and custom sprite/vector draw pass | DPR-capped (`<= 2`) HTML5 2D Canvas with `ResizeObserver` + `IntersectionObserver` offscreen pause + tap fallback |
| **3D object zoomed or orbited on scroll** | Three.js / R3F scene where scroll progress updates camera target position/lookAt with damped lerping | Lightweight R3F `<Canvas dpr={[1, 1.75]}>`, `THREE.MathUtils.damp`, offscreen pause, Reset View button, 2D fallback |
| **Tactile physical UI (draggable cartridges, peeling stickers, receipts, OS windows)** | Pointer capture (`setPointerCapture`), spring-back physics, drop-zone bounding-box hit checks, optional Web Audio clicks | Pointer Events API + GPU `translate3d` / `rotate` + explicit 1-click keyboard/mobile shortcut alongside drag |
| **Cursor spotlight / image trail / magnetic button** | Mousemove updating CSS custom properties (`--mx`, `--my`) or pooled GPU-transformed elements with damped lerp | Single `requestAnimationFrame` lerp loop (cancelled when idle) updating `transform` / radial mask; hidden on touch devices |
| **Text split reveals & kinetic typography** | Headline split into `overflow: hidden` line/word masks translating from `translateY(110%)` → `0%` with staggered custom easing | Line/word wrapper spans with `aria-label` on parent for screen readers + `--ease-editorial` stagger |
| **Seamless modal / drawer / layout morph** | Shared-element FLIP animation (`getBoundingClientRect` delta → inverted `transform` → play to `none`) | Framer Motion `layoutId` or GSAP `Flip` plugin with `Esc` key + explicit Back button |

---

## Step 3: Document & Visualize Before Coding

Never jump from inspecting a site straight into coding the feature. Create a concrete blueprint at `FEATURE_STUDIES/<feature-slug>.md` (using `assets/FEATURE_STUDY.template.md`) containing:

1. **Reference Summary & UX Upgrade Notes:** Source URL, exact feature scope, why it feels great, and any flaw in the original we will fix.
2. **Layer & DOM/Canvas Anatomy Diagram (ASCII):** Shows the exact wrapper, sticky stage, background, focal element, and interactive overlay stack.
3. **Visual State Progression (ASCII):** Shows `State 0 (Idle)` → `State 1 (Mid-Trigger)` → `State 2 (Settled)` + `Mobile (390px)` adaptation.
4. **Motion & Physics Keyframe Table:** Exact triggers, `From → To` values, easing/spring/scrub math, GPU properties, and `prefers-reduced-motion` behavior.
5. **App Integration & Brand Adaptation Map:** Maps the mechanic directly onto the user's app (design tokens from `CREATIVE_SPEC.md` or existing codebase, real content/data, isolated component path, and zero external asset dependencies).

> **FEATURE STUDY GATE — STOP:** Walk the user through the documented breakdown and ASCII diagrams, then use an interactive choice prompt (`ask_question` / `AskUserQuestion`, with built-in `Other` input) to let them pick: *(Recommended) Approve blueprint & build the feature*, *Adjust motion feel, triggers, or mobile adaptation first*, or *Change how it integrates with my app & tokens*. Do not write code until confirmed.

---

## Step 4: Recreate, Audit & Integrate

1. Build the feature in an isolated module (e.g., `src/components/<FeatureName>/` or `src/scenes/<SceneName>/`) styled exclusively with the user's own design tokens and content.
2. Wire it cleanly into the target page/scene without disrupting neighboring sections.
3. Run typecheck/build and `node <skill-dir>/scripts/audit_project.mjs <feature-path>`.
4. Log the completed study and component path in `BUILD_LOG.md` (if present) and pause with an interactive review choice: *(Recommended) Approve & keep feature*, *Tune motion feel (`cwa tune`)*, *Realign visuals (`cwa realign`)*, or *Debug a glitch (`cwa debug`)* (plus `Other`).
