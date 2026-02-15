# Hardcoded Value Violations (`slds/no-hardcoded-values`)

Replace hardcoded CSS values with SLDS styling hooks.

## The Problem

Hardcoded values break theming, dark mode, and design system consistency.

```css
/* WRONG - Hardcoded color */
background-color: #ffffff;
color: #333333;
```

## The Solution

Use SLDS styling hooks with the original value as fallback.

```css
/* CORRECT - Styling hook with fallback */
background-color: var(--slds-g-color-surface-1, #ffffff);
color: var(--slds-g-color-on-surface-2, #333333);
```

---

## Core Principle

**Only replace values that have documented SLDS hooks.**

If no hook exists → Leave the value unchanged.

```css
/* No hook for custom animation timing - leave unchanged */
animation-duration: 0.3s;

/* Hook exists for color - replace */
background-color: var(--slds-g-color-surface-1, #ffffff);
```

---

## Replacement Pattern

```css
property: var(--slds-g-[hook-name], original-value);
```

**Examples**:
```css
/* Background colors */
background-color: var(--slds-g-color-surface-1, #ffffff);
background-color: var(--slds-g-color-surface-container-1, #f3f3f3);

/* Text colors */
color: var(--slds-g-color-on-surface-2, #333333);
color: var(--slds-g-color-on-surface-3, #181818);

/* Spacing */
padding: var(--slds-g-spacing-4, 1rem);
margin: var(--slds-g-spacing-2, 0.5rem);
```

---

## Finding the Right Hook

Use the `explore_slds_styling` MCP tool to find hooks:

```
# Find color hooks
explore_slds_styling({ search: 'surface' })
explore_slds_styling({ prefix: '--slds-g-color-' })

# Find spacing hooks
explore_slds_styling({ search: 'spacing' })
explore_slds_styling({ prefix: '--slds-g-spacing-' })

# Find typography hooks
explore_slds_styling({ search: 'font' })
```

**For detailed hook selection guidance**, see [hooks-decision-guide.md](../hooks-decision-guide.md), which covers:
- Context-first methodology (inspect HTML before choosing)
- Surface vs container decision logic
- Background-foreground pairing rules
- Common anti-patterns to avoid

---

## Color Hooks Quick Reference

### Background Colors

| Use Case | Hook |
|----------|------|
| Page background | `--slds-g-color-surface-1` |
| Secondary background | `--slds-g-color-surface-2` |
| Card/container background | `--slds-g-color-surface-container-1` |
| Elevated container | `--slds-g-color-surface-container-2` |

### Text Colors

| Use Case | Hook |
|----------|------|
| De-emphasized text, captions | `--slds-g-color-on-surface-1` |
| Body text, labels | `--slds-g-color-on-surface-2` |
| Headings, high-emphasis | `--slds-g-color-on-surface-3` |

### Accent Colors

| Use Case | Hook |
|----------|------|
| Links, interactive text | `--slds-g-color-accent-2` |
| Link hover state | `--slds-g-color-accent-3` |
| Brand button background | `--slds-g-color-accent-container-2` |

### Border Colors

| Use Case | Hook |
|----------|------|
| Default borders | `--slds-g-color-border-1` |
| Emphasized borders | `--slds-g-color-border-2` |

---

## Context-Based Color Selection

### Surface vs Container

**Surface** = Page-level backgrounds
```css
.page-wrapper { background: var(--slds-g-color-surface-1, #ffffff); }
.modal-backdrop { background: var(--slds-g-color-surface-2, #f3f3f3); }
```

**Container** = Elements that sit on surfaces
```css
.card { background: var(--slds-g-color-surface-container-1, #ffffff); }
.tile { background: var(--slds-g-color-surface-container-2, #f3f3f3); }
```

### Text Emphasis Levels

```css
/* Low emphasis - captions, secondary */
.caption { color: var(--slds-g-color-on-surface-1, #706e6b); }

/* Medium emphasis - body text */
.body-text { color: var(--slds-g-color-on-surface-2, #444444); }

/* High emphasis - headings */
.heading { color: var(--slds-g-color-on-surface-3, #181818); }
```

---

## Common Patterns

### Pattern 1: White Background

```css
/* Before */
background-color: #ffffff;
background-color: white;
background-color: #fff;

/* After */
background-color: var(--slds-g-color-surface-1, #ffffff);
```

### Pattern 2: Gray Background

```css
/* Before */
background-color: #f3f3f3;
background-color: #f4f6f9;

/* After - for page sections */
background-color: var(--slds-g-color-surface-2, #f3f3f3);

/* After - for cards/containers */
background-color: var(--slds-g-color-surface-container-2, #f3f3f3);
```

### Pattern 3: Dark Text

```css
/* Before */
color: #333333;
color: #181818;
color: black;

/* After */
color: var(--slds-g-color-on-surface-3, #181818);
```

### Pattern 4: Medium Text

```css
/* Before */
color: #444444;
color: #666666;

/* After */
color: var(--slds-g-color-on-surface-2, #444444);
```

### Pattern 5: Light Text

```css
/* Before */
color: #706e6b;
color: #999999;

/* After */
color: var(--slds-g-color-on-surface-1, #706e6b);
```

### Pattern 6: Link Colors

```css
/* Before */
color: #0176d3;  /* blue link */

/* After */
color: var(--slds-g-color-accent-2, #0176d3);
```

```css
/* Before - hover state */
color: #014486;  /* darker blue */

/* After */
color: var(--slds-g-color-accent-3, #014486);
```

---

## What NOT to Replace

Leave these unchanged (no SLDS hooks available):

```css
/* Animation/transition values */
transition: all 0.3s ease;
animation-duration: 200ms;

/* Custom dimensions (unless spacing applies) */
width: 250px;
max-width: 100%;

/* Z-index values */
z-index: 1000;

/* Custom gradients */
background: linear-gradient(...);

/* Opacity values */
opacity: 0.5;
```

---

## Validation Checklist

- [ ] Only replaced values with documented SLDS hooks
- [ ] All hooks include fallback with original value
- [ ] Context-appropriate hooks used (surface vs container)
- [ ] Text colors match emphasis level (1=low, 2=medium, 3=high)
- [ ] Unchanged values left exactly as-is
- [ ] Used `explore_slds_styling` to verify hook names

---

## Common Mistakes

### Mistake 1: Inventing hooks

```css
/* WRONG - Made-up hook name */
background: var(--slds-g-color-custom-blue, #0176d3);

/* CORRECT - Use documented hook */
background: var(--slds-g-color-accent-container-2, #0176d3);
```

### Mistake 2: Missing fallback

```css
/* WRONG - No fallback */
color: var(--slds-g-color-on-surface-2);

/* CORRECT - Include fallback */
color: var(--slds-g-color-on-surface-2, #444444);
```

### Mistake 3: Replacing values without hooks

```css
/* WRONG - No hook for box-shadow opacity */
box-shadow: var(--slds-g-shadow-1, 0 2px 4px rgba(0,0,0,0.1));

/* CORRECT - Leave unchanged or use shadow hook if available */
box-shadow: 0 2px 4px rgba(0,0,0,0.1);
```

### Mistake 4: Wrong context

```css
/* For a card element */

/* WRONG - Using surface for container */
.card { background: var(--slds-g-color-surface-1, #ffffff); }

/* CORRECT - Using container for container */
.card { background: var(--slds-g-color-surface-container-1, #ffffff); }
```
