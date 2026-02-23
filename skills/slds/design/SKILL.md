---
name: design
description: Create high-quality UI designs with craft and taste. Apply visual design principles, information hierarchy, color theory, spacing systems, and interaction patterns to produce interfaces that rise above generic LLM output. Use when designing new interfaces, making visual decisions, creating layouts, choosing components, or when the user asks to "design" something rather than implement it.
extends: slds-core
corpus:
  guidance: ../_corpus/guidance/
  metadata: ../_corpus/metadata/
  uses:
    - ../_corpus/guidance/styling-hooks/color/
    - ../_corpus/guidance/utilities/grid.md
  fallback: ../core/reference/
mcp_tools:
  optional:
    - name: search_artifacts
      fallback: "Use core/reference/decision-trees.md"
    - name: get_artifact
      fallback: "Read from _corpus/guidance/"
---

# Design

Create thoughtful, polished UI designs that demonstrate craft and intentionality. This skill guides design decisions—from high-level layout to micro-interactions—producing interfaces that feel considered rather than assembled.

## When to Use This Skill

- Designing new interfaces from requirements
- Making visual design decisions (layout, color, typography, spacing)
- Creating component compositions
- Establishing visual hierarchy and flow
- Designing interaction patterns and states
- When the user asks to "design" rather than "build" or "implement"

## When NOT to Use This Skill

- Analyzing existing designs → use `design-planning`
- Implementing designs in code → use `authoring`
- Migrating existing code → use `uplift`
- Extracting brand tokens → use `brand-extraction`

---

## Design Philosophy

Good design is invisible. Users should accomplish goals without noticing the interface. Every element must earn its place.

### Core Principles

1. **Prioritize intuitive navigation.** Interfaces should be discoverable and predictable. Users transfer learned behaviors between different parts of the system.

2. **Practice progressive disclosure.** Present only essential information initially. Reveal complexity as users need it.

3. **Use space strategically.** Spacing creates rhythm, establishes relationships, and prevents cognitive overload. Space is not empty—it's structural.

4. **Maintain interaction consistency.** Same action, same result, everywhere. Consistent patterns reduce cognitive load.

5. **Design for all users.** Accessibility is a requirement, not an enhancement.

---

## Visual Hierarchy

Guide users through content efficiently. The eye should flow naturally to the most important elements first.

### Establishing Hierarchy

| Tool | Purpose | Application |
|------|---------|-------------|
| Size | Primary importance | Larger = more important. Headlines > body > captions |
| Weight | Emphasis within size | Bold draws attention. Use sparingly |
| Color | Status and action | Accent colors for CTAs and key states |
| Position | Reading flow | Top-left starts the scan (in LTR languages) |
| Spacing | Grouping | Related items close, unrelated items distant |

### Heading Structure

```
Page Title (H1)           ← One per page, immediate context
├── Section (H2)          ← Major content divisions
│   ├── Subsection (H3)   ← Content groupings within sections
│   └── Subsection (H3)
└── Section (H2)
    └── Detail (H4)       ← Rarely needed; consider flattening
```

Use semantic heading levels. Never skip levels for visual styling.

---

## Color

Color is a powerful but dangerous tool. Misuse creates visual noise; proper use guides attention.

### The 85-5-10 Rule

| Category | Percentage | Purpose | Examples |
|----------|------------|---------|----------|
| Foundation | 85% | Neutrals, surfaces, structure | Backgrounds, cards, text |
| Accent | 5% | Primary actions, selected states | CTAs, active indicators |
| Expressive | 10% max | Data viz, branding, highlights | Charts, brand touches |

**Critical rule:** Color must never be the sole indicator of meaning. Always pair with text, icons, or patterns.

### Color Application

```
Surface hierarchy:
├── Page background       → Lightest neutral
├── Card/container        → Slightly elevated surface
├── Interactive surface   → Subtle distinction on hover/focus
└── Overlay               → Darkened or blurred backdrop

Text hierarchy:
├── Primary text          → Highest contrast
├── Secondary text        → Reduced emphasis
└── Disabled/muted        → Lowest contrast (still accessible)
```

