#!/usr/bin/env node
/**
 * Creative Web Architect — CREATIVE_SPEC.md Validator
 * Zero-dependency Node.js (18+) script that verifies a Phase 2 blueprint
 * before moving to Phase 3 scaffolding.
 *
 * Usage:
 *   node scripts/validate_spec.mjs [path/to/CREATIVE_SPEC.md]
 */

import fs from "node:fs";
import path from "node:path";

const specArg = process.argv[2] || "CREATIVE_SPEC.md";
const specPath = path.resolve(process.cwd(), specArg);

if (!fs.existsSync(specPath)) {
  console.error(`ERROR: Spec file not found at: ${specPath}`);
  console.error("Usage: node scripts/validate_spec.mjs <path-to-CREATIVE_SPEC.md>");
  process.exit(1);
}

const content = fs.readFileSync(specPath, "utf8").replace(/^\uFEFF/, "");
const errors = [];
const warnings = [];
const passes = [];

function check(condition, passMsg, failMsg, severity = "error") {
  if (condition) {
    passes.push(passMsg);
  } else if (severity === "warn") {
    warnings.push(failMsg);
  } else {
    errors.push(failMsg);
  }
}

// 1. Required top-level blueprint sections
const requiredSections = [
  { pattern: /^##\s+.*(concept|metaphor)/im, label: "Concept Lock & Metaphor section" },
  { pattern: /^##\s+.*(art direction|design tokens|typography)/im, label: "Art Direction & Design Tokens section" },
  { pattern: /^##\s+.*asset/im, label: "Asset Strategy Matrix section" },
  { pattern: /^##\s+.*(navigation|fast.?path|state map)/im, label: "Global Navigation / Fast Path & State Map section" },
  { pattern: /^##\s+.*(scene|storyboard)/im, label: "Scene-by-Scene Visual Storyboard section" },
  { pattern: /^##\s+.*(guardrails|performance|mobile|ux)/im, label: "UX, Performance & Mobile Guardrails section" },
];

for (const sec of requiredSections) {
  check(
    sec.pattern.test(content),
    `Found ${sec.label}`,
    `Missing required section: ${sec.label}`
  );
}

// 2. Scene count check (minimum 3 scenes recommended, ideally 4–7)
const sceneMatches = content.match(/^###\s+Scene\s+\d+/gim) || [];
check(
  sceneMatches.length >= 3,
  `Defined ${sceneMatches.length} concrete scenes`,
  `Found only ${sceneMatches.length} scene heading(s) (expected at least 3 headings formatted like "### Scene 01: ...")`
);

// 3. Visual wireframe check (ASCII frames in code blocks)
const codeBlocks = content.match(/```[\s\S]*?```/g) || [];
const wireframeBlocks = codeBlocks.filter(
  (block) => /\+[-=]{4,}\+/.test(block) || /┌[─]{4,}┐/.test(block)
);
check(
  wireframeBlocks.length >= 2,
  `Included ${wireframeBlocks.length} ASCII spatial wireframe / state diagram block(s)`,
  `Found only ${wireframeBlocks.length} ASCII wireframe block(s) — include Desktop & Mobile ASCII wireframes using +---+ boxes`
);

// 4. Scroll & Motion keyframe tables
const hasMotionTable =
  /\|\s*(trigger|scroll)/i.test(content) && /\|\s*:?---/i.test(content);
check(
  hasMotionTable,
  "Included structured Scroll & Motion Keyframe table(s)",
  "Missing structured Markdown Scroll & Motion Keyframe table (Trigger/Scroll % | Target | From -> To | Easing | GPU Props | Reduced Motion)"
);

// 5. Concrete color tokens (hex or oklch/hsl/rgb)
const hasColorValues = /(#[0-9a-fA-F]{3,8}\b|oklch\(|hsl\(|rgb\()/i.test(content);
check(
  hasColorValues,
  "Defined concrete color token values",
  "Missing concrete color token values (e.g., #1A1815 or oklch(...))"
);

// 6. UX & Accessibility Guardrails
check(
  /(fast.?path|escape hatch|list.?view|index.?view|skip intro)/i.test(content),
  "Specified a Fast-Path / Escape Hatch usability control",
  "Missing Fast-Path / Escape Hatch specification (e.g., Gallery/List toggle, Index view, or Skip Intro)"
);

check(
  /(prefers-reduced-motion|reduced motion)/i.test(content),
  "Addressed prefers-reduced-motion fallback",
  "Missing prefers-reduced-motion fallback specification"
);

check(
  /(mobile|touch|390px|767px)/i.test(content),
  "Addressed mobile / touch adaptation strategy",
  "Missing explicit mobile / touch adaptation details"
);

check(
  /(60\s*fps|gpu|transform|opacity)/i.test(content),
  "Specified 60fps / GPU-composited performance guardrails",
  "Missing 60fps / GPU-composited motion budget details",
  "warn"
);

// 7. Placeholder / unfinished template detection
const placeholderPatterns = [
  { regex: /(?<!no\s+`?)(?<!avoid\s+`?)lorem\s+ipsum/i, label: "Lorem ipsum placeholder text" },
  { regex: /<Project Name>/i, label: "Unfilled <Project Name> token" },
  { regex: /<Scene Title>/i, label: "Unfilled <Scene Title> token" },
  { regex: /#\.\.\./, label: "Unfilled color token (#...)" },
  { regex: /\bTBD\b/, label: "Unresolved TBD marker" },
  { regex: /\bTODO\b/, label: "Unresolved TODO marker" },
];

for (const ph of placeholderPatterns) {
  check(
    !ph.regex.test(content),
    `No ${ph.label}`,
    `Detected ${ph.label} — replace all template placeholders before Gate 2 approval`
  );
}

// Print report
console.log(`\nCreative Spec Validation Report — ${path.basename(specPath)}`);
console.log("=".repeat(60));
for (const msg of passes) console.log(`  [PASS] ${msg}`);
for (const msg of warnings) console.log(`  [WARN] ${msg}`);
for (const msg of errors) console.log(`  [FAIL] ${msg}`);
console.log("=".repeat(60));
console.log(`Summary: ${passes.length} passed, ${warnings.length} warnings, ${errors.length} failed.\n`);

process.exit(errors.length > 0 ? 1 : 0);
