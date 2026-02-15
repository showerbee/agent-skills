# LWC Token Violations (`slds/lwc-token-to-slds-hook`)

Replace deprecated `--lwc-*` tokens with SLDS 2 styling hooks.

## The Problem

Legacy LWC tokens are deprecated. They must be replaced with SLDS 2 styling hooks for theming and dark mode support.

```css
/* WRONG - Deprecated LWC token */
background: var(--lwc-colorBackground);
```

## The Solution

Use the hook suggested by the linter, with the original token as fallback.

```css
/* CORRECT - SLDS 2 hook with fallback */
background: var(--slds-g-color-surface-1, var(--lwc-colorBackground));
```

---

## Two-Step Process

### Step 1: Read Linter Suggestions

The linter provides numbered options:

```
18:21 error The '--lwc-colorBackground' token is deprecated. Replace with:
  1. --slds-g-color-surface-2
  2. --slds-g-color-surface-container-2
```

**Rule**: Only use hooks from this numbered list. Never invent hooks.

### Step 2: Choose Based on Context

If linter gives ONE option → Use it directly.

If linter gives MULTIPLE options → Use context to choose:

| Context | Choose | Examples |
|---------|--------|----------|
| **Surface** | Option 1 (surface) | Page backgrounds, modals, popovers, panels |
| **Container** | Option 2 (container) | Cards, tiles, list items, nested elements |

**For detailed context determination**, see [hooks-decision-guide.md](../hooks-decision-guide.md), which provides:
- Context-first methodology (HTML/ARIA inspection order)
- Surface vs container detailed decision trees
- HTML nesting depth → hook level mapping
- Edge cases and examples

---

## Context Decision Guide

### Choose SURFACE When:

**Overlay components** (highest priority):
- `.slds-modal__*` (any modal part)
- `.slds-popover__*` (any popover part)
- `.slds-dialog__*` (any dialog part)

**Primary/root elements**:
- `.main-*`, `*-body`, `*-page`, `*-root`, `*-wrapper`
- `.THIS` (component root)

**Examples**:
```css
/* Modal header → Surface */
.slds-modal__header { background: var(--slds-g-color-surface-2, ...); }

/* Component root → Surface */
.THIS { background: var(--slds-g-color-surface-2, ...); }

/* Main body → Surface */
.main-body { background: var(--slds-g-color-surface-1, ...); }
```

### Choose CONTAINER When:

**Card components**:
- `*-card-*`, `.card-*`, `.card`

**Tile components**:
- `*-tile-*`, `.tile-*`, `.tile`

**Item/row components**:
- `*-item`, `*-row`, `.list-item`, `.table-row`

**Examples**:
```css
/* Card header → Container */
.product-card-header { background: var(--slds-g-color-surface-container-2, ...); }

/* List item → Container */
.list-item { background: var(--slds-g-color-surface-container-1, ...); }

/* Tile body → Container */
.info-tile-body { background: var(--slds-g-color-surface-container-2, ...); }
```

---

## Replacement Pattern

Always include the original token as fallback:

```css
property: var(--slds-g-[hook], var(--lwc-[originalToken]));
```

**Examples**:
```css
/* Before */
background: var(--lwc-colorBackground);

/* After */
background: var(--slds-g-color-surface-1, var(--lwc-colorBackground));
```

```css
/* Before */
color: var(--lwc-colorTextDefault);

/* After */
color: var(--slds-g-color-on-surface-2, var(--lwc-colorTextDefault));
```

---

## Common Token Mappings

| LWC Token | Typical SLDS 2 Replacement |
|-----------|---------------------------|
| `--lwc-colorBackground` | `--slds-g-color-surface-*` or `--slds-g-color-surface-container-*` |
| `--lwc-colorBackgroundAlt` | `--slds-g-color-surface-*` or `--slds-g-color-surface-container-*` |
| `--lwc-colorTextDefault` | `--slds-g-color-on-surface-2` |
| `--lwc-colorTextLabel` | `--slds-g-color-on-surface-1` |
| `--lwc-colorBorder` | `--slds-g-color-border-1` |
| `--lwc-spacingMedium` | `--slds-g-spacing-4` |

**Note**: Always verify with linter output. These are typical mappings, not guaranteed.

---

## Examples

### Example 1: Component Root

```
Linter says:
  1. --slds-g-color-surface-2
  2. --slds-g-color-surface-container-2
```

```css
/* Before */
.THIS { background-color: var(--lwc-colorBackground); }

/* After - .THIS is root, choose surface */
.THIS { background-color: var(--slds-g-color-surface-2, var(--lwc-colorBackground)); }
```

### Example 2: Card Header

```
Linter says:
  1. --slds-g-color-surface-2
  2. --slds-g-color-surface-container-2
```

```css
/* Before */
.product-card-header { background: var(--lwc-colorBackground); }

/* After - Card is container, choose container */
.product-card-header { background: var(--slds-g-color-surface-container-2, var(--lwc-colorBackground)); }
```

### Example 3: Modal Content

```
Linter says:
  1. --slds-g-color-surface-2
  2. --slds-g-color-surface-container-2
```

```css
/* Before */
.slds-modal__content { background: var(--lwc-colorBackground); }

/* After - Modal parts are surfaces, choose surface */
.slds-modal__content { background: var(--slds-g-color-surface-2, var(--lwc-colorBackground)); }
```

### Example 4: Single Option

```
Linter says:
  1. --slds-g-color-on-surface-2
```

```css
/* Before */
.label-text { color: var(--lwc-colorTextDefault); }

/* After - Only one option, use it */
.label-text { color: var(--slds-g-color-on-surface-2, var(--lwc-colorTextDefault)); }
```

---

## Validation Checklist

- [ ] All `var(--lwc-*)` tokens have SLDS 2 replacements
- [ ] Replacements match linter suggestions (not invented)
- [ ] Original token included as fallback
- [ ] Context-appropriate choice (surface vs container)
- [ ] Format: `var(--slds-g-[hook], var(--lwc-[token]))`

---

## Common Mistakes

### Mistake 1: Using hook not in linter list

```css
/* Linter suggested: 1. surface-2, 2. surface-container-2 */

/* WRONG - surface-1 not in list */
background: var(--slds-g-color-surface-1, ...);

/* CORRECT - Use option from list */
background: var(--slds-g-color-surface-2, ...);
```

### Mistake 2: Missing fallback

```css
/* WRONG - No fallback */
background: var(--slds-g-color-surface-1);

/* CORRECT - Include fallback */
background: var(--slds-g-color-surface-1, var(--lwc-colorBackground));
```

### Mistake 3: Wrong context choice

```css
/* For a card header - cards are containers */

/* WRONG - Using surface for container */
.card-header { background: var(--slds-g-color-surface-2, ...); }

/* CORRECT - Using container for container */
.card-header { background: var(--slds-g-color-surface-container-2, ...); }
```
