#!/usr/bin/env node
/**
 * Creative Web Architect — Static Performance, Motion & Anti-Slop Auditor
 * Zero-dependency Node.js (18+) scanner used by `cwa debug` and `cwa audit`.
 *
 * Detects common creative-website pitfalls:
 *   - Raw .gif assets (use compressed looping <video> or Canvas instead)
 *   - Layout-thrashing CSS transitions (transition: all, width/height/top/left/margin)
 *   - requestAnimationFrame without cancelAnimationFrame cleanup or IntersectionObserver pause
 *   - GSAP ScrollTrigger without gsap.context / gsap.matchMedia / useGSAP / kill cleanup
 *   - Uncapped window.devicePixelRatio in Canvas/WebGL
 *   - Missing prefers-reduced-motion handling
 *   - Oversized images (>500KB), videos (>4MB), or 3D models (>3MB)
 *   - Lorem ipsum leaked into app code
 *
 * Usage:
 *   node scripts/audit_project.mjs [target-dir-or-file]
 */

import fs from "node:fs";
import path from "node:path";

const targetArg = process.argv[2] || ".";
const targetPath = path.resolve(process.cwd(), targetArg);

if (!fs.existsSync(targetPath)) {
  console.error(`ERROR: Target path not found: ${targetPath}`);
  process.exit(1);
}

const IGNORED_DIRS = new Set([
  "node_modules",
  ".git",
  "dist",
  "build",
  ".next",
  ".nuxt",
  ".svelte-kit",
  ".astro",
  "coverage",
  ".vercel",
  ".agents",
  ".claude",
  ".cursor",
  ".windsurf",
  ".opencode",
]);

const CODE_EXTS = new Set([".js", ".jsx", ".ts", ".tsx", ".mjs", ".cjs", ".vue", ".svelte", ".html"]);
const STYLE_EXTS = new Set([".css", ".scss", ".sass", ".less"]);
const IMAGE_EXTS = new Set([".png", ".jpg", ".jpeg", ".webp", ".avif", ".bmp"]);
const VIDEO_EXTS = new Set([".mp4", ".webm", ".mov"]);
const MODEL_EXTS = new Set([".glb", ".gltf", ".fbx", ".obj"]);

const fails = [];
const warns = [];
const stats = { codeFiles: 0, styleFiles: 0, assetFiles: 0 };
let foundReducedMotion = false;
let foundMotionCode = false;

