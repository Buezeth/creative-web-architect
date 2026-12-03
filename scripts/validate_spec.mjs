#!/usr/bin/env node
/**
 * Creative Web Architect — Blueprint Validator
 * Zero-dependency Node.js (18+) script that validates either:
 *   - Phase 2 CREATIVE_SPEC.md blueprints (default)
 *   - Feature Study blueprints in FEATURE_STUDIES/<slug>.md (auto-detected or via --study)
 *
 * Usage:
 *   node scripts/validate_spec.mjs [path/to/CREATIVE_SPEC.md]
 *   node scripts/validate_spec.mjs [--study] FEATURE_STUDIES/zoom-portal.md
 */

import fs from "node:fs";
import path from "node:path";

const rawArgs = process.argv.slice(2);
const forceStudy = rawArgs.includes("--study");
const fileArgs = rawArgs.filter((a) => a !== "--study");
const specArg = fileArgs[0] || "CREATIVE_SPEC.md";
const specPath = path.resolve(process.cwd(), specArg);

if (!fs.existsSync(specPath)) {
  console.error(`ERROR: Blueprint file not found at: ${specPath}`);
  console.error("Usage: node scripts/validate_spec.mjs [--study] <path-to-markdown>");
  process.exit(1);
}

const content = fs.readFileSync(specPath, "utf8").replace(/^\uFEFF/, "");
const isStudy = forceStudy || /^#\s+Feature\s+Study\b/im.test(content);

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

const codeBlocks = content.match(/```[\s\S]*?```/g) || [];
const wireframeBlocks = codeBlocks.filter(
  (block) => /\+[-=]{4,}\+/.test(block) || /┌[─]{4,}┐/.test(block)
);
const hasMotionTable =
  /\|\s*(trigger|scroll|input)/i.test(content) && /\|\s*:?---/i.test(content);

if (isStudy) {
  // Feature Study Validation
  const requiredStudySections = [
    { pattern: /^##\s+.*(scope|deconstruction|summary)/im, label: "Feature Scope & Deconstruction Summary section" },
    { pattern: /^##\s+.*(layer|anatomy|architecture)/im, label: "Layer & Anatomy Diagram section" },
    { pattern: /^##\s+.*(state|storyboard|progression)/im, label: "Visual State Progression section" },
    { pattern: /^##\s+.*(motion|physics|keyframe|interaction)/im, label: "Motion, Physics & Interaction Keyframes section" },
    { pattern: /^##\s+.*(brand|adaptation|integration)/im, label: "Brand & App Adaptation Plan section" },
    { pattern: /^##\s+.*verification/im, label: "Verification Plan section" },
  ];

  for (const sec of requiredStudySections) {
    check(
      sec.pattern.test(content),
      `Found ${sec.label}`,
      `Missing required section: ${sec.label}`
    );
  }

  check(
    /\*\*Source Reference URL:\*\*\s*`?https?:\/\//i.test(content) || /https?:\/\//i.test(content),
    "Recorded source reference URL",
    "Missing source reference URL (https://...)",
    "warn"
  );

  check(
    wireframeBlocks.length >= 2,
    `Included ${wireframeBlocks.length} ASCII layer/state diagram block(s)`,
    `Found only ${wireframeBlocks.length} ASCII diagram block(s) — include both Layer Anatomy and Visual State Progression boxes (+---+)`
  );

  check(
    hasMotionTable,
    "Included structured Motion & Interaction Keyframe table",
    "Missing structured Markdown Motion/Keyframe table"
  );

  check(
    /(prefers-reduced-motion|reduced motion)/i.test(content),
    "Addressed prefers-reduced-motion fallback",
    "Missing prefers-reduced-motion fallback specification"
  );

  check(
    /(mobile|touch|390px|767px)/i.test(content),
    "Addressed mobile / touch adaptation",
    "Missing explicit mobile / touch adaptation details"
  );

  const studyPlaceholders = [
    { regex: /(?<!no\s+`?)(?<!avoid\s+`?)lorem\s+ipsum/i, label: "Lorem ipsum placeholder text" },
    { regex: /<Feature Name>/i, label: "Unfilled <Feature Name> token" },
    { regex: /<https:\/\/\.\.\.>/i, label: "Unfilled <https://...> source URL token" },
    { regex: /<Reference\s+/i, label: "Unfilled <Reference ...> adaptation placeholder" },
    { regex: /\bTBD\b/, label: "Unresolved TBD marker" },
    { regex: /\bTODO\b/, label: "Unresolved TODO marker" },
  ];

  for (const ph of studyPlaceholders) {
    check(
      !ph.regex.test(content),
      `No ${ph.label}`,
      `Detected ${ph.label} — replace all template placeholders before Feature Study Gate approval`
    );
  }
} else {
  // CREATIVE_SPEC.md Validation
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

  const sceneMatches = content.match(/^###\s+Scene\s+\d+/gim) || [];
  check(
    sceneMatches.length >= 3,
    `Defined ${sceneMatches.length} concrete scenes`,
    `Found only ${sceneMatches.length} scene heading(s) (expected at least 3 headings formatted like "### Scene 01: ...")`
  );

  check(
    wireframeBlocks.length >= 2,
    `Included ${wireframeBlocks.length} ASCII spatial wireframe / state diagram block(s)`,
    `Found only ${wireframeBlocks.length} ASCII wireframe block(s) — include Desktop & Mobile ASCII wireframes using +---+ boxes`
  );

  check(
    hasMotionTable,
    "Included structured Scroll & Motion Keyframe table(s)",
    "Missing structured Markdown Scroll & Motion Keyframe table (Trigger/Scroll % | Target | From -> To | Easing | GPU Props | Reduced Motion)"
  );

  const hasColorValues = /(#[0-9a-fA-F]{3,8}\b|oklch\(|hsl\(|rgb\()/i.test(content);
  check(
    hasColorValues,
    "Defined concrete color token values",
    "Missing concrete color token values (e.g., #1A1815 or oklch(...))"
  );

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
}

const label = isStudy ? "Feature Study Validation Report" : "Creative Spec Validation Report";
console.log(`\n${label} — ${path.basename(specPath)}`);
console.log("=".repeat(60));
for (const msg of passes) console.log(`  [PASS] ${msg}`);
for (const msg of warnings) console.log(`  [WARN] ${msg}`);
for (const msg of errors) console.log(`  [FAIL] ${msg}`);
console.log("=".repeat(60));
console.log(`Summary: ${passes.length} passed, ${warnings.length} warnings, ${errors.length} failed.\n`);

process.exit(errors.length > 0 ? 1 : 0);
