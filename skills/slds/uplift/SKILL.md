---
name: slds-uplift
description: Migrate Lightning Web Components from SLDS 1 to SLDS 2 by running the SLDS linter and fixing violations. Use when upgrading components to SLDS 2, fixing linter violations, replacing deprecated --lwc-* tokens, removing direct .slds-* class overrides, or replacing hardcoded CSS values with styling hooks. Also triggers on "SLDS 2 migration", "token deprecation", "class override violations", "modernize legacy SLDS", or "--lwc- tokens".
compatibility: Salesforce Lightning / LWC projects. Requires Node.js and terminal access to run the SLDS linter CLI. For hook lookup corpus data, install the slds-core skill alongside this one.
metadata:
  version: 1.0.0
  author: SLDS Agent Kit
---

# Uplifting SLDS Components

Migrate Lightning Web Components from SLDS 1 to SLDS 2 using the SLDS linter and structured fix guidance.

## Prerequisites

- Node.js installed
- Access to component CSS and HTML files
- Terminal access to run the linter

---

## Quick Start Workflow

```
1. Run linter with auto-fix
2. Review remaining violations
3. Fix each violation using rule guides
4. Validate fixes
```

### Step 1: Run the SLDS Linter

Execute this command in the component directory:

```bash
npx @salesforce-ux/slds-linter@latest lint --fix .
```

The linter will auto-fix what it can, then report remaining violations that need manual attention.

**What `--fix` auto-fixes:**
- Simple `--lwc-*` token replacements where the mapping is unambiguous (1:1 token → hook)
- Some hardcoded value replacements when the hook is a clear match

**What always requires manual fixes:**
- Class overrides (`slds/class-override`) — requires both CSS and HTML changes
- `--lwc-*` tokens where the linter suggests multiple hook options — you must choose based on semantic context
- Hardcoded values where no hook exists — leave unchanged, do not invent hook names
- False positives — values that are legitimately hardcoded (e.g., `z-index: 9999`, `opacity: 0`)

**Typical auto-fix rate:** ~30–50% of violations. Expect meaningful manual work for most components.

### Step 2: Review Linter Output

The linter reports violations in this format:

```
componentName.css
  15:3  error  slds/class-override       Direct override of SLDS class .slds-button
  23:5  error  slds/lwc-token-to-slds-hook  The '--lwc-colorBackground' token is deprecated
  30:8  error  slds/no-hardcoded-values  Hardcoded color value #ffffff should use styling hook
```

### Step 3: Fix Violations by Type

For each violation, reference the appropriate rule guide:

| Linter Rule | Guide | Description |
|-------------|-------|-------------|
| `slds/class-override` | [rules/class-overrides.md](rules/class-overrides.md) | Fix direct overrides of `.slds-*` classes |
| `slds/lwc-token-to-slds-hook` | [rules/lwc-tokens.md](rules/lwc-tokens.md) | Replace deprecated `--lwc-*` tokens |
| `slds/no-hardcoded-values` | [rules/hardcoded-values.md](rules/hardcoded-values.md) | Replace hardcoded values with hooks |

### Step 4: Validate Fixes

After applying fixes, run the linter again to verify:

```bash
npx @salesforce-ux/slds-linter@latest lint .
```

---

## Violation Type Quick Reference

### Class Override Violations (`slds/class-override`)

**Problem**: CSS directly targets `.slds-*` classes

```css
/* WRONG - Overriding SLDS class */
.slds-button { background: pink; }
```

**Solution**: Create component-specific class, add to HTML alongside SLDS class

```css
/* CORRECT - Component-specific class */
.myComponent-button { background: pink; }
```

```html
<!-- Add both classes -->
<button class="slds-button myComponent-button">Click</button>
```

**Key Rules**:
- Never remove original SLDS classes from HTML
- Add component-prefixed class alongside SLDS class
- Update CSS selector to target component class
- Use camelCase component name as prefix

See [rules/class-overrides.md](rules/class-overrides.md) for complete guidance.

---

### LWC Token Violations (`slds/lwc-token-to-slds-hook`)

**Problem**: Using deprecated `--lwc-*` tokens

```css
/* WRONG - Deprecated LWC token */
background: var(--lwc-colorBackground);
```

**Solution**: Use linter suggestion, add fallback with original token

```css
/* CORRECT - SLDS 2 hook with fallback */
background: var(--slds-g-color-surface-1, var(--lwc-colorBackground));
```

**Key Rules**:
- Always use hooks from linter's numbered suggestions
- Include original token as fallback for compatibility
- Use context (surface vs container) to choose between options

See [rules/lwc-tokens.md](rules/lwc-tokens.md) for complete guidance.

---

### Hardcoded Value Violations (`slds/no-hardcoded-values`)

**Problem**: Hardcoded color, spacing, or typography values

```css
/* WRONG - Hardcoded value */
background-color: #ffffff;
```

**Solution**: Use appropriate styling hook with fallback

```css
/* CORRECT - Styling hook with fallback */
background-color: var(--slds-g-color-surface-1, #ffffff);
```

