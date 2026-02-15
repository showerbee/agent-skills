# SLDS Styling Hooks Decision Guide

This guide helps you choose the correct SLDS styling hooks across all color families. Use it when replacing hardcoded colors with SLDS2 hooks.

> **BEFORE choosing any hook:** Always inspect the element's context in this order:
> 1. **HTML/template** — search for the CSS class in the HTML. Check parent containers, nesting depth, ARIA attributes, interactive role.
> 2. **JavaScript** — if not in HTML, search the JS/TS files for dynamic class insertion (`classList.add`, template literals, conditional class bindings).
>
> CSS alone is never enough — always determine context from HTML or JS before choosing a hook.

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
│ Priority 2: SYSTEM HOOKS (edge cases)                       │
│ Patterns: *-base-*                                          │
│ ⚠ Only when no semantic hook fits  ⚠ Manual a11y required  │
└──────────────────────────────────────────────────────────────┘
                              ↓
┌──────────────────────────────────────────────────────────────┐
│ Priority 3: EXPRESSIVE PALETTE (data viz & decorative only) │
│ Patterns: palette-*                                         │
│ ⚠ Manual accessibility  ⚠ Non-semantic color only          │
└──────────────────────────────────────────────────────────────┘
```

> **Note:** This is hook *selection priority* — which hook type to try first. Separately, SLDS has a **visual color density rule** (85-5-10): ~85% of UI surface area should be neutral grays/whites (surface hooks), ~5% accent/feedback colors, and ~10% maximum expressive colors. Both rules apply: pick the right hook type by priority, and the resulting UI should naturally follow the density ratio.

## Quick Decision Flow

1. **Is this a neutral background?** → Surface hooks
2. **Is this brand/interactive?** → Accent hooks
3. **Is this communicating a STATE?** → Feedback hooks
4. **Edge case with no semantic fit?** → System hooks
5. **Non-semantic color (data viz, decorative)?** → Palette hooks (only when system hooks don't fit)

## "Color ≠ Semantic Meaning" Disambiguation Table

| Scenario | Wrong Choice | Right Choice | Why |
|----------|--------------|--------------|-----|
| Red text but no error class | `--slds-g-color-error-1` | `--slds-g-color-palette-red-50` | Color for emphasis, not error state |
| Blue that's not clickable | `--slds-g-color-accent-2` | `--slds-g-color-palette-cloud-blue-50` | Decorative blue, not interactive |
| Green in data chart | `--slds-g-color-success-1` | `--slds-g-color-palette-green-50` | Data point, not success state |
| Orange highlight span | `--slds-g-color-warning-1` | `--slds-g-color-palette-orange-90` | Visual emphasis, not warning |

## Surface Family Decision Guide

### Core Question: Does this element create a visually isolated context?

The agent must **inspect the HTML/template** to answer: **"Does this element create a visually isolated context, or does it exist within an existing context?"**

| Characteristic | Use `--slds-g-color-surface-*` | Use `--slds-g-color-surface-container-*` |
|----------------|-----------------|---------------------------|
| Creates new stacking context | Yes | No |
| Elevated/overlays other content | Yes | No |
| Acts as foundation for child elements | Yes | No |
| Exists within page's content flow | No | Yes |
| Sits on top of an existing surface | No | Yes |

### Quick Decision Tree

1. **Is this a page-level background or app canvas?** → `--slds-g-color-surface-*`
2. **Does this element overlay/elevate above the page (modal, popover, dropdown)?** → `--slds-g-color-surface-*`
3. **Does this element sit within the normal content flow on an existing background?** → `--slds-g-color-surface-container-*`

### Hook Types Table

| Hook Type | Pattern | Purpose | Use For |
|-----------|---------|---------|---------|
| Surface | `--slds-g-color-surface-1`, `--slds-g-color-surface-2`, `--slds-g-color-surface-3` | New stacking contexts | Pages, modals, popovers, overlays |
| Container | `--slds-g-color-surface-container-1`, `--slds-g-color-surface-container-2`, `--slds-g-color-surface-container-3` | Content boxes on surfaces | Cards, buttons, panels on existing surfaces |
| On Surface | `--slds-g-color-on-surface-1`, `--slds-g-color-on-surface-2`, `--slds-g-color-on-surface-3` | Foreground content | Text, icons, labels on any surface |
| Inverse | `--slds-g-color-surface-inverse-1`, `--slds-g-color-surface-inverse-2` | Dark backgrounds on light themes | Hero banners, inverted headers |

### Common Patterns Table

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

### State Progression Table

| Default State | Hover State |
|---------------|-------------|
| `--slds-g-color-surface-container-1` | `--slds-g-color-surface-container-2` |

### Critical Don'ts

❌ Use surface hooks for text color
❌ Use container hooks for page/modal backgrounds
❌ **Assume CSS class names determine hook choice** (see warning below)
❌ Think surface numbers are for states (they represent aesthetic light-to-dark choice)

### ⚠️ Warning: CSS Class Names Are Irrelevant

The element's class name (e.g., `.card-container`, `.modal-content`, `.panel-wrapper`) does **NOT** determine hook choice. An element named `.card-container` might use `--slds-g-color-surface-*` if it's the page-level background, or `--slds-g-color-surface-container-*` if it's a card sitting on a surface.

**Always base the decision on visual stacking context, not naming conventions.**

**Surface Numbering = Aesthetic Choice**: Surface variants (1-2-3) represent a light-to-dark progression and are the designer's aesthetic choice, NOT functional states. Choose based on visual hierarchy needs, not interaction patterns.

```html
<!-- Parent/child structure determines hook choice -->
<div class="page" style="background: #f3f3f3"> <!-- --slds-g-color-surface-2: aesthetic gray choice -->
  <div class="card" style="background: #fff"> <!-- --slds-g-color-surface-container-1: sits on surface -->
    <h2 style="color: #181818">Title</h2> <!-- --slds-g-color-on-surface-3: high emphasis -->
    <p style="color: #2e2e2e">Body</p> <!-- --slds-g-color-on-surface-2: standard emphasis -->
  </div>
