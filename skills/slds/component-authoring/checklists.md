---
title: SLDS Component Validation Checklists
---

# SLDS Component Validation Checklists

Use these checklists to validate SLDS compliance before finalizing any component.

## Priority Legend

- 🔴 **Critical** - Must fix before deployment; violations cause accessibility, theming, or functional issues
- 🟡 **Important** - Should fix; violations affect consistency or maintainability
- 🟢 **Recommended** - Nice to have; improves quality but not blocking

## Contents

| Checklist | When to Use | Priority Focus |
|-----------|-------------|----------------|
| [Pre-Implementation](#pre-implementation-checklist) | Before writing code | Planning |
| [Component Selection](#component-selection-checklist) | Choosing components | Architecture |
| [Theming & Styling](#theming-and-styling-checklist) | Writing CSS | 🔴 Critical |
| [Accessibility](#accessibility-checklist) | All components | 🔴 Critical |
| [Structure](#structure-and-markup-checklist) | Writing HTML | 🟡 Important |
| [State Handling](#state-handling-checklist) | Data components | 🟡 Important |
| [Layout & Responsive](#layout-and-responsiveness-checklist) | Layout work | 🟡 Important |
| [Icons](#icon-usage-checklist) | Using icons | 🟡 Important |
| [Forms](#form-design-checklist) | Form components | 🔴 Critical |
| [Performance](#performance-checklist) | Optimization | 🟢 Recommended |
| [Final Validation](#final-validation-checklist) | Before deployment | All |

---

## Pre-Implementation Checklist

Run through this before writing code:

```
Pre-Implementation:
- [ ] Component intent clearly defined
- [ ] User task/workflow identified
- [ ] Data shape documented
- [ ] Required states identified (loading/empty/error/success)
- [ ] Responsive requirements known
- [ ] Accessibility requirements understood
```

---

## Component Selection Checklist

Verify correct component choice:

```
Component Selection:
- [ ] 🔴 Checked for Lightning Base Component first (if LWC)
- [ ] 🔴 Checked for SLDS Blueprint (if no LBC or non-LWC)
- [ ] 🟡 Documented reason if using custom implementation
- [ ] 🟡 Verified no existing component solves the need
```

---

## Theming and Styling Checklist

Validate all styling decisions:

```
Theming & Styling - Critical:
- [ ] 🔴 All colors use var(--slds-g-color-*, fallback)
- [ ] 🔴 No hard-coded color values (#fff, rgb(), etc.)
- [ ] 🔴 No .slds-* class overrides
- [ ] 🔴 No inline styles
- [ ] 🔴 No !important declarations

Theming & Styling - Important:
- [ ] 🟡 All spacing uses var(--slds-g-spacing-*, fallback) or utility classes
- [ ] 🟡 All typography uses var(--slds-g-font-*, fallback) or utility classes
- [ ] 🟡 All shadows use var(--slds-g-shadow-*, fallback)
- [ ] 🟡 All border-radius uses var(--slds-g-radius-*, fallback)
- [ ] 🟡 No hard-coded spacing values (16px, 1rem)
- [ ] 🟡 Custom classes use proper prefix (my-*, c-*, namespace-*)
- [ ] 🟢 Utility classes used for layout/spacing where possible
```

---

## Accessibility Checklist

Critical for WCAG 2.1 compliance:

```
Accessibility - Labels (Critical):
- [ ] 🔴 All form inputs have visible labels
- [ ] 🔴 All buttons have accessible names (label or aria-label)
- [ ] 🔴 Icon-only buttons have alternative-text or aria-label
- [ ] 🔴 Images have alt text (or empty alt for decorative)
- [ ] 🟡 Tables have proper headers with scope attributes

Accessibility - Keyboard (Critical):
- [ ] 🔴 All interactive elements reachable via Tab
- [ ] 🔴 Tab order is logical (follows visual order)
- [ ] 🔴 Escape closes modals, dropdowns, popovers
- [ ] 🔴 Visible focus ring on all focusable elements
- [ ] 🟡 Enter/Space activates buttons and links
- [ ] 🟡 Arrow keys work in composite widgets (menus, tabs, trees)
- [ ] 🟡 Focus trapped in modals while open
- [ ] 🟡 Focus returns to trigger after modal closes

Accessibility - ARIA (Important):
- [ ] 🟡 role="dialog" on modals with aria-modal="true"
- [ ] 🟡 aria-labelledby points to modal heading
- [ ] 🟡 aria-describedby for additional descriptions
- [ ] 🟡 aria-live regions for dynamic content updates
- [ ] 🟡 aria-invalid="true" on invalid form fields
- [ ] 🟡 aria-expanded on expandable controls

Accessibility - Visual (Critical):
- [ ] 🔴 Color contrast meets WCAG 2.1 (4.5:1 for text, 3:1 for UI)
- [ ] 🔴 Color is not the only indicator of meaning
- [ ] 🔴 Error states have text and/or icon, not just red color
- [ ] 🟡 Focus indicators visible and clear
```

---

## Structure and Markup Checklist

Validate component structure:

```
Structure:
- [ ] 🟡 Semantic HTML elements used (button, nav, article, section)
- [ ] 🟡 Heading hierarchy is logical (h1 → h2 → h3)
- [ ] 🟡 Lists use ul/ol/li appropriately
- [ ] 🟡 Tables used only for tabular data
- [ ] 🟡 Forms use proper fieldset/legend for grouped inputs
- [ ] 🔴 LWC uses lightning-* components where available
- [ ] 🔴 Blueprint follows documented HTML structure exactly
```

---

## State Handling Checklist

Verify all states are covered:

```
State Handling:
- [ ] 🔴 Loading state shows spinner or skeleton
- [ ] 🔴 Error state shows clear error message
- [ ] 🔴 Error messages are actionable (tell user what to do)
- [ ] 🟡 Empty state has helpful illustration/message
- [ ] 🟡 Success feedback provided (toast, inline message)
- [ ] 🟡 Disabled state clearly communicated
- [ ] 🟢 Selected state distinguishable
```

---

## Layout and Responsiveness Checklist

Ensure responsive behavior:

```
Layout:
- [ ] 🟡 Uses SLDS grid system (slds-grid or lightning-layout)
- [ ] 🟡 Content in card containers where appropriate
- [ ] 🟡 Consistent spacing using utility classes
- [ ] 🟡 Actions right-aligned within containers
- [ ] 🔴 No fixed pixel widths (use percentages or sizing utilities)

Responsiveness:
- [ ] 🟡 Mobile-first approach (base styles, then breakpoint modifiers)
- [ ] 🟡 Tested at small breakpoint (768px)
- [ ] 🟡 Tested at medium breakpoint (1024px)
- [ ] 🟡 Tested at large breakpoint (1280px)
- [ ] 🔴 Content reflows appropriately on narrow screens
- [ ] 🔴 Touch targets at least 44px on mobile
- [ ] 🔴 No horizontal scroll on mobile
```

---

## Icon Usage Checklist

Validate icon implementation:

```
Icons:
- [ ] 🔴 Only SLDS icons used (utility, standard, action, custom, doctype)
- [ ] 🔴 <lightning-icon> or <lightning-button-icon> in LWC
- [ ] 🔴 alternative-text provided for meaningful icons
- [ ] 🟡 Empty alternative-text for decorative icons
- [ ] 🟡 Correct icon category for context
- [ ] 🟢 Icon size appropriate for context
- [ ] 🟢 No action icons used in web apps (mobile only)
```

---

## Form Design Checklist

Validate form implementations:

```
Form Structure:
- [ ] 🔴 Lightning Base Components for all inputs (if LWC)
- [ ] 🔴 Visible labels for all inputs
- [ ] 🔴 Required fields indicated with asterisk and text
- [ ] 🟡 slds-form-element wrapper for non-LWC inputs
- [ ] 🟡 Helper text provided where needed
- [ ] 🟡 Correct input types (email, tel, number, date)
- [ ] 🟡 Related inputs grouped with fieldset/legend

Form Validation:
- [ ] 🔴 Client-side validation implemented
- [ ] 🔴 Error messages shown inline near the field
- [ ] 🔴 Error messages are specific and actionable
- [ ] 🔴 Invalid state uses aria-invalid="true"
- [ ] 🟡 Error icon accompanies error text
- [ ] 🟡 Submit button disabled during submission
```

---

## Performance Checklist

Ensure optimal performance:

```
Performance:
- [ ] 🟡 Large lists use virtualization or pagination
- [ ] 🟢 Images are optimized and lazy-loaded
- [ ] 🟢 Unnecessary DOM nodes eliminated
- [ ] 🟢 Event handlers are debounced where appropriate
- [ ] 🟡 No memory leaks (cleanup in disconnectedCallback)
- [ ] 🟢 Minimal custom CSS (utilities preferred)
```

---

## Final Validation Checklist

Run before deployment:

```
Final Validation:
- [ ] 🔴 All Critical (🔴) items from above checklists completed
- [ ] 🔴 SLDS Linter run with no errors
- [ ] 🔴 Tested with keyboard only
- [ ] 🟡 All Important (🟡) items reviewed
- [ ] 🟡 Tested in Lightning Experience
- [ ] 🟡 Tested with screen reader
- [ ] 🟡 Tested at multiple viewport sizes
- [ ] 🟢 No console errors or warnings
```

---

## Quick Reference: Common Violations

| Violation | Priority | Fix |
|-----------|----------|-----|
| Hard-coded color `#ffffff` | 🔴 | Use `var(--slds-g-color-surface-1, #ffffff)` |
| Missing button label | 🔴 | Add `label` attribute or `aria-label` |
| Icon without alt text | 🔴 | Add `alternative-text` attribute |
| Form input without label | 🔴 | Add `label` attribute or visible `<label>` |
| Inline style | 🔴 | Move to component CSS file |
| Hard-coded spacing `16px` | 🟡 | Use `slds-p-around_medium` or `var(--slds-g-spacing-4)` |
| Overriding `.slds-button` | 🟡 | Create `.my-button` class instead |
| Fixed width `width: 300px` | 🟡 | Use `slds-size_*` utilities or percentages |
| `--lwc-*` token as primary | 🟡 | Use `var(--slds-g-*, var(--lwc-*))` |
