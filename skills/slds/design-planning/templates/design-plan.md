# Design Plan: [PROJECT_NAME]

> Generated: [DATE]
> Status: Draft

---

## Overview

| Property | Value |
|----------|-------|
| **Goal** | [Brief description of what this design achieves] |
| **Platform** | [Web / Mobile / Both] |
| **Design System** | [SLDS / Custom / Other - to be mapped] |
| **Complexity** | [Static / Interactive / Data-driven] |
| **Accessibility** | [WCAG AA / AAA / Basic] |

### Context

[2-3 sentences about the project context, user needs, and design goals]

### Inputs Analyzed

- [ ] Screenshots: [count or "none"]
- [ ] Figma: [link or "none"]
- [ ] URL: [link or "none"]
- [ ] Text description: [yes/no]

---

## Design Tokens (Semantic)

### Colors

| Token | Value | Usage |
|-------|-------|-------|
| `--color-primary` | [hex] | Primary actions, links, focus states |
| `--color-secondary` | [hex] | Secondary actions, supporting elements |
| `--color-accent` | [hex] | Highlights, call-to-action emphasis |
| `--color-surface-1` | [hex] | Page background |
| `--color-surface-2` | [hex] | Card/container backgrounds |
| `--color-surface-3` | [hex] | Elevated surfaces, dropdowns |
| `--color-on-surface-1` | [hex] | Primary text (headings) |
| `--color-on-surface-2` | [hex] | Secondary text (body) |
| `--color-on-surface-3` | [hex] | Tertiary text (captions, muted) |
| `--color-border` | [hex] | Default borders, dividers |
| `--color-success` | [hex] | Success states, confirmations |
| `--color-warning` | [hex] | Warning states, cautions |
| `--color-error` | [hex] | Error states, destructive actions |
| `--color-info` | [hex] | Informational states |

### Typography

| Token | Value | Usage |
|-------|-------|-------|
| `--font-family-base` | [font stack] | Body text, UI elements |
| `--font-family-heading` | [font stack] | Headings (or "inherit") |
| `--font-family-mono` | [font stack] | Code, technical content |
| `--font-size-xs` | [px] | Captions, labels |
| `--font-size-sm` | [px] | Secondary text, metadata |
| `--font-size-md` | [px] | Body text (base) |
| `--font-size-lg` | [px] | Lead text, emphasis |
| `--font-size-xl` | [px] | Section headings |
| `--font-size-2xl` | [px] | Page headings |
| `--font-size-3xl` | [px] | Hero headings |
| `--font-weight-normal` | [number] | Body text |
| `--font-weight-medium` | [number] | Emphasis |
| `--font-weight-semibold` | [number] | Buttons, labels |
| `--font-weight-bold` | [number] | Headings |
| `--line-height-tight` | [ratio] | Headings, compact text |
| `--line-height-normal` | [ratio] | Body text (base) |
| `--line-height-relaxed` | [ratio] | Long-form content |

### Spacing

| Token | Value | Usage |
|-------|-------|-------|
| `--spacing-xs` | [px] | Tight grouping, icon gaps |
| `--spacing-sm` | [px] | Related element spacing |
| `--spacing-md` | [px] | Component internal padding |
| `--spacing-lg` | [px] | Section spacing |
| `--spacing-xl` | [px] | Major section breaks |
| `--spacing-2xl` | [px] | Page-level spacing |

### Border Radius

| Token | Value | Usage |
|-------|-------|-------|
| `--radius-none` | 0 | Sharp corners |
| `--radius-sm` | [px] | Subtle rounding |
| `--radius-md` | [px] | Standard components |
| `--radius-lg` | [px] | Cards, containers |
| `--radius-xl` | [px] | Modals, large surfaces |
| `--radius-full` | 9999px | Pills, avatars |

### Shadows

| Token | Value | Usage |
|-------|-------|-------|
| `--shadow-sm` | [shadow def] | Subtle elevation |
| `--shadow-md` | [shadow def] | Cards, dropdowns |
| `--shadow-lg` | [shadow def] | Modals, popovers |
| `--shadow-xl` | [shadow def] | Floating elements |

---

## Component Inventory

### Summary

| Category | Components | Priority |
|----------|------------|----------|
| Navigation | [count] | [phase] |
| Actions | [count] | [phase] |
| Inputs | [count] | [phase] |
| Display | [count] | [phase] |
| Feedback | [count] | [phase] |
| Layout | [count] | [phase] |

---

### Navigation Components

<!-- Copy component-spec.md template for each component -->

#### [Component Name]

- **Type**: [navigation | header | sidebar | breadcrumbs | tabs | pagination]
- **Priority**: Phase [N]

**Variants:**
- [Variant 1]: [description]
- [Variant 2]: [description]

**States:**
- [ ] Default
- [ ] Hover
- [ ] Focus
- [ ] Active
- [ ] Disabled

**Visual Properties:**
| Property | Value | Token |
|----------|-------|-------|
| Background | [value] | [token] |
| Text Color | [value] | [token] |
| Border | [value] | [token] |

**Accessibility:**
- Role: [role]
- Keyboard: [interactions]
- ARIA: [attributes]

---

### Action Components

#### [Button Component]

- **Type**: button
- **Priority**: Phase 2

**Variants:**
- Primary: Main call-to-action
- Secondary: Alternative actions
- Tertiary: Low-emphasis actions
- Destructive: Delete/remove actions

**Sizes:**
- Small: [height]px, padding [x]px [y]px
- Medium: [height]px, padding [x]px [y]px (default)
- Large: [height]px, padding [x]px [y]px