**Key Rules**:
- Only replace values that have documented SLDS hooks
- Use `explore_slds_styling` MCP tool to find appropriate hooks
- Always preserve original value as fallback
- Leave unchanged if no hook exists

See [rules/hardcoded-values.md](rules/hardcoded-values.md) for complete guidance.

---

## Choosing the Right Hook

When the linter suggests multiple hook options or you need to replace hardcoded values, use the **[Hooks Decision Guide](hooks-decision-guide.md)** for comprehensive guidance on:

- **Context-first methodology** - How to inspect HTML/ARIA before choosing hooks
- **Hook selection priority** - Which hook family to try first
- **Surface vs Container** - Detailed decision logic for background hooks
- **Background-foreground pairing** - Which foreground hooks go with which backgrounds
- **Common anti-patterns** - What agents commonly get wrong

**Quick tips:**
- Always inspect HTML context before choosing a hook
- Choose by semantic meaning, not color appearance
- Use surface hooks for stacking contexts (pages, modals, overlays)
- Use container hooks for elements within a surface (cards, tiles, panels)
- Pair background and foreground hooks from the same family

See [hooks-decision-guide.md](hooks-decision-guide.md) for detailed decision trees and examples.

## Using MCP Tools

When fixing violations, MCP tools can help look up the correct hooks:

### Finding Styling Hooks (MCP)

```
search_artifacts({ query: 'surface color hooks', type: 'styling-hook' })
→ Returns surface-related hooks

search_artifacts({ query: 'spacing', type: 'styling-hook' })
→ Returns all spacing hooks
```

### Getting Detailed Hook Info (MCP)

```
get_artifact({ id: '--slds-g-color-surface-1' })
→ Returns hook definition, usage context, fallback value
```

### Without MCP

When MCP tools are unavailable, use the corpus bundled in `slds-core`:

```
Read: ../core/corpus/guidance/styling-hooks/color/index.md   ← color hook guidance
Read: ../core/corpus/metadata/styling-hooks/hooks-index.json  ← all 469 hooks
Grep: pattern="surface" path="../core/corpus/metadata/styling-hooks/hooks-index.json"
```

See `../core/reference/hooks-quick-ref.md` for a quick offline lookup.

---

## Common Patterns

### Pattern: Button Customization

**Before**:
```css
.slds-button { border-radius: 8px; }
```

**After**:
```css
.myComponent-button { border-radius: 8px; }
```
```html
<button class="slds-button myComponent-button">Click</button>
```

### Pattern: Card Background

**Before**:
```css
.slds-card { background: var(--lwc-colorBackgroundAlt); }
```

**After**:
```css
.myComponent-card { 
  background: var(--slds-g-color-surface-container-1, var(--lwc-colorBackgroundAlt)); 
}
```
```html
<div class="slds-card myComponent-card">...</div>
```

### Pattern: Text Color

**Before**:
```css
.header-text { color: #333333; }
```

**After**:
```css
.header-text { 
  color: var(--slds-g-color-on-surface-2, #333333); 
}
```

---

## Validation Checklist

Before completing uplift, verify:

### CSS Validation
- [ ] No `.slds-*` classes in CSS selectors
- [ ] No `var(--lwc-*)` tokens without SLDS 2 replacement
- [ ] No hardcoded colors where hooks exist
- [ ] All hooks include fallback values

### HTML Validation
- [ ] Original SLDS classes preserved
- [ ] Component-specific classes added alongside
- [ ] One-to-one mapping (each SLDS class → one component class)

### Linter Validation
- [ ] `npx @salesforce-ux/slds-linter@latest lint .` passes
- [ ] No remaining violations for fixed files

### Visual Verification
- [ ] Component renders correctly in light mode
- [ ] Component renders correctly in dark mode (if supported)
- [ ] Interactive states work (hover, focus, active, disabled)
- [ ] Styling matches original appearance
- [ ] No visual regressions from before uplift

---

## Troubleshooting

### Linter suggests multiple options

When linter gives multiple hook options like:
```
1. --slds-g-color-surface-2
2. --slds-g-color-surface-container-2
```

**Choose based on context**:
- **Surface** (option 1): Page backgrounds, modals, popovers, panels
- **Container** (option 2): Cards, tiles, list items, nested elements

See [rules/lwc-tokens.md](rules/lwc-tokens.md) for detailed decision logic.

### No hook exists for a value

If no SLDS hook exists for a hardcoded value:
- Leave the value unchanged
- Do not invent hook names
- Only use hooks documented in SLDS

### Component name format

Use exact component name in camelCase:
- ✅ `sampleComponent-button`
- ❌ `sample-component-button` (wrong format)
- ❌ `SampleComponent-button` (wrong case)

---

## Additional Resources

- **[Hooks Decision Guide](hooks-decision-guide.md)** - Comprehensive guide for choosing the right styling hooks
- [Detailed Workflow](workflow.md) - Step-by-step process
- [Examples by Violation Type](examples.md) - Before/after examples
- [SLDS Linter Documentation](https://developer.salesforce.com/docs/platform/slds-linter/guide)
- [SLDS 2 Transition Guide](https://www.lightningdesignsystem.com/2e1ef8501/p/8184ad-transition-to-slds-2)