function walk(entryPath) {
  const stat = fs.statSync(entryPath);
  if (stat.isDirectory()) {
    const base = path.basename(entryPath);
    if (IGNORED_DIRS.has(base)) return;
    for (const child of fs.readdirSync(entryPath)) {
      walk(path.join(entryPath, child));
    }
    return;
  }

  const ext = path.extname(entryPath).toLowerCase();
  const rel = path.relative(process.cwd(), entryPath).replace(/\\/g, "/");

  // 1. Asset checks
  if (ext === ".gif") {
    stats.assetFiles++;
    fails.push(`${rel}: Raw .gif asset detected (${Math.round(stat.size / 1024)} KB) — replace with compressed muted <video> or Canvas animation.`);
    return;
  }
  if (IMAGE_EXTS.has(ext)) {
    stats.assetFiles++;
    if (stat.size > 500 * 1024) {
      warns.push(`${rel}: Oversized image (${Math.round(stat.size / 1024)} KB > 500 KB budget) — compress to WebP/AVIF.`);
    }
    return;
  }
  if (VIDEO_EXTS.has(ext)) {
    stats.assetFiles++;
    if (stat.size > 4 * 1024 * 1024) {
      warns.push(`${rel}: Heavy video (${(stat.size / (1024 * 1024)).toFixed(1)} MB > 4 MB) — re-encode or stream lazily.`);
    }
    return;
  }
  if (MODEL_EXTS.has(ext)) {
    stats.assetFiles++;
    if (stat.size > 3 * 1024 * 1024) {
      warns.push(`${rel}: Heavy 3D model (${(stat.size / (1024 * 1024)).toFixed(1)} MB > 3 MB) — apply Draco/Meshopt compression.`);
    }
    return;
  }

  // 2. Style checks
  if (STYLE_EXTS.has(ext)) {
    stats.styleFiles++;
    const content = fs.readFileSync(entryPath, "utf8");
    const lines = content.split(/\r?\n/);

    if (/prefers-reduced-motion/i.test(content)) foundReducedMotion = true;
    if (/@keyframes|animation\s*:|transition\s*:/i.test(content)) foundMotionCode = true;

    lines.forEach((line, idx) => {
      const ln = idx + 1;
      if (/transition\s*:\s*all\b/i.test(line)) {
        warns.push(`${rel}:${ln}: "transition: all" can trigger layout thrashing — list explicit GPU properties (transform, opacity).`);
      }
      if (/transition(?:-property)?\s*:[^;]*\b(width|height|top|left|right|bottom|margin)\b/i.test(line)) {
        warns.push(`${rel}:${ln}: Transitioning layout property (${line.trim()}) — prefer GPU-composited transform/opacity.`);
      }
    });
    return;
  }

  // 3. Code checks
  if (CODE_EXTS.has(ext)) {
    stats.codeFiles++;
    const content = fs.readFileSync(entryPath, "utf8");
    const lines = content.split(/\r?\n/);

    if (/prefers-reduced-motion/i.test(content)) foundReducedMotion = true;
    if (/requestAnimationFrame|ScrollTrigger|gsap\.|framer-motion|lenis/i.test(content)) {
      foundMotionCode = true;
    }

    // Check raw .gif references
    lines.forEach((line, idx) => {
      const ln = idx + 1;
      if (/["'`][^"'`]+\.gif(["'`?])/i.test(line)) {
        fails.push(`${rel}:${ln}: References a .gif file — use muted looping <video> or Canvas for smooth 60fps playback.`);
      }
      if (/(?<!no\s+`?)(?<!avoid\s+`?)lorem\s+ipsum/i.test(line)) {
        fails.push(`${rel}:${ln}: "Lorem ipsum" placeholder text leaked into source code.`);
      }
    });

    // requestAnimationFrame hygiene
    if (/\brequestAnimationFrame\s*\(/.test(content)) {
      if (!/\bcancelAnimationFrame\s*\(/.test(content)) {
        fails.push(`${rel}: Uses requestAnimationFrame() without cancelAnimationFrame() cleanup in the same file.`);
      }
      if (!/\bIntersectionObserver\b/.test(content) && !/isVisible|inView|useInView/i.test(content)) {
        warns.push(`${rel}: requestAnimationFrame() loop without IntersectionObserver / visibility pause (may waste GPU offscreen).`);
      }
    }

    // GSAP ScrollTrigger cleanup hygiene
    if (/\bScrollTrigger\b/.test(content) && /scrollTrigger\s*:|ScrollTrigger\.create/.test(content)) {
      const hasCleanup = /gsap\.context|gsap\.matchMedia|useGSAP|\.revert\(\)|\.kill\(\)/.test(content);
      if (!hasCleanup) {
        warns.push(`${rel}: Uses ScrollTrigger without gsap.context(), gsap.matchMedia(), useGSAP(), or .kill() cleanup (can duplicate pins on HMR/unmount).`);
      }
    }

    // Uncapped devicePixelRatio
    if (/devicePixelRatio/.test(content) && !/Math\.min\s*\([^)]*devicePixelRatio/.test(content) && !/dpr\s*=\s*\[/.test(content)) {
      warns.push(`${rel}: Uses devicePixelRatio without capping via Math.min(window.devicePixelRatio, 2) — may lag on 3x/4x displays.`);
    }
  }
}

walk(targetPath);

const scannedDir = fs.statSync(targetPath).isDirectory();
if (scannedDir && foundMotionCode && !foundReducedMotion) {
  warns.push("Project uses motion/animations but no `prefers-reduced-motion` handling was detected in scanned files.");
}

console.log(`\nCreative Web Architect — Static Code & Asset Audit (${path.relative(process.cwd(), targetPath) || "."})`);
console.log("=".repeat(72));
console.log(`Scanned: ${stats.codeFiles} code file(s), ${stats.styleFiles} style file(s), ${stats.assetFiles} media asset(s)\n`);

if (fails.length === 0 && warns.length === 0) {
  console.log("  [PASS] Zero static performance, motion, or anti-slop issues detected!");
} else {
  for (const f of fails) console.log(`  [FAIL] ${f}`);
  for (const w of warns) console.log(`  [WARN] ${w}`);
}

console.log("=".repeat(72));
console.log(`Summary: ${fails.length} failed, ${warns.length} warning(s).\n`);

process.exit(fails.length > 0 ? 1 : 0);
