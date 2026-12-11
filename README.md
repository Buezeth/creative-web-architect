# Creative Web Architect — Universal AI Agent Skill

A cross-harness **Agent Skill** (`agentskills.io` open standard) that stops AI coding agents from generating generic one-shot SaaS templates and guides them through a disciplined **5-Phase Art Direction, Visualization, and Scene-by-Scene Build Workflow**—complete with structured **commands** for planning, building, debugging, tuning, remixing, and rectifying vision mismatches.

Instead of treating websites like stacked documents, this skill trains any AI agent to act as an **Art Director + Creative Technologist**—planning tactile/spatial metaphors, sketching ASCII wireframes and scroll keyframe tables, validating a live Style Tile in the browser, and iteratively crafting one 60fps scene at a time with real usability guardrails.

---

## Built-In Commands (Works in Every AI Harness)

Invoke commands directly in chat (`cwa <cmd> ...`) in **any** harness, or via native slash commands (`/cwa-<cmd> ...`) in harnesses that support custom command folders (Claude Code, Cursor, OpenCode, Windsurf):

| Command | Native Slash Command | What It Does |
| :--- | :--- | :--- |
| **`cwa plan [topic]`** | `/cwa-plan` | Runs Phase 1 (3–4 quick interactive multiple-choice discovery questions with custom input + 3 distinct concept pitches) and Phase 2 (validated `CREATIVE_SPEC.md` with ASCII wireframes & scroll keyframes). |
| **`cwa scaffold`** | `/cwa-scaffold` | Runs Phase 3 (minimal right-sized stack, isolated scene modules, `BUILD_LOG.md`, and a **Live Style Tile** preview in your browser). |
| **`cwa build <scene\|next>`** | `/cwa-build` | Builds strictly **one** scene from `CREATIVE_SPEC.md` (e.g., `cwa build 02` or `cwa build next`), self-verifies 60fps & mobile, updates `BUILD_LOG.md`, and pauses for critique. |
| **`cwa debug <scene> [issue]`** | `/cwa-debug` | Runs static code scans + surgical root-cause debugging for scroll pins, FPS lag, Canvas DPR/clicks, 3D glitches, reactive state, or mobile touch traps without breaking other scenes. |
| **`cwa realign <scene\|global> [notes]`** | `/cwa-realign` | **Vision Mismatch Recovery:** Freezes code edits, pinpoints the exact disconnect (metaphor, layout, mood, motion, or interaction), shows an updated ASCII wireframe & Before/After delta, syncs `CREATIVE_SPEC.md` first, and *then* patches code. |
| **`cwa tune <scene> [feel]`** | `/cwa-tune` | Micro-polishes easing curves, scroll scrub feel, pin pacing, hover spring, tactile grain, or opt-in Web Audio cues when layout is already right. |
| **`cwa remix <scene>`** | `/cwa-remix` | **Anti-Slop Rescue:** Pitches 3 bolder editorial, scroll-choreographed, or playful upgrades when a working scene still feels too generic. |
| **`cwa audit [scene\|all]`** | `/cwa-audit` | Runs automated static scans (`scripts/audit_project.mjs`) + the full Phase 5 UX, performance, mobile, and accessibility QA scorecard. |
| **`cwa status`** | `/cwa-status` | Runs `scripts/cwa_status.mjs` to inspect `CREATIVE_SPEC.md` & `BUILD_LOG.md` and show phase/scene progress plus the recommended next command. |
| **`cwa inspire [style\|mood]`** | `/cwa-inspire` | Curates 4–6 verified live reference websites from `references/inspiration-atlas.md` (across 8 creative styles + 8 discovery directories) with what to study and UX pitfalls to avoid. |
| **`cwa study <url> <feature>`** | `/cwa-study` | Inspects a website & specific feature you provide, reverse-engineers how it works, documents & visualizes it (`FEATURE_STUDIES/<slug>.md`), and recreates it adapted to your app's design system. |