</div>
```

### HTML Nesting Depth → Surface Level

| DOM Position | Hook | Why |
|-------------|------|-----|
| Page/app wrapper (`<body>` or root `<div>`) | `--slds-g-color-surface-1` | Foundation canvas — no parent surface |
| Card/panel directly on page | `--slds-g-color-surface-container-1` | First container on a surface |
| Table row / sub-panel inside a card | `--slds-g-color-surface-container-2` | Nested container on a container |
| Modal / popover / dropdown (overlay) | `--slds-g-color-surface-1` | Creates NEW stacking context — resets depth |

### Edge Cases

| Scenario | Hook | Reasoning |
|----------|------|-----------|
| **Full-page card** — card IS the entire page background, no visible parent surface | `--slds-g-color-surface-*` | Even though it looks like a card, it acts as the page surface. Use `--slds-g-color-surface-*`, not `--slds-g-color-surface-container-*` |
| **Slide-out panel** — overlays other content | `--slds-g-color-surface-*` | Creates a new stacking context like a modal |
| **Slide-out panel** — embedded in page flow (no overlay) | `--slds-g-color-surface-container-*` | Sits within the existing page surface |
| **Nested modals** — confirmation dialog inside a modal | `--slds-g-color-surface-1` for each | Each modal creates its own stacking context; the inner modal is NOT `--slds-g-color-surface-container-*` |
| **Dropdown menu** — opens over page content | `--slds-g-color-surface-1` | Overlay, not a container within a surface |

### Inverse Hooks (Dark Backgrounds on Light Themes)

Use when hardcoded dark-blue backgrounds (`#032d60`, `#03234d`) appear on light themes:

| Hook Type | Full Hook Name | Paired With |
|-----------|----------------|-------------|
| Background | `--slds-g-color-surface-inverse-1`, `--slds-g-color-surface-inverse-2` | `--slds-g-color-on-surface-inverse-1`, `--slds-g-color-on-surface-inverse-2` |
| Container bg | `--slds-g-color-surface-container-inverse-1`, `--slds-g-color-surface-container-inverse-2` | `--slds-g-color-on-surface-inverse-1`, `--slds-g-color-on-surface-inverse-2` |

⚠️ Do NOT pair inverse backgrounds with regular `--slds-g-color-on-surface-*` — use `--slds-g-color-on-surface-inverse-*`.

## Accent Family Decision Guide

### Core Question
Is this element interactive or expressing brand identity?

### Hook Types Table

