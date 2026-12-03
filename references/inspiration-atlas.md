# Creative Web Inspiration Atlas

A curated, style-indexed library of real, distinctive websites and discovery directories.

Use this atlas during **Phase 1 (`cwa plan`)**, **`cwa inspire`**, **`cwa realign`**, and **`cwa remix`** to calibrate visual taste quickly using concrete live examples—**never to clone a site verbatim**.

> **Anti-Cloning Rule:** Always combine at least 2–3 distinct ingredients (e.g., *Style A's layout clarity* + *Style B's tactile metaphor* + *the user's own real-world motif*) so the final website is unmistakably original.

---

## Style 1: Spatial 3D Worlds & Interactive Environments
*Best when the website itself is a place, architecture, or navigable gallery.*

| Website | Signature Hook & Style | What to Study / Borrow | UX Caution |
| :--- | :--- | :--- | :--- |
| **Shutabug** — https://shutabug.com/ | Curved art gallery & print shop | Balances creative spatial browsing with clean **Index / Collection / List** modes and a crisp e-commerce flow | Make sure option selectors (like frames/sizes) visibly update the live preview |
| **The Solenne** — https://solenne-tower-demo.vercel.app/ | Interactive 3D apartment tower & floor-plan explorer | High-utility 3D storytelling: pick a floor, open a unit, inspect room views | Always include a persistent **"Back to Overview"** button and allow full rotation |
| **Lanternwick (Noor Ashby)** — https://lanternwick.framer.website/ | Interactive 3D illustrated village with a walking character | Playful spatial navigation paired with clean, easy-to-read project pages | Never trap impatient visitors waiting on slow character walks—add an instant jump menu |
| **Bruno Simon** — https://bruno-simon.com/ | Drivable 3D toy car across an interactive physics playground | World-class WebGL physics, tactile joy, and unforgettable first-3-seconds hook | Provide a Fast-Path links menu & mobile touch controls for non-game visitors |
| **Lusion** — https://lusion.co/ | Real-time WebGL boutique studio showcase | Fluid shader transitions, sculptural 3D forms, and seamless scroll pacing | Keep WebGL DPR capped (`<= 1.75`) and pause offscreen loops |
| **Igloo Inc.** — https://www.igloo.inc/ | Procedural ice-crystal WebGL world & shader UI | Atmospheric sound/lighting cohesion and spatial scroll depth | Always pair heavy shaders with fast perceived load and a lightweight fallback |
| **Active Theory** — https://www.activetheory.net/ | Cinematic dark WebGL studio experiences | Dramatic lighting, custom WebGL transitions, and immersive soundscapes | Keep audio opt-in / easily mutable and preserve text readability |

---

## Style 2: Split-Stage & Dual-Mode Hybrids
*Highest ROI for hiring portfolios & product showcases: wonder on one side, instant clarity on the other.*

| Website | Signature Hook & Style | What to Study / Borrow | UX Caution |
| :--- | :--- | :--- | :--- |
| **Sen Zheng** — https://about.senbuzy.com/ | Sticker-covered 3D head beside a clean scrollable CV | Scroll-linked camera zoom onto workplace stickers while keeping the resume effortlessly readable | Collapse side-by-side cleanly on mobile into a compact sticky stage + vertical stack |
| **Seb Neil** — https://sebneil.com/ | Interactive 3D spin front door + Notion-style case studies | Playful entrance backed by ultra-clean full-width project documentation and tidy table of contents | Avoid heavy GIFs in archive grids—use compressed looping `<video>` or WebP |
| **Shutabug** — https://shutabug.com/ | Spatial Gallery + instant List/Index toggle | Gold-standard **Fast-Path Escape Hatch** proving experimental UI and usability can coexist | Keep active state synced cleanly when toggling between modes |

---

## Style 3: Scroll-Choreographed Narratives & Scrollytelling
*Scrolling acts like a film camera, story character, or interactive data essay.*

| Website | Signature Hook & Style | What to Study / Borrow | UX Caution |
| :--- | :--- | :--- | :--- |
| **Sagar Ghosh** — https://codeofsagar.in/ | Illustrated character tracking the entire scroll | Character pushes elements, flips pages, and drops into the footer alongside a spinning project carousel | Keep pinned scroll distances punchy (`100%–220%`) and provide a calm `prefers-reduced-motion` fallback |
| **Danilo De Marco** — https://www.danilodemarco.com/ | Zoom-through-the-eye motion storytelling portfolio | Standout kinetic transitions, bold font pairing, seamless "My Story" act changes, expandable award badges | Guard against layout shift during pinned section handoffs |
| **Julia Alvarenga** — https://www.juliaalvarenga.com/ | Coffee-themed scroll narrative ("Julia's World") | Warm personal storytelling, playful Easter eggs, interactive receipt-style order/contact CTA, and camera snapshot toy | Add subtle visual affordances so visitors immediately recognize clickable objects |
| **The Pudding** — https://pudding.cool/ | Bespoke visual data essays & scrollytelling | Every story gets custom scroll-synced charts, quizzes, and typography tailored to its narrative | Ensure mobile scrollytelling stacks cleanly without cramped pinned charts |
| **Dennis Snellenberg** — https://dennissnellenberg.com/ | Agency-grade smooth scroll, magnetic cursors & case studies | Silky scroll inertia, magnetic button physics, confident spacing, and crisp page transitions | Keep custom cursors subtle and never hijack native scroll inside modals |

---

## Style 4: Retro OS, Nostalgic Hardware & Tactile Artifacts
*The site behaves like a physical machine, desktop OS, or analog collectible.*

| Website | Signature Hook & Style | What to Study / Borrow | UX Caution |
| :--- | :--- | :--- | :--- |
| **Arthur Chen** — https://arthurchen.net/ | Playable retro Nintendo console with draggable project cartridges | Tactile drag-and-drop cartridges, power switch, sound effects, and fullscreen video playback | Include a 1-line visual onboarding hint AND a 1-click project index so visitors aren't stuck guessing |
| **Henry Heffernan** — https://henryheffernan.com/ | Interactive 3D desk + working retro desktop OS inside the monitor | Blends a 3D physical workspace with a deeply functional windowed OS interface | Provide instant window shortcuts and mobile-friendly flat access |
| **Poolsuite** — https://poolsuite.net/ | Retro 80s/90s Macintosh OS summer radio & brand world | Unmistakable nostalgic personality, draggable pixel windows, cohesive witty copy, and custom themes | Keep window stacking manageable and provide a clean mobile layout |
| **Quang Dinh** — https://www.quangdinh.im/ | Retro throwback portfolio with film grain & subtle audio | Memorable zoom-in loader, warm film grain, cursor spotlight, and distinctive menu state | Keep preloader duration `< 1.5s` so visitors never feel stalled |
| **Teenage Engineering** — https://teenage.engineering/ | Industrial minimalism & hardware spec-sheet aesthetic | Precision grid discipline, technical typography treated as art, playful modular product pages | Preserve visual hierarchy so dense spec grids remain scannable |

---

## Style 5: Minimalist Canvas + Playful Micro-Worlds & Toys
*85% razor-clean clarity elevated by 15% unforgettable interactive craft.*

| Website | Signature Hook & Style | What to Study / Borrow | UX Caution |
| :--- | :--- | :--- | :--- |
| **Bao To** — https://www.baothiento.com/ | Ultra-clean portfolio + interactive duck pond & sheep mini-game | Proves a super-minimal layout + witty clickable ducks and a zoomable mini-game makes recruiters linger and share | Build interactive ponds/toys in offscreen-paused HTML5 Canvas for locked 60fps |
| **Urja Studio** — https://urjasrivastava.com/ | Warm illustrated botanical portfolio with interactive plant grower | Gentle wind-blown ambient motion, cohesive sunlit palette, and a playful "drop it now" button that waters a growing plant | Keep ambient motion subtle and honor `prefers-reduced-motion` |
| **Janus Tiu** — https://www.janustiu.com/ | Clean portfolio housing playable interactive exhibits (e.g., Rubik's Cube) | Turns individual projects into hands-on exhibits paired with crisp editorial pages | Lazy-load interactive exhibits so initial page load stays instant |
| **Neal.fun** — https://neal.fun/ | Iconic bite-sized interactive web toys & visual experiments | Pure conceptual clarity: one irresistible mechanic per page, zero clutter, instant delight | Frame each toy with zero-friction onboarding so users interact within 2 seconds |

---

## Style 6: Design-Engineer Precision & Micro-Interaction Craft
*Obsessive typography, tactile physics, sound/motion ergonomics, and zero visual bloat.*

| Website | Signature Hook & Style | What to Study / Borrow | UX Caution |
| :--- | :--- | :--- | :--- |
| **Rauno Freiberg** — https://rauno.me/ | Benchmark design-engineering craft & interactive component essays | Microscopic interaction polish, spring physics, custom UI experiments, and tactile feedback | Every micro-interaction should feel purposeful—never gratuitous |
| **Emil Kowalski** — https://emilkowal.ski/ | Web animation ergonomics & crisp interactive writing | Masterclass in bespoke easing curves, drawer/toast feel, and fast scannable layout | Keep animations snappy (`150ms–400ms` for UI feedback) |
| **Paco Coursey** — https://paco.me/ | Ultra-minimalist monochrome typographic precision | Proves extreme restraint, spacing, instant load speed, and typographic polish can stand out strongly | Differentiation relies on immaculate spacing, typography, and real writing quality |
| **Linear** — https://linear.app/ | Precision dark-mode product storytelling & crisp micro-demos | Hairline borders, focused lighting vignettes, live interactive product slices, and cohesive motion | Avoid cloning Linear's exact purple/dark palette—study its craft and apply your own identity |

---

## Style 7: Bold Editorial, Kinetic Typography & Experimental CSS
*Type-as-architecture, asymmetrical grids, responsive art, and agency-grade polish.*

| Website | Signature Hook & Style | What to Study / Borrow | UX Caution |
| :--- | :--- | :--- | :--- |
| **Obys Agency** — https://obys.agency/ | High-fashion editorial art direction & kinetic typography | Grid-breaking display scale, fluid page transitions, custom hover reveals, and graphic design discipline | Ensure large display typography scales smoothly (`clamp()`) down to `390px` |
| **Basement Studio** — https://basement.studio/ | Bold dark neo-brutalist studio & experimental interactions | Confident raw grids, sharp typographic contrast, playful easter eggs, and slick motion | Keep contrast high and primary navigation immediately obvious |
| **Lottie** — https://lottie-portfolio.framer.website/ | Photography-forward editorial portfolio & product display | Cohesive color palette, strong photography framing, clean readability, and tactile showcase cards | Watch asset weights—avoid laggy DOM physics loops on playful elements |
| **Lynn Fisher** — https://lynnandtonic.com/ | Legendary responsive CSS art & viewport-reactive storytelling | Clever CSS Grid art and playful layouts that transform as you resize the browser | Always verify core readability across standard desktop and mobile widths |

---

## Style 8: Calm Tech, Living Publications & Illustrated Technical Docs
*Warm, human, readable sites that feel like heirloom books or quiet workshops.*

| Website | Signature Hook & Style | What to Study / Borrow | UX Caution |
| :--- | :--- | :--- | :--- |
| **Making Software** — https://www.makingsoftware.com/ | Illustrated technical documentation & deep-dive essays | Generous spacing, bespoke technical diagrams, warm editorial polish, and restrained tasteful motion | Differentiate from stock docs templates with custom illustrations and deliberate ink/paper tokens |
| **Daylight Computer** — https://daylightcomputer.com/ | Calm organic hardware storytelling ("LivePaper" warmth) | Earthy paper-like tones, tranquil pacing, zero manic animation clutter, tactile warmth | Let generous whitespace and photography carry visual authority |
| **Stripe Press** — https://stripe.press/ | Interactive physical-book showcase & tactile publication store | Tactile 3D-like book hover physics, crisp color coding, and museum-grade editorial grids | Keep 3D CSS tilt transforms GPU-composited and disabled under reduced motion |

---

## Curated Live Discovery Directories (For Fresh Inspiration)

When the user wants to browse even more live examples before locking Phase 1 or Phase 2:

| Directory | URL | Best For Discovering |
| :--- | :--- | :--- |
| **Godly** | https://godly.website/ | Cutting-edge, motion-heavy creative dev & studio sites |
| **Awwwards (Portfolios)** | https://www.awwwards.com/websites/portfolio/ | Award-winning portfolios, WebGL, and kinetic typography |
| **Hoverstat.es** | https://www.hoverstat.es/ | Experimental interactive web art & creative coding |
| **Codrops** | https://tympanus.net/codrops/ | Technical animation demos, shader studies & UI blueprints |
| **Siteinspire** | https://www.siteinspire.com/ | Filterable directory by style, subject, and layout type |
| **Minimal Gallery** | https://minimal.gallery/ | Clean, restrained, typography- and whitespace-driven websites |
| **Dead Simple Sites** | https://deadsimplesites.com/ | Ultra-minimalist, raw, fast-loading editorial sites |
| **Framer Marketplace** | https://www.framer.com/marketplace/ | Modern portfolio layouts, grids, and clean interaction pacing |

---

## Quick Style-Matching Cheat Sheet (For Agents)

- **User wants *"memorable for recruiters, fast to read"*:** Pair **Style 2** (`about.senbuzy.com`, `shutabug.com`) or **Style 5** (`baothiento.com`, `urjasrivastava.com`) with **Style 6** (`rauno.me`, `emilkowal.ski`).
- **User wants *"playful, nostalgic, interactive toy"*:** Pair **Style 4** (`arthurchen.net`, `poolsuite.net`, `henryheffernan.com`) with **Style 5** (`neal.fun`, `janustiu.com`)—and enforce a **Fast-Path Index**.
- **User wants *"cinematic storytelling / agency showstopper"*:** Pair **Style 3** (`danilodemarco.com`, `dennissnellenberg.com`, `pudding.cool`) with **Style 7** (`obys.agency`, `basement.studio`) or **Style 1** (`lusion.co`).
- **User wants *"calm, warm, craft-focused docs or studio"*:** Pair **Style 8** (`makingsoftware.com`, `daylightcomputer.com`, `stripe.press`) with **Style 6** (`paco.me`).
