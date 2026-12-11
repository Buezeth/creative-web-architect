#!/usr/bin/env node
/**
 * Creative Web Architect — Universal Cross-Harness Skill & Command Installer
 * Zero-dependency Node.js (18+) interactive CLI & flag-driven installer for
 * every major AI coding harness.
 *
 * Repository: https://github.com/Buezeth/creative-web-architect
 *
 * Interactive wizard (recommended — lets you choose your harness, scope & options):
 *   npx -y github:Buezeth/creative-web-architect
 *   node scripts/install.mjs
 *
 * Direct non-interactive usage (CI / scripts / power users):
 *   npx -y github:Buezeth/creative-web-architect -- --target antigravity,claude,cursor --global
 *   npx -y github:Buezeth/creative-web-architect -- --target all --dest /path/to/project
 *   npx -y github:Buezeth/creative-web-architect -- --list
 */

import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import readline from "node:readline";
import { fileURLToPath } from "node:url";

const SKILL_NAME = "creative-web-architect";
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REPO_ROOT = path.resolve(__dirname, "..");

const IS_TTY = Boolean(process.stdin.isTTY && process.stdout.isTTY);
const USE_COLOR = IS_TTY && !process.env.NO_COLOR;
const IS_EPHEMERAL_NPX = /[/\\]_npx[/\\]/i.test(REPO_ROOT);

const c = {
  reset: (s) => (USE_COLOR ? `\x1b[0m${s}\x1b[0m` : s),
  bold: (s) => (USE_COLOR ? `\x1b[1m${s}\x1b[0m` : s),
  dim: (s) => (USE_COLOR ? `\x1b[2m${s}\x1b[0m` : s),
  cyan: (s) => (USE_COLOR ? `\x1b[36m${s}\x1b[0m` : s),
  green: (s) => (USE_COLOR ? `\x1b[32m${s}\x1b[0m` : s),
  yellow: (s) => (USE_COLOR ? `\x1b[33m${s}\x1b[0m` : s),
  red: (s) => (USE_COLOR ? `\x1b[31m${s}\x1b[0m` : s),
  magenta: (s) => (USE_COLOR ? `\x1b[35m${s}\x1b[0m` : s),
};

const HARNESS_TARGETS = {
  antigravity: {
    label: "Google Antigravity",
    hint: ".agents/skills | ~/.gemini/config/skills",
    project: [".agents", "skills", SKILL_NAME],
    global: [".gemini", "config", "skills", SKILL_NAME],
    detectProject: [[".agents"]],
    detectGlobal: [[".gemini", "antigravity"], [".gemini", "config"]],
  },
  claude: {
    label: "Claude Code",
    hint: ".claude/skills + /cwa-* commands",
    project: [".claude", "skills", SKILL_NAME],
    global: [".claude", "skills", SKILL_NAME],
    commandsProject: [".claude", "commands"],
    commandsGlobal: [".claude", "commands"],
    detectProject: [[".claude"]],
    detectGlobal: [[".claude"]],
  },
  cursor: {
    label: "Cursor",
    hint: ".cursor/skills + /cwa-* commands",
    project: [".cursor", "skills", SKILL_NAME],
    global: [".cursor", "skills", SKILL_NAME],
    commandsProject: [".cursor", "commands"],
    commandsGlobal: [".cursor", "commands"],
    detectProject: [[".cursor"]],
    detectGlobal: [[".cursor"]],
  },
  windsurf: {
    label: "Windsurf",
    hint: ".windsurf/skills + /cwa-* workflows",
    project: [".windsurf", "skills", SKILL_NAME],
    global: [".codeium", "windsurf", "skills", SKILL_NAME],
    commandsProject: [".windsurf", "workflows"],
    commandsGlobal: [".codeium", "windsurf", "global_workflows"],
    detectProject: [[".windsurf"]],
    detectGlobal: [[".codeium", "windsurf"]],
  },
  codex: {
    label: "OpenAI Codex CLI",
    hint: ".agents/skills | ~/.codex/skills",
    project: [".agents", "skills", SKILL_NAME],
    global: [".codex", "skills", SKILL_NAME],
    detectProject: [[".codex"]],
    detectGlobal: [[".codex"]],
  },
  copilot: {
    label: "GitHub Copilot",
    hint: ".github/skills | ~/.copilot/skills",
    project: [".github", "skills", SKILL_NAME],
    global: [".copilot", "skills", SKILL_NAME],
    detectProject: [[".github", "skills"], [".github", "copilot-instructions.md"]],
    detectGlobal: [[".copilot"]],
  },
  gemini: {
    label: "Gemini CLI",
    hint: ".gemini/skills | ~/.gemini/skills",
    project: [".gemini", "skills", SKILL_NAME],
    global: [".gemini", "skills", SKILL_NAME],
    detectProject: [[".gemini"]],
    detectGlobal: [[".gemini", "skills"]],
  },
  opencode: {
    label: "OpenCode",
    hint: ".opencode/skills + /cwa-* commands",
    project: [".opencode", "skills", SKILL_NAME],
    global: [".config", "opencode", "skills", SKILL_NAME],
    commandsProject: [".opencode", "commands"],
    commandsGlobal: [".config", "opencode", "commands"],
    detectProject: [[".opencode"]],
    detectGlobal: [[".config", "opencode"]],
  },
  agents: {
    label: "Universal Agent Skills",
    hint: ".agents/skills (cross-harness standard)",
    project: [".agents", "skills", SKILL_NAME],
    global: [".agents", "skills", SKILL_NAME],
    detectProject: [],
    detectGlobal: [],
  },
};

