# Creative Website Archetypes

Use this reference during **Phase 1 (Discovery & Concept Pitch)** to pitch 3 genuinely distinct concepts—never 3 variations of the same layout. Pair each archetype with concrete live website examples from [inspiration-atlas.md](./inspiration-atlas.md).

These 6 archetypes capture what separates memorable, award-worthy websites from generic AI templates: **each site commits to an unmistakable spatial, tactile, or editorial identity while protecting usability.**

---

## 1. Split-Stage Dual-Mode Hybrid
*The highest-ROI pattern for portfolios, hiring, and product showcases.*

- **Core Idea:** Pair an unforgettable interactive stage (e.g., an interactive 3D object, living canvas, or visual gallery) with an effortlessly scannable document layer (side-by-side CV, clean Notion-style project reader, or an instant **Gallery / List** mode toggle).
- **Signature Mechanics:**
  - Scrolling the readable column smoothly drives camera zoom, focus highlights, or annotations on the visual stage (e.g., zooming onto specific stickers, milestones, or product callouts).
  - Persistent 1-click toggle between **Explore Mode** (spatial/playful) and **Index/List Mode** (instant scan).
- **Best For:** Developer/designer portfolios, interactive resumes, creative studios, art/print shops, SaaS product deep-dives.
- **Pitfalls to Avoid:**
  - Letting option controls (size, theme, frame, variant) fail to update the visual preview in real time.
  - Squeezing a side-by-side split on mobile—collapse cleanly into a sticky compact visual header + scrollable content stack.

---

## 2. Spatial World & Interactive Environment
*The website IS a place the visitor inhabits and explores.*

- **Core Idea:** Organize content as rooms, landmarks, floors, exhibits, or a curved gallery rather than stacked vertical banners.
- **Signature Mechanics:**
  - Clicking a landmark, floor, or room smoothly glides the view into a focused detail state.
  - Ambient environmental life: subtle wind sway, shifting sunlight, gentle ambient parallax, or hover-activated hotspots.
- **Best For:** Architecture/real estate, illustration/animation studios, game designers, flagship brand launches, virtual exhibitions.
- **Pitfalls to Avoid:**
  - **Slow traversal friction:** Never force impatient visitors to wait 5+ seconds for a walking character or slow camera dolly before seeing content—always provide a direct jump menu or instant teleport option.
  - **Navigation dead-ends:** Every zoomed-in room/floor/exhibit MUST have an unmistakable 1-click **"Back to Overview"** button and breadcrumb.

---

## 3. Scroll-Choreographed Narrative
*Scrolling acts like a film director's camera and storyboard.*

- **Core Idea:** A continuous visual thread—a character, an optical zoom (e.g., zooming through a lens/eye/portal), a conveyor belt, or a transforming object—guides the visitor from hook to CTA.
- **Signature Mechanics:**
  - Scrub-linked scroll scenes (`GSAP ScrollTrigger`) where scrolling pushes elements, flips pages, rotates a project carousel, or transitions between acts seamlessly.
  - Each scroll act has a clear rhythm: **Setup → Reveal → Pause/Interact → Transition**.
- **Best For:** Personal storytelling portfolios, product launch stories, creative agencies, interactive essays, case-study showcases.
- **Pitfalls to Avoid:**
  - Hijacking scroll too aggressively (excessive pin distances that feel like "endless scrolling"). Keep pinned segments punchy (`100vh–220vh`).
  - Breaking when `prefers-reduced-motion` is enabled—provide a clean stacked editorial fallback.

---

## 4. Tactile Object & Nostalgic Hardware
*The interface behaves like a physical artifact you can touch, drag, or operate.*

- **Core Idea:** Model the site after a beloved physical machine or tabletop object—a retro console with draggable cartridges, an architect's drafting table, a café receipt counter, a field tape recorder, or an analog camera.
- **Signature Mechanics:**
  - Tactile drag-and-drop, clickable switches, film grain/CRT textures, spring physics, and subtle opt-in foley sound effects (clicks, paper rustles, power-on chimes).
  - Turning a boring CTA (like a Contact Form) into a physical ritual (e.g., placing an order on a receipt, snapping a postcard photo, stamping a ticket).