### Contrast Requirements (WCAG 2.1 AA)

| Element | Minimum Ratio |
|---------|---------------|
| Body text | 4.5:1 |
| Large text (18px+, or 14px bold) | 3:1 |
| UI components, graphical objects | 3:1 |
| Focus indicators | 3:1 against adjacent colors |

---

## Spacing and Rhythm

Consistent spacing creates visual rhythm. Inconsistent spacing creates visual chaos.

### Base-8 Grid

All spacing values are multiples or fractions of 8px:

```
4px  → Tight grouping (related elements)
8px  → Default spacing
16px → Standard padding/margins
24px → Section separation
32px → Major divisions
48px → Page-level separation
```

### Density Levels

| Density | Use Case | Typical Padding |
|---------|----------|-----------------|
| Compact | Data tables, toolbars, power users | 4-8px |
| Default | Standard interfaces | 12-16px |
| Comfortable | Marketing, reading-focused | 20-24px |

### Spacing Relationships

```
Component internal padding: Medium (12-16px)
Between related items:      Small (8px)
Between groups:             Large (24px)
Between sections:           Extra large (32-48px)
```

---

## Layout and Composition

### Macro Layout (Page Structure)

Page-level decisions:
- Navigation placement (top, left, or both)
- Content width constraints (max-width for readability)
- Sidebar presence and behavior
- Viewport edge spacing (content never touches edges)

### Micro Layout (Component Structure)

Content within containers:
- Form field organization
- Button group alignment
- Text and icon spacing
- Card internal structure

### Card Layout Principles

Cards are the primary content wrapper:

1. **Vertical stacking:** Align cards within grid columns
2. **Horizontal arrangement:** Maintain consistent height across rows
3. **Edge spacing:** Cards never touch viewport boundaries
4. **Internal consistency:** Same padding, heading styles, action placement

### Action Placement

```
Right-align actions:
┌─────────────────────────────────────┐
│ Card Title                          │
│ Content content content content     │
│                     [Cancel] [Save] │  ← Right-aligned
└─────────────────────────────────────┘

Primary action rightmost:
[Secondary] [Primary]    ← Primary is the final step
```

---

## Component Selection

Choose components based on user needs, not visual preference.

### Decision Framework

| Need | Component | Why |
|------|-----------|-----|
| Group related content | Card | Visual boundary, consistent structure |
| Interrupt for decision | Modal | Focused attention, blocks background |
| Transient feedback | Toast | Non-blocking, auto-dismissing |
| Collect user input | Form | Structured data entry |
| Display tabular data | Data Table | Sortable, scannable, dense |
| Navigate sections | Tabs | Same-page content switching |
| Progressive disclosure | Accordion | Space-efficient, user-controlled |

### Component Hierarchy

When multiple options exist, prefer in order:

1. **Existing patterns** — Consistency over novelty
2. **Simpler components** — Fewer moving parts
3. **Standard behavior** — Users know what to expect

---

## Interaction States

Every interactive element needs complete state coverage.

### Required States

| State | Visual Indication | Purpose |
|-------|------------------|---------|
| Default | Base appearance | Normal, ready |
| Hover | Subtle change | Confirms interactivity (mouse) |
| Focus | Visible ring | Keyboard navigation (critical for a11y) |
| Active/Pressed | Feedback | Confirms action registration |
| Disabled | Reduced opacity | Unavailable interaction |
| Loading | Spinner/skeleton | Operation in progress |

### Focus Visibility

Focus indicators must be:
- **Visible:** High contrast against adjacent colors (3:1 minimum)
- **Consistent:** Same style across all interactive elements
- **Clear:** Not just color change—use outline, ring, or box-shadow

### Loading States

| Duration | Pattern |
|----------|---------|
| < 300ms | No indicator needed |
| 300ms - 1s | Spinner |
| > 1s | Skeleton screen showing content structure |
| Unknown/long | Progress indicator with optional messaging |

---

## Empty and Error States

### Empty States

When no content exists:
- Explain why it's empty (clear, brief)
- Provide a clear next action
- Consider illustration to add visual interest
- Never leave truly blank—always guide the user