---

## How the 5-Phase Gatekeeper Workflow Works

Every phase ends with a hard **GATE**—the agent pauses with interactive multiple-choice prompts (keeping custom free-text available via **Other**, with compact lettered fallback in text-only harnesses) so you can approve, tune, realign, or branch in one click:

| Phase | What Happens | Deliverable |
| :--- | :--- | :--- |
| **Phase 1: Discovery & Pitch** | Asks 3–4 quick interactive multiple-choice questions (with custom free-text `Other` input) about goal, mood, playfulness tier, and visual assets; pitches **3 distinct concepts** from different archetypes. | 3 Bold Concepts |
| **Phase 2: Visual & Motion Blueprint** | Creates `CREATIVE_SPEC.md` with design tokens, asset matrix, **Desktop + Mobile ASCII wireframes**, scroll keyframe tables, state/navigation map, and UX guardrails. Validated via `scripts/validate_spec.mjs`. | Validated `CREATIVE_SPEC.md` |
| **Phase 3: Stack, Scaffold & Style Tile** | Picks the lightest right-sized stack, scaffolds isolated scene modules, initializes `BUILD_LOG.md`, and builds a **Live Style Tile** so you verify fonts, palette, textures, and easing curves in the browser first. | Modular Scaffold + Style Tile |
| **Phase 4: Scene-by-Scene Build** | Builds **strictly ONE scene per iteration**, verifying 60fps GPU transforms, clear affordances, reactive state, mobile touch, and reduced motion before asking for your critique. | Approved Scenes + `BUILD_LOG.md` |
| **Phase 5: Polish & QA Audit** | Audits perceived load (`< 1.5s`), Fast-Path escape hatch (e.g., Gallery/List toggle), bidirectional back-navigation, offscreen loop pausing, audio muting, and accessibility. | Release-Ready Site |

---

## Skill Package Structure

Built to the open **Agent Skills (`agentskills.io`)** specification with progressive disclosure so agents only load heavy references in the phase or command that needs them:

```text
creative-web-architect/
├── SKILL.md                                   # Core 5-phase instructions, Command Router & YAML metadata
├── package.json                               # Enables zero-clone `npx github:Buezeth/creative-web-architect` install
├── README.md                                  # Installation, commands & usage guide
├── LICENSE                                    # MIT License
├── commands/                                  # Portable /cwa-* native slash command files
│   ├── cwa-plan.md
│   ├── cwa-scaffold.md
│   ├── cwa-build.md
│   ├── cwa-debug.md
│   ├── cwa-realign.md
│   ├── cwa-tune.md
│   ├── cwa-remix.md
│   ├── cwa-audit.md
│   ├── cwa-status.md
│   ├── cwa-inspire.md
│   └── cwa-study.md
├── references/
│   ├── commands.md                            # Exact step-by-step playbooks for all 11 commands
│   ├── archetypes.md                          # 6 creative archetypes + playfulness selection matrix
│   ├── inspiration-atlas.md                   # 42 verified live reference websites by style + 8 discovery directories
│   ├── feature-deconstruction.md              # Protocol & mechanic decoder for studying user-supplied websites
│   ├── visualization-guide.md                 # ASCII wireframe grammar, scroll tracks, state maps & Style Tile
│   ├── motion-and-interaction-recipes.md      # GSAP, Lenis, 60fps Canvas, lightweight 3D, grain & audio recipes
│   └── ux-guardrails-and-qa.md                # Fast-path UX, affordances, reactive state, perf & QA checklists
├── assets/
│   ├── CREATIVE_SPEC.template.md              # Structured Phase 2 blueprint template
│   ├── FEATURE_STUDY.template.md              # Structured user-supplied feature study & visualization template
│   └── SCENE_CHECKLIST.template.md            # Cross-session BUILD_LOG.md & Vision Realignment tracker
└── scripts/
    ├── validate_spec.mjs                      # Zero-dependency CREATIVE_SPEC.md & FEATURE_STUDIES validator
    ├── cwa_status.mjs                         # Zero-dependency project phase & scene status dashboard
    ├── audit_project.mjs                      # Zero-dependency static motion, asset & anti-slop code auditor
    └── install.mjs                            # Zero-dependency cross-harness skill & command installer CLI
```

