---
name: slds-core
description: Foundation skill for Salesforce Lightning Design System (SLDS). Provides decision trees, shared rules, and guardrails for all SLDS work. Activates on any SLDS-related task including component authoring, styling, theming, migration, and code review. Use this skill to answer SLDS questions, review SLDS code, or when unsure which SLDS pattern to apply.
compatibility: Salesforce Lightning / LWC projects using SLDS. MCP tools (search_artifacts, get_artifact, validate_slds_output) are optional — skill falls back to bundled corpus/ and reference/ files when unavailable.
metadata:
  version: 1.0.0
  author: SLDS Agent Kit
---

# SLDS Core Foundation

The go-to skill for SLDS questions, code review, pattern selection, and general Salesforce Lightning Design System guidance. This skill provides the decision trees, rules, and reference data that all SLDS work depends on.

**When deeper domain workflows are needed, these skills take over:**
- Building new components → `slds-authoring`
- Migrating SLDS 1→2 → `slds-uplift`
- Visual design decisions → `slds-design`
- Analyzing mockups → `slds-design-planning`

---

## Quick Reference

### Component Selection Hierarchy

**Always follow this order when building UI:**

```
┌─────────────────────────────────────────────────────────────────────┐
│ 1. LIGHTNING BASE COMPONENTS (LWC only)                              │
│    Pre-built, accessible, themed components                          │
│    Examples: lightning-button, lightning-card, lightning-datatable   │
├─────────────────────────────────────────────────────────────────────┤
│ 2. SLDS BLUEPRINTS (any framework)                                   │
│    HTML/CSS patterns when LBC doesn't exist or for non-LWC           │
│    Examples: Page Headers, Pills, Docked Composer                    │
├─────────────────────────────────────────────────────────────────────┤
│ 3. STYLING HOOKS + UTILITIES                                         │
│    Customization using CSS custom properties + utility classes       │
│    Examples: var(--slds-g-color-surface-1), slds-m-around_medium     │
├─────────────────────────────────────────────────────────────────────┤
│ 4. CUSTOM CSS (last resort)                                          │
│    Only when no hook/utility exists for the property                 │
│    Always use hooks for color, spacing, typography values            │
└─────────────────────────────────────────────────────────────────────┘
```

### Styling Priority

```
1. Styling Hooks first    → var(--slds-g-color-surface-1, #fff)
2. Utility classes        → slds-p-around_medium slds-grid
3. Custom CSS only when   → No hook/utility exists for property
```

---

## Guardrails (Never-Do Rules)

### Never Invent SLDS Classes or Tokens

```css
/* WRONG - Invented token */
background: var(--slds-g-color-custom-blue);

/* CORRECT - Use documented hooks only */
background: var(--slds-g-color-surface-1, #ffffff);
```

### Never Override .slds-* Classes Directly

```css
/* WRONG - Direct override */
.slds-button { background: pink; }

/* CORRECT - Component-specific class */
.myComponent-button { background: var(--slds-g-color-accent-1); }
```

### Always Use Fallbacks with Hooks

```css
/* WRONG - No fallback */
background: var(--slds-g-color-surface-1);

/* CORRECT - Fallback for compatibility */
background: var(--slds-g-color-surface-1, #ffffff);
```

### Never Hardcode Themeable Values

```css
/* WRONG - Hardcoded values */
color: #181818;
padding: 16px;
font-weight: 700;

/* CORRECT - Use hooks */
color: var(--slds-g-color-on-surface-1, #181818);
padding: var(--slds-g-spacing-4, 1rem);
font-weight: var(--slds-g-font-weight-7, 700);
```

### Never Reassign Hook Values

```css
/* WRONG - Reassigning hooks */
:root {
  --slds-g-color-accent-1: #ff0000;
}

/* CORRECT - Create custom hooks that reference SLDS */
:root {
  --my-app-primary: var(--slds-g-color-accent-1);
}
```

---

## Decision Trees

### Blueprint Selection by Intent

| User Intent | Primary Blueprint | Alternatives |
|-------------|------------------|--------------|
| Display tabular data | Data Tables | Tree Grid, List |
| Collect form data | Form Elements | Input, Combobox, Textarea |
| Modal/Dialog | Modals | Popover, Prompt |
| Show status | Alert, Toast | Badge, Notification |
| Navigation | Tabs, Vertical Nav | Breadcrumb, Path |
| Card/Tile content | Cards | Tiles, Panel |
| Progress display | Progress Indicator | Progress Bar, Spinner |
| Search interface | Combobox, Lookup | Global Header |
| Empty state | Illustration | Alert |
| File operations | File Selector | Files |

