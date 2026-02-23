---
name: slds-authoring
description: Build SLDS-compliant LWC and web components with correct styling, accessibility, and UX patterns. Use when creating UI components (modals, forms, tables, cards, buttons), choosing between Lightning Base Components and SLDS Blueprints, applying styling hooks for theming and colors, using SLDS utilities for layout and spacing, or making components WCAG accessible. Triggers include "build a modal", "create a form", "data table", "SLDS colors", "Lightning Web Component".
extends: slds-core
corpus:
  guidance: ../_corpus/guidance/
  metadata: ../_corpus/metadata/
  uses:
    - ../_corpus/guidance/blueprints/index.md
    - ../_corpus/guidance/styling-hooks/index.md
    - ../_corpus/guidance/utilities/
    - ../_corpus/metadata/blueprints/
    - ../_corpus/metadata/icons/
  fallback: ../core/reference/
mcp_tools:
  optional:
    - name: search_artifacts
      fallback: "Use core/reference/decision-trees.md"
    - name: get_artifact
      fallback: "Read from _corpus/guidance/"
    - name: validate_slds_output
      fallback: "Use checklists.md"
---

# SLDS Component Authoring

Create Salesforce Lightning Design System (SLDS) compliant components with correct structure, accessibility, theming, and consistent UX patterns.

> **Note:** This skill targets SLDS 2.0+ with global styling hooks (`--slds-g-*`). For legacy applications using SLDS 1.x, adapt token names accordingly.

## Quick Start