const SKILL_ENTRIES = [
  "SKILL.md",
  "LICENSE",
  "references",
  "assets",
  "commands",
  path.join("scripts", "validate_spec.mjs"),
  path.join("scripts", "cwa_status.mjs"),
  path.join("scripts", "audit_project.mjs"),
];

function restoreCursor() {
  if (IS_TTY) {
    process.stdout.write("\x1b[?25h");
  }
}

process.on("exit", restoreCursor);

function printHelp() {
  console.log(`
${c.bold("Creative Web Architect")} — Cross-Harness Skill & Command Installer
Repo: https://github.com/Buezeth/creative-web-architect

${c.bold("Interactive Install (Recommended):")}
  npx -y github:Buezeth/creative-web-architect
  node scripts/install.mjs

${c.bold("Direct / Scripted Install:")}
  npx -y github:Buezeth/creative-web-architect -- [options]
  node scripts/install.mjs [options]

${c.bold("Options:")}
  --target, -t <list>   Comma-separated harness(es) or "all" (skips interactive wizard)
                        Supported: ${Object.keys(HARNESS_TARGETS).join(", ")}, all
  --dest, -d <dir>      Target project root directory for local install (default: cwd)
  --global, -g          Install into your user home directory instead of a project
  --scope <type>        "project" (default) or "global" (alias for --global)
  --mode, -m <type>     "copy" (default) or "symlink" (local clones only)
  --no-commands         Skip installing native /cwa-* slash commands (Claude/Cursor/Windsurf/OpenCode)
  --yes, -y             Non-interactive mode using defaults (or --target if provided)
  --interactive, -i     Force the interactive setup wizard
  --dry-run             Preview planned install paths without writing files
  --list                List all supported harnesses and their install paths
  --help, -h            Show this help message

${c.bold("Examples:")}
  npx -y github:Buezeth/creative-web-architect
  npx -y github:Buezeth/creative-web-architect -- --target antigravity,claude --global
  npx -y github:Buezeth/creative-web-architect -- --target cursor --dest ../my-portfolio
  node scripts/install.mjs --target antigravity --mode symlink --dest ../my-portfolio
`);
}

function listHarnesses() {
  const home = os.homedir();
  console.log(`\n${c.bold("Supported AI Harnesses & Discovery Paths:")}\n`);
  for (const [key, cfg] of Object.entries(HARNESS_TARGETS)) {
    console.log(`  ${c.cyan(key.padEnd(13))} ${c.bold(cfg.label)}`);
    console.log(`                Project Skill: ${path.join(".", ...cfg.project)}`);
    console.log(`                Global Skill:  ${path.join(home, ...cfg.global)}`);
    if (cfg.commandsProject) {
      console.log(
        `                Native Cmds:   ${path.join(".", ...cfg.commandsProject)} (global: ${path.join(home, ...cfg.commandsGlobal)})`
      );
    }
    console.log("");
  }
}

