# CLAUDE.md

This file provides guidance to Claude Code when working with this repository.

## Project Summary

SLDS Agent Kit is a collection of skills, commands, and rules for building with the Salesforce Lightning Design System (SLDS). The kit is framework-agnostic (with LWC-specific features) and follows the [Agent Skills specification](https://agentskills.io/specification).

## Quick Reference

### Available Skills

| Skill | Location | Triggers |
|-------|----------|----------|
| design | `skills/slds/design/` | "design a dashboard", "visual hierarchy", "layout", "color palette" |
| slds-authoring | `skills/slds/authoring/` | "modal", "form", "data table", "SLDS colors", "Lightning component" |
| slds-uplift | `skills/slds/uplift/` | "SLDS 2", "linter violations", "--lwc tokens", "class override" |
| design-planning | `skills/slds/design-planning/` | "design plan", "mockup", "component inventory", "extract brand" |

### SLDS Key Concepts

**Component Hierarchy (in order of preference):**
1. Lightning Base Components (`<lightning-*>`)
2. SLDS Blueprints (HTML/CSS patterns)
3. Styling Hooks + Utilities
4. Custom CSS (last resort)

**Styling Hook Pattern:**
```css
background: var(--slds-g-color-surface-1, #ffffff);
```

**Utility Class Pattern:**
```html
<div class="slds-p-around_medium slds-grid slds-wrap">
```

### Key Rules

- **Never override `.slds-*` classes directly** — Create component-specific classes
- **Always use fallbacks** — `var(--slds-g-*, fallback)`
- **Avoid deprecated tokens** — Replace `--lwc-*` with `--slds-g-*`
- **No hardcoded values** — Use styling hooks for colors, spacing, typography

## Common Tasks

### Adding a New Skill

1. Create directory: `skills/{skill-name}/`
2. Create `SKILL.md` with YAML frontmatter (name, description)
3. Add optional supporting files: `workflow.md`, `examples.md`, `checklists.md`
4. Add optional `templates/` or `rules/` directories
5. Update `README.md` skills table

### Updating Guidelines

1. Edit relevant `SKILL.md` file
2. Keep under 500 lines
3. Move detailed content to supporting files
4. Test examples against SLDS Linter

### Validating SLDS Code

```bash
# Run SLDS linter on a directory
npx @salesforce-ux/slds-linter@latest lint --fix ./path/to/components

# Validate without auto-fix
npx @salesforce-ux/slds-linter@latest lint ./path/to/components
```

## Code Style

- Use kebab-case for directories and files
- YAML frontmatter required on all SKILL.md files
- Include "When to Use" and "When NOT to Use" sections
- Code examples should show before/after patterns
- Include specific SLDS class names and hook names

## File Structure Conventions

```
skills/{skill-name}/
├── SKILL.md           # Main skill file (required, <500 lines)
├── workflow.md        # Step-by-step workflow (optional)
├── examples.md        # Complete prompt/response examples (optional)
├── checklists.md      # Validation checklists (optional)
├── patterns.md        # Code patterns (optional)
├── rules/             # Rule-specific guidance (optional)
│   └── {rule-name}.md
└── templates/         # Output templates (optional)
    └── {template}.md
```

## Dependencies

This project has no runtime dependencies. Skills are pure markdown.

For SLDS code validation:
- SLDS Linter: `npx @salesforce-ux/slds-linter@latest`

## SLDS Resources

- [Lightning Design System](https://www.lightningdesignsystem.com/)
- [Lightning Component Library](https://developer.salesforce.com/docs/component-library/overview/components)
- [SLDS Styling Hooks](https://www.lightningdesignsystem.com/2e1ef8501/p/591960-global-styling-hooks)
- [SLDS Linter Docs](https://developer.salesforce.com/docs/platform/slds-linter/guide)
