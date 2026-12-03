# Feature Study — <Feature Name>

> **Source Reference URL:** `<https://...>`  
> **Target App Location:** `<e.g., src/scenes/Scene02Gallery/ or src/components/MagneticDock/>`  
> **Inspection Method:** Live Browser | Web Fetch | User Screenshots / Description  
> **Status:** Draft | Approved | Built

---

## 1. Feature Scope & Deconstruction Summary

- **What the User Wants to Recreate:** <1–2 sentences describing the exact feature from the reference site>
- **Why It Feels Special:** <The core visual, tactile, or motion insight that makes it memorable>
- **Underlying Engineering Mechanism:**
  - **Rendering Medium:** <DOM + CSS | SVG | HTML5 2D Canvas | Three.js/R3F | Hybrid>
  - **Primary Trigger:** <Scroll scrub | Scroll threshold | Pointer move | Drag & Drop | Click state machine>
  - **Key Layout / Math Technique:** <e.g., `200vh` scroll track + `position: sticky` stage + `clip-path` inset reveal>
- **Original Site Flaws We Will Improve:**
  - <e.g., Replace sluggish GIF preview with compressed looping video / Canvas>
  - <e.g., Add visible click affordance & 1-click mobile/keyboard fallback>

---

## 2. Layer & Anatomy Diagram (How It's Built)

```text
+-------------------------------------------------------------------+
| OUTER TRACK / WRAPPER (height: 220vh, overflow-x: clip)           |
|  +-------------------------------------------------------------+  |
|  | STICKY STAGE (position: sticky; top: 0; height: 100svh)     |  |
|  |   Layer 1 (z-1): [Background / Ambient Surface]             |  |
|  |   Layer 2 (z-2): ((PRIMARY ANIMATED / INTERACTIVE SUBJECT)) |  |
|  |   Layer 3 (z-3): (Interactive Controls / Affordance Hints)  |  |
|  +-------------------------------------------------------------+  |
+-------------------------------------------------------------------+
```

---

## 3. Visual State Progression (ASCII Storyboard)

```text
STATE 0: IDLE (0%)            STATE 1: MID-INTERACTION (50%)     STATE 2: SETTLED (100%)
+------------------------+    +------------------------+         +------------------------+
|                        |    |   ~scaling / moving~   |         |  [Focused Detail View] |
|    ((IDLE SUBJECT))    | -> |   ((FOCAL EXPANDS))    |   -->   |  (Action) (<- Back)    |
|     (subtle hint)      |    |   [Caption Fades In]   |         |  [Live Reactive State] |
+------------------------+    +------------------------+         +------------------------+

MOBILE ADAPTATION (390 x 844)
+---------------------------+
| ((TOUCH-FRIENDLY STAGE))  |
| (tap / swipe control)     |
| [Clear Stacked Content]   |
+---------------------------+
```

---

## 4. Motion, Physics & Interaction Keyframes

| Trigger / Progress | Target Layer | From → To | Easing / Scrub / Spring | GPU Property | Reduced Motion Fallback |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `0% → 50%` scrub | Layer 2 Subject | `scale: 0.92, y: 24px` → `scale: 1.08, y: 0` | `scrub: 0.6` | `transform` | Static `scale: 1` |
| `40% → 80%` scrub | Layer 3 Caption | `opacity: 0, y: 16px` → `opacity: 1, y: 0` | `--ease-editorial` | `transform, opacity` | Immediately visible |
| Hover / Tap | Interactive item | `y: 0` → `y: -6px` + cursor cue | `--ease-tactile` (`220ms`) | `transform` | Border highlight only |

---

## 5. Brand & App Adaptation Plan (Anti-Cloning)

| Dimension | Reference Site | Adapted for Our App |
| :--- | :--- | :--- |
| **Palette & Surface** | <Reference look> | Uses our `--bg`, `--surface`, `--ink`, `--accent` tokens |
| **Typography & Copy** | <Reference tone> | Uses our Display/Body/Mono fonts & real project copy |
| **Assets / Media** | <Reference assets> | <Procedural Canvas/SVG or user's real media — zero copied assets> |
| **UX & Escape Hatch** | <Reference nav> | Keyboard accessible, bidirectional Back button, Fast-Path compatible |
| **Mobile Touch** | <Reference mobile> | Clean tap/swipe behavior with zero hover traps |

---

## 6. Verification Plan

- [ ] Isolated module created cleanly with zero leakage into unrelated sections
- [ ] Static scan passes (`node <skill-dir>/scripts/audit_project.mjs <feature-path>`)
- [ ] 60fps GPU-composited motion verified; offscreen loops paused via `IntersectionObserver`
- [ ] Mobile (`390px`) touch interaction and `prefers-reduced-motion: reduce` verified
- [ ] User visually tested and approved the recreated feature
