# AGENTS.md

This file provides guidance to AI coding agents (Claude Code, Cursor, Copilot, etc.) when working with code in this repository.

## Project Overview

SLDS Agent Kit is a collection of skills, commands, and rules for building with the Salesforce Lightning Design System (SLDS). Skills follow the [Agent Skills specification](https://agentskills.io/specification).

## Directory Structure

```
slds-agent-kit/
├── README.md               # Project documentation
├── AGENTS.md               # This file
├── CLAUDE.md               # Claude Code guidance
├── LICENSE                 # MIT License
└── skills/
    ├── slds-component-authoring/    # Component authoring skill
    │   ├── SKILL.md
    │   ├── checklists.md
    │   ├── examples.md
    │   └── patterns.md
    ├── slds-uplift/                 # SLDS 1→2 migration skill
    │   ├── SKILL.md
    │   ├── workflow.md
    │   ├── examples.md
    │   └── rules/
    │       ├── class-overrides.md
    │       ├── hardcoded-values.md
    │       └── lwc-tokens.md
    └── design-planning/             # Design planning skill
        ├── SKILL.md
        ├── workflow.md
        └── templates/
            ├── design-plan.md
            ├── component-spec.md
            └── brand-config.json
```

## Skill Format

### SKILL.md Structure

```markdown
---
name: skill-name
description: One sentence describing when to use this skill. Include trigger phrases.
---

# Skill Title

Brief description of what the skill does.

## When to Use This Skill

Bullet points of appropriate use cases.

## When NOT to Use This Skill

Bullet points of inappropriate use cases.

## Quick Start

Numbered steps for quick usage.

## Core Workflow

Main instructions with detailed steps.

## Additional Resources

Links to supporting files.
```

### Naming Conventions

- **Skill directory:** kebab-case (e.g., `slds-component-authoring`, `slds-uplift`)
- **SKILL.md:** Always uppercase, exact filename
- **Supporting files:** kebab-case.md (e.g., `checklists.md`, `workflow.md`)
- **Rule files:** kebab-case.md in `rules/` directory
- **Templates:** kebab-case.md or .json in `templates/` directory

### Content Guidelines

1. **Keep SKILL.md under 500 lines** — use supporting files for detailed material
2. **Write specific descriptions** — include trigger phrases for skill activation
3. **Use progressive disclosure** — main instructions in SKILL.md, details in supporting files
4. **Include practical examples** — real code patterns, not just theory
5. **Provide checklists** — actionable validation checklists

## Writing Guidelines

### For Guidelines

Each guideline should follow this pattern:

```markdown
* **Guideline title.** Concise explanation of what to do. Include specific values or thresholds when applicable.
```

Example:
```markdown
* **Use styling hooks with fallbacks.** Always include the original value as a fallback: `var(--slds-g-color-surface-1, #ffffff)`.
```

### For Code Examples

Always show the problem and solution:

```markdown
**Bad:**
```css
.slds-button { background: pink; }
```

**Good:**
```css
.myComponent-button { background: pink; }
```
```

### For SLDS-Specific Content

Use correct SLDS terminology:

- **Styling hooks:** `--slds-g-*` global hooks, `--slds-c-*` component hooks
- **Lightning Base Components (LBC):** `<lightning-*>` components
- **SLDS Blueprints:** HTML/CSS patterns from lightningdesignsystem.com
- **Utility classes:** `slds-*` classes for layout, spacing, typography

## SLDS Component Hierarchy

When writing skills that recommend components, always follow this order:

1. **Lightning Base Components** (LWC only) — Pre-built, accessible, themed
2. **SLDS Blueprints** (any framework) — HTML/CSS patterns
3. **Styling Hooks + Utilities** — Customization layer
4. **Custom CSS** — Last resort, always use hooks for values

## Priority Rules

When reviewing SLDS code, prioritize by impact:

1. **Critical** — Overriding `.slds-*` classes directly, missing accessibility
2. **High** — Hardcoded color/spacing values, deprecated `--lwc-*` tokens
3. **Medium** — Missing fallbacks on styling hooks, inconsistent patterns
4. **Low** — Code organization, naming conventions

## Testing Skills

Before submitting a skill:

1. Verify YAML frontmatter is valid
2. Check that description includes activation triggers
3. Test that examples use correct SLDS syntax
4. Ensure all referenced files exist
5. Validate styling hook names against SLDS documentation

## MCP Tool References

When skills reference MCP tools, use these patterns:

```markdown
Use `explore_slds_styling` to find the right hook:
- `explore_slds_styling({ search: 'surface' })` — Find surface-related hooks
- `explore_slds_styling({ prefix: '--slds-g-color-' })` — Find all color hooks
```

## Updating Skills

When updating existing skills:

1. Maintain backward compatibility in descriptions
2. Update version if using semantic versioning
3. Document breaking changes in commit message
4. Keep existing trigger phrases working
5. Validate against SLDS Linter: `npx @salesforce-ux/slds-linter@latest lint .`

## Framework Considerations

Skills should work across frameworks when possible:

- **LWC examples:** Use `<lightning-*>` components and LWC template syntax
- **Non-LWC examples:** Provide SLDS Blueprint HTML/CSS alternatives
- **Styling:** Hooks work in any framework that supports CSS custom properties
- **Utilities:** SLDS utility classes work in any framework

## External Resources

- [Lightning Design System](https://www.lightningdesignsystem.com/)
- [Lightning Component Library](https://developer.salesforce.com/docs/component-library/overview/components)
- [SLDS Styling Hooks](https://www.lightningdesignsystem.com/2e1ef8501/p/591960-global-styling-hooks)
- [SLDS Linter](https://developer.salesforce.com/docs/platform/slds-linter/guide)
- [Agent Skills Specification](https://agentskills.io/specification)
