#!/usr/bin/env node
/**
 * Creative Web Architect — Universal Cross-Harness Skill & Command Installer
 * Zero-dependency Node.js (18+) script that installs the creative-web-architect
 * skill (and native slash commands where supported) into any major AI coding harness.
 *
 * Repository: https://github.com/Buezeth/creative-web-architect
 *
 * Usage (no clone required):
 *   npx -y github:Buezeth/creative-web-architect -- --target antigravity,claude,cursor --global
 *   npx -y github:Buezeth/creative-web-architect -- --target all --dest /path/to/project
 *   npx -y github:Buezeth/creative-web-architect -- --list
 *
 * Usage (from local clone):
 *   node scripts/install.mjs --target antigravity --dest /path/to/project
 */

import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const SKILL_NAME = "creative-web-architect";
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REPO_ROOT = path.resolve(__dirname, "..");

const HARNESS_TARGETS = {
  agents: {
    label: "Universal Agent Skills (.agents/skills)",
    project: [".agents", "skills", SKILL_NAME],
    global: [".agents", "skills", SKILL_NAME],
  },
  antigravity: {
    label: "Google Antigravity",
    project: [".agents", "skills", SKILL_NAME],
    global: [".gemini", "config", "skills", SKILL_NAME],
  },
  claude: {
    label: "Claude Code",
    project: [".claude", "skills", SKILL_NAME],
    global: [".claude", "skills", SKILL_NAME],
    commandsProject: [".claude", "commands"],
    commandsGlobal: [".claude", "commands"],
  },
  cursor: {
    label: "Cursor",
    project: [".cursor", "skills", SKILL_NAME],
    global: [".cursor", "skills", SKILL_NAME],
    commandsProject: [".cursor", "commands"],
    commandsGlobal: [".cursor", "commands"],
  },
  windsurf: {
    label: "Windsurf",
    project: [".windsurf", "skills", SKILL_NAME],
    global: [".codeium", "windsurf", "skills", SKILL_NAME],
    commandsProject: [".windsurf", "workflows"],
    commandsGlobal: [".codeium", "windsurf", "global_workflows"],
  },
  codex: {
    label: "OpenAI Codex CLI",
    project: [".agents", "skills", SKILL_NAME],
    global: [".codex", "skills", SKILL_NAME],
  },
  copilot: {
    label: "GitHub Copilot",
    project: [".github", "skills", SKILL_NAME],
    global: [".copilot", "skills", SKILL_NAME],
  },
  gemini: {
    label: "Gemini CLI",
    project: [".gemini", "skills", SKILL_NAME],
    global: [".gemini", "skills", SKILL_NAME],
  },
  opencode: {
    label: "OpenCode",
    project: [".opencode", "skills", SKILL_NAME],
    global: [".config", "opencode", "skills", SKILL_NAME],
    commandsProject: [".opencode", "commands"],
    commandsGlobal: [".config", "opencode", "commands"],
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

function printHelp() {
  console.log(`
Creative Web Architect — Cross-Harness Skill & Command Installer
Repo: https://github.com/Buezeth/creative-web-architect

Usage:
  npx -y github:Buezeth/creative-web-architect -- [options]
  node scripts/install.mjs [options]

Options:
  --target <list>   Comma-separated harness(es) or "all" (default: agents)
                    Supported: ${Object.keys(HARNESS_TARGETS).join(", ")}, all
  --dest <dir>      Target project root directory for local install (default: cwd)
  --global          Install into your user home directory instead of a project
  --scope <type>    "project" (default) or "global" (alias for --global)
  --mode <type>     "copy" (default) or "symlink" (local clones only)
  --no-commands     Skip installing native /cwa-* slash command files (Claude/Cursor/OpenCode/Windsurf)
  --dry-run         Show planned install paths without writing files
  --list            List all supported harnesses and their install paths
  --help            Show this help message

Examples:
  npx -y github:Buezeth/creative-web-architect -- --target antigravity,claude,cursor --global
  npx -y github:Buezeth/creative-web-architect -- --target all
  npx -y github:Buezeth/creative-web-architect -- --target agents --dest ../my-portfolio
  node scripts/install.mjs --target claude --mode symlink --dest ../my-portfolio
`);
}

function listHarnesses() {
  const home = os.homedir();
  console.log("\nSupported AI Harnesses & Discovery Paths:\n");
  for (const [key, cfg] of Object.entries(HARNESS_TARGETS)) {
    console.log(`  ${key.padEnd(13)} ${cfg.label}`);
    console.log(`                Project Skill: ${path.join(".", ...cfg.project)}`);
    console.log(`                Global Skill:  ${path.join(home, ...cfg.global)}`);
    if (cfg.commandsProject) {
      console.log(`                Native Cmds:   ${path.join(".", ...cfg.commandsProject)} (global: ${path.join(home, ...cfg.commandsGlobal)})`);
    }
    console.log("");
  }
}

function parseArgs(argv) {
  const opts = {
    targets: ["agents"],
    dest: process.cwd(),
    global: false,
    mode: "copy",
    withCommands: true,
    dryRun: false,
    list: false,
    help: false,
  };

  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === "--") continue;
    if (arg === "--help" || arg === "-h") opts.help = true;
    else if (arg === "--list") opts.list = true;
    else if (arg === "--global" || arg === "-g") opts.global = true;
    else if (arg === "--scope") {
      const val = (argv[++i] || "").toLowerCase();
      if (val !== "global" && val !== "project") {
        throw new Error("--scope must be 'project' or 'global'");
      }
      opts.global = val === "global";
    }
    else if (arg === "--dry-run") opts.dryRun = true;
    else if (arg === "--no-commands") opts.withCommands = false;
    else if (arg === "--target" || arg === "-t") {
      const val = argv[++i];
      if (!val) throw new Error("--target requires a value");
      opts.targets = val.split(",").map((s) => s.trim().toLowerCase()).filter(Boolean);
    } else if (arg === "--dest" || arg === "-d") {
      const val = argv[++i];
      if (!val) throw new Error("--dest requires a directory path");
      opts.dest = path.resolve(val);
    } else if (arg === "--mode" || arg === "-m") {
      const val = (argv[++i] || "").toLowerCase();
      if (val !== "copy" && val !== "symlink") {
        throw new Error("--mode must be 'copy' or 'symlink'");
      }
      opts.mode = val;
    } else {
      throw new Error(`Unknown argument: ${arg}`);
    }
  }
  return opts;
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
  const isEphemeralNpxCache = /[/\\]_npx[/\\]/i.test(REPO_ROOT);
  if (isEphemeralNpxCache && mode === "symlink") {
    throw new Error(
      "Cannot use --mode symlink when running via ephemeral npx cache. Use --mode copy (default) or clone the repo locally first."
    );
  }

  if (dryRun) {
    console.log(`  [DRY-RUN] Would ${mode} skill -> ${resolvedTarget}`);
    return;
  }

  if (mode === "symlink") {
    fs.mkdirSync(path.dirname(resolvedTarget), { recursive: true });
    if (fs.existsSync(resolvedTarget)) {
      fs.rmSync(resolvedTarget, { recursive: true, force: true });
    }
    const linkType = process.platform === "win32" ? "junction" : "dir";
    fs.symlinkSync(REPO_ROOT, resolvedTarget, linkType);
    console.log(`  [LINKED]  ${resolvedTarget} -> ${REPO_ROOT}`);
    return;
  }

  fs.mkdirSync(resolvedTarget, { recursive: true });
  for (const entry of SKILL_ENTRIES) {
    copyEntry(REPO_ROOT, resolvedTarget, entry);
  }
  console.log(`  [COPIED]  ${resolvedTarget}`);
}

