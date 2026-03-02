---
id: slds.guidance.design
title: General Design Guidelines
description: UX principles and visual design guidelines for SLDS-compliant enterprise software
summary: "Comprehensive design guidelines covering UX principles, visual design (grid system, card alignment, spacing, icons), component usage, interaction patterns, form design, feedback, layout responsiveness, and theming."

artifact_type: guide
domain: design
topic: design

content_format: structured
complexity: foundational
audience: [designer, implementer]

tasks: [learn, design, implement]

tags: [design, ux, visual-design, grid, layout, theming]
keywords: [UX principles, visual design, grid system, card alignment, spacing, icons, component usage, interaction patterns, form design, responsiveness, theming]
---

# Design Guidance for SLDS Implementation

**Purpose:** This document provides foundational design principles and UX guidance for creating interfaces with the Salesforce Lightning Design System. When designing SLDS experiences, follow these guidelines to ensure visual consistency, accessibility, and alignment with Salesforce platform standards. For technical implementation details, refer to the companion Development Guidance document.

---

## Core Principles

When designing with SLDS, adhere to these foundational principles:

1. **Prioritize intuitive navigation.** Interfaces should be easy to learn, understand, and navigate without explicit instruction. Design patterns must be discoverable and predictable across all user flows.

2. **Practice progressive disclosure.** Present only essential information and actions initially. Reveal complexity gradually as users need it to prevent cognitive overload and maintain focus.

3. **Use space strategically.** Spacing, layouts, and data density directly impact clarity. Apply consistent spacing to create visual rhythm and establish clear relationships between elements.

4. **Maintain interaction consistency.** Use consistent interaction patterns across flows, applications, and pages. Users should be able to transfer learned behaviors between different parts of the system.

5. **Design for all users.** Accessibility is a fundamental requirement, not an optional enhancement. Every design decision must consider users of assistive technologies and varying abilities.

---

## Visual Design Philosophy

When establishing visual design patterns, follow these guidelines to create cohesive, purposeful interfaces.

### Information Hierarchy

Visual hierarchy guides users through content efficiently. When establishing hierarchy:

- **Heading levels** create structure and enable scanning. Use the typography scale consistently to differentiate content importance.
- **Card containers** serve as the primary content wrapper pattern. Group related content within cards to establish clear visual boundaries.
- **Color and emphasis** draw attention to key actions and information. Apply accent colors sparingly to maintain their effectiveness.

### Color Distribution

When applying color to interfaces, maintain the 85-5-10 distribution rule:

| Category | Percentage | Purpose |
|----------|------------|---------|
| Foundation | 85% | Neutral backgrounds, surfaces, structural elements |
| Accents | 5% | Primary actions, selected states, critical CTAs |
| Expressive | 10% max | Data visualization, custom branding, app-specific highlights |

**Requirement:** Color must never be the sole indicator of meaning, status, or required action. Always pair color with text labels, icons, or patterns.

### Spacing and Rhythm

When applying spacing to layouts:

- **Small spacing** is appropriate for compact, data-dense layouts where screen real estate is limited.
- **Medium spacing** serves as the standard default for most interface contexts.
- **Large spacing** creates visual separation between major sections and content groups.

All spacing follows the SLDS base-8 grid system, where values are multiples or fractions of 8 pixels. This mathematical foundation ensures consistent spacing relationships throughout the interface.

---

## Layout and Composition

When designing page and component layouts, apply these structural principles.

### Grid System Concepts

SLDS uses a responsive base-8 grid system. Understanding macro and micro layout patterns ensures proper structure:

**Macro layouts** define the overall page structure:
- Page-level content organization
- Multiple card arrangements
- Navigation and content area relationships
- Viewport edge spacing (content never touches viewport edges)

**Micro layouts** define content structure within containers:
- Content arrangement within cards
- Form field organization
- Button group alignment
- Text and icon spacing

### Card Layout Principles

When designing with cards:

- **Vertical stacking:** Cards stacked vertically must align within a grid column.
- **Horizontal arrangement:** Adjacent cards in multiple columns must be horizontally aligned.
- **Consistent height:** Horizontally adjacent cards should maintain equal height to prevent irregular gaps.
- **Edge spacing:** Layouts must include spacing between viewport edges and content. Cards should never touch the viewport boundary.

### Button and Action Placement

When positioning interactive elements:

- Buttons and actions should be right-aligned and positioned along the right side of containers.
- This consistent placement creates predictable discovery patterns for users.
- Primary actions should be visually distinct from secondary actions through variant styling.

---

## Component Selection Strategy

When selecting components for a design, consider the user context and interaction requirements.

### Cards and Containers

When content requires grouping:
- Use cards as the default content wrapper pattern for most use cases.
- Cards provide visual boundaries, surface elevation, and consistent internal spacing.
- Reserve custom containers only when card patterns do not meet specific requirements.

### Modals and Dialogs

When interrupting the user flow:
- Use modal dialogs for focused, interruptive tasks requiring user decision or input.
- Modals block underlying content interaction until dismissed.
- Reserve modals for tasks that require completion before returning to the main flow.

### Toast Notifications

When providing transient feedback:
- Use toast notifications for system feedback that does not require user action.
- Toasts appear temporarily and should not contain critical information.
- Success, error, and warning toasts communicate operation results.

### Forms and Inputs

When collecting user data:
- Group related inputs logically using visual proximity and spacing.
- Every input field must have a persistent label (placeholder text alone is insufficient).
- Validation errors must be displayed inline with clear, actionable guidance.
- Use appropriate input types and patterns based on the expected data format.

---

## Iconography Guidelines

When using icons in designs, follow these platform and context guidelines.

### Icon Categories and Usage

| Icon Category | Appropriate Usage | Restrictions |
|---------------|-------------------|--------------|
| Standard Object | Adjacent to record titles, object identification | Object-specific contexts only |
| Utility | General UI needs, actions, navigation, status | Most common choice for web interfaces |
| Action | Native mobile applications | Never use in web applications |
| Custom | Custom objects, app-specific needs | When standard icons don't apply |
| Doctype | File type identification | Document and file contexts only |

**Platform restriction:** Action icons are designed exclusively for native mobile applications. When designing web interfaces, select from Utility or other appropriate categories.

---

## Interaction Design Patterns

When designing interactive experiences, ensure all elements respond appropriately to user input.

### State Requirements

Every interactive element must have clearly defined states:

| State | Visual Indication | Purpose |
|-------|------------------|---------|
| Default | Base appearance | Normal, ready state |
| Hover | Subtle visual change | Indicates interactivity on mouse-enabled devices |
| Focus | Visible focus ring | Essential for keyboard navigation accessibility |
| Active/Pressed | Visual feedback | Confirms user action is registering |
| Disabled | Reduced contrast/opacity | Indicates unavailable interaction |

### Loading and Progress

When operations take time:
- Display spinners for indeterminate loading states.
- Use skeleton screens to indicate content structure while loading.
- Provide progress indicators for operations with known duration.

### Empty and Error States

When content is unavailable:
- Design empty states that guide users toward appropriate actions.
- Error states must be clear, actionable, and never blame the user.
- Use SLDS illustrations where appropriate for empty state messaging.

---

## Accessibility Intent

When designing accessible interfaces, ensure every user can perceive, understand, navigate, and interact with content regardless of ability or device.

### Visual Accessibility

When applying visual design:
- All text and interactive elements must meet WCAG 2.1 AA contrast requirements.
- Text on backgrounds requires minimum 4.5:1 contrast ratio.
- UI elements and graphical objects require minimum 3:1 contrast ratio.
- Never use color alone to convey meaning, status, or required action.

### Interaction Accessibility

When designing interactive patterns:
- Every mouse interaction must have an equivalent keyboard interaction.
- Focus states must be clearly visible on all interactive elements.
- Tab order must follow logical visual and reading order.
- Links within body text must be distinguishable by both color and underline.

### Content Accessibility

