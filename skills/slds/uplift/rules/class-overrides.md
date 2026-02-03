# Class Override Violations (`slds/class-override`)

Fix CSS that directly targets SLDS classes (classes starting with `slds-`).

## The Problem

SLDS classes must not be overridden in component CSS. Direct overrides break theming, dark mode, and future SLDS updates.

```css
/* WRONG - Overriding SLDS class */
.slds-button {
  background: pink;
}
```

## The Solution

1. Create a component-specific class
2. Add it to HTML alongside the original SLDS class
3. Update CSS to target the component class

```css
/* CORRECT - Component-specific class */
.myComponent-button {
  background: pink;
}
```

```html
<!-- CORRECT - Both classes present -->
<button class="slds-button myComponent-button">Click</button>
```

---

## Core Rules

### Rule 1: Never Remove SLDS Classes

Always preserve original SLDS classes in HTML. Only ADD your component class.

```html
<!-- WRONG - SLDS class removed -->
<button class="myComponent-button">Click</button>

<!-- CORRECT - Both classes present -->
<button class="slds-button myComponent-button">Click</button>
```

### Rule 2: One-to-One Mapping

Each SLDS class in CSS gets exactly one component class in HTML.

```css
/* Two SLDS classes in selector */
.slds-card .slds-button { margin: 1rem; }
```

```html
<!-- CORRECT - Each SLDS class gets component class -->
<div class="slds-card myComponent-card">
  <button class="slds-button myComponent-button">Click</button>
</div>
```

```css
/* Updated CSS */
.myComponent-card .myComponent-button { margin: 1rem; }
```

### Rule 3: CamelCase Component Names

Use exact component name in camelCase as prefix.

```
Component: sampleComponent

✅ CORRECT: sampleComponent-button
❌ WRONG:   sample-component-button (kebab-case)
❌ WRONG:   SampleComponent-button (PascalCase)
❌ WRONG:   samplecomponent-button (all lowercase)
```

### Rule 4: Preserve SLDS Element Names

Take the SLDS class, remove `slds-`, add component prefix.

```
.slds-button          → componentName-button
.slds-card            → componentName-card
.slds-modal__header   → componentName-modal__header
.slds-button_brand    → componentName-button_brand
```

---

## Naming Pattern

**Format**: `{componentName}-{sldsElementPart}`

| SLDS Class | Component: userProfile | Result |
|------------|------------------------|--------|
| `.slds-button` | userProfile | `userProfile-button` |
| `.slds-card` | userProfile | `userProfile-card` |
| `.slds-modal__content` | userProfile | `userProfile-modal__content` |
| `.slds-button_brand` | userProfile | `userProfile-button_brand` |

---

## Common Patterns

### Pattern 1: Simple Selector

**Before**:
```css
.slds-button { border-radius: 8px; }
```

**After CSS**:
```css
.myComponent-button { border-radius: 8px; }
```

**After HTML**:
```html
<button class="slds-button myComponent-button">Click</button>
```

### Pattern 2: Descendant Selector

**Before**:
```css
.slds-card .slds-button { margin-top: 1rem; }
```

**After CSS**:
```css
.myComponent-card .myComponent-button { margin-top: 1rem; }
```

**After HTML**:
```html
<div class="slds-card myComponent-card">
  <button class="slds-button myComponent-button">Click</button>
</div>
```

### Pattern 3: Multiple Classes on One Element

**Before HTML**:
```html
<div class="slds-card slds-p-around_medium">
```

**Before CSS**:
```css
.slds-card.slds-p-around_medium { border: 1px solid blue; }
```

**After CSS**:
```css
.myComponent-card.myComponent-p-around_medium { border: 1px solid blue; }
```

**After HTML** (add BOTH component classes):
```html
<div class="slds-card slds-p-around_medium myComponent-card myComponent-p-around_medium">
```

### Pattern 4: Nested Selectors (3+ levels)

**Before**:
```css
.slds-modal .slds-modal__content .slds-button { min-width: 120px; }
```

**After CSS**:
```css
.myComponent-modal .myComponent-modal__content .myComponent-button { min-width: 120px; }
```

**After HTML** (update ALL elements in chain):
```html
<div class="slds-modal myComponent-modal">
  <div class="slds-modal__content myComponent-modal__content">
    <button class="slds-button myComponent-button">Click</button>
  </div>
</div>
```

---

## Validation Checklist

### CSS
- [ ] No `.slds-*` selectors remain
- [ ] All selectors use component prefix
- [ ] Component name is camelCase
- [ ] SLDS element names preserved after prefix

### HTML
- [ ] Original SLDS classes preserved
- [ ] Component classes added alongside
- [ ] Every element in CSS selector chain updated
- [ ] One component class per SLDS class (no hybrids)

---

## Common Mistakes

### Mistake 1: Removing SLDS classes

```html
<!-- WRONG -->
<button class="myComponent-button">

<!-- CORRECT -->
<button class="slds-button myComponent-button">
```

### Mistake 2: Creating hybrid class names

```html
<!-- WRONG - Hybrid name -->
<div class="slds-card slds-button myComponent-card-button">

<!-- CORRECT - Separate classes -->
<div class="slds-card slds-button myComponent-card myComponent-button">
```

### Mistake 3: Missing parent elements

```css
/* Selector targets two elements */
.slds-card .slds-button { ... }
```

```html
<!-- WRONG - Only button updated -->
<div class="slds-card">
  <button class="slds-button myComponent-button">

<!-- CORRECT - Both elements updated -->
<div class="slds-card myComponent-card">
  <button class="slds-button myComponent-button">
```

### Mistake 4: Wrong naming format

```
Component: sampleComponent

❌ sample-component-button  (kebab-case)
❌ SampleComponent-button   (PascalCase)
✅ sampleComponent-button   (camelCase)
```
