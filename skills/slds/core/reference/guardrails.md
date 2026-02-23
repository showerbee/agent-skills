# SLDS Guardrails

Critical rules that must never be violated when working with SLDS. These rules apply to all SLDS skills.

---

## Cardinal Rules

### 1. Never Invent SLDS Tokens or Classes

**Rule:** Only use tokens and classes documented in SLDS. Do not create or guess names.

```css
/* VIOLATION: Invented token names */
background: var(--slds-g-color-custom-blue);
background: var(--slds-g-color-surface-4);  /* Only 1-3 exist */
padding: var(--slds-g-spacing-medium);      /* Use numbers, not names */
font-weight: var(--slds-g-font-weight-bold); /* Use numbers, not names */

/* CORRECT: Documented tokens only */
background: var(--slds-g-color-accent-1, #0176d3);
background: var(--slds-g-color-surface-1, #ffffff);
padding: var(--slds-g-spacing-4, 1rem);
font-weight: var(--slds-g-font-weight-7, 700);
```

**Why:** Invented tokens fail silently. The component renders with fallback or default values, creating inconsistent theming.

---

### 2. Never Override .slds-* Classes Directly

**Rule:** Do not write CSS rules targeting `.slds-*` selectors.

```css
/* VIOLATION: Direct override */
.slds-button {
  background: pink;
}

.slds-card__header {
  padding: 0;
}

/* CORRECT: Component-specific class */
.myComponent-button {
  background: var(--slds-g-color-accent-1);
}

.myComponent-cardHeader {
  padding: var(--slds-g-spacing-2);
}
```

```html
<!-- Add component class alongside SLDS class -->
<button class="slds-button myComponent-button">Click</button>
<div class="slds-card__header myComponent-cardHeader">Header</div>
```

**Why:** SLDS class overrides break when SLDS updates. They also make code harder to maintain and debug.

---

### 3. Always Include Fallback Values

**Rule:** Every `var()` call must include a fallback value.

```css
/* VIOLATION: No fallback */
background: var(--slds-g-color-surface-1);
padding: var(--slds-g-spacing-4);

/* CORRECT: With fallback */
background: var(--slds-g-color-surface-1, #ffffff);
padding: var(--slds-g-spacing-4, 1rem);
```

**Why:** Without fallbacks, components break in environments where hooks aren't defined (older orgs, non-Salesforce contexts).

---

### 4. Never Hardcode Themeable Values

**Rule:** Colors, spacing, typography, shadows, and border-radius must use hooks.

```css
/* VIOLATION: Hardcoded values */
.my-element {
  color: #181818;
  background: #ffffff;
  padding: 16px;
  margin: 8px 16px;
  font-weight: 700;
  border-radius: 4px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
}

/* CORRECT: Hook-based values */
.my-element {
  color: var(--slds-g-color-on-surface-1, #181818);
  background: var(--slds-g-color-surface-1, #ffffff);
  padding: var(--slds-g-spacing-4, 1rem);
  margin: var(--slds-g-spacing-2, 0.5rem) var(--slds-g-spacing-4, 1rem);
  font-weight: var(--slds-g-font-weight-7, 700);
  border-radius: var(--slds-g-radius-border-2, 0.25rem);
  box-shadow: var(--slds-g-shadow-1, 0 2px 4px rgba(0,0,0,0.1));
}
```

**Why:** Hardcoded values don't adapt to themes, dark mode, or brand customizations.

---

### 5. Never Reassign Hook Values

**Rule:** Reference hooks with `var()`, never reassign them.

```css
/* VIOLATION: Reassigning SLDS hooks */
:root {
  --slds-g-color-accent-1: #ff0000;
  --slds-g-spacing-4: 20px;
}

/* CORRECT: Create custom hooks that reference SLDS */
:root {
  --my-app-primary: var(--slds-g-color-accent-1);
  --my-app-standard-padding: var(--slds-g-spacing-4);
}

.my-element {
  color: var(--my-app-primary);
  padding: var(--my-app-standard-padding);
}
```

**Why:** Salesforce controls hook values and may change them. Reassigning breaks the design system.

---

### 6. Never Use Private/Internal Hooks

**Rule:** Only use `--slds-g-*` (global) hooks. Never use `--slds-s-*` (shared) or `--_slds-*` (internal).

```css
/* VIOLATION: Private hooks */
background: var(--slds-s-button-background);
color: var(--_slds-internal-text-color);

/* CORRECT: Public global hooks */
background: var(--slds-g-color-accent-container-1, #0176d3);
color: var(--slds-g-color-on-accent-1, #ffffff);
```

**Why:** Private hooks are internal implementation details that may change or be removed.

---

## Styling Rules

### Use Numbered, Not Named Spacing

