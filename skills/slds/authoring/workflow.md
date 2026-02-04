# SLDS Component Authoring Workflow

Detailed step-by-step process for creating SLDS-compliant components. This document provides structured guidance for the workflow referenced in [SKILL.md](SKILL.md).

---

## Pre-flight Checks

Before starting, gather context:

```bash
# Check for existing design plan
[ -f .planning/DESIGN-PLAN.md ] && echo "DESIGN_PLAN=true" || echo "DESIGN_PLAN=false"

# Check for brand tokens
[ -f .planning/brand/tokens.json ] && echo "BRAND_TOKENS=true" || echo "BRAND_TOKENS=false"
```

If design plan exists, reference it for component specifications.

---

## Phase 1: Requirements Gathering

### Structured Questioning

Use AskQuestion to gather component requirements:

```
header: "Component Framework"
question: "What framework are you using?"
options:
  - label: "LWC (Lightning Web Components)"
    description: "Building for Salesforce platform"
  - label: "React"
    description: "Using React with SLDS"
  - label: "Vue/Angular/Other"
    description: "Other framework with SLDS CSS"
  - label: "Plain HTML/CSS"
    description: "No framework, static markup"
```

```
header: "Component Type"
question: "What type of component are you building?"
options:
  - label: "Form/Input"
    description: "Data collection (text, select, checkbox, etc.)"
  - label: "Display/Content"
    description: "Data display (card, table, list, etc.)"
  - label: "Navigation"
    description: "Navigation (tabs, menu, breadcrumbs, etc.)"
  - label: "Feedback"
    description: "User feedback (modal, toast, alert, etc.)"
  - label: "Layout"
    description: "Page structure (grid, container, etc.)"
  - label: "Other"
    description: "I'll describe what I need"
```

### Freeform Questions

Ask naturally based on context:

1. "What user task does this component support?"
2. "What data will the component display or collect?"
3. "What states need to be handled? (loading, empty, error, success)"
4. "Are there specific accessibility requirements?"
5. "Does this need to be responsive? What breakpoints matter?"

### Store Context

Document gathered requirements:

```markdown
## Component Requirements

- **Intent**: [What user task this supports]
- **Framework**: [LWC / React / Vue / HTML]
- **Type**: [Form / Display / Navigation / Feedback / Layout]
- **Data**: [What data is displayed/collected]
- **States**: [loading, empty, error, success, ...]
- **Accessibility**: [WCAG level, specific needs]
- **Responsive**: [Breakpoints, behavior]
```

---

## Phase 2: Component Selection

### Check for Lightning Base Component (LWC Only)

If framework is LWC, check the Lightning Component Library:

| Intent | Lightning Base Component |
|--------|-------------------------|
| Button actions | `<lightning-button>`, `<lightning-button-group>` |
| Form inputs | `<lightning-input>`, `<lightning-textarea>`, `<lightning-combobox>` |
| Data tables | `<lightning-datatable>` |
| Content containers | `<lightning-card>` |
| Dialogs/Modals | `<lightning-modal>`, `<lightning-dialog>` |
| Confirmations | `<lightning-confirm>`, `<lightning-prompt>` |
| Navigation | `<lightning-tabset>`, `<lightning-vertical-navigation>` |
| Progress | `<lightning-progress-indicator>`, `<lightning-spinner>` |
| Formatted output | `<lightning-formatted-*>` components |
| Icons | `<lightning-icon>`, `<lightning-button-icon>` |

**If LBC exists**: Use it. Proceed to Phase 4 (Styling).

**If no LBC**: Proceed to Phase 3 (Blueprint).

### Check for SLDS Blueprint

For non-LWC or when no LBC exists:

| Pattern | Blueprint |
|---------|-----------|
| Page structure | Page Headers, Panels, Tiles |
| Complex inputs | Dueling Picklist, Lookup |
| Feedback | Alert, Toast, Popover |
| Containers | Expandable Section, Accordion |
| Data display | Feed, Files, Activity Timeline |

**Reference**: https://www.lightningdesignsystem.com/components/

