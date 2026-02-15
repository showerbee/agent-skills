# SLDS Styling Hooks Decision Guide

This guide helps you choose the correct SLDS styling hooks when uplifting components to SLDS 2. Use this when the linter suggests multiple hook options or when replacing hardcoded values.

---

## Critical: Context-First Methodology

**BEFORE choosing any hook, you MUST inspect the element's context in this order:**

1. **HTML/template** — Search for the CSS class in the HTML. Check:
   - Parent containers and nesting depth
   - ARIA attributes (`aria-invalid`, `role`, etc.)
   - Interactive role (button, link, form element)
   - Semantic HTML tags

2. **JavaScript** — If not found in HTML, search JS/TS files for:
   - Dynamic class insertion (`classList.add`, `classList.toggle`)
   - Template literals with class names
   - Conditional class bindings

**CSS alone is NEVER enough** — you cannot determine the correct hook from CSS class names alone. Always determine context from HTML or JS before choosing a hook.

---

## Hook Selection Priority

Always try hooks in this order:

```
┌──────────────────────────────────────────────────────────────┐
│ Priority 1: SEMANTIC HOOKS (try first, ~90% of decisions)   │
│ Patterns: surface-*, accent-*, feedback-*                   │
│ ✓ Accessibility built-in  ✓ Theme-aware  ✓ Dark mode ready │
└──────────────────────────────────────────────────────────────┘
                              ↓
┌──────────────────────────────────────────────────────────────┐
│ Priority 2: SYSTEM HOOKS (edge cases only)                  │
│ Patterns: *-base-*                                          │
│ ⚠ Only when no semantic hook fits  ⚠ Manual a11y required  │
└──────────────────────────────────────────────────────────────┘
                              ↓
┌──────────────────────────────────────────────────────────────┐
│ Priority 3: PALETTE HOOKS (data viz & decorative only)      │
│ Patterns: palette-*                                         │
│ ⚠ Manual accessibility  ⚠ Non-semantic color only          │
└──────────────────────────────────────────────────────────────┘
```

---

## Quick Decision Flow

Use this flowchart to quickly determine which hook family to use:

1. **Is this a neutral background?** → Surface hooks
2. **Is this brand/interactive?** → Accent hooks
3. **Is this communicating a STATE?** → Feedback hooks
4. **Edge case with no semantic fit?** → System hooks
5. **Non-semantic color (data viz, decorative)?** → Palette hooks

---

## ⚠️ Critical Warning: Color ≠ Semantic Meaning

**Do NOT choose hooks based on color appearance.** Choose based on semantic purpose.

| Scenario | Wrong Choice | Right Choice | Why |
|----------|--------------|--------------|-----|
| Red text but no error class | `--slds-g-color-error-1` | `--slds-g-color-palette-red-50` | Color for emphasis, not error state |
| Blue that's not clickable | `--slds-g-color-accent-2` | `--slds-g-color-palette-cloud-blue-50` | Decorative blue, not interactive |
| Green in data chart | `--slds-g-color-success-1` | `--slds-g-color-palette-green-50` | Data point, not success state |
| Orange highlight span | `--slds-g-color-warning-1` | `--slds-g-color-palette-orange-90` | Visual emphasis, not warning |

**Key Point**: The linter suggests hooks by color similarity. You must choose by semantic meaning.

---

## Surface Family Decision Guide

### Core Question

**Does this element create a visually isolated context, or does it exist within an existing context?**

You MUST inspect the HTML/template to answer this question.

### Quick Decision Tree

1. **Is this a page-level background or app canvas?** → `--slds-g-color-surface-*`
2. **Does this element overlay/elevate above the page (modal, popover, dropdown)?** → `--slds-g-color-surface-*`
3. **Does this element sit within the normal content flow on an existing background?** → `--slds-g-color-surface-container-*`

### Hook Types

| Hook Type | Pattern | Purpose | Use For |
|-----------|---------|---------|---------|
| **Surface** | `--slds-g-color-surface-1`, `-2`, `-3` | New stacking contexts | Pages, modals, popovers, overlays |
| **Container** | `--slds-g-color-surface-container-1`, `-2`, `-3` | Content boxes on surfaces | Cards, buttons, panels on existing surfaces |
| **On Surface** | `--slds-g-color-on-surface-1`, `-2`, `-3` | Foreground content | Text, icons, labels on any surface |
| **Inverse** | `--slds-g-color-surface-inverse-1`, `-2` | Dark backgrounds on light themes | Hero banners, inverted headers |