function installCommandsToPath(commandsDir, dryRun) {
  const srcDir = path.join(REPO_ROOT, "commands");
  const files = fs.readdirSync(srcDir).filter((f) => f.endsWith(".md"));

  if (dryRun) {
    console.log(`  [DRY-RUN] Would install ${files.length} slash command(s) -> ${commandsDir}`);
    return;
  }

  fs.mkdirSync(commandsDir, { recursive: true });
  for (const file of files) {
    fs.copyFileSync(path.join(srcDir, file), path.join(commandsDir, file));
  }
  console.log(`  [CMDS]    Installed ${files.length} slash command(s) -> ${commandsDir}`);
}

try {
  const opts = parseArgs(process.argv.slice(2));
  if (opts.help) {
    printHelp();
    process.exit(0);
  }
  if (opts.list) {
    listHarnesses();
    process.exit(0);
  }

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

  console.log(
    `\nInstalling "${SKILL_NAME}" (${opts.global ? "global" : "project"}, mode: ${opts.mode})...\n`
  );
  for (const [destPath, targetKeys] of resolvedSkillDests.entries()) {
    console.log(`Skill Target(s): ${targetKeys.join(", ")}`);
    installSkillToPath(destPath, opts.mode, opts.dryRun);
  }
  if (resolvedCmdDests.size > 0) {
    console.log("");
    for (const [cmdPath, targetKeys] of resolvedCmdDests.entries()) {
      console.log(`Native Slash Commands (${targetKeys.join(", ")}):`);
      installCommandsToPath(cmdPath, opts.dryRun);
    }
  }
  console.log("\nDone! Try `cwa plan` (or `/cwa-plan`) in your AI harness to start Phase 1.\n");
} catch (err) {
  console.error(`\nERROR: ${err.message}`);
  console.error("Run with --help for usage details.\n");
  process.exit(1);
}