---

## Phase 3: Structure Design

### LWC Template Structure

```html
<template>
  <!-- Loading State -->
  <template lwc:if={isLoading}>
    <div class="slds-align_absolute-center slds-p-around_large">
      <lightning-spinner alternative-text="Loading"></lightning-spinner>
    </div>
  </template>

  <!-- Error State -->
  <template lwc:elseif={hasError}>
    <div class="slds-illustration slds-illustration_small">
      <div class="slds-text-longform">
        <h3 class="slds-text-heading_medium">Something went wrong</h3>
        <p class="slds-text-body_regular">{errorMessage}</p>
      </div>
    </div>
  </template>

  <!-- Empty State -->
  <template lwc:elseif={isEmpty}>
    <div class="slds-illustration slds-illustration_small">
      <div class="slds-text-longform">
        <h3 class="slds-text-heading_medium">No items found</h3>
        <p class="slds-text-body_regular">Create a new item to get started.</p>
      </div>
    </div>
  </template>

  <!-- Data/Success State -->
  <template lwc:else>
    <!-- Main component content -->
  </template>
</template>
```

### Non-LWC Blueprint Structure

Use exact SLDS Blueprint markup:

```html
<article class="slds-card">
  <div class="slds-card__header slds-grid">
    <header class="slds-media slds-media_center slds-has-flexi-truncate">
      <div class="slds-media__body">
        <h2 class="slds-card__header-title">
          <span>Card Title</span>
        </h2>
      </div>
    </header>
  </div>
  <div class="slds-card__body slds-card__body_inner">
    <!-- Content -->
  </div>
  <footer class="slds-card__footer">
    <!-- Actions -->
  </footer>
</article>
```

---

## Phase 4: Styling

### Styling Decision Tree

For each CSS property:

1. **Does a styling hook exist?**
   - Yes → Use `var(--slds-g-*, fallback)`
   - No → Continue to step 2

2. **Does a utility class exist?**
   - Yes → Use `slds-*` utility class in HTML
   - No → Continue to step 3

3. **Write custom CSS**
   - Use component-prefixed class name
   - Use hooks for color, spacing, typography values

### MCP Tool Integration

Use MCP tools to find styling hooks:

```
# Find color hooks
explore_slds_styling({ search: 'surface' })
explore_slds_styling({ prefix: '--slds-g-color-' })

# Find spacing hooks
explore_slds_styling({ search: 'spacing' })
explore_slds_styling({ prefix: '--slds-g-spacing-' })

# Get comprehensive guidance
guide_slds_styling({ topic: 'colors' })
guide_slds_styling({ topic: 'typography' })
```

### Common Styling Patterns

**Background colors:**
```css
.myComponent {
  background: var(--slds-g-color-surface-1, #ffffff);
}
```

**Text colors:**
```css
.myComponent-heading {
  color: var(--slds-g-color-on-surface-1, #181818);
}
.myComponent-body {
  color: var(--slds-g-color-on-surface-2, #444444);
}
```

**Spacing:**
```css
.myComponent {
  padding: var(--slds-g-spacing-4, 1rem);
  margin-bottom: var(--slds-g-spacing-3, 0.75rem);
}
```

**Or use utility classes:**
```html
<div class="slds-p-around_medium slds-m-bottom_small">
```

---

## Phase 5: Accessibility

### Required Checks

**Labels:**
- [ ] All form inputs have visible labels
- [ ] All buttons have accessible names
- [ ] Icon-only buttons have `alternative-text` or `aria-label`
- [ ] Images have alt text

**Keyboard:**
- [ ] All interactive elements reachable via Tab
- [ ] Tab order follows visual order
- [ ] Escape closes modals/dropdowns
- [ ] Visible focus ring on focusable elements

**ARIA:**
- [ ] Modals have `role="dialog"` and `aria-modal="true"`
- [ ] Dynamic content uses `aria-live` regions
- [ ] Invalid inputs have `aria-invalid="true"`

### Implementation Patterns

