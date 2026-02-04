# SLDS Agent Kit

Skills, commands, and rules for building with the Salesforce Lightning Design System (SLDS).

**Stack-agnostic.** Works with Lightning Web Components (LWC), React, Vue, Angular, and any web framework that can consume SLDS.

## Why SLDS Agent Kit?

While SLDS documentation tells you _what_ components and hooks exist, SLDS Skills tell you _how_ to build with them correctly. These skills encode best practices for:

* **Component authoring** — Choosing between Lightning Base Components and SLDS Blueprints
* **Styling with hooks** — Using `--slds-g-*` global styling hooks correctly
* **SLDS 2.0 migration** — Uplifting legacy code from SLDS 1.x to SLDS 2.0+
* **Design planning** — Decomposing visual designs into implementation plans

## Available Skills

| Skill | Description | Use when |
|-------|-------------|----------|
| **[design](#design)** | Create high-quality UI designs with craft | "Design a dashboard", "Create a layout" |
| **[slds-authoring](#slds-authoring)** | Build SLDS-compliant components | "Build a modal", "Create a form", "SLDS component" |
| **[slds-uplift](#slds-uplift)** | Migrate from SLDS 1 to SLDS 2 | "Fix linter violations", "Upgrade to SLDS 2" |
| **[design-planning](#design-planning)** | Create implementation specs from designs | "Analyze this mockup", "Create design plan" |

## Quick Start

### Installation

```bash
npx slds-agent-kit
```

Interactive mode lets you select which agents to install for:

- **Cursor** — Skills + Commands
- **Claude Code** — Skills (commands auto-generated)
- **Windsurf** — Skills + Commands
- **OpenCode** — Skills + Commands
- **Zed** — Skills + Commands

#### Non-interactive

```bash
# Single agent
npx slds-agent-kit --cursor --global

# Multiple agents
npx slds-agent-kit --cursor --claude-code --global

# Local project only
npx slds-agent-kit --cursor --local
```

#### Claude.ai

Add skills to your project knowledge or paste the SKILL.md contents into your conversation.

### Usage

Skills activate automatically when your request matches their description:

```
Build an SLDS-compliant data table with sorting
```

```
Upgrade this component to SLDS 2 styling hooks
```

```
Analyze this screenshot and create a design plan
```

## Skill Details

### design

Create high-quality UI designs with craft and taste. Applies visual design principles, information hierarchy, color theory, spacing systems, and interaction patterns.

**Triggers:** "design a dashboard", "create a layout", "visual hierarchy", "color palette", "spacing system"

### slds-authoring

Build SLDS-compliant LWC and web components with correct styling, accessibility, and patterns.

**Triggers:** "build a modal", "create a form", "data table", "SLDS component", "styling hooks"

### slds-uplift

Migrate components from SLDS 1.x to SLDS 2.0+ using the SLDS linter.

**Triggers:** "upgrade to SLDS 2", "fix linter violations", "replace --lwc tokens"

### design-planning

Create comprehensive design plans from visual inputs (screenshots, Figma, URLs).

**Triggers:** "analyze this mockup", "create design plan", "extract components"

## MCP Integration

These skills work with the [SLDS MCP server](https://github.com/YOUR_USERNAME/slds-mcp) for styling hook lookups, component search, and blueprint discovery.

## Contributing

1. Fork the repository
2. Create your skill in `skills/{skill-name}/SKILL.md`
3. Keep SKILL.md under 500 lines
4. Submit a pull request

## Resources

* [Lightning Design System](https://www.lightningdesignsystem.com/)
* [Lightning Component Library](https://developer.salesforce.com/docs/component-library/overview/components)
* [SLDS Linter](https://developer.salesforce.com/docs/platform/slds-linter/guide)
* [Agent Skills Specification](https://agentskills.io/specification)

## License

MIT License - see LICENSE for details.