function parseArgs(argv) {
  const opts = {
    targets: null,
    dest: process.cwd(),
    destExplicit: false,
    global: false,
    scopeExplicit: false,
    mode: "copy",
    modeExplicit: false,
    withCommands: true,
    commandsExplicit: false,
    dryRun: false,
    list: false,
    help: false,
    yes: false,
    interactive: false,
  };

  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === "--") continue;
    if (arg === "--help" || arg === "-h") opts.help = true;
    else if (arg === "--list") opts.list = true;
    else if (arg === "--yes" || arg === "-y") opts.yes = true;
    else if (arg === "--interactive" || arg === "-i") opts.interactive = true;
    else if (arg === "--global" || arg === "-g") {
      opts.global = true;
      opts.scopeExplicit = true;
    } else if (arg === "--scope") {
      const val = (argv[++i] || "").toLowerCase();
      if (val !== "global" && val !== "project") {
        throw new Error("--scope must be 'project' or 'global'");
      }
      opts.global = val === "global";
      opts.scopeExplicit = true;
    } else if (arg === "--dry-run") opts.dryRun = true;
    else if (arg === "--no-commands") {
      opts.withCommands = false;
      opts.commandsExplicit = true;
    } else if (arg === "--target" || arg === "-t") {
      const val = argv[++i];
      if (!val) throw new Error("--target requires a value");
      opts.targets = val
        .split(",")
        .map((s) => s.trim().toLowerCase())
        .filter(Boolean);
    } else if (arg === "--dest" || arg === "-d") {
      const val = argv[++i];
      if (!val) throw new Error("--dest requires a directory path");
      opts.dest = path.resolve(val);
      opts.destExplicit = true;
    } else if (arg === "--mode" || arg === "-m") {
      const val = (argv[++i] || "").toLowerCase();
      if (val !== "copy" && val !== "symlink") {
        throw new Error("--mode must be 'copy' or 'symlink'");
      }
      opts.mode = val;
      opts.modeExplicit = true;
    } else {
      throw new Error(`Unknown argument: ${arg}`);
    }
  }
  return opts;
}

function detectHarnesses(destDir, homeDir) {
  const detectedProject = new Set();
  const detectedGlobal = new Set();

  for (const [key, cfg] of Object.entries(HARNESS_TARGETS)) {
    for (const rel of cfg.detectProject || []) {
      if (fs.existsSync(path.join(destDir, ...rel))) {
        detectedProject.add(key);
        break;
      }
    }
    for (const rel of cfg.detectGlobal || []) {
      if (fs.existsSync(path.join(homeDir, ...rel))) {
        detectedGlobal.add(key);
        break;
      }
    }
  }

  return { project: detectedProject, global: detectedGlobal };
}

function truncateLine(plainOrStyled, maxCols) {
  // Keep hints compact so ANSI redraw never wraps onto unexpected rows
  const visible = plainOrStyled.replace(/\x1b\[[0-9;]*m/g, "");
  if (visible.length <= maxCols) return plainOrStyled;
  return plainOrStyled;
}

let fallbackRl = null;
let fallbackLineQueue = [];
let fallbackWaiters = [];
let fallbackClosed = false;

function ensureFallbackReader() {
  if (fallbackRl) return;
  fallbackRl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
    terminal: IS_TTY,
  });
  fallbackRl.on("line", (line) => {
    if (fallbackWaiters.length > 0) {
      const resolve = fallbackWaiters.shift();
      resolve(line);
    } else {
      fallbackLineQueue.push(line);
    }
  });
  fallbackRl.on("close", () => {
    fallbackClosed = true;
    while (fallbackWaiters.length > 0) {
      const resolve = fallbackWaiters.shift();
      resolve(null);
    }
  });
}

function closeFallbackReader() {
  if (fallbackRl) {
    fallbackRl.close();
    fallbackRl = null;
  }
}

function askLine(question) {
  ensureFallbackReader();
  process.stdout.write(question);
  if (fallbackLineQueue.length > 0) {
    const next = fallbackLineQueue.shift();
    if (!IS_TTY) process.stdout.write(next + "\n");
    return Promise.resolve(next.trim());
  }
  if (fallbackClosed) {
    return Promise.resolve("");
  }
  return new Promise((resolve) => {
    fallbackWaiters.push((line) => {
      if (line === null) {
        resolve("");
      } else {
        if (!IS_TTY) process.stdout.write(line + "\n");
        resolve(line.trim());
      }
    });
  });
}