```css
/* WRONG - Named hooks don't exist */
padding: var(--slds-g-spacing-small);
margin: var(--slds-g-spacing-medium);
gap: var(--slds-g-spacing-large);

/* RIGHT - Use numbers */
padding: var(--slds-g-spacing-3, 0.75rem);   /* 12px */
margin: var(--slds-g-spacing-4, 1rem);       /* 16px */
gap: var(--slds-g-spacing-5, 1.5rem);        /* 24px */
```

### Use Numbered, Not Named Font Weights

```css
/* WRONG - Named hooks don't exist */
font-weight: var(--slds-g-font-weight-bold);
font-weight: var(--slds-g-font-weight-regular);

/* RIGHT - Use numbers */
font-weight: var(--slds-g-font-weight-7, 700);  /* Bold */
font-weight: var(--slds-g-font-weight-4, 400);  /* Regular */
```

### Pair Background and Foreground Correctly

```css
/* WRONG - Mismatched families */
.element {
  background: var(--slds-g-color-surface-1);
  color: var(--slds-g-color-on-accent-1);  /* Wrong pairing */
}

/* RIGHT - Matching families */
.element {
  background: var(--slds-g-color-surface-1);
  color: var(--slds-g-color-on-surface-1);  /* Correct pairing */
}

/* RIGHT - Accent pairing */
.button {
  background: var(--slds-g-color-accent-container-1);
  color: var(--slds-g-color-on-accent-1);  /* Correct pairing */
}
```

---

## Accessibility Rules

### Every Input Needs a Label

```html
<!-- WRONG - No label -->
<input type="text" placeholder="Email">

<!-- RIGHT - Visible label -->
<label for="email">Email Address</label>
<input type="text" id="email">

<!-- RIGHT - LWC with built-in label -->
<lightning-input label="Email Address" type="email"></lightning-input>
```

### Every Icon Button Needs Alternative Text

```html
<!-- WRONG - No alt text -->
<lightning-button-icon icon-name="utility:close"></lightning-button-icon>
<button class="slds-button slds-button_icon">
  <svg>...</svg>
</button>

<!-- RIGHT - With alt text -->
<lightning-button-icon
  icon-name="utility:close"
  alternative-text="Close dialog">
</lightning-button-icon>

<button class="slds-button slds-button_icon" aria-label="Close dialog">
  <svg aria-hidden="true">...</svg>
</button>
```

### Decorative Icons Must Be Hidden

```html
<!-- WRONG - Decorative icon exposed -->
<lightning-icon icon-name="utility:success"></lightning-icon>
<span>Success!</span>

<!-- RIGHT - Decorative icon hidden -->
<lightning-icon icon-name="utility:success" alternative-text=""></lightning-icon>
<span>Success!</span>
```

### Color Alone Cannot Convey Meaning

```html
<!-- WRONG - Color is only indicator -->
<span style="color: red;">Error</span>

<!-- RIGHT - Icon + text + color -->
<span class="slds-text-color_error">
  <lightning-icon icon-name="utility:error" size="x-small"></lightning-icon>
  Error: Please fix this field
</span>
```

---

## Code Organization Rules

### Custom Classes Use Prefixes

```css
/* WRONG - Generic names may conflict */
.button { }
.header { }
.container { }

/* RIGHT - Prefixed names */
.myComponent-button { }
.myComponent-header { }
.myComponent-container { }
```

### Keep Component CSS Scoped

```css
/* WRONG - Global effects */
button { background: blue; }
.header { padding: 0; }

/* RIGHT - Scoped to component */
.myComponent button { }
.myComponent-header { }
```

---

## Anti-Pattern Detection

When reviewing code, flag these violations:

| Pattern | Rule Violated | Fix |
|---------|--------------|-----|
| `.slds-button { ... }` | No direct override | Create prefixed class |
| `color: #181818` | No hardcoded values | Use `on-surface-*` hook |
| `var(--slds-g-spacing-medium)` | No named spacing | Use numbered hook |
| `var(--slds-g-color-surface-1)` without fallback | Missing fallback | Add fallback value |
| `--slds-g-color-accent-1: red` | No reassignment | Create custom hook |
| `<input>` without label | Missing label | Add `<label>` |
| Icon button without aria-label | Missing alt text | Add alternative-text |

---

## Validation Checklist

Before finalizing any SLDS code:

- [ ] No invented token/class names
- [ ] No direct `.slds-*` overrides
- [ ] All `var()` calls have fallbacks
- [ ] No hardcoded colors/spacing/typography
- [ ] No hook reassignments
- [ ] No private hooks used
- [ ] All inputs have labels
- [ ] All icon buttons have alt text
- [ ] Custom classes use prefixes
- [ ] Background/foreground hooks are paired correctly