For complete decision trees, see [reference/decision-trees.md](reference/decision-trees.md).

### Token Selection by Context

| Context | Hook Family | Example |
|---------|-------------|---------|
| Page/modal background | `surface-*` | `--slds-g-color-surface-1` |
| Card/panel background | `surface-container-*` | `--slds-g-color-surface-container-1` |
| Button/interactive | `accent-container-*` | `--slds-g-color-accent-container-1` |
| Text on surface | `on-surface-*` | `--slds-g-color-on-surface-1` |
| Text on accent | `on-accent-*` | `--slds-g-color-on-accent-1` |
| Borders | `border-*` | `--slds-g-color-border-1` |
| Error states | `error-*` | `--slds-g-color-error-1` |
| Success states | `success-*` | `--slds-g-color-success-1` |

---

## Styling Hook Primer

### Naming Convention

```
--slds-g-[category]-[semantic]-[level]

Examples:
--slds-g-color-surface-1         (color, surface context, level 1)
--slds-g-spacing-4               (spacing, level 4 = 16px)
--slds-g-font-weight-7           (font, weight, level 7 = bold)
--slds-g-radius-border-2         (radius, border, level 2)
```

### Color Hooks (most common)

| Purpose | Hook Pattern | Levels |
|---------|-------------|--------|
| Page backgrounds | `surface-1/2/3` | 1=lightest, 3=darkest |
| Container backgrounds | `surface-container-1/2/3` | Cards, panels |
| Interactive elements | `accent-container-1/2/3` | Buttons, selected |
| Text/icons on surface | `on-surface-1/2/3` | Matching surface level |
| Borders | `border-1/2/3` | Lighter to darker |
| Errors | `error-1`, `error-container-1`, `on-error-1` | State + text |
| Success | `success-1`, `success-container-1`, `on-success-1` | State + text |

### Spacing Hooks (numbered, not named)

| Hook | Value | Pixels |
|------|-------|--------|
| `--slds-g-spacing-1` | 0.25rem | 4px |
| `--slds-g-spacing-2` | 0.5rem | 8px |
| `--slds-g-spacing-3` | 0.75rem | 12px |
| `--slds-g-spacing-4` | 1rem | 16px |
| `--slds-g-spacing-5` | 1.5rem | 24px |
| `--slds-g-spacing-6` | 2rem | 32px |

**Important:** Use numbered hooks only. Named hooks like `--slds-g-spacing-medium` do not exist.

### Typography Hooks

| Hook | Value | Usage |
|------|-------|-------|
| `--slds-g-font-weight-7` | 700 | Bold headings |
| `--slds-g-font-weight-5` | 500 | Medium emphasis |
| `--slds-g-font-weight-4` | 400 | Regular text |
| `--slds-g-font-family` | System | Default font stack |

---

## Utility Class Primer

### Layout (Grid)

```html
<div class="slds-grid slds-wrap slds-gutters">
  <div class="slds-col slds-size_1-of-1 slds-medium-size_1-of-2">
    Column content
  </div>
</div>
```

### Spacing

| Class Pattern | Description |
|--------------|-------------|
| `slds-p-around_medium` | Padding all sides |
| `slds-m-bottom_small` | Margin bottom |
| `slds-p-horizontal_large` | Padding left/right |
| `slds-m-vertical_x-small` | Margin top/bottom |

Sizes: `none`, `xxx-small`, `xx-small`, `x-small`, `small`, `medium`, `large`, `x-large`, `xx-large`

### Typography

```html
<h2 class="slds-text-heading_medium">Heading</h2>
<p class="slds-text-body_regular">Body text</p>
<span class="slds-text-color_weak">Secondary text</span>
```

### Visibility

```html
<div class="slds-hide">Hidden</div>
<div class="slds-show_medium">Visible on medium+ screens</div>
<div class="slds-assistive-text">Screen reader only</div>
```

---

## Standard Workflow

### For Any SLDS Task