let keypressInitialized = false;
function initKeypress() {
  if (!keypressInitialized) {
    readline.emitKeypressEvents(process.stdin);
    keypressInitialized = true;
  }
}

function canUseRawMode() {
  return IS_TTY && typeof process.stdin.setRawMode === "function";
}

function clearRenderedLines(lineCount) {
  if (lineCount > 0) {
    process.stdout.write(`\x1b[${lineCount}A\x1b[0J`);
  }
}

async function promptMultiSelectFallback({ title, options, initialCursor = 0 }) {
  console.log(`\n${c.bold(title)}`);
  options.forEach((opt, idx) => {
    const badge = opt.badge ? ` ${c.dim(`[${opt.badge}]`)}` : "";
    const def = idx === initialCursor ? c.green(" (default)") : "";
    console.log(`  ${c.cyan(String(idx + 1))}) ${opt.label}${badge}${def} — ${c.dim(opt.hint)}`);
  });

  const defaultNum = String(initialCursor + 1);
  while (true) {
    const ans = await askLine(
      `Enter number(s) separated by commas, or "all" [${defaultNum}]: `
    );
    if (!ans) {
      return [options[initialCursor].value];
    }
    if (ans.toLowerCase() === "all") {
      return options.map((o) => o.value);
    }
    const indices = ans
      .split(",")
      .map((s) => Number.parseInt(s.trim(), 10) - 1)
      .filter((n) => Number.isInteger(n) && n >= 0 && n < options.length);
    if (indices.length > 0) {
      return [...new Set(indices.map((i) => options[i].value))];
    }
    console.log(c.yellow("  Please enter at least one valid number (e.g., 1 or 1,2)."));
  }
}

async function promptMultiSelect({ title, options, initialSelected = new Set(), initialCursor = 0 }) {
  if (!canUseRawMode()) {
    return promptMultiSelectFallback({ title, options, initialCursor });
  }

  return new Promise((resolve) => {
    const selected = new Set(initialSelected);
    let cursor = Math.min(Math.max(initialCursor, 0), options.length - 1);
    let renderedLines = 0;

    initKeypress();
    process.stdin.setRawMode(true);
    process.stdin.resume();
    process.stdout.write("\x1b[?25l");

    const cols = Math.max(60, (process.stdout.columns || 80) - 2);

    const render = () => {
      clearRenderedLines(renderedLines);
      const lines = [];
      lines.push(`${c.cyan("?")} ${c.bold(title)}`);
      for (let i = 0; i < options.length; i++) {
        const opt = options[i];
        const isCur = i === cursor;
        const isSel = selected.has(opt.value);
        const pointer = isCur ? c.cyan("❯") : " ";
        const box = isSel ? c.green("◉") : c.dim("◯");
        const label = isCur ? c.bold(opt.label) : opt.label;
        const badge = opt.badge ? ` ${c.green(`[${opt.badge}]`)}` : "";
        const hintBudget = cols - (opt.label.length + (opt.badge ? opt.badge.length + 3 : 0) + 10);
        const hint =
          hintBudget > 16
            ? ` ${c.dim(opt.hint.length > hintBudget ? opt.hint.slice(0, hintBudget - 1) + "…" : opt.hint)}`
            : "";
        lines.push(truncateLine(`  ${pointer} ${box} ${label}${badge}${hint}`, cols));
      }
      lines.push(
        c.dim("  ↑/↓ move · Space toggle multiple · A toggle all · Enter confirm (or pick highlighted)")
      );
      process.stdout.write(lines.join("\n") + "\n");
      renderedLines = lines.length;
    };

    const cleanup = () => {
      process.stdin.removeListener("keypress", onKeypress);
      process.stdin.setRawMode(false);
      process.stdin.pause();
      restoreCursor();
    };

    const onKeypress = (_str, key = {}) => {
      if ((key.ctrl && key.name === "c") || key.name === "escape") {
        cleanup();
        clearRenderedLines(renderedLines);
        console.log(c.yellow("✖ Installation cancelled."));
        process.exit(0);
      }

      if (key.name === "up" || key.name === "k") {
        cursor = (cursor - 1 + options.length) % options.length;
        render();
      } else if (key.name === "down" || key.name === "j") {
        cursor = (cursor + 1) % options.length;
        render();
      } else if (key.name === "space") {
        const val = options[cursor].value;
        if (selected.has(val)) selected.delete(val);
        else selected.add(val);
        render();
      } else if (key.name === "a") {
        if (selected.size === options.length) {
          selected.clear();
        } else {
          for (const opt of options) selected.add(opt.value);
        }
        render();
      } else if (key.name === "return" || key.name === "enter") {
        // Ergonomic default: if user didn't toggle checkboxes with Space, select the highlighted harness
        if (selected.size === 0) {
          selected.add(options[cursor].value);
        }
        const chosenValues = options
          .filter((o) => selected.has(o.value))
          .map((o) => o.value);
        const chosenLabels = options
          .filter((o) => selected.has(o.value))
          .map((o) => o.label)
          .join(", ");

        cleanup();
        clearRenderedLines(renderedLines);
        console.log(`${c.green("✔")} ${c.bold(title)} ${c.cyan(chosenLabels)}`);
        resolve(chosenValues);
      }
    };

    process.stdin.on("keypress", onKeypress);
    render();
  });
}