- **Best For:** Creative technologists, design engineers, indie makers, boutique brands, music/media projects.
- **Pitfalls to Avoid:**
  - **Mystery-meat UI:** If the visitor has to guess how to drag a cartridge or press "Power", they will bounce. Always include a subtle first-time hint ("1. Drag a cartridge into the slot · 2. Press Start") AND a direct clickable shortcut ("Or click any project below").
  - **Heavy media stalls:** Preload or lazy-stream video/audio cleanly; never stall the whole experience waiting on giant assets.

---

## 5. Minimalist Canvas + Playful Micro-World
*Restrained typography and whitespace elevated by one unforgettable interactive delight.*

- **Core Idea:** Keep 85% of the site razor-sharp, airy, and immediately readable, then anchor the hero, divider, or footer with a deeply crafted interactive toy, habitat, or mini-game (e.g., a clickable duck pond with witty dialogue, a zoomable pasture mini-game, a drag-to-water growing plant, or a playable 3D puzzle exhibit).
- **Signature Mechanics:**
  - Zero learning curve for core content (bio, projects, links are instantly clear).
  - Unexpected, high-craft HTML5 Canvas or SVG micro-world that rewards curiosity and makes visitors linger and share the URL.
- **Best For:** Design engineers, frontend developers, minimalist founders, personal sites where recruiters need speed AND proof of craft.
- **Pitfalls to Avoid:**
  - Making the playful toy laggy via DOM physics loops—build interactive habitats/toys in HTML5 Canvas or lightweight SVG/WebGL and pause them when scrolled offscreen.
  - Hiding the toy so completely that nobody realizes it's interactive—give it gentle ambient motion (ripples, blinking eyes, subtle floating tooltip).

---

## 6. Crafted Editorial & Living Publication
*Editorial restraint, tactile warmth, and interactive clarity over spectacle.*

- **Core Idea:** Win through museum-grade typography, intentional spacing, tactile paper/ink palettes, custom inline interactive diagrams, and subtle micro-animated transitions—proof that "unique" does not require 3D fireworks.
- **Signature Mechanics:**
  - Interactive inline explainers, smooth page/chapter transitions, custom hover previews, crisp typographic hierarchy, and expandable proof/award drawers.
- **Best For:** Technical documentation, engineering blogs, design systems, studios, editorial portfolios, writing-heavy products.
- **Pitfalls to Avoid:**
  - Slipping back into a generic Tailwind docs template. Differentiation comes from bespoke font pairing, warm/deliberate color ink systems, custom diagrams/illustrations, and purposeful micro-motion.

---

## Selecting Archetypes Using the Playfulness Dial (1–10)

| User's Playfulness Dial | Recommended Primary Archetypes | Pitch Mix Strategy |
| :--- | :--- | :--- |
| **1–3 (Ultra-scannable / Executive)** | #6 Crafted Editorial, #1 Split-Stage Hybrid, #5 Minimalist + Micro-World | Pitch 1 Editorial, 1 Minimalist + Subtle Toy, 1 Clean Split-Stage |
| **4–7 (Memorable + Recruiter-Friendly)** | #1 Split-Stage Hybrid, #5 Minimalist + Micro-World, #3 Scroll Narrative | Pitch 1 Split-Stage, 1 Scroll Story, 1 Minimalist + Signature Interactive Toy |
| **8–10 (Showstopper / Experimental)** | #2 Spatial World, #4 Tactile Hardware, #3 Scroll Narrative | Pitch 1 Spatial World (with Fast-Path List), 1 Tactile Object, 1 Bold Scroll Film |

---

## Metaphor Brainstorming Prompts (Anti-Cloning Rule)

Never copy an existing famous site verbatim. Instead, synthesize the user's real identity into an original metaphor:
- **Ask:** *"If this person's work lived inside a physical room, workshop, or machine, what object would be sitting on the center table?"*
- **Ask:** *"What mundane UI element on this site (navbar, project grid, loading screen, contact form, footer) can we transform into a memorable signature moment?"*
- **Ask:** *"What subtle 2-second interaction proves technical craft without slowing down a busy visitor?"*