### Stacking Context vs Content Flow

| Characteristic | Use Surface | Use Container |
|----------------|-------------|---------------|
| Creates new stacking context | ✓ Yes | ✗ No |
| Elevated/overlays other content | ✓ Yes | ✗ No |
| Acts as foundation for child elements | ✓ Yes | ✗ No |
| Exists within page's content flow | ✗ No | ✓ Yes |
| Sits on top of an existing surface | ✗ No | ✓ Yes |

### Common Patterns

| Element | Hook | Reasoning |
|---------|------|-----------|
| Page background | `--slds-g-color-surface-*` | Foundational canvas |
| Modal dialog | `--slds-g-color-surface-*` | Creates isolated visual context |
| Popover | `--slds-g-color-surface-*` | Elevated, creates new context |
| Dropdown menu | `--slds-g-color-surface-*` | Elevated overlay |
| Card on a page | `--slds-g-color-surface-container-*` | Sits on page surface |
| Card inside a modal | `--slds-g-color-surface-container-*` | Sits on modal surface |
| Button | `--slds-g-color-surface-container-*` | Sits on a surface |
| List item | `--slds-g-color-surface-container-*` | Part of content flow |

### HTML Nesting Depth → Surface Level

| DOM Position | Hook | Why |
|-------------|------|-----|
| Page/app wrapper (`<body>` or root `<div>`) | `--slds-g-color-surface-1` | Foundation canvas — no parent surface |
| Card/panel directly on page | `--slds-g-color-surface-container-1` | First container on a surface |
| Table row / sub-panel inside a card | `--slds-g-color-surface-container-2` | Nested container on a container |
| Modal / popover / dropdown (overlay) | `--slds-g-color-surface-1` | Creates NEW stacking context — resets depth |

### State Progression

| Default State | Hover State |
|---------------|-------------|
| `--slds-g-color-surface-container-1` | `--slds-g-color-surface-container-2` |

### Edge Cases

| Scenario | Hook | Reasoning |
|----------|------|-----------|
| **Full-page card** — card IS the entire page background, no visible parent surface | `--slds-g-color-surface-*` | Even though it looks like a card, it acts as the page surface |
| **Slide-out panel** — overlays other content | `--slds-g-color-surface-*` | Creates a new stacking context like a modal |
| **Slide-out panel** — embedded in page flow (no overlay) | `--slds-g-color-surface-container-*` | Sits within the existing page surface |
| **Nested modals** — confirmation dialog inside a modal | `--slds-g-color-surface-1` for each | Each modal creates its own stacking context |
| **Dropdown menu** — opens over page content | `--slds-g-color-surface-1` | Overlay, not a container |

### Critical Don'ts