async function promptSelectFallback({ title, options, initialIndex = 0 }) {
  console.log(`\n${c.bold(title)}`);
  options.forEach((opt, idx) => {
    const rec = idx === initialIndex ? c.green(" (default)") : "";
    console.log(`  ${c.cyan(String(idx + 1))}) ${opt.label}${rec} — ${c.dim(opt.hint)}`);
  });
  while (true) {
    const ans = await askLine(`Choose [1-${options.length}] (default ${initialIndex + 1}): `);
    if (!ans) return options[initialIndex].value;
    const idx = Number.parseInt(ans, 10) - 1;
    if (Number.isInteger(idx) && idx >= 0 && idx < options.length) {
      return options[idx].value;
    }
    console.log(c.yellow(`  Please enter a number from 1 to ${options.length}.`));
  }
}

async function promptSelect({ title, options, initialIndex = 0 }) {
  if (!canUseRawMode()) {
    return promptSelectFallback({ title, options, initialIndex });
  }

  return new Promise((resolve) => {
    let cursor = Math.min(Math.max(initialIndex, 0), options.length - 1);
    let renderedLines = 0;

    initKeypress();
    process.stdin.setRawMode(true);
    process.stdin.resume();
    process.stdout.write("\x1b[?25l");

    const cols = Math.max(60, (process.stdout.columns || 80) - 2);

    const render = () => {
      clearRenderedLines(renderedLines);
      const lines = [];
      lines.push(`${c.cyan("?")} ${c.bold(title)}`);
      for (let i = 0; i < options.length; i++) {
        const opt = options[i];
        const isCur = i === cursor;
        const pointer = isCur ? c.cyan("❯") : " ";
        const label = isCur ? c.bold(opt.label) : opt.label;
        const hintBudget = cols - (opt.label.length + 8);
        const hint =
          opt.hint && hintBudget > 16
            ? ` ${c.dim(opt.hint.length > hintBudget ? opt.hint.slice(0, hintBudget - 1) + "…" : opt.hint)}`
            : "";
        lines.push(truncateLine(`  ${pointer} ${label}${hint}`, cols));
      }
      lines.push(c.dim("  ↑/↓ move · Enter select"));
      process.stdout.write(lines.join("\n") + "\n");
      renderedLines = lines.length;
    };

    const cleanup = () => {
      process.stdin.removeListener("keypress", onKeypress);
      process.stdin.setRawMode(false);
      process.stdin.pause();
      restoreCursor();
    };

    const onKeypress = (_str, key = {}) => {
      if ((key.ctrl && key.name === "c") || key.name === "escape") {
        cleanup();
        clearRenderedLines(renderedLines);
        console.log(c.yellow("✖ Installation cancelled."));
        process.exit(0);
      }

      if (key.name === "up" || key.name === "k") {
        cursor = (cursor - 1 + options.length) % options.length;
        render();
      } else if (key.name === "down" || key.name === "j") {
        cursor = (cursor + 1) % options.length;
        render();
      } else if (key.name === "return" || key.name === "enter") {
        const chosen = options[cursor];
        cleanup();
        clearRenderedLines(renderedLines);
        console.log(`${c.green("✔")} ${c.bold(title)} ${c.cyan(chosen.label)}`);
        resolve(chosen.value);
      }
    };

    process.stdin.on("keypress", onKeypress);
    render();
  });
}

