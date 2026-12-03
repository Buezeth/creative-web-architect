# Visualization Before Coding Guide

AI agents fail at creative web design when they jump from vague prose ("cool parallax hero with playful interactions") straight into JSX/CSS. Use this guide during **Phase 2 (`CREATIVE_SPEC.md`)** and **Phase 3 (Live Style Tile)** to make every visual, spatial, and motion decision concrete *before* writing scene code.

---

## 1. ASCII Spatial Wireframe Grammar

Every scene in `CREATIVE_SPEC.md` MUST include a **Desktop (16:9)** and **Mobile (9:16)** ASCII wireframe so both you and the user can visually verify composition, whitespace, focal hierarchy, and interactive affordances.

Use these standardized annotations inside wireframes:
- `[ELEMENT]` — Static layout block or media frame
- `((FOCAL))` — Primary visual centerpiece (canvas, 3D stage, hero typography)
- `(action)` — Clickable or draggable interactive affordance
- `~motion~` — Element driven by scroll, ambient loop, or physics
- `{FAST-PATH}` — Persistent escape hatch / index toggle / skip control

### Example Scene Wireframe
```text
DESKTOP (1440 x 900) — Scene 01: Workshop Desk
+-------------------------------------------------------------------+
| LOGO · Name              (Work) (About)   {Mode: Desk | List}     |
+-------------------------------------------------------------------+
|                                                                   |
|   "BUILDING TACTILE              +-----------------------------+  |
|    SOFTWARE THAT FEELS           |     ((INTERACTIVE DESK      |  |
|    ALIVE."                       |        2D CANVAS))          |  |
|                                  |  ~steam~  (coffee) (lamp)   |  |
|   Short 2-line positioning.      |  (draggable Polaroid stack) |  |
|                                  +-----------------------------+  |
|   (Start Tour ↓) (Skip to Work)     ^ subtle hint: "Click items"  |
+-------------------------------------------------------------------+

MOBILE (390 x 844) — Scene 01
+---------------------------+
| Name      {Desk | List}   |
+---------------------------+
| +-----------------------+ |
| | ((INTERACTIVE DESK))  | |
| | (tap lamp) (tap card) | |
| +-----------------------+ |
|                           |
| "BUILDING TACTILE         |
|  SOFTWARE THAT FEELS      |
|  ALIVE."                  |
|                           |
| (Explore Work ↓)          |
+---------------------------+
```

**Spatial Check:** Before finalizing any wireframe, verify:
1. Does the viewport have generous breathing room (at least 25–35% negative space)?
2. Is the focal point unmistakable within 1 second?
3. Is the interactive affordance obvious without needing a paragraph of instructions?
4. Does the mobile layout genuinely adapt the interaction instead of just shrinking a desktop canvas?

---

## 2. Scroll & Motion Keyframe Diagrams

Do not describe scroll animations with vague words like "smoothly animates in." Map them explicitly with both a **Track Diagram** (for multi-layer choreography) and a **Keyframe Table**.

### Visual Scroll Track Diagram (for Pinned / Scrubbed Scenes)
```text
SCROLL PROGRESS:  0%        25%        50%        75%       100%
                  |----------|----------|----------|----------|
Camera / Stage:   [Wide View]==zoom===>[Close-up]==pan=====>[Exit Fade]
Hero Subject:     [Idle Sway]==========[Highlight Pin 1-3]==[Settle]
Text Layer:       [Title In ]          [Story Card 1->2->3] [Next Cue]
Easter Egg:       [Dormant  ]          [Clickable Hotspot ] [Dormant]
```