**Icon-only button:**
```html
<lightning-button-icon
  icon-name="utility:close"
  alternative-text="Close dialog"
  onclick={handleClose}>
</lightning-button-icon>
```

**Form input:**
```html
<lightning-input
  label="Email Address"
  type="email"
  required>
</lightning-input>
```

**Live region:**
```html
<div aria-live="polite" aria-atomic="true">
  {statusMessage}
</div>
```

---

## Phase 6: State Handling

### Required States

| State | When | UI Pattern |
|-------|------|------------|
| Loading | Fetching data | `<lightning-spinner>` |
| Error | Operation failed | Illustration + message + retry button |
| Empty | No data exists | Illustration + message + create button |
| Success | Operation complete | Toast or inline message |
| Disabled | Action not available | Disabled attribute + reduced opacity |

### Implementation

```javascript
// contactsTable.js
export default class ContactsTable extends LightningElement {
  @track isLoading = true;
  @track error;
  @track contacts = [];

  @wire(getContacts)
  wiredContacts(result) {
    this.isLoading = false;
    if (result.data) {
      this.contacts = result.data;
      this.error = undefined;
    } else if (result.error) {
      this.error = result.error.body?.message || 'An error occurred';
      this.contacts = [];
    }
  }

  get isEmpty() {
    return !this.isLoading && !this.error && this.contacts.length === 0;
  }
  
  get hasError() {
    return !this.isLoading && this.error;
  }
}
```

---

## Phase 7: Responsive Design

### Breakpoints

| Name | Min Width | Usage |
|------|-----------|-------|
| Small | 48em (768px) | Tablets |
| Medium | 64em (1024px) | Laptops |
| Large | 80em (1280px) | Desktops |

### Responsive Patterns

**Grid sizing:**
```html
<div class="slds-col slds-size_1-of-1 slds-medium-size_1-of-2 slds-large-size_1-of-3">
  <!-- Full on mobile, half on tablet, third on desktop -->
</div>
```

**Visibility:**
```html
<div class="slds-hide slds-show_medium">Desktop only</div>
<div class="slds-show slds-hide_medium">Mobile only</div>
```

---

## Phase 8: Validation

### Run SLDS Linter

```bash
npx @salesforce-ux/slds-linter@latest lint ./src/components
```

### Validation Checklist

Use [checklists.md](checklists.md) for complete validation.

**Quick check:**
- [ ] No `.slds-*` class overrides in CSS
- [ ] No hardcoded colors, use styling hooks
- [ ] All styling hooks have fallbacks
- [ ] All form inputs have labels
- [ ] All interactive elements keyboard accessible
- [ ] All states handled (loading, empty, error, success)

---

## Phase 9: Output Artifacts

### Required Files

For LWC:
- `componentName.html` — Template
- `componentName.js` — Controller
- `componentName.css` — Styles (if needed)
- `componentName.js-meta.xml` — Metadata

For non-LWC:
- Component file (`.jsx`, `.vue`, `.html`)
- Styles (`.css` or in component)

### Component Documentation

Create inline documentation:

```javascript
/**
 * ContactForm - Collects contact information
 * 
 * @fires save - When form is submitted successfully
 * @fires cancel - When user cancels
 * 
 * States: loading, empty, error, success
 * Accessibility: WCAG AA compliant
 */
export default class ContactForm extends LightningElement {
```

---

## Completion Summary

When component is complete, present:

```
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 COMPONENT CREATED ✓
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

**[ComponentName]**

| Property | Value |
|----------|-------|
| Framework | LWC |
| Type | Form |
| Base Component | lightning-input, lightning-button |
| States Handled | loading, error, success |
| Accessibility | WCAG AA |

## Files Created

| File | Purpose |
|------|---------|
| contactForm.html | Template |
| contactForm.js | Controller |
| contactForm.css | Custom styles |
| contactForm.js-meta.xml | Metadata |

## Validation

- [x] SLDS Linter: Passed
- [x] Accessibility: Labels, keyboard, ARIA
- [x] States: All handled
- [x] Responsive: Tested at 3 breakpoints
```