async function promptConfirm({ title, defaultYes = true }) {
  if (!canUseRawMode()) {
    const hint = defaultYes ? "Y/n" : "y/N";
    const ans = await askLine(`${c.cyan("?")} ${c.bold(title)} ${c.dim(`(${hint})`)} `);
    if (!ans) return defaultYes;
    return ans.toLowerCase().startsWith("y");
  }

  return new Promise((resolve) => {
    let renderedLines = 0;
    const hint = defaultYes ? "Y/n" : "y/N";

    initKeypress();
    process.stdin.setRawMode(true);
    process.stdin.resume();
    process.stdout.write("\x1b[?25l");

    const render = () => {
      clearRenderedLines(renderedLines);
      process.stdout.write(`${c.cyan("?")} ${c.bold(title)} ${c.dim(`(${hint})`)}\n`);
      renderedLines = 1;
    };

    const finish = (accepted) => {
      process.stdin.removeListener("keypress", onKeypress);
      process.stdin.setRawMode(false);
      process.stdin.pause();
      restoreCursor();
      clearRenderedLines(renderedLines);
      const badge = accepted ? c.green("✔") : c.yellow("✖");
      console.log(`${badge} ${c.bold(title)} ${c.cyan(accepted ? "Yes" : "No")}`);
      resolve(accepted);
    };

    const onKeypress = (str, key = {}) => {
      if ((key.ctrl && key.name === "c") || key.name === "escape") {
        finish(false);
        return;
      }
      if (key.name === "return" || key.name === "enter") {
        finish(defaultYes);
      } else if (str && str.toLowerCase() === "y") {
        finish(true);
      } else if (str && str.toLowerCase() === "n") {
        finish(false);
      }
    };

    process.stdin.on("keypress", onKeypress);
    render();
  });
}

function resolveInstallPlan(opts) {
  const expandedTargets = opts.targets.includes("all")
    ? Object.keys(HARNESS_TARGETS)
    : opts.targets;

  const baseDir = opts.global ? os.homedir() : opts.dest;
  const resolvedSkillDests = new Map();
  const resolvedCmdDests = new Map();

  for (const key of expandedTargets) {
    const cfg = HARNESS_TARGETS[key];
    if (!cfg) {
      throw new Error(
        `Unknown target "${key}". Supported: ${Object.keys(HARNESS_TARGETS).join(", ")}, all`
      );
    }
    const skillParts = opts.global ? cfg.global : cfg.project;
    const skillPath = path.join(baseDir, ...skillParts);
    const existing = resolvedSkillDests.get(skillPath) || [];
    existing.push(key);
    resolvedSkillDests.set(skillPath, existing);

    if (opts.withCommands && cfg.commandsProject) {
      const cmdParts = opts.global ? cfg.commandsGlobal : cfg.commandsProject;
      const cmdPath = path.join(baseDir, ...cmdParts);
      const existingCmd = resolvedCmdDests.get(cmdPath) || [];
      existingCmd.push(key);
      resolvedCmdDests.set(cmdPath, existingCmd);
    }
  }

  return { expandedTargets, resolvedSkillDests, resolvedCmdDests };
}