1. **Identify intent** - What user task does this component support?
2. **Check for LBC** - [Lightning Component Library](https://developer.salesforce.com/docs/component-library/overview/components)
3. **If no LBC** - Use [SLDS Blueprint](https://www.lightningdesignsystem.com/components/)
4. **Style with hooks** - `var(--slds-g-color-surface-1, #ffffff)`
5. **Validate** - Run against [checklists.md](checklists.md)

---

## When to Use This Skill

- Building new UI components for Salesforce or SLDS-based applications
- Creating Lightning Web Components (LWC) with proper SLDS integration
- Choosing between Lightning Base Components (LBC), SLDS Blueprints, or custom markup
- Styling or theming UI with SLDS styling hooks and utility classes
- Refactoring components for SLDS compliance or accessibility

## When NOT to Use This Skill

- Non-UI tasks (data processing, backend services, Apex, SOQL)
- UI frameworks incompatible with SLDS (native mobile, non-web)
- Pure design work without implementation

## Inputs Expected

Before generating code, gather:

1. **Framework**: LWC (preferred) or non-LWC (React/Vue/Angular/HTML)
2. **Component intent**: What user task does this component support?
3. **Data shape**: What data will the component display or collect?
4. **States**: Loading, empty, error, success states needed
5. **Constraints**: Responsive requirements, accessibility needs, theming requirements

---

## Component Selection Hierarchy

**Always follow this decision order when building UI:**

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
│    Customization using CSS custom properties                         │
│    Examples: var(--slds-g-color-surface-1), slds-m-around_medium     │
├─────────────────────────────────────────────────────────────────────┤
│ 4. CUSTOM CSS (last resort)                                          │
│    Only when no hook/utility exists for the property                 │
│    Always use hooks for color, spacing, typography values            │
└─────────────────────────────────────────────────────────────────────┘
```

### Decision Tree: LBC vs Blueprint vs Custom

```
Need a UI component?
├─ Building in LWC?
│   ├─ YES → Does a Lightning Base Component exist?
│   │         ├─ YES → Use <lightning-*> component
│   │         └─ NO → Use SLDS Blueprint HTML/CSS
│   └─ NO → Use SLDS Blueprint HTML/CSS
│
└─ Need custom styling?
    ├─ Does a styling hook exist?
    │   ├─ YES → Use var(--slds-g-*, fallback)
    │   └─ NO → Does a utility class exist?
    │           ├─ YES → Use slds-* utility class
    │           └─ NO → Write custom CSS with custom class prefix
```

---

## Core Workflow

Copy this checklist when authoring a new component:

```
Component Authoring Checklist:
- [ ] Step 1: Identify component intent and user task
- [ ] Step 2: Check for Lightning Base Component
- [ ] Step 3: Check for SLDS Blueprint (if no LBC)
- [ ] Step 4: Design component structure
- [ ] Step 5: Apply styling (hooks → utilities → custom)
- [ ] Step 6: Implement accessibility
- [ ] Step 7: Handle all states (loading/empty/error/success)
- [ ] Step 8: Test responsive behavior
- [ ] Step 9: Validate against checklists
```

### Step 1: Identify Intent

Define what user task the component supports:
- "Confirm delete action" → Modal/Dialog
- "Display tabular data with sorting" → Data table
- "Collect contact information" → Form with inputs
- "Show progress through steps" → Progress indicator
- "Navigate between sections" → Tabs or vertical navigation

### Step 2: Check for Lightning Base Component (LWC)

Common LBC mappings by intent:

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

**Reference**: https://developer.salesforce.com/docs/component-library/overview/components

### Step 3: Check for SLDS Blueprint (if no LBC)

When LBC doesn't exist or you're not using LWC, use SLDS Blueprints:

| Pattern | Blueprint |
|---------|-----------|
| Page structure | Page Headers, Panels, Tiles |
| Complex inputs | Dueling Picklist, Lookup |
| Feedback | Alert, Toast, Popover |
| Containers | Expandable Section, Accordion |
| Data display | Feed, Files, Activity Timeline |

**Reference**: https://www.lightningdesignsystem.com/components/

### Step 4: Design Component Structure

**LWC Template Structure:**
```html
<template>
  <lightning-card title="Component Title">
    <div class="slds-p-around_medium">
      <!-- Primary content -->
    </div>
    <div slot="footer">
      <!-- Actions: always right-aligned -->
      <lightning-button label="Cancel" onclick={handleCancel}></lightning-button>
      <lightning-button variant="brand" label="Save" onclick={handleSave}></lightning-button>
    </div>
  </lightning-card>
</template>
```

**Non-LWC Blueprint Structure:**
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

### Step 5: Apply Styling

**Styling Hierarchy:**
1. **Styling hooks first** for themeable values
2. **Utility classes** for layout and spacing
3. **Custom CSS** only when necessary

**Styling Hooks Pattern:**
```css
.my-custom-element {
  /* Use hooks with fallbacks */
  background: var(--slds-g-color-surface-1, #ffffff);
  padding: var(--slds-g-spacing-4, 1rem);
  border-radius: var(--slds-g-radius-border-2, 0.25rem);
  color: var(--slds-g-color-on-surface-1, #181818);
}
```

**Common Utility Classes:**
```html
<!-- Spacing -->
<div class="slds-p-around_medium">Padding all sides</div>
<div class="slds-m-bottom_small">Bottom margin</div>

<!-- Layout -->
<div class="slds-grid slds-wrap slds-gutters">
  <div class="slds-col slds-size_1-of-1 slds-medium-size_1-of-2">
    Responsive column
  </div>
</div>

<!-- Typography -->
<h2 class="slds-text-heading_medium">Heading</h2>
<p class="slds-text-body_regular">Body text</p>
```

### Step 6: Implement Accessibility

**Required for all components:**

```html
<!-- Icon-only buttons need aria-label -->
<lightning-button-icon
  icon-name="utility:close"
  alternative-text="Close dialog"
  onclick={handleClose}>
</lightning-button-icon>

<!-- Form inputs need labels -->
<lightning-input
  label="Email Address"
  type="email"
  required>
</lightning-input>

<!-- Live regions for dynamic updates -->
<div aria-live="polite" aria-atomic="true">
  {statusMessage}
</div>

<!-- Modals need proper focus management -->
<lightning-modal aria-labelledby="modal-heading">
  <lightning-modal-header>
    <h2 id="modal-heading">Modal Title</h2>
  </lightning-modal-header>
</lightning-modal>
```

**Keyboard Navigation Checklist:**
- [ ] All interactive elements reachable via Tab
- [ ] Escape closes modals/dropdowns
- [ ] Enter/Space activates buttons
- [ ] Arrow keys navigate within composite widgets
- [ ] Visible focus ring on all focusable elements

### Step 7: Handle All States

**Required states for data-displaying components:**

```html
<template>
  <!-- Loading state -->
  <template lwc:if={isLoading}>
    <div class="slds-align_absolute-center slds-p-around_large">
      <lightning-spinner alternative-text="Loading"></lightning-spinner>
    </div>
  </template>

  <!-- Error state -->
  <template lwc:elseif={hasError}>
    <div class="slds-illustration slds-illustration_small">
      <div class="slds-text-longform">
        <h3 class="slds-text-heading_medium">Something went wrong</h3>
        <p class="slds-text-body_regular">{errorMessage}</p>
      </div>
    </div>
  </template>

  <!-- Empty state -->
  <template lwc:elseif={isEmpty}>
    <div class="slds-illustration slds-illustration_small">
      <div class="slds-text-longform">
        <h3 class="slds-text-heading_medium">No items found</h3>
        <p class="slds-text-body_regular">Create a new item to get started.</p>
      </div>
    </div>
  </template>

  <!-- Success/Data state -->
  <template lwc:else>
    <!-- Render actual content -->
  </template>
</template>
```

### Step 8: Test Responsive Behavior

Use SLDS responsive utilities:

```html
<!-- Mobile-first sizing -->
<div class="slds-col slds-size_1-of-1 slds-medium-size_1-of-2 slds-large-size_1-of-3">
  <!-- Full width on mobile, half on tablet, third on desktop -->
</div>

<!-- Responsive visibility -->
<div class="slds-hide slds-show_medium">Desktop only</div>
<div class="slds-show slds-hide_medium">Mobile only</div>
```

**Breakpoints:**
- Small: 48em (768px)
- Medium: 64em (1024px)
- Large: 80em (1280px)

---

## Styling Rules

### DO ✅

- Use `var(--slds-g-*)` for colors, spacing, typography, shadows, radius
- Always include fallback values: `var(--slds-g-spacing-4, 1rem)`
- Use utility classes for layout and spacing
- Create custom classes with prefixes: `my-*`, `c-*`, `[namespace]-*`
- Keep component CSS scoped to your component

### DON'T ❌

- Hard-code colors, spacing, or typography values
- Override `.slds-*` classes directly
- Use deprecated `--lwc-*` tokens as primary values
- Use `!important` to override SLDS styles
- Use inline styles

---

## Icon Rules

- Use SLDS icons only: `utility:*`, `standard:*`, `action:*`, `custom:*`, `doctype:*`
- In LWC: `<lightning-icon>` or `<lightning-button-icon>`
- Always provide `alternative-text` for meaningful icons
- Use empty `alternative-text=""` for decorative icons

**Icon categories:**
- **utility**: UI actions (search, close, add, edit)
- **standard**: Salesforce objects (account, contact, opportunity)
- **action**: Quick actions (new_task, log_call)
- **custom**: Custom objects (custom1 through custom113)
- **doctype**: File types (pdf, excel, word)

---

## Form Validation Pattern (LWC)

```javascript
handleSubmit() {
  // Validate all inputs
  const allValid = [...this.template.querySelectorAll('lightning-input')]
    .reduce((valid, input) => input.reportValidity() && valid, true);
  
  if (allValid) {
    // Submit form
    this.dispatchEvent(new CustomEvent('submit', { detail: this.formData }));
  }
}
```

---

## Modal Pattern (LWC)

```javascript
// MyModal.js
import LightningModal from 'lightning/modal';

export default class MyModal extends LightningModal {
  handleConfirm() {
    this.close('confirmed');
  }
  
  handleCancel() {
    this.close('cancelled');
  }
}

// Calling component
import MyModal from 'c/myModal';

async handleOpenModal() {
  const result = await MyModal.open({
    size: 'medium',
    description: 'Modal description for screen readers',
    content: 'Modal content'
  });
  
  if (result === 'confirmed') {
    // Handle confirmation
  }
}
```

---

## Quick Reference: Common Patterns

| Pattern | LWC Solution | Non-LWC Solution |
|---------|--------------|------------------|
| Button | `<lightning-button>` | `<button class="slds-button slds-button_brand">` |
| Input | `<lightning-input>` | `<input class="slds-input">` with form-element wrapper |
| Card | `<lightning-card>` | `<article class="slds-card">` |
| Modal | `<lightning-modal>` | `<section class="slds-modal">` with backdrop |
| Table | `<lightning-datatable>` | `<table class="slds-table slds-table_bordered">` |
| Spinner | `<lightning-spinner>` | `<div class="slds-spinner">` |
| Icon | `<lightning-icon>` | SVG with `slds-icon` class |

---

## MCP Tool Integration

When available, use MCP tools to look up SLDS resources:

- **Styling hooks lookup** - Find available hooks for a CSS property
- **Component lookup** - Check for existing Blueprint patterns
- **Utility class search** - Find spacing, layout, typography utilities
- **Icon search** - Find appropriate SLDS icons by keyword

## Validation

Before finalizing components, run SLDS Linter:

```bash
npx @salesforce-ux/slds-linter@latest lint ./src/components
```

---

## Output Artifacts

When component authoring is complete, the following files are created:

**LWC Components:**
| File | Purpose |
|------|---------|
| `componentName.html` | Template markup |
| `componentName.js` | Controller logic |
| `componentName.css` | Custom styles (if needed) |
| `componentName.js-meta.xml` | LWC metadata |

**Non-LWC Components:**
| File | Purpose |
|------|---------|
| Component file | `.jsx`, `.vue`, or `.html` |
| Styles | `.css` or embedded styles |

---

## Additional References

- [workflow.md](workflow.md) - Detailed step-by-step authoring process
- [examples.md](examples.md) - Complete prompt/response examples
- [checklists.md](checklists.md) - Detailed validation checklists
- [patterns.md](patterns.md) - Component selection patterns by use case

## External Resources

- **Lightning Components**: https://developer.salesforce.com/docs/component-library/overview/components
- **SLDS Website**: https://www.lightningdesignsystem.com/
- **Styling Hooks**: https://www.lightningdesignsystem.com/2e1ef8501/p/591960-global-styling-hooks
- **SLDS Linter**: https://developer.salesforce.com/docs/platform/slds-linter/guide
