# SLDS Agent Kit

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Agent Skills](https://img.shields.io/badge/Agent-Skills-blue.svg)](https://agentskills.io)
[![SLDS](https://img.shields.io/badge/SLDS-2.x-brightgreen.svg)](https://www.lightningdesignsystem.com/)

Agent skills, commands, and rules for building with the Salesforce Lightning Design System (SLDS). Compatible with Cursor, Claude Code, Windsurf, and other AI coding agents.

**Framework-agnostic.** Works with Lightning Web Components (LWC), React, Vue, Angular, and any web framework that can consume SLDS.

## Table of Contents

- [Why SLDS Agent Kit?](#why-slds-agent-kit)
- [Available Skills](#available-skills)
- [Quick Start](#quick-start)
- [Commands Reference](#commands-reference)
- [Skill Details](#skill-details)
  - [design](#design)
  - [design-planning](#design-planning)
  - [implementation-readiness](#implementation-readiness)
  - [slds-authoring](#slds-authoring)
  - [slds-uplift](#slds-uplift)
  - [brand-extraction](#brand-extraction)
- [Repository Structure](#repository-structure)
- [Prerequisites](#prerequisites)
- [MCP Integration](#mcp-integration)
- [Contributing](#contributing)
- [Resources](#resources)
- [License](#license)

---

## Why SLDS Agent Kit?

While SLDS documentation tells you _what_ components and hooks exist, this agent kit teaches AI agents _how_ to build with them correctly. These skills encode expert knowledge for:

- **Visual design** — Creating polished UIs with proper hierarchy, spacing, and color theory
- **Component authoring** — Choosing between Lightning Base Components and SLDS Blueprints
- **Styling with hooks** — Using `--slds-g-*` global styling hooks with semantic correctness
- **SLDS 2 migration** — Uplifting legacy code from SLDS 1.x to SLDS 2.x with context-aware decisions
- **Design planning** — Decomposing visual designs into implementation-ready specifications
- **Brand extraction** — Extracting design tokens from existing assets

## Available Skills

| Skill | Description | Triggers |
|-------|-------------|----------|
| **[slds-core](#slds-core)** | Foundation skill with decision trees, guardrails, and shared rules | "SLDS", "styling hooks", "Lightning Design System" |
| **[design](#design)** | Create high-quality UI designs with visual craft | "design a dashboard", "create a layout", "visual hierarchy" |
| **[design-planning](#design-planning)** | Analyze designs and create implementation specs | "analyze this mockup", "create design plan", "component inventory" |
| **[implementation-readiness](#implementation-readiness)** | Audit design plans for implementation needs | "audit my design", "what do I need to build", "component dependencies" |
| **[slds-authoring](#slds-authoring)** | Build SLDS-compliant components with correct patterns | "build a modal", "create a form", "SLDS component" |
| **[slds-uplift](#slds-uplift)** | Migrate from SLDS 1 to SLDS 2 with semantic hook selection | "fix linter violations", "upgrade to SLDS 2", "replace --lwc tokens" |
| **[brand-extraction](#brand-extraction)** | Extract brand tokens from designs, websites, or CSS | "extract brand tokens", "analyze brand colors", "create tokens.json" |

## Quick Start

### For Local Projects

Clone or install into your project:

```bash
# Clone into your project
git clone https://github.com/salesforce-ux/agent-kit.git .agent-skills

# Or use as npm package (when published)
npx slds-agent-kit --local
```

Then reference skills in your agent:

```
@.agent-skills/skills/slds/authoring/SKILL.md
```

### For Global Installation

Install skills globally for use across all projects:

```bash
# Cursor, Windsurf, or similar
npx slds-agent-kit --cursor --global

# Claude Code
npx slds-agent-kit --claude-code --global

# Multiple agents
npx slds-agent-kit --cursor --claude-code --global
```

### For Claude.ai

Add the skills directory to your project knowledge, or copy individual `SKILL.md` files into your conversation.

### Usage

**Option 1: Use Commands (Explicit)**

For Cursor, Windsurf, and other agents that support commands, use slash commands for explicit skill activation:

```
/slds/uplift - Migrate components from SLDS 1 to SLDS 2
/slds/design-planning - Analyze designs and create implementation specs
/slds/brand-extraction - Extract brand tokens from designs or websites
```

**Option 2: Natural Language (Automatic)**

Skills also activate automatically when your request matches their description:

```
Build an SLDS-compliant data table with sorting
→ Activates slds-authoring skill
```

```
Upgrade this component to SLDS 2 styling hooks
→ Activates slds-uplift skill
```

```
Analyze this screenshot and create a design plan
→ Activates design-planning skill
```
/slds/design-planning - Analyze designs and create implementation specs
```

## Commands Reference

For agents that support slash commands (Cursor, Windsurf), these provide explicit skill activation:

| Command | Description | What it does |
|---------|-------------|--------------|
| `/slds/uplift` | SLDS 1→2 migration | Runs linter, fixes violations using rule guides, validates with context-aware hook selection |
| `/slds/design-planning` | Design analysis | Analyzes visual input, creates component inventory, extracts tokens, produces `.planning/DESIGN-PLAN.md` |
| `/slds/brand-extraction` | Brand token extraction | Extracts color/typography/spacing from images, URLs, CSS, or Figma, outputs to `.planning/brand/tokens.json` |

**Why use commands?**
- Explicit activation (no ambiguity)
- Direct access to skill workflows
- Better for complex multi-step processes
- Recommended for uplift and planning tasks

**Natural language still works:**
You can also activate skills with natural descriptions like "upgrade to SLDS 2" or "analyze this design" - the agent will match to the appropriate skill.

## Skill Details

### slds-core

**Location:** `skills/slds/core/SKILL.md`

Foundation skill providing shared knowledge, decision trees, and guardrails for all SLDS work. All other SLDS skills extend this core skill.

**Key features:**
- Component selection hierarchy (LBC → Blueprint → Hooks → Custom)
- Token selection decision trees (surface vs container, accent, feedback)
- Guardrails and anti-patterns (never invent tokens, never override .slds-*)
- Standard workflows for MCP and fallback modes
- Quick references for hooks and utilities

**Reference files:**
- `reference/decision-trees.md` - Blueprint, component, token, and icon selection guidance
- `reference/guardrails.md` - Cardinal rules and common anti-patterns
- `reference/tool-playbook.md` - Standard workflows for MCP and fallback modes
- `reference/hooks-quick-ref.md` - Auto-generated styling hooks reference
- `reference/utilities-quick-ref.md` - Auto-generated utility classes reference

**Triggers:** Any SLDS-related task (automatically loaded alongside domain skills)

---

### design

**Location:** `skills/slds/design/SKILL.md`

Create high-quality UI designs with craft and taste. Goes beyond generic layouts by applying visual design principles, information hierarchy, color theory, spacing systems, and interaction patterns to produce polished interfaces.

**Key features:**
- Visual hierarchy and composition
- Color palette selection and application
- Spacing and rhythm systems
- Typography scale and usage
- Component selection and layout

**Triggers:** "design a dashboard", "create a layout", "visual hierarchy", "color palette", "spacing system"

---

### design-planning

**Location:** `skills/slds/design-planning/SKILL.md`  
**Command:** `/slds/design-planning`

Create comprehensive design plans from visual inputs (screenshots, Figma files, URLs). Decomposes designs into semantic components, extracts brand tokens, and generates implementation-ready specifications.

**Key features:**
- Visual design analysis
- Component inventory and decomposition
- Brand token extraction
- Layout and spacing analysis
- Implementation specifications
- Automatically invokes brand-extraction if no tokens exist

**Triggers:** "analyze this mockup", "create design plan", "extract components", "design spec from screenshot"

**Supporting files:**
- `workflow.md` - Step-by-step design analysis process
- `templates/design-plan.md` - Design plan output template
- `templates/component-spec.md` - Component specification template
- `templates/brand-config.json` - Brand token structure

---

### implementation-readiness

**Location:** `skills/slds/implementation-readiness/SKILL.md`

Audit design plans for implementation needs. Generates component dependency graphs, asset inventories (icons, images, fonts), pattern detection, complexity scoring, and phased build orders.

**Key features:**
- Component dependency analysis
- Pattern detection (forms, modals, data tables, etc.)
- Asset inventory (icons, images, fonts with SLDS mapping)
- Complexity scoring per component
- Build order with dependency-respecting phases
- Risk assessment for complex components
- Soft dependency on design-planning (offers to create if missing)

**Triggers:** "audit my design", "what do I need to build", "implementation plan", "build order", "component dependencies"

**Outputs:**
- `.planning/IMPLEMENTATION-AUDIT.md` - Comprehensive implementation guide
- `.planning/dependency-graph.mmd` - Visual dependency graph (Mermaid)
- `.planning/asset-inventory.json` - Structured asset requirements

**Supporting files:**
- `examples.md` - Complete workflow examples with soft dependency handling
- `templates/implementation-audit.md` - Audit output template

**Workflow integration:**
1. Checks for `.planning/DESIGN-PLAN.md`
2. If not found, offers to: create plan first (invokes design-planning), gather info manually, or exit
3. Parses plan and generates comprehensive audit
4. Feeds into slds-authoring for implementation

---

### slds-authoring

**Location:** `skills/slds/authoring/SKILL.md`

Build SLDS-compliant LWC and web components with correct styling, accessibility, and UX patterns. Helps agents choose between Lightning Base Components and SLDS Blueprints, apply styling hooks correctly, and implement accessible components.

**Key features:**
- Component hierarchy (Lightning Base Components → SLDS Blueprints → Custom)
- Styling hooks with fallbacks
- WCAG accessibility patterns
- SLDS utility classes
- Responsive design patterns

**Triggers:** "build a modal", "create a form", "data table", "SLDS component", "styling hooks", "Lightning Web Component"

---

### slds-uplift

**Location:** `skills/slds/uplift/SKILL.md`  
**Command:** `/slds/uplift`

Migrate components from SLDS 1.x to SLDS 2.x using the SLDS linter and comprehensive hook selection guidance. Includes context-first methodology for choosing hooks semantically rather than by color appearance.

**Key features:**
- SLDS linter integration (auto-fix + manual fixes)
- Context-first hook selection (inspect HTML/ARIA before choosing)
- Surface vs container decision logic
- Background-foreground pairing rules
- Class override patterns
- Comprehensive [hooks decision guide](skills/slds/uplift/hooks-decision-guide.md)

**Triggers:** "upgrade to SLDS 2", "fix linter violations", "replace --lwc tokens", "SLDS 2 migration"

**Supporting files:**
- `hooks-decision-guide.md` - Comprehensive hook selection methodology
- `workflow.md` - Step-by-step migration process
- `rules/class-overrides.md` - Fix direct SLDS class overrides
- `rules/lwc-tokens.md` - Replace deprecated LWC tokens
- `rules/hardcoded-values.md` - Replace hardcoded values with hooks

---

### brand-extraction

**Location:** `skills/slds/brand-extraction/SKILL.md`  
**Command:** `/slds/brand-extraction`

Extract comprehensive brand design tokens from various sources: design files, websites, CSS files, or through guided questioning. Creates structured `tokens.json` for use in design planning and implementation.

**Key features:**
- Extract from multiple sources (images, URLs, CSS, Figma)
- Guided token extraction workflow
- Color palette generation
- Typography scale extraction
- Spacing system analysis
- Brand sheet HTML generation for visual reference

**Triggers:** "extract brand tokens", "analyze brand colors", "create tokens.json", "brand guidelines to tokens"

**Supporting files:**
- `workflow.md` - Step-by-step extraction process
- `templates/brand-sheet.html` - Visual brand reference generator
- `templates/brand-sheet-generation.md` - Brand sheet creation workflow

## Repository Structure

```
slds-agent-kit/
├── skills/slds/
│   ├── core/                 # Foundation skill (shared rules, decision trees)
│   │   ├── SKILL.md          # Core SLDS knowledge and guardrails
│   │   └── reference/        # Quick reference files
│   │       ├── decision-trees.md    # Blueprint/component/token selection
│   │       ├── guardrails.md        # Cardinal rules and anti-patterns
│   │       ├── tool-playbook.md     # Standard workflows
│   │       ├── hooks-quick-ref.md   # Auto-generated hooks reference
│   │       └── utilities-quick-ref.md # Auto-generated utilities reference
│   ├── _corpus/              # Knowledge corpus (symlink or copy)
│   │   ├── guidance/         # 47 guidance files (hooks, utilities, blueprints)
│   │   └── metadata/         # Structured JSON/YAML (469 hooks, 1147 utilities, 85 blueprints)
│   ├── authoring/            # Component authoring (extends core)
│   ├── brand-extraction/     # Brand token extraction (extends core)
│   ├── design/               # Visual design (extends core)
│   ├── design-planning/      # Design analysis (extends core)
│   ├── implementation-readiness/ # Implementation audit (extends core)
│   └── uplift/               # SLDS 1→2 migration (extends core)
├── commands/slds/            # Slash commands for explicit skill activation
├── scripts/                  # Utility scripts
│   └── generate-quick-refs.js # Auto-generate reference files from corpus
├── bin/                      # Installation scripts
├── AGENTS.md                 # Guidance for AI agents
├── CLAUDE.md                 # Claude-specific guidance
└── README.md                 # This file
```

### Layered Architecture

Skills follow a layered architecture where specialized skills extend the `core` foundation:

```
┌──────────────────────────────────────────────────────────────┐
│                        SKILL LAYER                            │
├──────────────────────────────────────────────────────────────┤
│  ┌────────────────────────────────────────────────────────┐  │
│  │                    slds-core                            │  │
│  │   Decision trees, shared rules, guardrails, playbooks   │  │
│  └────────────────────────────────────────────────────────┘  │
│                           ↓ extends                           │
│  ┌──────────┬───────────┬──────────┬────────────────────┐   │
│  │  design  │ authoring │  uplift  │  design-planning   │   │
│  │  brand-extraction    │  implementation-readiness     │   │
│  └──────────┴───────────┴──────────┴────────────────────┘   │
└──────────────────────────────────────────────────────────────┘
                           ↓ references
┌──────────────────────────────────────────────────────────────┐
│                      CORPUS LAYER                             │
│  _corpus/guidance/ + _corpus/metadata/                        │
│  (469 hooks, 1147 utilities, 85 blueprints, 434 icons)       │
└──────────────────────────────────────────────────────────────┘
```

### Skill File Structure

Each skill directory contains:
- `SKILL.md` - Main skill file with YAML frontmatter
- `workflow.md` - Detailed step-by-step workflows (optional)
- `examples.md` - Complete examples (optional)
- `rules/` - Rule-specific guidance (optional)
- `templates/` - Output templates (optional)

### Skill Frontmatter

Skills use extended YAML frontmatter for corpus integration:

```yaml
---
name: skill-name
description: Trigger-rich description
extends: slds-core
corpus:
  guidance: ../_corpus/guidance/
  metadata: ../_corpus/metadata/
  uses:
    - ../_corpus/guidance/blueprints/index.md
  fallback: ../core/reference/
mcp_tools:
  optional:
    - name: search_artifacts
      fallback: "Use decision-trees.md"
---
```

### Corpus Setup

The `_corpus/` directory provides access to comprehensive SLDS knowledge. Set up using symlinks (development) or copy (distribution):

```bash
# Symlink to slds-mcp package
cd skills/slds/_corpus
ln -s /path/to/slds-mcp/packages/guidance guidance
ln -s /path/to/slds-mcp/packages/metadata metadata
```

See `skills/slds/_corpus/README.md` for detailed setup instructions.

## Prerequisites

### For slds-uplift skill:
- Node.js 14.x or higher
- SLDS Linter: `npx @salesforce-ux/slds-linter@latest`

### For browser-based features:
- Playwright MCP (for design analysis from URLs)
- Browser tools available in your agent

## MCP Integration

These skills work seamlessly with MCP servers:

- **SLDS MCP** - Styling hook lookups, component search, blueprint discovery
- **Playwright MCP** - Browser automation for design analysis
- **Figma MCP** - Design file analysis (optional)

When available, skills will automatically use MCP tools for enhanced capabilities.

## Contributing

We welcome contributions! Here's how to add or improve skills:

### Adding a New Skill

1. Fork the repository
2. Create skill directory: `skills/{category}/{skill-name}/`
3. Create `SKILL.md` with YAML frontmatter:
   ```yaml
   ---
   name: skill-name
   description: One sentence with trigger phrases
   ---
   ```
4. Keep `SKILL.md` under 500 lines
5. Add supporting files as needed:
   - `workflow.md` - Detailed workflows
   - `examples.md` - Complete examples
   - `rules/*.md` - Rule-specific guidance
   - `templates/` - Output templates
6. Update this README with skill details
7. Submit a pull request

### Improving Existing Skills

1. Keep `SKILL.md` focused and concise
2. Move detailed content to supporting files
3. Test examples against SLDS documentation
4. Validate uplift examples with SLDS Linter
5. Include "When to Use" and "When NOT to Use" sections

### Coding Standards

- Use kebab-case for directories and files
- YAML frontmatter required on all `SKILL.md` files
- Include specific SLDS class names and hook names in examples
- Show before/after patterns in code examples
- Document trigger phrases in description

## Development

### Testing Skills Locally

```bash
# Clone the repository
git clone https://github.com/salesforce-ux/agent-kit.git
cd agent-kit

# Reference skills in your agent
@./skills/slds/uplift/SKILL.md
```

### Validating SLDS Code

```bash
# Run SLDS linter on examples
npx @salesforce-ux/slds-linter@latest lint --fix ./examples

# Validate without auto-fix
npx @salesforce-ux/slds-linter@latest lint ./examples
```

## Resources

### SLDS Documentation
- [Lightning Design System](https://www.lightningdesignsystem.com/) - Component library and design guidelines
- [Lightning Component Library](https://developer.salesforce.com/docs/component-library/overview/components) - LWC component reference
- [SLDS Styling Hooks](https://www.lightningdesignsystem.com/2e1ef8501/p/591960-global-styling-hooks) - Global styling hooks reference
- [SLDS Linter](https://developer.salesforce.com/docs/platform/slds-linter/guide) - Linter documentation and rules

### Agent Skills
- [Agent Skills Specification](https://agentskills.io/specification) - Official specification for agent skills
- [Agent Skills Registry](https://agentskills.io) - Discover more agent skills

### Related Tools
- [Cursor](https://cursor.sh/) - AI-first code editor
- [Claude Code](https://claude.ai) - Anthropic's AI coding assistant
- [Windsurf](https://codeium.com/windsurf) - AI-powered coding environment

## License

MIT License - see [LICENSE](LICENSE) for details.

Copyright (c) 2026 Salesforce UX

## Support

- **Issues:** [GitHub Issues](https://github.com/salesforce-ux/agent-kit/issues)
- **Discussions:** [GitHub Discussions](https://github.com/salesforce-ux/agent-kit/discussions)
- **SLDS Community:** [Trailblazer Community](https://trailhead.salesforce.com/trailblazer-community/groups/0F9300000009M9Z)

---

Built with ❤️ by the Salesforce UX team