async function runInteractiveWizard(opts) {
  const homeDir = os.homedir();
  const detected = detectHarnesses(opts.dest, homeDir);

  console.log("");
  console.log(c.bold(c.cyan("  Creative Web Architect")) + c.dim(" — Skill & Command Installer"));
  console.log(c.dim(`  Workspace: ${opts.dest}`));
  console.log("");

  // Step 1: Choose harness(es)
  if (!opts.targets || opts.interactive) {
    const harnessKeys = Object.keys(HARNESS_TARGETS);
    const harnessOptions = harnessKeys.map((key) => {
      const cfg = HARNESS_TARGETS[key];
      let badge = "";
      if (detected.project.has(key)) badge = "in project";
      else if (detected.global.has(key)) badge = "detected";
      return {
        value: key,
        label: cfg.label,
        hint: cfg.hint,
        badge,
      };
    });

    // Focus cursor on the first detected harness (without pre-checking extras so pressing Enter picks one cleanly)
    let initialCursor = 0;
    const firstDetected = harnessKeys.findIndex(
      (k) => detected.project.has(k) || detected.global.has(k)
    );
    if (firstDetected >= 0) initialCursor = firstDetected;

    opts.targets = await promptMultiSelect({
      title: "Which AI harness(es) are you working with?",
      options: harnessOptions,
      initialSelected: new Set(),
      initialCursor,
    });
  }

  // Step 2: Choose scope (project vs global) unless already specified via CLI flag
  if (!opts.scopeExplicit) {
    const scopeChoice = await promptSelect({
      title: "Where should we install it?",
      options: [
        {
          value: "project",
          label: "This project only (Recommended)",
          hint: opts.dest,
        },
        {
          value: "global",
          label: "Global (all projects on this machine)",
          hint: homeDir,
        },
      ],
      initialIndex: opts.global ? 1 : 0,
    });
    opts.global = scopeChoice === "global";
  }

  // Step 3: Native slash commands (only ask if at least one selected harness supports them)
  const supportsCommands = opts.targets.some((k) => Boolean(HARNESS_TARGETS[k]?.commandsProject));
  if (supportsCommands && !opts.commandsExplicit) {
    const cmdChoice = await promptSelect({
      title: "Install native /cwa-* slash commands too?",
      options: [
        {
          value: true,
          label: "Yes (Recommended)",
          hint: "Adds all 11 /cwa-* commands (e.g., /cwa-plan, /cwa-build)",
        },
        {
          value: false,
          label: "No, skill folder only",
          hint: "Invoke via chat commands (e.g., cwa plan)",
        },
      ],
      initialIndex: 0,
    });
    opts.withCommands = cmdChoice;
  }

  // Step 4: Copy vs Symlink (only when running from a local git clone, not ephemeral npx)
  if (!IS_EPHEMERAL_NPX && !opts.modeExplicit) {
    const modeChoice = await promptSelect({
      title: "How should files be installed?",
      options: [
        {
          value: "copy",
          label: "Copy files (Recommended)",
          hint: "Standalone copy inside target directory",
        },
        {
          value: "symlink",
          label: "Symlink to this local repo",
          hint: "Live-updates whenever you edit the skill",
        },
      ],
      initialIndex: 0,
    });
    opts.mode = modeChoice;
  }

  // Step 5: Preview exact destinations & confirm
  const { resolvedSkillDests, resolvedCmdDests } = resolveInstallPlan(opts);
  console.log("");
  console.log(c.bold("  Planned Installation:"));
  for (const [destPath, targetKeys] of resolvedSkillDests.entries()) {
    const names = targetKeys.map((k) => HARNESS_TARGETS[k].label).join(", ");
    console.log(`    ${c.dim("Skill")}  ${c.cyan(destPath)} ${c.dim(`(${names})`)}`);
  }
  for (const [cmdPath, targetKeys] of resolvedCmdDests.entries()) {
    const names = targetKeys.map((k) => HARNESS_TARGETS[k].label).join(", ");
    console.log(`    ${c.dim("Cmds ")}  ${c.cyan(cmdPath)} ${c.dim(`(11 /cwa-* files · ${names})`)}`);
  }
  console.log("");

  const confirmed = await promptConfirm({
    title: opts.dryRun ? "Run dry-run preview?" : "Proceed with installation?",
    defaultYes: true,
  });
  closeFallbackReader();
  if (!confirmed) {
    console.log(c.yellow("✖ Installation cancelled."));
    process.exit(0);
  }
}

function copyEntry(srcRoot, destRoot, relPath) {
  const src = path.join(srcRoot, relPath);
  const dst = path.join(destRoot, relPath);
  if (!fs.existsSync(src)) {
    throw new Error(`Expected skill file missing: ${src}`);
  }
  fs.mkdirSync(path.dirname(dst), { recursive: true });
  fs.cpSync(src, dst, { recursive: true, force: true });
}