❌ Use surface hooks for text color (use `on-surface-*` instead)
❌ Use container hooks for page/modal backgrounds
❌ Assume CSS class names determine hook choice
❌ Think surface numbers (1-2-3) are for states (they're aesthetic light-to-dark choices)

### ⚠️ CSS Class Names Are Irrelevant

An element named `.card-container` might use `--slds-g-color-surface-*` if it's the page-level background, or `--slds-g-color-surface-container-*` if it's a card sitting on a surface.

**Always base the decision on visual stacking context from HTML, not naming conventions.**

### Example with HTML Context

```html
<!-- Parent/child structure determines hook choice -->
<div class="page" style="background: #f3f3f3"> <!-- --slds-g-color-surface-2: aesthetic gray choice -->
  <div class="card" style="background: #fff"> <!-- --slds-g-color-surface-container-1: sits on surface -->
    <h2 style="color: #181818">Title</h2> <!-- --slds-g-color-on-surface-3: high emphasis -->
    <p style="color: #2e2e2e">Body</p> <!-- --slds-g-color-on-surface-2: standard emphasis -->
  </div>
</div>
```

---

## Accent Family Decision Guide

### Core Question

Is this element interactive or expressing brand identity?

### Hook Types

| Hook Type | Pattern | Purpose | Use For |
|-----------|---------|---------|---------|
| **Accent** | `--slds-g-color-accent-1`, `-2`, `-3` | Interactive text/icons | Links, clickable text |
| **Container** | `--slds-g-color-accent-container-1`, `-2`, `-3` | Brand backgrounds | Primary buttons |
| **Border** | `--slds-g-color-border-accent-1`, `-2`, `-3` | Brand outlines | High-emphasis borders |
| **On Accent** | `--slds-g-color-on-accent-1`, `-2`, `-3` | Text on brand | Button text |

### Quick Decision Tree

1. **Is this a link or clickable text?** → `--slds-g-color-accent-2`
2. **Is this a brand button background?** → `--slds-g-color-accent-container-1`
3. **Is this text on brand background?** → `--slds-g-color-on-accent-1`
4. **Is this a brand-colored border?** → `--slds-g-color-border-accent-1`

### Common Patterns

| Element | Hook | Paired With | Reasoning |
|---------|------|-------------|-----------|
| Link text | `--slds-g-color-accent-2` | — | Interactive text |
| Brand button bg | `--slds-g-color-accent-container-1` | `--slds-g-color-on-accent-1` | Brand container |
| Clickable icon | `--slds-g-color-accent-2` | — | Interactive element |

### State Progression

| Default State | Hover State |
|---------------|-------------|
| `--slds-g-color-accent-1` | `--slds-g-color-accent-2` |
| `--slds-g-color-accent-2` | `--slds-g-color-accent-3` |
| `--slds-g-color-accent-container-1` | `--slds-g-color-accent-container-2` |

### Critical Don'ts

❌ Use accent for non-interactive elements
❌ Use accent-container for non-button containers
❌ Default to border-accent (prefer neutral `--slds-g-color-border-2`)

---

## Feedback Family Decision Guide

### Core Question

Does the HTML/ARIA context indicate a specific state (error/warning/success/info/disabled)?

### Hook Types

| Hook Type | Pattern | Purpose | Use For |
|-----------|---------|---------|---------|
| **Error** | `--slds-g-color-error-*` | Error states | Invalid inputs, errors |
| **Warning** | `--slds-g-color-warning-*` | Cautions | Warnings, alerts |
| **Success** | `--slds-g-color-success-*` | Confirmations | Valid, complete |
| **Info** | `--slds-g-color-info-*` | Information | Tips, help |
| **Disabled** | `--slds-g-color-disabled-*` | Inactive | Disabled elements |

### Quick Decision Tree

1. **Has `aria-invalid="true"`?** → `--slds-g-color-error-*`
2. **Has class with "error"/"invalid"?** → `--slds-g-color-error-*`
3. **Has class with "success"/"valid"?** → `--slds-g-color-success-*`
4. **Has `[disabled]` attribute?** → `--slds-g-color-disabled-*`
5. **Has `role="alert"`?** → Check alert type (error/warning/success/info)

### Common Patterns

| Element | Hook | Paired With | Reasoning |
|---------|------|-------------|-----------|
| Error text | `--slds-g-color-error-1` | — | Error message |
| Error alert bg | `--slds-g-color-error-container-1` | `--slds-g-color-on-error-1` | Error container |
| Delete button | `--slds-g-color-error-container-2` | `--slds-g-color-on-error-2` | Destructive action |
| Invalid input | — | `--slds-g-color-border-error-1` | Validation state |

### Variant Availability

| Type | Has -2 Variant? | Reason |
|------|-----------------|--------|
| Error | Yes (container, border, on-error) | SLDS2 has destructive buttons requiring hover states |
| Success | Yes (container, border, on-success) | SLDS2 has success buttons requiring hover states |
| Warning | No (only -1, except border) | SLDS2 has no warning buttons — only static alerts |
| Info | No (only -1) | SLDS2 has no info buttons - only static badges/alerts |
| Disabled | Yes (container, on-disabled) | Different visual weights for disabled states |

### Critical Don'ts

❌ Use feedback colors without semantic HTML/ARIA attributes
❌ Mix different feedback families (e.g., error background with warning text)
❌ Use color as sole indicator (always include text/icons)
❌ Choose by color appearance (check semantic context first)

---

## Background-Foreground Pairing Rules

### Pairing Table

**CRITICAL**: If background uses a `-container-*` hook, foreground MUST use the matching `on-*` hook.

| If background-color uses... | Then color/fill MUST use... |
|----------------------------|----------------------------|
| `--slds-g-color-surface-*` or `--slds-g-color-surface-container-*` | `--slds-g-color-on-surface-*` |
| `--slds-g-color-surface-inverse-*` or `--slds-g-color-surface-container-inverse-*` | `--slds-g-color-on-surface-inverse-*` |
| `--slds-g-color-accent-container-*` | `--slds-g-color-on-accent-*` |
| `--slds-g-color-error-container-*` | `--slds-g-color-on-error-*` |
| `--slds-g-color-warning-container-*` | `--slds-g-color-on-warning-*` |
| `--slds-g-color-success-container-*` | `--slds-g-color-on-success-*` |
| `--slds-g-color-info-container-*` | `--slds-g-color-on-info-*` |
| `--slds-g-color-disabled-container-*` | `--slds-g-color-on-disabled-*` |

### Never Mix Families

| Background | Correct Foreground | Wrong Foreground |
|------------|-------------------|------------------|
| `--slds-g-color-surface-container-*` | `--slds-g-color-on-surface-*` | `--slds-g-color-on-accent-*` |
| `--slds-g-color-accent-container-*` | `--slds-g-color-on-accent-*` | `--slds-g-color-on-surface-*` |
| `--slds-g-color-error-container-*` | `--slds-g-color-on-error-*` | `--slds-g-color-on-warning-*` |

### How to Apply Pairing Rules

1. Identify background hook family (surface, accent, error, etc.)
2. Use matching `on-*` family for foreground
3. Choose `on-*` level by content emphasis (1=low, 2=medium, 3=high)
4. Verify accessibility if using custom combinations

---

## Before/After Examples with HTML Context

### Example 1: Card on a page surface

```html
<!-- HTML context: card sits directly on the page surface -->
<body>
  <main class="page-content">          <!-- --slds-g-color-surface-1: page background -->
    <div class="product-card">          <!-- --slds-g-color-surface-container-1: card ON the page -->
      <h3>Product Name</h3>
      <p>Description text</p>
    </div>
  </main>
</body>
```

```css
/* WHY --slds-g-color-surface-container-1: .product-card is a card sitting on <main> which is the page surface.
   DOM depth = 1 container on a surface → --slds-g-color-surface-container-1 */

/* Before (hardcoded) */
.product-card {
  background-color: #ffffff;
  color: #2e2e2e;
}

/* After (SLDS 2) */
.product-card {
  background-color: var(--slds-g-color-surface-container-1, #ffffff);
  color: var(--slds-g-color-on-surface-2, #2e2e2e);
}
```

### Example 2: Brand button inside a card

```html
<!-- HTML context: button is inside a card, but buttons use accent, not surface nesting -->
<div class="product-card">
  <button class="primary-action">Buy Now</button>  <!-- --slds-g-color-accent-container-1: interactive -->
</div>
```

```css
/* WHY --slds-g-color-accent-container-1: <button> is interactive/brand — accent family, regardless of nesting.
   Paired with --slds-g-color-on-accent-1 for text on the brand background. */

/* Before (hardcoded) */
.primary-action {
  background: #066afe;
  color: white;
}

/* After (SLDS 2) */
.primary-action {
  background: var(--slds-g-color-accent-container-1, #066afe);
  color: var(--slds-g-color-on-accent-1, #ffffff);
}
```

### Example 3: Error alert with ARIA role

```html
<!-- HTML context: alert with role="alert" signals error state → feedback family -->
<form>
  <input aria-invalid="true" />
  <div role="alert" class="error-message">  <!-- --slds-g-color-error-container-1: semantic error state -->
    <span>Please enter a valid email</span>  <!-- --slds-g-color-on-error-1: text on error bg -->
  </div>
</form>
```

```css
/* WHY --slds-g-color-error-container-1: role="alert" + error class = semantic error state.
   Pair with --slds-g-color-on-error-1 for text and --slds-g-color-border-error-1 for the border. */

/* Before (hardcoded) */
.error-message {
  background: #fddde3;
  color: #b60554;
  border: 1px solid #b60554;
}

/* After (SLDS 2) */
.error-message {
  background: var(--slds-g-color-error-container-1, #fddde3);
  color: var(--slds-g-color-on-error-1, #b60554);
  border: 1px solid var(--slds-g-color-border-error-1, #b60554);
}
```

### Example 4: Nested panel inside a card

```html
<!-- HTML context: sub-panel is nested inside a card which is on the page -->
<main class="page-content">                    <!-- --slds-g-color-surface-1 -->
  <div class="card">                            <!-- --slds-g-color-surface-container-1 -->
    <div class="details-panel">                 <!-- --slds-g-color-surface-container-2: nested -->
      <p>Detailed information</p>               <!-- --slds-g-color-on-surface-2 -->
    </div>
  </div>
</main>
```

```css
/* WHY --slds-g-color-surface-container-2: .details-panel sits inside .card (container-1), which sits on
   the page surface. DOM depth = 2 containers deep → --slds-g-color-surface-container-2 */

/* Before (hardcoded) */
.details-panel {
  background-color: #f4f6f9;
  color: #2e2e2e;
}

/* After (SLDS 2) */
.details-panel {
  background-color: var(--slds-g-color-surface-container-2, #f4f6f9);
  color: var(--slds-g-color-on-surface-2, #2e2e2e);
}
```

### Example 5: Page background and modal (new stacking contexts)

```html
<!-- HTML context: page background and modal overlay -->
<body>
  <main class="page-background">               <!-- --slds-g-color-surface-1: page foundation -->
    <div class="content">Content here</div>
  </main>
  <div class="modal-overlay">                  <!-- --slds-g-color-surface-1: new stacking context -->
    <div class="modal-content">                <!-- --slds-g-color-surface-container-1: on modal surface -->
      <h2>Modal Title</h2>
    </div>
  </div>
</body>
```

```css
/* WHY --slds-g-color-surface-1 (not container): Both .page-background and .modal-overlay create 
   NEW stacking contexts — overlays and page foundations always use --slds-g-color-surface-*, not container. */

/* Before (hardcoded) */
.page-background {
  background-color: #f3f3f3;
}
.modal-overlay {
  background-color: #ffffff;
}

/* After (SLDS 2) */
.page-background {
  background-color: var(--slds-g-color-surface-2, #f3f3f3);
}
.modal-overlay {
  background-color: var(--slds-g-color-surface-1, #ffffff);
}
```

---

## Border Hooks Quick Reference

### Neutral Borders

- `--slds-g-color-border-1` — Non-interactive/decorative
- `--slds-g-color-border-2` — Interactive elements

### Semantic Borders

| Border Type | Hook | Use When |
|-------------|------|----------|
| Interactive | `--slds-g-color-border-2` | Buttons, inputs, clickable cards |
| Decorative | `--slds-g-color-border-1` | Dividers, separators |
| Error state | `--slds-g-color-border-error-1` | Invalid inputs |
| Success state | `--slds-g-color-border-success-1` | Valid inputs |
| Warning state | `--slds-g-color-border-warning-1` | Warning inputs |

### Decision Flow for Borders

1. **Interactive element border?** → `--slds-g-color-border-2`
2. **Simple divider/separator?** → `--slds-g-color-border-1`
3. **Has validation state?** → `--slds-g-color-border-[state]-1`
4. **Has disabled attribute?** → `--slds-g-color-border-disabled-1`

---

## ⚠️ Critical: Linter vs Agent Decision-Making

### The Key Difference

**Linters suggest hooks by COLOR SIMILARITY**
- They see `#066afe` and suggest similar-looking hooks
- They don't understand semantic meaning
- They can't inspect HTML context

**Agents must choose by SEMANTIC FAMILY**
- Inspect HTML context, ARIA attributes, element purpose
- Select correct family (surface, accent, feedback)
- Pair foreground/background within that family for accessibility

### Example

```css
/* Linter sees blue (#066afe) and suggests: */
/* 1. --slds-g-color-palette-cloud-blue-50 */
/* 2. --slds-g-color-accent-container-1 */

/* Agent sees <button> in HTML and correctly chooses accent-container-1 because it's interactive */
```

**Always prioritize semantic correctness over color matching.**

---

## Validation Checklist

Use this checklist when choosing hooks:

- [ ] Inspected HTML/template for element context
- [ ] Checked ARIA attributes for semantic state
- [ ] Determined if element creates stacking context or sits within one
- [ ] Chose hook family based on semantic purpose, not color appearance
- [ ] Paired background and foreground hooks from same family
- [ ] Included fallback value in `var()` statement
- [ ] Verified hook exists in SLDS documentation

---

## Quick Reference: When to Use Each Family

| If Element Is... | Use Family | Example Hooks |
|-----------------|------------|---------------|
| Page background, modal, overlay | Surface | `--slds-g-color-surface-1` |
| Card, tile, panel on a surface | Container | `--slds-g-color-surface-container-1` |
| Text on any background | On-surface | `--slds-g-color-on-surface-2` |
| Link, clickable text | Accent | `--slds-g-color-accent-2` |
| Brand button | Accent Container | `--slds-g-color-accent-container-1` |
| Invalid input, error message | Error | `--slds-g-color-error-1`, `--slds-g-color-border-error-1` |
| Success message | Success | `--slds-g-color-success-1` |
| Warning alert | Warning | `--slds-g-color-warning-1` |
| Disabled element | Disabled | `--slds-g-color-disabled-1` |
| Chart bar, decorative color | Palette | `--slds-g-color-palette-purple-50` |