**States:**
- [ ] Default
- [ ] Hover
- [ ] Focus
- [ ] Active
- [ ] Disabled
- [ ] Loading

**Visual Properties:**
| Variant | Background | Text | Border |
|---------|------------|------|--------|
| Primary | --color-primary | --color-on-primary | none |
| Secondary | transparent | --color-primary | --color-primary |
| Tertiary | transparent | --color-on-surface-2 | none |
| Destructive | --color-error | white | none |

**Content:**
- Required: Label text
- Optional: Icon (left or right)

**Accessibility:**
- Role: button
- Keyboard: Enter/Space to activate
- Focus: Visible ring, --color-primary at 50% opacity

---

### Input Components

#### [Input Component]

- **Type**: text input
- **Priority**: Phase 2

**Variants:**
- Text: Standard text input
- Email: Email validation
- Password: Obscured entry
- Search: With search icon

**States:**
- [ ] Empty
- [ ] Filled
- [ ] Focus
- [ ] Disabled
- [ ] Error
- [ ] Success

**Visual Properties:**
| State | Border | Background | Label |
|-------|--------|------------|-------|
| Empty | --color-border | --color-surface-1 | --color-on-surface-3 |
| Focus | --color-primary | --color-surface-1 | --color-primary |
| Error | --color-error | --color-surface-1 | --color-error |

**Content:**
- Label (required)
- Placeholder (optional)
- Helper text (optional)
- Error message (conditional)

**Accessibility:**
- Label association via `for`/`id`
- aria-describedby for helper/error text
- aria-invalid for error state

---

### Display Components

<!-- Add cards, tables, lists, badges, etc. -->

---

### Feedback Components

<!-- Add alerts, toasts, modals, tooltips, etc. -->

---

### Layout Components

<!-- Add containers, grids, dividers, etc. -->

---

## Layout Specifications

### Grid System

| Property | Value |
|----------|-------|
| Columns | [12 / 16 / custom] |
| Gutter | [px] |
| Margin | [px] (mobile) / [px] (desktop) |
| Max Width | [px] |

### Breakpoints

| Name | Min Width | Typical Devices |
|------|-----------|-----------------|
| xs | 0 | Small phones |
| sm | [px] | Large phones |
| md | [px] | Tablets |
| lg | [px] | Laptops |
| xl | [px] | Desktops |
| 2xl | [px] | Large screens |

### Container Widths

| Breakpoint | Container Max |
|------------|---------------|
| sm | 100% |
| md | [px] |
| lg | [px] |
| xl | [px] |

---

## Implementation Phases

### Phase 1: Foundation
**Goal**: Establish design tokens and base styles

- [ ] Set up CSS custom properties for all tokens
- [ ] Create typography base styles
- [ ] Set up color utilities
- [ ] Configure spacing scale
- [ ] Set up build/compile process

**Outputs:**
- `tokens.css` or equivalent
- Base stylesheet
- Typography styles

---

### Phase 2: Core Components
**Goal**: Build atomic, reusable components

**Components:**
- [ ] Button (all variants)
- [ ] Input (all variants)
- [ ] Typography components (headings, text, labels)
- [ ] Icon system

**Dependencies:** Phase 1 complete

---

### Phase 3: Composite Components
**Goal**: Build components that combine core elements

**Components:**
- [ ] Cards
- [ ] Form layouts
- [ ] Navigation components
- [ ] List items

**Dependencies:** Phase 2 complete

---

### Phase 4: Complex Components
**Goal**: Build multi-element interactive components

**Components:**
- [ ] Modals/Dialogs
- [ ] Data tables
- [ ] Dropdown menus
- [ ] Date pickers

**Dependencies:** Phases 2-3 complete

---

### Phase 5: Page Layouts
**Goal**: Assemble components into full page templates

**Layouts:**
- [ ] [Layout 1 name]
- [ ] [Layout 2 name]

**Dependencies:** All component phases complete

---

### Phase 6: Polish
**Goal**: Add refinements and interactions

- [ ] Micro-interactions
- [ ] Transitions/animations
- [ ] Loading states
- [ ] Empty states
- [ ] Error states

---

## Accessibility Requirements

### Color & Contrast
- [ ] Text contrast meets WCAG AA (4.5:1 for normal text)
- [ ] Large text contrast meets WCAG AA (3:1)
- [ ] UI component contrast meets 3:1
- [ ] Color not sole indicator of state

### Keyboard
- [ ] All interactive elements focusable
- [ ] Visible focus indicators
- [ ] Logical tab order
- [ ] No keyboard traps
- [ ] Skip links provided

### Screen Readers
- [ ] Semantic HTML structure
- [ ] ARIA labels where needed
- [ ] Live regions for dynamic content
- [ ] Meaningful link/button text

### Motion
- [ ] Respects prefers-reduced-motion
- [ ] No auto-playing animations
- [ ] Pause controls for moving content

---

## Next Steps

| Action | Description |
|--------|-------------|
| Extract brand tokens | Use `brand-extraction` skill if tokens not yet created |
| Build components | Use `slds-component-authoring` skill for implementation |
| Start Phase 1 | Begin implementing foundation tokens |
| Review with team | Share plan for feedback |

---

## Revision History

| Date | Change | Author |
|------|--------|--------|
| [DATE] | Initial plan created | [Agent] |

---

*This plan uses semantic, framework-agnostic specifications. Use the `slds-component-authoring` skill to implement components with Salesforce Lightning Design System.*
