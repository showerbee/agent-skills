# SLDS Uplift Examples

Before/after examples organized by violation type.

---

## Class Override Examples

### Example 1: Simple Button Override

**Violation**:
```
button.css:5:1 error slds/class-override Direct override of SLDS class .slds-button
```

**Before**:
```css
/* button.css */
.slds-button {
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
}
```

```html
<!-- button.html -->
<button class="slds-button">Click Me</button>
```

**After**:
```css
/* button.css */
.myComponent-button {
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
}
```

```html
<!-- button.html -->
<button class="slds-button myComponent-button">Click Me</button>
```

---

### Example 2: Nested Card with Button

**Violation**:
```
card.css:3:1 error slds/class-override Direct override of SLDS class .slds-card
card.css:7:1 error slds/class-override Direct override of SLDS class .slds-button
```

**Before**:
```css
/* card.css */
.slds-card {
  border: 2px solid #e0e0e0;
}

.slds-card .slds-button {
  margin-top: 1rem;
}
```

```html
<!-- card.html -->
<article class="slds-card">
  <div class="slds-card__body">
    <button class="slds-button slds-button_brand">Save</button>
  </div>
</article>
```

**After**:
```css
/* card.css */
.productCard-card {
  border: 2px solid #e0e0e0;
}

.productCard-card .productCard-button {
  margin-top: 1rem;
}
```

```html
<!-- card.html -->
<article class="slds-card productCard-card">
  <div class="slds-card__body">
    <button class="slds-button slds-button_brand productCard-button">Save</button>
  </div>
</article>
```

---

### Example 3: Modal with Multiple Elements

**Violation**:
```
modal.css:1:1 error slds/class-override Direct override of SLDS class .slds-modal__header
modal.css:5:1 error slds/class-override Direct override of SLDS class .slds-modal__content
```

**Before**:
```css
/* modal.css */
.slds-modal__header {
  background: #f4f6f9;
}

.slds-modal__content .slds-button {
  min-width: 120px;
}
```

```html
<!-- modal.html -->
<div class="slds-modal">
  <header class="slds-modal__header">Title</header>
  <div class="slds-modal__content">
    <button class="slds-button">Cancel</button>
  </div>
</div>
```

**After**:
```css
/* modal.css */
.confirmModal-modal__header {
  background: #f4f6f9;
}

.confirmModal-modal__content .confirmModal-button {
  min-width: 120px;
}
```

```html
<!-- modal.html -->
<div class="slds-modal confirmModal-modal">
  <header class="slds-modal__header confirmModal-modal__header">Title</header>
  <div class="slds-modal__content confirmModal-modal__content">
    <button class="slds-button confirmModal-button">Cancel</button>
  </div>
</div>
```

---

## LWC Token Examples

### Example 1: Page Background

**Violation**:
```
page.css:2:14 error slds/lwc-token-to-slds-hook The '--lwc-colorBackground' token is deprecated
  Replace with:
    1. --slds-g-color-surface-1
    2. --slds-g-color-surface-container-1
```

**Before**:
```css
.page-wrapper {
  background: var(--lwc-colorBackground);
}
```

**After** (page wrapper is a surface → choose option 1):
```css
.page-wrapper {
  background: var(--slds-g-color-surface-1, var(--lwc-colorBackground));
}
```

---

### Example 2: Card Background

**Violation**:
```
card.css:2:14 error slds/lwc-token-to-slds-hook The '--lwc-colorBackgroundAlt' token is deprecated
  Replace with:
    1. --slds-g-color-surface-2
    2. --slds-g-color-surface-container-2
```

**Before**:
```css
.info-card-header {
  background: var(--lwc-colorBackgroundAlt);
}
```

**After** (card is a container → choose option 2):
```css
.info-card-header {
  background: var(--slds-g-color-surface-container-2, var(--lwc-colorBackgroundAlt));
}
```

---

### Example 3: Text Color

**Violation**:
```
text.css:2:8 error slds/lwc-token-to-slds-hook The '--lwc-colorTextDefault' token is deprecated
  Replace with:
    1. --slds-g-color-on-surface-2
```

**Before**:
```css
.label-text {
  color: var(--lwc-colorTextDefault);
}
```

**After** (single option → use it):
```css
.label-text {
  color: var(--slds-g-color-on-surface-2, var(--lwc-colorTextDefault));
}
```

---

### Example 4: Modal Header (Surface Context)

**Violation**:
```
modal.css:2:14 error slds/lwc-token-to-slds-hook The '--lwc-colorBackground' token is deprecated
  Replace with:
    1. --slds-g-color-surface-2
    2. --slds-g-color-surface-container-2
```