| Hook Type | Pattern | Purpose | Use For |
|-----------|---------|---------|---------|
| Accent | `--slds-g-color-accent-1`, `--slds-g-color-accent-2`, `--slds-g-color-accent-3` | Interactive text/icons | Links, clickable text |
| Container | `--slds-g-color-accent-container-1`, `--slds-g-color-accent-container-2`, `--slds-g-color-accent-container-3` | Brand backgrounds | Primary buttons |
| Border | `--slds-g-color-border-accent-1`, `--slds-g-color-border-accent-2`, `--slds-g-color-border-accent-3` | Brand outlines | High-emphasis borders |
| On Accent | `--slds-g-color-on-accent-1`, `--slds-g-color-on-accent-2`, `--slds-g-color-on-accent-3` | Text on brand | Button text |

### Quick Decision Tree

1. **Is this a link or clickable text?** → `--slds-g-color-accent-2`
2. **Is this a brand button background?** → `--slds-g-color-accent-container-1`
3. **Is this text on brand background?** → `--slds-g-color-on-accent-1`
4. **Is this a brand-colored border?** → `--slds-g-color-border-accent-1`

### Common Patterns Table

| Element | Hook | Paired With | Reasoning |
|---------|------|-------------|-----------|
| Link text | `--slds-g-color-accent-2` | — | Interactive text |
| Brand button bg | `--slds-g-color-accent-container-1` | `--slds-g-color-on-accent-1` | Brand container |
| Clickable icon | `--slds-g-color-accent-2` | — | Interactive element |

### State Progression Table

| Default State | Hover State |
|---------------|-------------|
| `--slds-g-color-accent-1` | `--slds-g-color-accent-2` |
| `--slds-g-color-accent-2` | `--slds-g-color-accent-3` |
| `--slds-g-color-accent-container-1` | `--slds-g-color-accent-container-2` |
| `--slds-g-color-accent-container-2` | `--slds-g-color-accent-container-3` |

### Accent vs Surface Disambiguation

| Element Type | Use Surface | Use Accent |
|--------------|-------------|------------|
| Non-interactive card | `--slds-g-color-surface-container-*` | Never |
| Clickable card | `--slds-g-color-surface-container-*` | `--slds-g-color-accent-2` for text |
| Primary button | Never | `--slds-g-color-accent-container-*` |
| Page section | `--slds-g-color-surface-*` | Never |

### Critical Don'ts

❌ Use accent for non-interactive elements
❌ Use accent-container for non-button containers
❌ Default to border-accent (prefer neutral `--slds-g-color-border-2`)
❌ Mix accent with surface backgrounds

## Feedback Family Decision Guide

### Core Question
Does the HTML/ARIA context indicate a specific state (error/warning/success/info/disabled)?

### Hook Types Table

| Hook Type | Pattern | Purpose | Use For |
|-----------|---------|---------|---------|
| Error | `--slds-g-color-error-*` | Error states | Invalid inputs, errors |
| Warning | `--slds-g-color-warning-*` | Cautions | Warnings, alerts |
| Success | `--slds-g-color-success-*` | Confirmations | Valid, complete |
| Info | `--slds-g-color-info-*` | Information | Tips, help |
| Disabled | `--slds-g-color-disabled-*` | Inactive | Disabled elements |

### Quick Decision Tree

1. **Has `aria-invalid="true"`?** → `--slds-g-color-error-*`
2. **Has class with "error"/"invalid"?** → `--slds-g-color-error-*`
3. **Has class with "success"/"valid"?** → `--slds-g-color-success-*`
4. **Has `[disabled]` attribute?** → `--slds-g-color-disabled-*`
5. **Has `role="alert"`?** → Check alert type

### Common Patterns Table

| Element | Hook | Paired With | Reasoning |
|---------|------|-------------|-----------|
| Error text | `--slds-g-color-error-1` | — | Error message |
| Error alert bg | `--slds-g-color-error-container-1` | `--slds-g-color-on-error-1` | Error container |
| Delete button | `--slds-g-color-error-container-2` | `--slds-g-color-on-error-2` | Destructive action |
| Invalid input | — | `--slds-g-color-border-error-1` | Validation state |

### Variant Availability Table

| Type | Has -2 Variant? | Reason |
|------|-----------------|--------|
| Error | Yes (container, border, on-error) | SLDS2 has destructive buttons requiring hover states |
| Success | Yes (container, border, on-success) | SLDS2 has success buttons requiring hover states |
| Warning | No (only -1, except `--slds-g-color-border-warning-1` for form validation) | SLDS2 has no warning buttons — only static alerts. `--slds-g-color-border-warning-1` exists for input validation borders. |
| Info | No (only -1) | SLDS2 has no info buttons - only static badges/alerts |
| Disabled | Yes (container, on-disabled) | Different visual weights for disabled states |

