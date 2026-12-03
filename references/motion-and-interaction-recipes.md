# Motion & Interaction Recipes

Consult the relevant recipe during **Phase 3 (Scaffold)** and **Phase 4 (Scene-by-Scene Build)** to deliver crisp 60fps interactions without common animation bugs or memory leaks.

---

## 1. Bespoke Easing Palette

Avoid bare `ease` or robotic `linear` (except for continuous scrub-linked tracks or steady ambient rotations). Define named tokens in `src/styles/tokens.css`:

```css
:root {
  /* Crisp editorial reveal — fast exit, confident settle */
  --ease-editorial: cubic-bezier(0.22, 1, 0.36, 1);

  /* Tactile physical press / hover lift */
  --ease-tactile: cubic-bezier(0.34, 1.56, 0.64, 1);

  /* Cinematic camera glide / scene transition */
  --ease-camera: cubic-bezier(0.65, 0, 0.35, 1);

  /* Quick UI micro-response */
  --ease-snap: cubic-bezier(0.2, 0.8, 0.2, 1);
}
```

---

## 2. GSAP + ScrollTrigger (Scoped & Responsive)

Always scope GSAP animations inside `gsap.context()` (or `@gsap/react`'s `useGSAP`) and wrap complex scroll choreography in `gsap.matchMedia()` so desktop, mobile, and `prefers-reduced-motion` stay cleanly separated and leak-free.

```ts
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function mountSceneScroll(root: HTMLElement) {
  const mm = gsap.matchMedia();

  mm.add(
    {
      isDesktop: "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
      isMobile: "(max-width: 767px) and (prefers-reduced-motion: no-preference)",
      reduceMotion: "(prefers-reduced-motion: reduce)",
    },
    (context) => {
      const { isDesktop, reduceMotion } = context.conditions!;
      if (reduceMotion) return; // Keep static, fully readable layout

      if (isDesktop) {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: root,
            start: "top top",
            end: "+=160%", // Keep pins punchy (100%–220%)
            scrub: 0.6,
            pin: true,
            anticipatePin: 1,
          },
        });

        tl.to(root.querySelector("[data-stage]"), {
          scale: 1.12,
          yPercent: -4,
          ease: "none",
        }).fromTo(
          root.querySelectorAll("[data-callout]"),
          { y: 32, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, stagger: 0.2, ease: "power2.out" },
          0.15
        );
      } else {
        // Mobile: gentle scroll-triggered reveals, no heavy pin traps
        gsap.from(root.querySelectorAll("[data-callout]"), {
          y: 20,
          autoAlpha: 0,
          duration: 0.5,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: { trigger: root, start: "top 80%" },
        });
      }
    },
    root
  );

  return () => mm.revert();
}
```

---

## 3. Lenis Smooth Scroll + GSAP Sync

Use Lenis only when silky inertia elevates the editorial/narrative feel. Always disable it for `prefers-reduced-motion: reduce` and mark inner scrollable drawers with `data-lenis-prevent`.

```ts
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function initSmoothScroll() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return () => {};
  }

  const lenis = new Lenis({
    duration: 1.05,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    touchMultiplier: 1.2,
  });

  lenis.on("scroll", ScrollTrigger.update);

  const tick = (time: number) => lenis.raf(time * 1000);
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);

  return () => {
    gsap.ticker.remove(tick);
    lenis.destroy();
  };
}
```

---

## 4. Interactive 2D HTML5 Canvas (60fps + Offscreen Pause)

Ideal for interactive habitats (duck ponds, botanical scenes), tactile tabletops, physics toys, and playful footers. Never animate 50+ DOM elements when a single DPR-aware Canvas runs at a locked 60fps.

```ts
export function mountInteractiveCanvas(
  canvas: HTMLCanvasElement,
  renderFrame: (ctx: CanvasRenderingContext2D, dt: number, state: CanvasState) => void
) {
  const ctx = canvas.getContext("2d")!;
  const state = { width: 0, height: 0, pointerX: -999, pointerY: -999, isPointerDown: false };
  let rafId = 0;
  let lastTime = performance.now();
  let isVisible = true;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    state.width = rect.width;
    state.height = rect.height;
    canvas.width = Math.round(rect.width * dpr);
    canvas.height = Math.round(rect.height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };

  const loop = (now: number) => {
    const dt = Math.min((now - lastTime) / 1000, 0.05); // Clamp dt on tab switch
    lastTime = now;
    if (isVisible) renderFrame(ctx, reducedMotion ? 0 : dt, state);
    if (!reducedMotion && isVisible) rafId = requestAnimationFrame(loop);
  };

  const ro = new ResizeObserver(() => {
    resize();
    if (reducedMotion) renderFrame(ctx, 0, state);
  });
  ro.observe(canvas);

  const io = new IntersectionObserver(([entry]) => {
    isVisible = entry.isIntersecting;
    if (isVisible && !reducedMotion) {
      lastTime = performance.now();
      rafId = requestAnimationFrame(loop);
    } else {
      cancelAnimationFrame(rafId);
    }
  });
  io.observe(canvas);

  resize();
  if (reducedMotion) renderFrame(ctx, 0, state);
  else rafId = requestAnimationFrame(loop);

  return () => {
    cancelAnimationFrame(rafId);
    ro.disconnect();
    io.disconnect();
  };
}
```

---

## 5. Lightweight 3D (Three.js / React Three Fiber) Guardrails

Use Three.js/R3F only when genuine 3D geometry or orbital perspective is central to the concept:
- **Cap pixel ratio:** `<Canvas dpr={[1, 1.75]}>` to prevent 4K Retina GPU meltdowns.
- **Pause offscreen:** Toggle `frameloop={isVisible ? "always" : "never"}` (or `"demand"` for static rotatable scenes).
- **Camera-path lerping:** Dampen scroll-driven camera positions with `THREE.MathUtils.damp(cam.position.z, targetZ, 5, delta)` so jumps feel fluid, never snappy.
- **Always allow full inspection:** If the scene features a 3D object/building, allow smooth rotation (with gentle polar limits) AND provide a 1-click **"Reset View"** button.
- **WebGL fallback:** Wrap the 3D stage in an ErrorBoundary + WebGL support check that gracefully renders a high-craft 2D illustration/image fallback.

---

## 6. Tactile Grain Overlay & Micro-Interaction Utilities

### Zero-Asset Paper / Film Grain Overlay
```css
.tactile-grain::after {
  content: "";
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 9999;
  opacity: 0.045;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
}
```

### Opt-In Tactile Click Synthesizer (Zero External Audio Files)
```ts
let audioCtx: AudioContext | null = null;

export function playSoftClick(muted: boolean) {
  if (muted) return;
  audioCtx ??= new AudioContext();
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.type = "triangle";
  osc.frequency.setValueAtTime(520, audioCtx.currentTime);
  osc.frequency.exponentialRampToValueAtTime(180, audioCtx.currentTime + 0.045);
  gain.gain.setValueAtTime(0.06, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.05);
  osc.connect(gain).connect(audioCtx.destination);
  osc.start();
  osc.stop(audioCtx.currentTime + 0.05);
}
```

---

## 7. Anti-Pattern Red Flags (Never Ship These)

- Animating `width`, `height`, `top`, `left`, or `margin` on scroll or hover.
- Putting raw `.gif` files in project galleries or archives (use compressed `<video>` or WebP/AVIF).
- Running `requestAnimationFrame` on hidden/offscreen sections.
- Forgetting to clean up `ScrollTrigger`, `ResizeObserver`, or `window` event listeners on component unmount.
- Blocking user scrolling during a multi-second splash animation with no Skip button.
