#!/usr/bin/env node
/**
 * Creative Web Architect — Project Status Dashboard
 * Zero-dependency Node.js (18+) script that reads CREATIVE_SPEC.md and BUILD_LOG.md
 * to summarize project progress and recommend the next `cwa` command.
 *
 * Usage:
 *   node scripts/cwa_status.mjs [project-dir]
 */

import fs from "node:fs";
import path from "node:path";

const projectDir = path.resolve(process.cwd(), process.argv[2] || ".");
const specPath = path.join(projectDir, "CREATIVE_SPEC.md");
const logPath = path.join(projectDir, "BUILD_LOG.md");

const hasSpec = fs.existsSync(specPath);
const hasLog = fs.existsSync(logPath);

console.log(`\nCreative Web Architect — Status (${path.basename(projectDir)})`);
console.log("=".repeat(60));

if (!hasSpec && !hasLog) {
  console.log("  Spec:       Not created yet (CREATIVE_SPEC.md missing)");
  console.log("  Build Log:  Not created yet (BUILD_LOG.md missing)");
  console.log("-".repeat(60));
  console.log("  Next Step:  Run `cwa plan` to start Phase 1 discovery & concept pitch.\n");
  process.exit(0);
}

let specScenes = [];
let specStatus = "Unknown";
let archetype = "Unspecified";

if (hasSpec) {
  const spec = fs.readFileSync(specPath, "utf8").replace(/^\uFEFF/, "");
  const titleMatch = spec.match(/^#\s+(.+)$/m);
  const statusMatch = spec.match(/\*\*Status:\*\*\s*(.+)/i);
  const archMatch = spec.match(/\*\*Chosen Archetype:\*\*\s*(.+)/i);

  if (statusMatch) specStatus = statusMatch[1].trim();
  if (archMatch) archetype = archMatch[1].trim();

  specScenes = [...spec.matchAll(/^###\s+(Scene\s+\d+[^#\r\n]*)/gim)].map((m) =>
    m[1].trim()
  );

  console.log(`  Project:    ${titleMatch ? titleMatch[1].trim() : "Untitled"}`);
  console.log(`  Archetype:  ${archetype}`);
  console.log(`  Spec State: ${specStatus} (${specScenes.length} scene(s) defined)`);
} else {
  console.log("  Spec:       MISSING (CREATIVE_SPEC.md not found)");
}

let pendingScenes = [];
let completedScenes = [];
let realignmentCount = 0;
let phases = [];

if (hasLog) {
  const log = fs.readFileSync(logPath, "utf8");

  // Parse Phase Gate table rows
  for (const line of log.split(/\r?\n/)) {
    const phaseMatch = line.match(/^\|\s*\*\*(Phase\s+\d+)\*\*\s*\|\s*([^|]+)\|\s*([^|]+)\|/);
    if (phaseMatch) {
      phases.push({
        phase: phaseMatch[1].trim(),
        deliverable: phaseMatch[2].trim(),
        status: phaseMatch[3].trim(),
      });
    }

    const sceneRow = line.match(/^\|\s*\*\*(Style Tile|Scene\s+\d+[^*]*)\*\*\s*\|\s*([^|]+)\|\s*([^|]+)\|/);
    if (sceneRow) {
      const name = sceneRow[1].trim();
      const statusCell = sceneRow[3].trim();
      const done = /\[x\]|done|approved|complete/i.test(statusCell);
      if (done) completedScenes.push(name);
      else pendingScenes.push(name);
    }
  }

  // Count entries in Vision Realignment Log if present
  const realignSection = log.split(/##\s+Vision Realignment Log/i)[1];
  if (realignSection) {
    const nextHeading = realignSection.indexOf("\n## ");
    const slice = nextHeading >= 0 ? realignSection.slice(0, nextHeading) : realignSection;
    const rows = slice
      .split(/\r?\n/)
      .filter((l) => /^\|/.test(l) && !/^\|[\s:-]+\|/.test(l) && !/Date\s*\|/i.test(l) && !/<date>/i.test(l));
    realignmentCount = rows.length;
  }

  console.log(`  Build Log:  Found (${completedScenes.length} done, ${pendingScenes.length} pending, ${realignmentCount} realignment(s))`);

  if (phases.length > 0) {
    console.log("\n  Phase Gates:");
    for (const p of phases) {
      console.log(`    - ${p.phase}: ${p.status} (${p.deliverable})`);
    }
  }

  if (completedScenes.length > 0 || pendingScenes.length > 0) {
    console.log("\n  Scene Progress:");
    for (const s of completedScenes) console.log(`    [x] ${s}`);
    for (const s of pendingScenes) console.log(`    [ ] ${s}`);
  }
} else {
  console.log("  Build Log:  Not initialized yet (Phase 3 pending)");
  if (specScenes.length > 0) {
    console.log("\n  Planned Scenes:");
    for (const s of specScenes) console.log(`    [ ] ${s}`);
  }
}

console.log("-".repeat(60));

// Determine recommended next command
let nextCmd = "cwa plan";
if (hasSpec && !hasLog) {
  nextCmd = /draft/i.test(specStatus)
    ? "Validate `CREATIVE_SPEC.md` (`validate_spec.mjs`) and get Gate 2 approval, then run `cwa scaffold`"
    : "Run `cwa scaffold` to build the project structure, BUILD_LOG.md, and Live Style Tile";
} else if (hasLog && pendingScenes.length > 0) {
  const firstPending = pendingScenes[0];
  nextCmd =
    firstPending.toLowerCase() === "style tile"
      ? "Finish & approve the Style Tile (Phase 3), then run `cwa build 01`"
      : `Run \`cwa build ${firstPending}\` (or \`cwa build next\`)`;
} else if (hasLog && pendingScenes.length === 0) {
  nextCmd = "All scenes complete! Run `cwa audit all` for Phase 5 final polish & QA";
}

console.log(`  Next Step:  ${nextCmd}\n`);