### Scroll & Motion Keyframe Table
| Trigger / Scroll % | Target | From → To | Easing / Scrub | GPU Property | Reduced Motion Fallback |
| :--- | :--- | :--- | :--- | :--- | :--- |
| On load (`0–0.8s`) | Hero headline | `y: 24px, opacity: 0` → `y: 0, opacity: 1` | `cubic-bezier(0.22, 1, 0.36, 1)` | `transform, opacity` | Instant `opacity: 1` |
| `0% → 45%` scrub | Desk canvas | `scale: 1` → `scale: 1.18, y: -4%` | `scrub: 0.6` | `transform` | Static `scale: 1` |
| `45% → 85%` scrub | Project cards | Horizontal `x: 0%` → `x: -65%` | `scrub: 0.8` | `transform` | Vertical stacked grid |
| Pointer hover | Polaroid card | `rotate: -3deg` → `rotate: 0deg, y: -8px` | Spring (`0.25s`) | `transform` | Border highlight only |

---

## 3. Navigation & State Transition Graph

Prevent dead-ends (like a zoomed view with no back button) and stale UI (like a selector that doesn't update the preview) by sketching the site's state machine in `CREATIVE_SPEC.md`:

```text
[Preloader (<1.2s, skippable)]
        │
        ▼
[Interactive World / Story] <──── 1-click toggle ────> [Fast-Path List / Index]
        │                                                       │
        ├── Click Item ──> [Detail View / Drawer] <─────────────┘
        │                       │
        │                       ├── Variant / Filter Change ──> (Live Preview Re-renders)
        │                       └── (← Back to Overview) ──> Returns to exact scroll/camera spot
        │
        └── Playful CTA ──> [Interactive Contact / Order Flow] ──> [Confirmation State]
```

---

## 4. Asset Reality & Production Matrix

Never plan a visual that you have no realistic way to produce. Every visual/audio element in `CREATIVE_SPEC.md` must declare a concrete production strategy and payload cap:

| Asset Type | Best Used For | Hard Budget | Implementation Notes |
| :--- | :--- | :--- | :--- |
| **Procedural SVG** | Editorial illustrations, icons, organic dividers, interactive diagrams, wind-sway foliage | `< 30 KB` inline | Crisp at all DPIs; individual paths can animate via GSAP/CSS. |
| **HTML5 2D Canvas** | Duck ponds, interactive desks, particle physics, drawing toys, ripples, mini-games | `60fps`, `0 KB` external | DPR-aware; pause when offscreen; zero broken external asset URLs. |
| **CSS Shaders / Grain** | Paper texture, film grain, CRT scanlines, subtle lighting vignettes, glass/ink blends | `< 5 KB` CSS/SVG | Use tiny inline SVG `<feTurbulence>` data URI with `pointer-events: none`. |
| **Lightweight 3D (R3F/Three)** | Interactive 3D object, architectural model, rotatable showcase | Total GLB `< 2 MB` | Prefer procedural geometry or Draco-compressed GLB; provide 2D fallback. |
| **Photography / Video** | Real portfolio work, studio shots, product demos | Images `< 250 KB` WebP/AVIF; Video `< 2 MB` MP4/WebM | **Never use GIFs** for showcase loops—use muted looping `<video>` with poster frames. |
| **Opt-in Audio (Web Audio)** | Tactile clicks, soft chimes, cartridge snaps | `< 50 KB` or synthesized | Default muted or user-triggered; always show a visible Mute toggle. |

---

## 5. Phase 3 Live Style Tile (Visual Checkpoint)

Before coding Scene 1, build a lightweight **Live Style Tile** (accessible via `?preview=style-tile` or `/style-tile`) so the user sees the real rendered aesthetic in their browser. Include:
1. **Color Swatches** with live contrast ratios (`bg`, `surface`, `ink`, `muted`, `accent`).
2. **Typography Specimen** rendering the actual Display, Body, and Mono fonts at real fluid sizes with real project phrases (no Lorem Ipsum).
3. **Tactile Surface Sample** showing the actual paper grain / scanline / border treatments on top of surfaces.
4. **Interactive Affordance Strip** showing default, hover, active, and focus-visible states for buttons, tags, and interactive hotspots.
5. **Motion Curve Playground** (1–2 interactive preview boxes demonstrating the spec's primary easing curves so the user can feel the timing immediately).