### Critical Don'ts

❌ Use feedback colors without semantic HTML/ARIA
❌ Mix different feedback families
❌ Use color as sole indicator
❌ Choose by color appearance

## Palette Family Decision Guide

### Core Question
Is this color for data visualization or decoration without semantic meaning?

### Hook Types Table

| Hook Type | Pattern | Purpose | Use For |
|-----------|---------|---------|---------|
| Cool Tones | `--slds-g-color-palette-[cloud-blue/indigo/purple/violet]-*` | Recommended | Charts, data viz |
| Warm Tones | `--slds-g-color-palette-[green/orange/hot-orange/red]-*` | Use with caution | Critical emphasis |

### Quick Decision Tree

1. **Parent is `<svg>` or chart container?** → Palette hooks
2. **Multiple colored data series?** → Palette hooks
3. **Decorative gradient/pattern?** → Palette hooks
4. **Color has NO semantic meaning?** → Palette hooks

### Common Patterns Table

| Element | Hook | Paired With | Reasoning |
|---------|------|-------------|-----------|
| Chart bar 1 | `--slds-g-color-palette-purple-50` | — | Data series |
| Chart bar 2 | `--slds-g-color-palette-cloud-blue-50` | — | Data series |
| Chart line 3 | `--slds-g-color-palette-green-50` | — | Data series (warm tone) |

### Cool vs Warm Tone Classification

**Cool Tones (Recommended for general use):**
- `cloud-blue`: Professional, calm - avoid confusion with info
- `indigo`: Similar to brand - avoid for interactive elements  
- `purple`: Expressive, creative - good for charts
- `violet`: Deep accent - good for emphasis

**Warm Tones (Use with caution - attention-grabbing):**
- `green`: Highlights - avoid confusion with success (teal)
- `orange`: Critical areas - avoid confusion with warning (yellow)
- `hot-orange`: Maximum emphasis - reserve for critical states
- `red`: Urgent - avoid confusion with error (pink)

### Color Vision Deficiency Warning

❌ **Never use as sole differentiators:**
- Red + Green (most common CVD type)
- Blue + Purple (tritanopia affects these)

✅ **Always pair with:**
- Patterns, textures, or icons
- Labels and legends
- Different shapes or positions

### Accessibility Rules for Palette Hooks

Palette hooks do NOT guarantee accessible contrast. You must verify manually:

| Rule | Minimum Separation | WCAG Ratio | Applies To |
|------|-------------------|------------|------------|
| **50-point rule** | 50 grade points between bg and text | 4.5:1 | Text on colored backgrounds |
| **40-point rule** | 40 grade points between bg and UI element | 3:1 | Icons, borders, UI controls |

Example: `--slds-g-color-palette-purple-50` background needs text at grade 0 or 100 (50+ points away).

### Critical Don'ts

❌ Use palette as first choice (try semantic first)
❌ Use indigo for buttons (conflicts with brand)
❌ Ignore accessibility (50-point and 40-point separation rules above)
❌ Rely on color alone for meaning

## System Family Decision Guide

### Core Question
Have all semantic and palette options been exhausted for this edge case?

### Hook Types Table

| Hook Type | Pattern | Purpose | Use For |
|-----------|---------|---------|---------|
| Neutral | `--slds-g-color-neutral-base-*` | Edge UI cases | Legacy components |
| Brand | `--slds-g-color-brand-base-*` | Edge interactive | Special brand needs |
| Feedback | `--slds-g-color-*-base-*` | Edge states | Custom requirements |

### Quick Decision Tree

1. **Tried all semantic families?** → Continue
2. **Checked palette options?** → Continue  
3. **Truly custom requirement?** → Use system
4. **Manual accessibility check required**

### Try Semantic First → Fall to System Only If

| Need | Try First | System Fallback | Only If |
|------|-----------|-----------------|---------|
| Background | `--slds-g-color-surface-*` | `--slds-g-color-neutral-base-95` | Custom component with no semantic fit |
| Interactive | `--slds-g-color-accent-*` | `--slds-g-color-brand-base-50` | Legacy system exact match required |
| Error state | `--slds-g-color-error-*` | `--slds-g-color-error-base-50` | Special non-standard requirement |

### Critical Don'ts