---

## Installation (Works on Any AI Harness)

### Option 1: Interactive One-Command Install from GitHub (Recommended)
Requires Node.js 18+ (no clone, zero external npm dependencies). Run one command inside your project folder to launch the **interactive setup wizard**—it auto-detects installed harnesses on your machine and lets you pick which AI harness(es) you're working with, project-local vs. global scope, and native `/cwa-*` slash commands (with a destination preview before writing files):

```bash
npx -y github:Buezeth/creative-web-architect
```

**Non-Interactive / Scripted Install (Optional Flags):**
Pass `--target` to skip the wizard (e.g., for CI or quick repeat installs; the `--` separator ensures `npx` forwards flags cleanly):

```bash
# Install globally for Antigravity, Claude Code, and Cursor (+ native slash commands)
npx -y github:Buezeth/creative-web-architect -- --target antigravity,claude,cursor --global

# Install for ALL supported harnesses into the current project
npx -y github:Buezeth/creative-web-architect -- --target all

# List every supported harness and its exact discovery paths
npx -y github:Buezeth/creative-web-architect -- --list
```

Supported `--target` values: `antigravity`, `claude`, `cursor`, `windsurf`, `codex`, `copilot`, `gemini`, `opencode`, `agents`, or `all`. Add `--dest /path/to/project` to target another folder, `--no-commands` to skip `/cwa-*` files, `--yes` for non-interactive defaults, or `--dry-run` to preview destinations without writing files.

### Option 2: Agent Skills CLI (`npx skills add`)
Because `SKILL.md` sits at the repository root, it works natively with the universal `skills` CLI:

```bash
npx skills add Buezeth/creative-web-architect
```

*(Note: `npx skills add` installs the skill folder itself; use Option 1 if you also want the native `/cwa-*` slash command files copied into `.claude/commands`, `.cursor/commands`, `.windsurf/workflows`, or `.opencode/commands`.)*

### Option 3: Local Clone (For Symlinking or Customization)
```bash
git clone https://github.com/Buezeth/creative-web-architect.git
cd creative-web-architect

# Interactive wizard targeting another project (lets you pick harness, scope & copy vs. symlink)
node scripts/install.mjs --dest /path/to/your-project

# Or non-interactive direct install / symlink
node scripts/install.mjs --target antigravity --mode symlink --dest /path/to/your-project
```

### Option 4: Manual Copy by Harness

Copy this folder (named `creative-web-architect`) into your harness's skills directory (and optionally copy `commands/cwa-*.md` into its native commands folder):

| AI Harness | Project-Local Skill Path | Native Slash Commands Path | Global Skill Path |
| :--- | :--- | :--- | :--- |
| **Google Antigravity** | `.agents/skills/creative-web-architect/` | Routed via `SKILL.md` (`cwa <cmd>`) | `~/.gemini/config/skills/creative-web-architect/` |
| **Claude Code** | `.claude/skills/creative-web-architect/` | `.claude/commands/` (`/cwa-*`) | `~/.claude/skills/creative-web-architect/` |
| **Cursor** | `.cursor/skills/creative-web-architect/` | `.cursor/commands/` (`/cwa-*`) | `~/.cursor/skills/creative-web-architect/` |
| **Windsurf** | `.windsurf/skills/creative-web-architect/` | `.windsurf/workflows/` (`/cwa-*`) | `~/.codeium/windsurf/skills/creative-web-architect/` |
| **OpenAI Codex CLI** | `.agents/skills/creative-web-architect/` | Routed via `SKILL.md` (`cwa <cmd>`) | `~/.codex/skills/creative-web-architect/` |
| **GitHub Copilot** | `.github/skills/creative-web-architect/` | Routed via `SKILL.md` (`cwa <cmd>`) | `~/.copilot/skills/creative-web-architect/` |
| **Gemini CLI** | `.gemini/skills/creative-web-architect/` | Routed via `SKILL.md` (`cwa <cmd>`) | `~/.gemini/skills/creative-web-architect/` |
| **OpenCode** | `.opencode/skills/creative-web-architect/` | `.opencode/commands/` (`/cwa-*`) | `~/.config/opencode/skills/creative-web-architect/` |

