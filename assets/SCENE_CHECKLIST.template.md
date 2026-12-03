# Build Log — <Project Name>

> Read `CREATIVE_SPEC.md` and this file at the start of every resumed session so design direction, scene order, and user feedback stay intact.

## Phase Gate Tracker

| Phase | Gate Deliverable | Status | User Sign-Off Notes |
| :--- | :--- | :--- | :--- |
| **Phase 1** | Discovery & 3 Concept Pitches | `[ ] Pending` / `[x] Approved` | |
| **Phase 2** | `CREATIVE_SPEC.md` (validated) | `[ ] Pending` / `[x] Approved` | |
| **Phase 3** | Scaffold + Live Style Tile | `[ ] Pending` / `[x] Approved` | |
| **Phase 4** | Iterative Scene-by-Scene Build | `[ ] In Progress` | See Scene Tracker below |
| **Phase 5** | Polish, Cohesion & QA Audit | `[ ] Pending` | |

---

## Tech Stack Decisions (Locked in Phase 3)

- **Framework:** <e.g., Vite + React + TypeScript>
- **Styling:** <e.g., CSS Variables + Tailwind CSS>
- **Motion / Graphics:** <e.g., GSAP ScrollTrigger + HTML5 Canvas>
- **Dev Command:** `<e.g., npm run dev>`
- **Style Tile Route:** `<e.g., http://localhost:5173/?preview=style-tile>`

---

## Scene-by-Scene Build Tracker (Phase 4)

Update each row immediately after completing and self-verifying a scene. Never start Scene N+1 until Scene N is approved by the user.

| Scene | Module Path | Status | 60fps & GPU | Affordances & State | Mobile & Reduced Motion | User Critique / Tweaks |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Style Tile** | `src/scenes/StyleTile/` | `[ ]` | `[ ]` | `[ ]` | `[ ]` | |
| **Scene 01** | `src/scenes/Scene01.../` | `[ ]` | `[ ]` | `[ ]` | `[ ]` | |
| **Scene 02** | `src/scenes/Scene02.../` | `[ ]` | `[ ]` | `[ ]` | `[ ]` | |
| **Scene 03** | `src/scenes/Scene03.../` | `[ ]` | `[ ]` | `[ ]` | `[ ]` | |
| **Scene 04** | `src/scenes/Scene04.../` | `[ ]` | `[ ]` | `[ ]` | `[ ]` | |

---

## Vision Realignment Log (`cwa realign`)

Record every creative pivot here after syncing `CREATIVE_SPEC.md` so future scenes never drift back to an outdated direction.

| Date | Scope (`Scene` / `Global`) | Mismatch Axis | Aligned Direction (Synced to `CREATIVE_SPEC.md`) |
| :--- | :--- | :--- | :--- |
| `<date>` | `<e.g., Scene 01>` | `<e.g., Motion Feel>` | `<Brief summary of approved visual/motion change>` |

---

## Phase 5 Final QA Audit

- [ ] Static code & asset scan passed (`node <skill-dir>/scripts/audit_project.mjs src`)
- [ ] Perceived load `< 1.5s`, preloader never blocks or stalls
- [ ] Fast-Path toggle / escape hatch reaches every section in 1–2 clicks
- [ ] Every zoomed/detail/modal view has a working Back button + `Esc` handler
- [ ] All selectors/variants update live visual previews accurately
- [ ] Offscreen Canvas/WebGL/rAF loops pause cleanly via `IntersectionObserver`
- [ ] Zero raw `.gif` files; below-the-fold media lazy-loaded
- [ ] Mobile (`390px`) touch interactions verified
- [ ] `prefers-reduced-motion: reduce` verified
- [ ] Typecheck + production build pass cleanly
