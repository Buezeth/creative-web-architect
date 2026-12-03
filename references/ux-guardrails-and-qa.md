# UX Guardrails & QA Checklists

Creativity without usability frustrates visitors. Every guardrail below is derived from real-world failures observed in high-profile creative websites—enforce them in **Phase 2**, verify them per scene in **Phase 4**, and audit them completely in **Phase 5**.

---

## The 6 Non-Negotiable UX Guardrails

### 1. Fast Path / Escape Hatch (Zero Friction for Impatient Visitors)
- **The Failure Mode:** Forcing recruiters or buyers to sit through slow walking characters, multi-second animations, or puzzle-like navigation just to view a project or contact link.
- **The Fix:** Every experimental/spatial site MUST expose a persistent, unobtrusive **Fast Path**:
  - Example A: A top-bar **Explore / Index** (or **Gallery / List**) toggle that switches instantaneously between the creative world and a crisp scannable index.
  - Example B: A clean floating nav pill + **Skip Intro** control on any intro choreography longer than `0.8s`.

### 2. Unmistakable Interactive Affordances (No Mystery-Meat UI)
- **The Failure Mode:** Visitors don't realize objects on a desk, ducks in a pond, or cartridges on a console are clickable/draggable—or can't figure out the intended sequence.
- **The Fix:**
  - Give interactive objects a quiet visual heartbeat: subtle hover lift, custom cursor label (`"Drag"`, `"Inspect"`, `"Play"`), gentle idle motion, or a minimal micro-caption (`"Click objects to explore"`).
  - For multi-step playful controls (e.g., insert cartridge → press power), show a tiny 1-line inline prompt AND allow single-click shortcuts for anyone who skips the ritual.

### 3. Bidirectional Navigation & Live Reactive State
- **The Failure Mode:** Zooming into a floor/room/project with no direct "Back to Overview" button; or clicking a configuration option (e.g., frame color, print size, theme) that fails to visually update the preview.
- **The Fix:**
  - Every zoomed, modal, or drill-down state MUST include a persistent, obvious **Back to Overview** button (`Esc` key supported too) that restores prior context cleanly.
  - Every user-selectable option MUST immediately reflect in the visible preview and state—never leave decorative/dead UI controls.

### 4. Sub-1.5s Perceived Load & Media Discipline
- **The Failure Mode:** Heavy GIF archives, unoptimized 3D bundles, or slow preloader bars that stall the screen before the visitor sees anything.
- **The Fix:**
  - Render meaningful visual structure and typography immediately (`< 1.0s` FCP); keep intro loaders decorative and `< 1.5s` max (or tied strictly to real critical asset readiness with a Skip option).
  - Replace all animated `.gif` previews with compressed `<video autoplay muted loop playsinline poster="...">` or procedural Canvas/CSS animations.
  - Lazy-load media and heavy scripts for scenes below the fold.

### 5. Locked 60fps Motion Budget
- **The Failure Mode:** Laggy playful widgets caused by DOM physics loops, unthrottled scroll handlers, or rendering invisible WebGL canvases.
- **The Fix:**
  - Animate only GPU-composited properties (`transform`, `opacity`, `clip-path`) or draw inside a single Canvas/WebGL surface.
  - Pause offscreen `requestAnimationFrame`, Canvas, and 3D render loops via `IntersectionObserver`.
  - Cap Canvas/WebGL devicePixelRatio at `<= 2` (or `1.75` for 3D).

### 6. Mobile Touch & Accessibility Parity
- **The Failure Mode:** Hover-only reveals, broken drag-and-drop on phones, trapped scroll pins, or motion sickness for users with vestibular sensitivity.
- **The Fix:**
  - Every hover-dependent interaction must have a tap-friendly mobile equivalent.
  - Avoid awkward horizontal-drag or long scroll-pin traps on `< 768px` viewports unless intentionally touch-tested.
  - Respect `@media (prefers-reduced-motion: reduce)` across CSS, GSAP, Lenis, Canvas, and 3D.
  - Keep text contrast WCAG AA (`>= 4.5:1` body, `>= 3:1` large display) and visible `:focus-visible` keyboard outlines.

---

## Phase 4: Per-Scene Self-Audit Checklist

Run this quick check before pausing at **GATE 4** for every scene:
- [ ] **Matches `CREATIVE_SPEC.md`:** Visual hierarchy, copy, colors, and motion curve match the approved blueprint.
- [ ] **Zero Layout Shift:** No sudden jumps during load, font swap, or scroll pin entry/exit.
- [ ] **Affordances Clear:** Every clickable/draggable element visibly signals interactivity on hover and keyboard focus.
- [ ] **State Reactive:** Every interactive control updates the visible UI immediately and accurately.
- [ ] **Smooth 60fps:** Uses GPU transforms / offscreen-paused loops; zero console errors or warnings.
- [ ] **Mobile & Reduced Motion:** Tested/verified for narrow viewports (`390px`) and `prefers-reduced-motion: reduce`.

---

## Phase 5: Final Release Polish Checklist

Run this full audit before completing the project:
- [ ] **Preloader / First 3 Seconds:** Appears crisp, loads in `< 1.5s`, never traps the user.
- [ ] **Fast Path Verified:** Switching to List/Index view (or using quick nav) reaches every key project/section/CTA in 1–2 clicks.
- [ ] **No Dead-Ends:** Every detail/zoom/modal view returns smoothly to its parent context (button + `Esc`).
- [ ] **Audio Respect:** Any sound effects are opt-in or clearly mutable with a persistent mute toggle.
- [ ] **Asset Audit:** Zero raw GIFs, zero broken image links, lazy-loaded below-the-fold media, clean bundle size.
- [ ] **Cleanup Verified:** Unmounting/resizing windows doesn't duplicate `ScrollTrigger` pins or leak `rAF` loops.
- [ ] **Production Build Clean:** Typecheck, lint, and production build pass with zero errors.