```
1. UNDERSTAND REQUIREMENTS
   - What user task does this support?
   - What framework? (LWC vs non-LWC)
   - What states needed? (loading, empty, error, success)

2. SEARCH FOR EXISTING SOLUTIONS
   - Check Lightning Base Components first (LWC)
   - Check SLDS Blueprints
   - Check for similar patterns in codebase

3. SELECT COMPONENTS/PATTERNS
   - Follow component hierarchy (LBC → Blueprint → Custom)
   - Use decision trees for selection

4. APPLY STYLING
   - Styling hooks for themeable values
   - Utility classes for layout/spacing
   - Custom CSS only when necessary

5. IMPLEMENT ACCESSIBILITY
   - Labels for all inputs
   - Alternative text for icons
   - Keyboard navigation
   - Focus management

6. VALIDATE
   - Run SLDS linter
   - Check against checklists
   - Test all states
```

### Using MCP Tools (when available)

```
1. search_artifacts(query, filters)
   → Find blueprints, components, tokens

2. get_artifact(id, sections)
   → Get detailed info for specific item

3. validate_slds_output(content, checks)
   → Lint output for SLDS compliance
```

When MCP tools unavailable, use:
- Local corpus files (`corpus/guidance/`, `corpus/metadata/`)
- Reference files in this skill (`reference/*.md`)
- SLDS documentation links

---

## Corpus Access

### Finding Information

**Styling Hooks:**
- `corpus/guidance/styling-hooks/` - Usage guidance
- `corpus/metadata/styling-hooks/hooks-index.json` - All 469 hooks

**Utilities:**
- `corpus/guidance/utilities/` - Category guides
- `corpus/metadata/utilities/utilities-index.json` - All 1,147 classes

**Blueprints:**
- `corpus/guidance/blueprints/` - Component patterns
- `corpus/metadata/blueprints/` - 85 component YAML files

**Icons:**
- `corpus/metadata/icons/` - 434 icons across 5 sprite sets

### Quick References (in this skill)

When corpus unavailable, use these fallback files:
- [reference/hooks-quick-ref.md](reference/hooks-quick-ref.md) - Common hooks
- [reference/utilities-quick-ref.md](reference/utilities-quick-ref.md) - Common utilities
- [reference/decision-trees.md](reference/decision-trees.md) - Selection guidance
- [reference/guardrails.md](reference/guardrails.md) - Rules and anti-patterns

---

## Accessibility Baseline

### Required for All Components

- [ ] All form inputs have visible labels
- [ ] Icon-only buttons have `aria-label` or `alternative-text`
- [ ] Color is not the only way to convey information
- [ ] Interactive elements are keyboard accessible
- [ ] Focus indicators are visible
- [ ] Modals trap focus and return focus on close

### Color Contrast

| Content Type | Minimum Ratio | Hook Pairing |
|-------------|---------------|--------------|
| Text | 4.5:1 | `on-surface` with `surface` |
| Large text | 3:1 | `on-surface` with `surface` |
| UI elements | 3:1 | `border` with `surface` |

**Automatic compliance:** Use matching hook pairs (e.g., `surface-1` + `on-surface-1`)

---

## Validation

### SLDS Linter

```bash
# Run linter with auto-fix
npx @salesforce-ux/slds-linter@latest lint --fix ./path

# Check without fixing
npx @salesforce-ux/slds-linter@latest lint ./path
```

### Common Violations

| Rule | Problem | Solution |
|------|---------|----------|
| `class-override` | Overriding `.slds-*` | Use component-prefixed class |
| `lwc-token-to-slds-hook` | Using `--lwc-*` tokens | Replace with `--slds-g-*` |
| `no-hardcoded-values` | Hardcoded color/spacing | Use styling hooks |

---

## Resources

### External Documentation

- **Lightning Components**: https://developer.salesforce.com/docs/component-library
- **SLDS Website**: https://www.lightningdesignsystem.com/
- **Styling Hooks**: https://www.lightningdesignsystem.com/2e1ef8501/p/591960-global-styling-hooks
- **SLDS Linter**: https://developer.salesforce.com/docs/platform/slds-linter/guide

### Related Skills

| Skill | Use For |
|-------|---------|
| `slds-authoring` | Building new components |
| `slds-uplift` | Migrating SLDS 1→2 |
| `slds-design` | Visual design principles |
| `slds-design-planning` | Mockup analysis |
| `slds-brand-extraction` | Token extraction |
| `slds-implementation-readiness` | Pre-implementation audit |