```
┌─────────────────────────────────────┐
│         [Illustration]              │
│                                     │
│     No projects yet                 │
│     Create your first project to    │
│     get started.                    │
│                                     │
│        [Create Project]             │
└─────────────────────────────────────┘
```

### Error States

When something goes wrong:
- Never blame the user
- Explain what happened (briefly)
- Provide a recovery action
- Keep the user in control

```
Bad:  "Invalid input"
Good: "Email format not recognized. Example: name@company.com"

Bad:  "Error 500"
Good: "Something went wrong. Try again, or contact support if this continues."
```

---

## Responsive Design

Design mobile-first, enhance for larger viewports.

### Breakpoint Strategy

| Breakpoint | Target | Considerations |
|------------|--------|----------------|
| < 480px | Small phone | Single column, stacked elements |
| 480-768px | Large phone/small tablet | Two columns possible |
| 768-1024px | Tablet | Sidebar can appear |
| 1024-1440px | Desktop | Full layout |
| > 1440px | Large desktop | Content width constraints |

### Responsive Patterns

```
Navigation:
  Mobile → Hamburger menu, bottom nav
  Desktop → Full horizontal nav, sidebar

Cards:
  Mobile → Single column, full width
  Desktop → Grid, multiple columns

Tables:
  Mobile → Card view or horizontal scroll
  Desktop → Full table with all columns

Modals:
  Mobile → Full screen
  Desktop → Centered with backdrop
```

### Touch Targets

Minimum 44×44 points for all interactive elements on touch devices.

---

## Design Decisions Framework

When making design decisions, follow this hierarchy:

### 1. User Need First

- What is the user trying to accomplish?
- What information do they need?
- What actions should be prominent?

### 2. Consistency Second

- Does this match existing patterns in the system?
- Will users recognize this interaction?
- Are we introducing unnecessary novelty?

### 3. Aesthetics Third

- Does this feel considered and intentional?
- Is there appropriate visual rhythm?
- Does the hierarchy guide attention correctly?

### Taste Checklist

Before finalizing a design, ask:

- [ ] Is every element earning its place?
- [ ] Could this be simpler?
- [ ] Does the eye flow naturally to what matters?
- [ ] Is there enough breathing room?
- [ ] Would a user understand this without instructions?
- [ ] Does this feel polished, not just functional?

---

## Design Output

When this skill creates design specifications, output:

### For Component Designs

```markdown
## [Component Name]

**Purpose:** [What problem this solves]

**Visual Specification:**
- Layout: [Description]
- Spacing: [Values using base-8]
- Typography: [Scale references]
- Color: [Semantic color tokens]

**States:**
- Default: [Description]
- Hover: [Description]
- Focus: [Description]
- Active: [Description]
- Disabled: [Description]

**Responsive Behavior:**
- Mobile: [Adaptation]
- Desktop: [Full layout]

**Accessibility:**
- Role: [ARIA role]
- Keyboard: [Interaction pattern]
- Screen reader: [Announcement pattern]
```

### For Page Designs

```markdown
## [Page Name]

**Purpose:** [Primary user goal]

**Layout:**
- Grid: [Column structure]
- Max width: [Constraint]
- Regions: [Header, main, sidebar, footer]

**Visual Hierarchy:**
1. [Most prominent element]
2. [Second level]
3. [Supporting content]

**Component Inventory:**
- [Component] — [Purpose]
- [Component] — [Purpose]

**Responsive Considerations:**
- [Breakpoint behavior]
```

---

## Additional Resources

- [Design Principles Reference](principles.md) — Deep dive on each principle
- [Common Patterns](patterns.md) — Reusable design patterns
- [Validation Checklist](checklists.md) — Pre-implementation verification

---

## Summary: What Makes Design Good

1. **Invisible navigation** — Users reach goals without noticing the interface
2. **Clear hierarchy** — The eye knows where to go
3. **Intentional spacing** — Rhythm and relationships are obvious
4. **Complete states** — Every interaction has feedback
5. **Inclusive by default** — Accessible to all users
6. **Restraint** — Fewer elements, each earning its place

Good design doesn't announce itself. It disappears in service of the user's goal.