❌ Use system hooks by default
❌ Skip semantic options
❌ Forget manual accessibility testing
❌ Mix system with semantic families

## Cross-Family Rules

### Hook Selection Hierarchy Summary

| Priority | Level | Hooks | When |
|----------|-------|-------|------|
| 1 | Semantic | `--slds-g-color-surface-*`, `--slds-g-color-accent-*`, `--slds-g-color-[error/warning/success/info/disabled]-*` | Try first (~90% of decisions) |
| 2 | System | `--slds-g-color-*-base-*` | Edge cases with no semantic fit |
| 3 | Palette | `--slds-g-color-palette-*` | Data viz & decorative only |

### Never Mix Families Table

| Background | Correct Foreground | Wrong Foreground |
|------------|-------------------|------------------|
| `--slds-g-color-surface-container-*` | `--slds-g-color-on-surface-*` | `--slds-g-color-on-accent-*` |
| `--slds-g-color-accent-container-*` | `--slds-g-color-on-accent-*` | `--slds-g-color-on-surface-*` |
| `--slds-g-color-error-container-*` | `--slds-g-color-on-error-*` | `--slds-g-color-on-warning-*` |
| `--slds-g-color-success-container-*` | `--slds-g-color-on-success-*` | `--slds-g-color-on-error-*` |

## Border Hooks Quick Reference

### Neutral Borders
- `--slds-g-color-border-1` — Non-interactive/decorative
- `--slds-g-color-border-2` — Interactive elements

### Semantic Borders Table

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

## Background-Foreground Pairing Rules

### Pairing Table

| If background-color uses... | Then color/fill MUST use... | CSS Variable Example |
|----------------------------|----------------------------|----------------------|
| `--slds-g-color-surface-*` or `--slds-g-color-surface-container-*` | `--slds-g-color-on-surface-*` | `var(--slds-g-color-surface-1)` → `var(--slds-g-color-on-surface-2)` |
| `--slds-g-color-surface-inverse-*` or `--slds-g-color-surface-container-inverse-*` | `--slds-g-color-on-surface-inverse-*` | `var(--slds-g-color-surface-inverse-1)` → `var(--slds-g-color-on-surface-inverse-1)` |
| `--slds-g-color-accent-container-*` | `--slds-g-color-on-accent-*` | `var(--slds-g-color-accent-container-1)` → `var(--slds-g-color-on-accent-1)` |
| `--slds-g-color-error-container-*` | `--slds-g-color-on-error-*` | `var(--slds-g-color-error-container-1)` → `var(--slds-g-color-on-error-1)` |
| `--slds-g-color-warning-container-*` | `--slds-g-color-on-warning-*` | `var(--slds-g-color-warning-container-1)` → `var(--slds-g-color-on-warning-1)` |
| `--slds-g-color-success-container-*` | `--slds-g-color-on-success-*` | `var(--slds-g-color-success-container-1)` → `var(--slds-g-color-on-success-1)` |
| `--slds-g-color-info-container-*` | `--slds-g-color-on-info-*` | `var(--slds-g-color-info-container-1)` → `var(--slds-g-color-on-info-1)` |
| `--slds-g-color-disabled-container-*` | `--slds-g-color-on-disabled-*` | `var(--slds-g-color-disabled-container-1)` → `var(--slds-g-color-on-disabled-1)` |

### How to Apply Pairing Rules

1. Identify background hook family
2. Use matching on-* family for foreground
3. Choose on-* level by content emphasis
4. Verify 50-point separation for text

### Before/After CSS Examples

**Example 1: Card on a page surface**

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

**Example 2: Brand button inside a card**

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

**Example 3: Error alert with ARIA role**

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

**Example 4: Nested panel inside a card**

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

**Example 5: Page background and modal (surface hooks for new stacking contexts)**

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

### Critical Pairing Warning

⚠️ **Linter vs Agent Decision-Making:**

Linters suggest hooks by **color similarity** - they see #066afe and suggest similar-looking hooks regardless of semantic meaning.

AI agents must choose by **semantic family** - inspect HTML context, ARIA attributes, and element purpose to select the correct family, then pair foreground/background within that family for accessibility.

**Example:** Linter sees blue (#066afe) and suggests `--slds-g-color-palette-cloud-blue-50`. Agent sees `<button>` and correctly chooses `--slds-g-color-accent-container-1` because it's interactive.

Always prioritize semantic correctness over color matching.