function installSkillToPath(targetDir, mode, dryRun) {
  const resolvedTarget = path.resolve(targetDir);
  if (resolvedTarget === REPO_ROOT) {
    throw new Error(`Refusing to install over source repository root: ${resolvedTarget}`);
  }
  const isInsideRepo = resolvedTarget.startsWith(REPO_ROOT + path.sep);
  if (isInsideRepo && mode === "symlink") {
    throw new Error(`Cannot symlink repository inside itself: ${resolvedTarget}`);
  }
  if (IS_EPHEMERAL_NPX && mode === "symlink") {
    throw new Error(
      "Cannot use --mode symlink when running via ephemeral npx cache. Use --mode copy (default) or clone the repo locally first."
    );
  }

  if (dryRun) {
    console.log(`  ${c.yellow("[DRY-RUN]")} Would ${mode} skill -> ${resolvedTarget}`);
    return;
  }

  if (mode === "symlink") {
    fs.mkdirSync(path.dirname(resolvedTarget), { recursive: true });
    if (fs.existsSync(resolvedTarget)) {
      fs.rmSync(resolvedTarget, { recursive: true, force: true });
    }
    const linkType = process.platform === "win32" ? "junction" : "dir";
    fs.symlinkSync(REPO_ROOT, resolvedTarget, linkType);
    console.log(`  ${c.green("[LINKED]")}  ${resolvedTarget} -> ${REPO_ROOT}`);
    return;
  }

  fs.mkdirSync(resolvedTarget, { recursive: true });
  for (const entry of SKILL_ENTRIES) {
    copyEntry(REPO_ROOT, resolvedTarget, entry);
  }
  console.log(`  ${c.green("[COPIED]")}  ${resolvedTarget}`);
}

function installCommandsToPath(commandsDir, dryRun) {
  const srcDir = path.join(REPO_ROOT, "commands");
  const files = fs.readdirSync(srcDir).filter((f) => f.endsWith(".md"));

  if (dryRun) {
    console.log(`  ${c.yellow("[DRY-RUN]")} Would install ${files.length} slash command(s) -> ${commandsDir}`);
    return;
  }

  fs.mkdirSync(commandsDir, { recursive: true });
  for (const file of files) {
    fs.copyFileSync(path.join(srcDir, file), path.join(commandsDir, file));
  }
  console.log(`  ${c.green("[CMDS]")}    Installed ${files.length} slash command(s) -> ${commandsDir}`);
}

async function main() {
  const opts = parseArgs(process.argv.slice(2));
  if (opts.help) {
    printHelp();
    process.exit(0);
  }
  if (opts.list) {
    listHarnesses();
    process.exit(0);
  }

  const shouldPrompt =
    opts.interactive || (!opts.targets && !opts.yes && IS_TTY);

  if (shouldPrompt) {
    await runInteractiveWizard(opts);
  } else if (!opts.targets) {
    opts.targets = ["agents"];
    if (!opts.yes) {
      console.log(
        c.dim(
          'Non-interactive terminal detected: defaulting to --target agents. Run interactively or pass --target <harness> to pick specific harnesses.'
        )
      );
    }
  }

  const { resolvedSkillDests, resolvedCmdDests } = resolveInstallPlan(opts);

  console.log(
    `\nInstalling "${c.bold(SKILL_NAME)}" (${opts.global ? "global" : "project"}, mode: ${opts.mode})...\n`
  );
  for (const [destPath, targetKeys] of resolvedSkillDests.entries()) {
    console.log(`Skill Target(s): ${c.cyan(targetKeys.join(", "))}`);
    installSkillToPath(destPath, opts.mode, opts.dryRun);
  }
  if (resolvedCmdDests.size > 0) {
    console.log("");
    for (const [cmdPath, targetKeys] of resolvedCmdDests.entries()) {
      console.log(`Native Slash Commands (${c.cyan(targetKeys.join(", "))}):`);
      installCommandsToPath(cmdPath, opts.dryRun);
    }
  }

  const nextHint =
    resolvedCmdDests.size > 0
      ? `Try ${c.bold("/cwa-plan")} or ${c.bold("cwa plan")} in your AI harness to start Phase 1.`
      : `Try ${c.bold("cwa plan")} in your AI harness to start Phase 1.`;
  console.log(`\n${c.green("Done!")} ${nextHint}\n`);
}

main().catch((err) => {
  restoreCursor();
  console.error(`\n${c.red("ERROR:")} ${err.message}`);
  console.error("Run with --help for usage details.\n");
  process.exit(1);
});