When authoring content:
- Write clear, concise labels that describe element purpose.
- Provide text alternatives for all meaningful images and icons.
- Use semantic heading structure to enable content navigation.
- Ensure form fields have descriptive, persistent labels.

---

## Responsive Design Principles

When designing for multiple devices and viewport sizes, ensure interfaces adapt gracefully.

### Breakpoint Strategy

When planning responsive layouts:
- Design for mobile-first, then enhance for larger viewports.
- Test designs at all standard breakpoints (mobile, tablet, desktop).
- Content should reflow predictably as viewport size changes.
- Critical actions should remain accessible at all viewport sizes.

### Sizing Constraints

When specifying dimensions:
- Avoid fixed pixel widths that prevent responsive adaptation.
- Use percentage-based or fluid sizing where possible.
- Ensure content remains readable and usable when zoomed to 200%.
- Touch targets must be at least 44×44 points on mobile devices.

---

## Design Validation Workflow

When finalizing designs for handoff, follow this validation sequence.

### Step 1: Hierarchy Review

Verify the visual hierarchy communicates content importance:
- Is the most important content immediately visible?
- Do heading levels establish clear structure?
- Are related items visually grouped?

### Step 2: Consistency Audit

Verify design patterns are applied consistently:
- Are spacing values from the SLDS scale?
- Do similar elements use the same styling patterns?
- Are interaction patterns consistent across the design?

### Step 3: Accessibility Check

Verify accessibility requirements are met:
- Do all color combinations meet contrast requirements?
- Are focus states defined for all interactive elements?
- Does color usage include secondary indicators?

### Step 4: Responsiveness Review

Verify designs work across viewport sizes:
- Does the layout adapt at all standard breakpoints?
- Is critical functionality accessible on mobile?
- Does content remain readable when zoomed?

---

## Pre-Implementation Checklist

Before handing off designs for development, verify:

| Requirement | Status |
|-------------|--------|
| **Visual Hierarchy** | |
| Heading levels establish clear content structure | [ ] |
| Card containers used for primary content grouping | [ ] |
| Color distribution follows 85-5-10 guideline | [ ] |
| Accent colors used sparingly for meaningful emphasis | [ ] |
| **Layout and Spacing** | |
| Spacing values align with SLDS base-8 grid | [ ] |
| Macro layout defines clear page structure | [ ] |
| Micro layout organizes content within containers | [ ] |
| Viewport edge spacing prevents content from touching edges | [ ] |
| **Component Selection** | |
| Appropriate component patterns selected for each use case | [ ] |
| All interactive states defined (default, hover, focus, active, disabled) | [ ] |
| Empty, loading, and error states designed | [ ] |
| Action icons excluded from web application designs | [ ] |
| **Accessibility** | |
| All color combinations meet contrast requirements | [ ] |
| Color not used as sole meaning indicator | [ ] |
| Focus states visible on all interactive elements | [ ] |
| Labels present for all form inputs (not just placeholders) | [ ] |
| Heading structure enables content navigation | [ ] |
| **Responsiveness** | |
| Designs tested at standard breakpoints | [ ] |
| Touch targets meet minimum size requirements (44×44pt) | [ ] |
| Content readable at 200% zoom | [ ] |
| No fixed pixel widths that prevent responsive adaptation | [ ] |
| **Consistency** | |
| Design patterns applied consistently throughout | [ ] |
| Button and action placement follows right-alignment convention | [ ] |
| Interaction patterns consistent across flows | [ ] |

**Target outcome:** Designs that are visually cohesive, accessible, and provide clear guidance for technical implementation. All design intent should be documented and ready for developer handoff.

---

## Related Documentation

For technical implementation of these design principles, refer to:
- **Development Guidance for SLDS Implementation** - Technical implementation patterns, code examples, and framework-specific guidance
- **Color Overview** - Detailed color token usage and accessibility compliance
- **Typography Overview** - Font scale, weight, and line height specifications
- **Spacing and Sizing Overview** - Spacing scale values and density-aware patterns
- **Accessibility Overview** - Comprehensive accessibility implementation requirements