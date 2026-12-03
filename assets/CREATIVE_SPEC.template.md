# Creative Specification — <Project Name>

> **Status:** Draft | Approved  
> **Chosen Archetype:** <Archetype from references/archetypes.md>  
> **Playfulness Dial:** <1–10>  
> **Primary Visitor Goal:** <e.g., Book a call / Explore portfolio / Purchase print / Read interactive docs>

---

## 1. Concept Lock & Anti-Slop Contract

- **Central Spatial / Tactile Metaphor:** <What physical object, environment, or publication this site IS>
- **First 3 Seconds Hook:** <Exact visual & interactive moment on initial load>
- **Emotional Arc:** <e.g., Curiosity -> Delight -> Confidence -> Playful Action>
- **Memorable Easter Egg / Playful CTA:** <Concrete interactive delight or unforgettable contact ritual>
- **Banned Clichés (Explicitly Rejected):**
  - No generic SaaS split hero with floating purple/blue gradient blobs
  - No 3-column icon feature cards or stock bento grids
  - No filler or placeholder copy (write real headlines and microcopy)
  - <Add 1–2 project-specific clichés to avoid>

---

## 2. Art Direction & Design Tokens

### Color Palette
| Token | Value (Hex / OKLCH) | Role & Contrast Note |
| :--- | :--- | :--- |
| `--bg` | `#...` | Primary canvas background |
| `--surface` | `#...` | Elevated card / tactile object surface |
| `--ink` | `#...` | Primary text (WCAG AA >= 4.5:1 on `--bg`) |
| `--muted` | `#...` | Secondary captions & labels |
| `--accent` | `#...` | Signature interactive highlight |
| `--accent-2` | `#...` | Secondary detail / hover state |

### Typography & Scale
- **Display Font:** `<Font Name>` — <Where/how used, fluid `clamp()` range>
- **Body Font:** `<Font Name>` — <Base size, line-height, measure>
- **Mono / Accent Font:** `<Font Name>` — <Metadata, tags, coordinates, receipts>

### Tactile Surface & Motion Tokens
- **Surface Texture:** <e.g., 4% SVG paper grain overlay / warm hairline rules / CRT scanline vignette>
- **Primary Easing:** `<cubic-bezier(...)>` — <Feel description>
- **Tactile Hover Easing:** `<cubic-bezier(...)>` — <Feel description>
- **Cursor / Pointer Treatment:** <e.g., Custom contextual pill label on interactive zones, native cursor on text>

---

## 3. Asset Strategy Matrix

Every non-text visual or audio element must have a realistic production method and payload budget:

| Asset / Element | Scene(s) | Production Method | Payload / Perf Budget | Fallback |
| :--- | :--- | :--- | :--- | :--- |
| <e.g., Interactive Desk Scene> | Scene 01 | HTML5 2D Canvas | 60fps, 0 KB external | Static SVG frame |
| <e.g., Project Previews> | Scene 02 | Muted looping MP4/WebM + WebP poster | < 1.5 MB each, lazy | Poster image |
| <e.g., Click Sound> | Global | Web Audio API synth (opt-in) | 0 KB external | Silent |

---

## 4. Global Navigation, Fast Path & State Map

- **Fast-Path Escape Hatch:** <e.g., Persistent top-right `{World | Index}` toggle + Skip Intro button>
- **Bidirectional Navigation Guarantee:** <How users return to overview from every zoomed/detail/modal view>
- **Reactive Preview Guarantee:** <Which selectors/options dynamically re-render visual previews>

```text
[Preloader (<1.5s)] ──> [Interactive Primary Mode] <──1-click──> [Fast-Path Index / List]
                              │                                         │
                              └──> [Detail / Case Study View] <─────────┘
                                         └── (<- Back to Overview)
```

---

## 5. Scene-by-Scene Visual Storyboard

> Define 4–7 concrete scenes. Duplicate the template block below for each scene (`Scene 01`, `Scene 02`, ...).

### Scene 01: <Scene Title>
- **Purpose:** <What this scene accomplishes for the visitor>
- **Visual Composition & Copy:** <Real headline, subcopy, and visual staging>
- **Interactive Affordances & Micro-Interactions:** <Exact clickable/draggable items and how visitors know they are interactive>

#### ASCII Spatial Wireframe (Desktop & Mobile)
```text
DESKTOP (1440 x 900)
+-------------------------------------------------------------------+
| LOGO              (Nav) (Nav)                 {Mode: Play | List} |
+-------------------------------------------------------------------+
|                                                                   |
|   ((PRIMARY FOCAL ELEMENT))                                       |
|   ~ambient motion~  (clickable affordance)                        |
|                                                                   |
+-------------------------------------------------------------------+

MOBILE (390 x 844)
+---------------------------+
| LOGO        {Play | List} |
+---------------------------+
| ((ADAPTED FOCAL VIEW))    |
| (tap affordance)          |
+---------------------------+
```

#### Scroll & Motion Keyframes
| Trigger / Scroll % | Target | From → To | Easing / Scrub | GPU Property | Reduced Motion Fallback |
| :--- | :--- | :--- | :--- | :--- | :--- |
| On load (`0–0.8s`) | Headline | `y: 20px, opacity: 0` → `y: 0, opacity: 1` | `--ease-editorial` | `transform, opacity` | Instant visible |
| `0% → 60%` scrub | Stage | `scale: 1` → `scale: 1.1` | `scrub: 0.6` | `transform` | Static `scale: 1` |

---

### Scene 02: <Scene Title>
- **Purpose:** <...>
- **Visual Composition & Copy:** <...>
- **Interactive Affordances & Micro-Interactions:** <...>

#### ASCII Spatial Wireframe (Desktop & Mobile)
```text
DESKTOP (1440 x 900)
+-------------------------------------------------------------------+
| ...                                                               |
+-------------------------------------------------------------------+

MOBILE (390 x 844)
+---------------------------+
| ...                       |
+---------------------------+
```

#### Scroll & Motion Keyframes
| Trigger / Scroll % | Target | From → To | Easing / Scrub | GPU Property | Reduced Motion Fallback |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `...` | `...` | `...` | `...` | `transform, opacity` | `...` |

---

## 6. UX, Performance & Mobile Guardrails

- **Perceived Load Budget:** First meaningful paint `< 1.0s`; decorative preloader `< 1.5s` max with Skip option.
- **60fps Motion Budget:** GPU-composited properties only (`transform`, `opacity`, `clip-path`); offscreen Canvas/WebGL loops paused via `IntersectionObserver`; zero raw `.gif` files.
- **Mobile Touch Strategy:** <Explain how every hover, drag, scroll pin, or 3D interaction adapts cleanly for touchscreens (`<= 767px`)>
- **Accessibility & Reduced Motion:** Full keyboard navigation with visible focus rings, WCAG AA contrast, opt-in/mutable audio, and complete `prefers-reduced-motion: reduce` parity.