### Option 5: Web Chat Interfaces (ChatGPT, Claude.ai, Gemini Web)
Upload or paste `SKILL.md` into Project Instructions / Custom Gem / System Prompt, attach `references/` and `assets/` as knowledge files, and use the `cwa <cmd>` chat commands directly.

---

## Helper CLI Scripts (Zero Dependencies)

Both you and your AI agent can run these directly in any web project:

```bash
# 1. Validate Phase 2 CREATIVE_SPEC.md (or a Feature Study) before coding
node path/to/creative-web-architect/scripts/validate_spec.mjs CREATIVE_SPEC.md
node path/to/creative-web-architect/scripts/validate_spec.mjs --study FEATURE_STUDIES/scroll-zoom-portal.md

# 2. Check project phase, approved vs. pending scenes, and next recommended command
node path/to/creative-web-architect/scripts/cwa_status.mjs

# 3. Static scan a scene or full src/ folder for GIFs, layout-thrashing CSS, leaked rAF/ScrollTrigger, uncapped DPR, or missing reduced-motion
node path/to/creative-web-architect/scripts/audit_project.mjs src
```

---

## Example Session Flow

```text
You: cwa plan personal portfolio for a creative developer who loves analog cameras and botanical gardens
AI:  [Asks 3–4 quick clickable questions (with custom Other input) -> Pitches 3 distinct concepts -> Interactive pick at GATE 1 -> Writes & validates CREATIVE_SPEC.md -> Waits at GATE 2]

You: cwa scaffold
AI:  [Scaffolds Vite + GSAP + Canvas + BUILD_LOG.md + Live Style Tile -> Waits at GATE 3]

You: cwa build 01
AI:  [Builds Scene 01 cleanly -> Self-audits -> Updates BUILD_LOG.md -> Waits at GATE 4]

You: cwa realign 01 the camera viewfinder feels too dark and corporate; I pictured warm sunlit cream paper with playful viewfinder ticks
AI:  [Freezes code edits -> Pinpoints Aesthetic + Density mismatch -> Draws updated ASCII wireframe + Before/After diff -> Waits for confirmation -> Syncs CREATIVE_SPEC.md -> Patches Scene 01]

You: cwa tune 01 make the scroll zoom snappier and add subtle shutter click hover feedback
AI:  [Adjusts easing/scrub/Web Audio cue -> Reports exact parameter deltas]

You: cwa debug 02 the sticky gallery jumps slightly when scrolling back up on mobile
AI:  [Runs audit_project.mjs -> Identifies overflow/matchMedia root cause -> Applies surgical fix -> Logs fix]

You: cwa study https://example-studio.com the curved horizontal showcase that zooms into a card on click
AI:  [Inspects feature -> Reverse-engineers scroll/FLIP mechanics -> Writes & validates FEATURE_STUDIES/curved-zoom-showcase.md with Layer & State ASCII diagrams -> Waits at FEATURE STUDY GATE -> Recreates adapted to your app's design tokens -> Audits 60fps]

You: cwa audit all
AI:  [Runs static scanner + full Phase 5 QA scorecard]
```

---

## License

[MIT](./LICENSE)