**Before**:
```css
.slds-modal__header {
  background: var(--lwc-colorBackground);
}
```

**After** (modal parts are surfaces → choose option 1):
```css
.slds-modal__header {
  background: var(--slds-g-color-surface-2, var(--lwc-colorBackground));
}
```

---

## Hardcoded Value Examples

### Example 1: White Background

**Violation**:
```
panel.css:2:20 error slds/no-hardcoded-values Hardcoded color #ffffff should use styling hook
```

**Before**:
```css
.panel {
  background-color: #ffffff;
}
```

**After**:
```css
.panel {
  background-color: var(--slds-g-color-surface-1, #ffffff);
}
```

---

### Example 2: Dark Text

**Violation**:
```
heading.css:2:8 error slds/no-hardcoded-values Hardcoded color #181818 should use styling hook
```

**Before**:
```css
.heading {
  color: #181818;
}
```

**After**:
```css
.heading {
  color: var(--slds-g-color-on-surface-3, #181818);
}
```

---

### Example 3: Secondary Text

**Violation**:
```
caption.css:2:8 error slds/no-hardcoded-values Hardcoded color #706e6b should use styling hook
```

**Before**:
```css
.caption {
  color: #706e6b;
}
```

**After**:
```css
.caption {
  color: var(--slds-g-color-on-surface-1, #706e6b);
}
```

---

### Example 4: Link Color

**Violation**:
```
link.css:2:8 error slds/no-hardcoded-values Hardcoded color #0176d3 should use styling hook
```

**Before**:
```css
.link {
  color: #0176d3;
}

.link:hover {
  color: #014486;
}
```

**After**:
```css
.link {
  color: var(--slds-g-color-accent-2, #0176d3);
}

.link:hover {
  color: var(--slds-g-color-accent-3, #014486);
}
```

---

### Example 5: Gray Background

**Violation**:
```
section.css:2:14 error slds/no-hardcoded-values Hardcoded color #f3f3f3 should use styling hook
```

**Before**:
```css
.section {
  background: #f3f3f3;
}
```

**After** (for page section → surface):
```css
.section {
  background: var(--slds-g-color-surface-2, #f3f3f3);
}
```

**Or** (for card/container):
```css
.card-section {
  background: var(--slds-g-color-surface-container-2, #f3f3f3);
}
```

---

## Combined Example: Full Component Uplift

### Before Uplift

```css
/* productCard.css */
.slds-card {
  background-color: #ffffff;
  border: 1px solid #e0e0e0;
}

.slds-card .slds-card__header {
  background: var(--lwc-colorBackgroundAlt);
  color: #181818;
}

.slds-card .slds-button {
  margin-top: 1rem;
  color: #0176d3;
}
```

```html
<!-- productCard.html -->
<article class="slds-card">
  <header class="slds-card__header">
    <h2>Product Name</h2>
  </header>
  <div class="slds-card__body">
    <button class="slds-button">View Details</button>
  </div>
</article>
```

### After Uplift

```css
/* productCard.css */
.productCard-card {
  background-color: var(--slds-g-color-surface-container-1, #ffffff);
  border: 1px solid #e0e0e0;
}

.productCard-card .productCard-card__header {
  background: var(--slds-g-color-surface-container-2, var(--lwc-colorBackgroundAlt));
  color: var(--slds-g-color-on-surface-3, #181818);
}

.productCard-card .productCard-button {
  margin-top: 1rem;
  color: var(--slds-g-color-accent-2, #0176d3);
}
```

```html
<!-- productCard.html -->
<article class="slds-card productCard-card">
  <header class="slds-card__header productCard-card__header">
    <h2>Product Name</h2>
  </header>
  <div class="slds-card__body">
    <button class="slds-button productCard-button">View Details</button>
  </div>
</article>
```

### Summary of Changes

| Issue | Before | After |
|-------|--------|-------|
| Class override (`.slds-card`) | `.slds-card { }` | `.productCard-card { }` + HTML class |
| Class override (`.slds-card__header`) | `.slds-card__header { }` | `.productCard-card__header { }` + HTML class |
| Class override (`.slds-button`) | `.slds-button { }` | `.productCard-button { }` + HTML class |
| LWC token | `var(--lwc-colorBackgroundAlt)` | `var(--slds-g-color-surface-container-2, var(--lwc-colorBackgroundAlt))` |
| Hardcoded white | `#ffffff` | `var(--slds-g-color-surface-container-1, #ffffff)` |
| Hardcoded dark text | `#181818` | `var(--slds-g-color-on-surface-3, #181818)` |
| Hardcoded blue | `#0176d3` | `var(--slds-g-color-accent-2, #0176d3)` |
