# Implementation Audit: [PROJECT_NAME]

> Generated: [DATE]
> Status: Ready for Implementation

---

## Executive Summary

| Property | Value |
|----------|-------|
| **Total Components** | [N] |
| **Total Dependencies** | [N] |
| **Patterns Detected** | [N] |
| **Project Complexity** | [SIMPLE / MEDIUM / HIGH / VERY HIGH] |
| **Implementation Phases** | [N] |
| **Estimated Build Order** | [N] weeks / sprints |

### Context

[2-3 sentences about the project scope, what's being built, and key implementation considerations]

### Key Findings

- **Foundation work required:** [Design tokens, base utilities, build setup]
- **High-complexity components:** [List of 2-3 most complex components]
- **Critical patterns:** [List of patterns requiring specialized handling]
- **Asset requirements:** [Icons, images, fonts needed]

---

## Component Inventory

### Summary by Category

| Category | Count | Complexity Distribution |
|----------|-------|------------------------|
| Navigation | [N] | Simple: [N], Medium: [N], High: [N] |
| Actions | [N] | Simple: [N], Medium: [N], High: [N] |
| Inputs | [N] | Simple: [N], Medium: [N], High: [N] |
| Display | [N] | Simple: [N], Medium: [N], High: [N] |
| Feedback | [N] | Simple: [N], Medium: [N], High: [N] |
| Layout | [N] | Simple: [N], Medium: [N], High: [N] |

### Summary by Complexity

| Complexity | Count | Build Priority |
|------------|-------|----------------|
| Simple (1-3) | [N] | Phase 2-3 |
| Medium (4-7) | [N] | Phase 3-4 |
| High (8-12) | [N] | Phase 4-5 |
| Very High (13+) | [N] | Phase 5-6 |

---

## Detailed Component Breakdown

### Level 0: Foundation (No Dependencies)

#### [Component Name]
- **Category:** [navigation / action / input / display / feedback / layout]
- **Complexity Score:** [N] (Simple / Medium / High / Very High)
- **Dependencies:** None (foundational)
- **Used By:** [List of components that depend on this]
- **Build Phase:** 2
- **Complexity Factors:**
  - [Factor 1]: [description]
  - [Factor 2]: [description]
- **Implementation Notes:**
  - [Note about special considerations]

---

### Level 1: Atomic Components (1-2 Dependencies)

#### [Component Name]
- **Category:** [category]
- **Complexity Score:** [N] (complexity level)
- **Dependencies:** 
  - [Dependency 1] (Level 0)
  - [Dependency 2] (Level 0)
- **Used By:** [List of parent components]
- **Build Phase:** 3
- **Complexity Factors:**
  - [Factor 1]: [+N points]
  - [Factor 2]: [+N points]
- **Implementation Notes:**
  - [Note about implementation]

---

### Level 2: Molecule Components (3-5 Dependencies)

#### [Component Name]
- **Category:** [category]
- **Complexity Score:** [N] (complexity level)
- **Dependencies:** 
  - [Dependency 1] (Level 0 or 1)
  - [Dependency 2] (Level 0 or 1)
  - [Dependency 3] (Level 0 or 1)
- **Used By:** [List of parent components]
- **Build Phase:** 4
- **Complexity Factors:**
  - State management: +2
  - Async operations: +2
  - Accessibility complexity: +2
- **Implementation Notes:**
  - Requires [pattern/strategy]
  - Consider [alternative approach]

---

### Level 3: Organism Components (5+ Dependencies)

#### [Component Name]
- **Category:** [category]
- **Complexity Score:** [N] (HIGH / VERY HIGH)
- **Dependencies:** 
  - [Dependency 1] (Level N)
  - [Dependency 2] (Level N)
  - [Dependency 3] (Level N)
  - [+ more dependencies]
- **Used By:** [Page layouts]
- **Build Phase:** 5
- **Complexity Factors:**
  - State management: +2
  - Forms/validation: +3
  - Focus management: +2
  - Responsive behavior: +1
  - **Total:** [N] points
- **Implementation Notes:**
  - Complex component - allocate extra time
  - Requires [list of patterns]
  - Test thoroughly before integration

---

### Level 4+: Page Layouts (Multiple Organisms)

#### [Page/Layout Name]
- **Category:** Layout
- **Complexity Score:** [N] (VERY HIGH)
- **Dependencies:** 
  - [Organism 1]
  - [Organism 2]
  - [Organism 3]
  - [Navigation component]
- **Build Phase:** 6
- **Complexity Factors:**
  - Multiple complex components: +[N]
  - State orchestration: +2
  - Error boundaries: +1
- **Implementation Notes:**
  - Final integration phase
  - Requires all dependencies complete
  - E2E testing critical

---

## Patterns Detected

### Pattern 1: [Pattern Name] (e.g., Form Validation)

**Affected Components:**
- [Component 1]
- [Component 2]
- [Component 3]

**Complexity:** [MEDIUM / HIGH / VERY HIGH]

**Requirements:**
- [ ] [Requirement 1 - e.g., Client-side validation]
- [ ] [Requirement 2 - e.g., Field-level error display]
- [ ] [Requirement 3 - e.g., Form-level error summary]
- [ ] [Requirement 4 - e.g., Accessibility: aria-invalid, aria-describedby]

**Implementation Strategy:**
[1-2 paragraphs describing recommended approach to implementing this pattern]

**Code Pattern Example:**
```javascript
// Pseudocode showing pattern structure
// Example: validation hook, error handling, etc.
```

---

### Pattern 2: [Pattern Name] (e.g., Data Table)

**Affected Components:**
- [Component 1]

**Complexity:** [HIGH / VERY HIGH]

**Requirements:**
- [ ] Sorting (client-side or server-side)
- [ ] Filtering/search
- [ ] Pagination
- [ ] Row selection (single/multiple)
- [ ] Responsive behavior (mobile card view)
- [ ] Accessibility: sortable announcements, row navigation

**Implementation Strategy:**
[Description of recommended approach]

---

### Pattern 3: [Pattern Name] (e.g., Modal/Dialog)

**Affected Components:**
- [Component 1]
- [Component 2]

**Complexity:** [MEDIUM / HIGH]

**Requirements:**
- [ ] Focus management (trap, return focus)
- [ ] Backdrop click behavior
- [ ] Escape key handler
- [ ] Scroll lock on body
- [ ] Accessibility: aria-modal, aria-labelledby

**Implementation Strategy:**
[Description of recommended approach]

---

## Asset Inventory

### Icons Required

| Icon Purpose | SLDS Icon | Fallback | Components Using |
|--------------|-----------|----------|------------------|
| Add/Create | utility:add | + | [Button, ActionBar] |
| Delete | utility:delete | × | [Button, DataTable] |
| Edit | utility:edit | ✎ | [Button, Card] |
| Search | utility:search | 🔍 | [SearchInput] |
| Success | utility:success | ✓ | [Alert, Toast] |
| Error | utility:error | ✗ | [Alert, Form] |
| Warning | utility:warning | ⚠ | [Alert, Toast] |
| Info | utility:info | ℹ | [Alert, Toast] |
| Close | utility:close | × | [Modal, Alert] |
| Menu | utility:threedots | ☰ | [Navigation] |

**Total Icons:** [N]

**Sources:**
- SLDS utility icons: [N]
- SLDS standard icons: [N]
- Custom icons needed: [N]

### Images Required

| Image Type | Filename | Format | Dimensions | Purpose |
|------------|----------|--------|------------|---------|
| Avatar placeholder | user-placeholder.svg | SVG | 48×48 | User profiles |
| Empty state | empty-contacts.svg | SVG | 200×200 | Empty data table |
| Logo | logo.svg | SVG | Variable | Header branding |
| Hero image | hero-bg.jpg | JPG | 1920×600 | Landing page |

**Total Images:** [N]

### Fonts Required

| Font Family | Weights | Source | Fallback Stack |
|-------------|---------|--------|----------------|
| [Primary Font] | 400, 500, 600, 700 | [Google Fonts / Adobe / Custom] | system-ui, -apple-system, sans-serif |
| [Heading Font] | 600, 700 | [Source] | [Fallback] |
| [Mono Font] | 400 | [Source] | Consolas, monospace |

**Loading Strategy:** [Self-hosted / CDN / System fonts]

---

## Build Order

### Phase 0: Setup (Before Component Development)

**Goal:** Establish development environment and foundation

**Tasks:**
- [ ] Set up project structure
- [ ] Install dependencies (SLDS, build tools)
- [ ] Configure build process (Webpack/Vite/etc.)
- [ ] Set up linting (ESLint, SLDS Linter)
- [ ] Create token CSS file
- [ ] Gather all assets (icons, images, fonts)

**Outputs:**
- Development environment ready
- Build process configured
- Design tokens available as CSS custom properties

**Estimated Time:** [N days/hours]

---

### Phase 1: Foundation

**Goal:** Establish design tokens and base styles

**Tasks:**
- [ ] Implement design tokens as CSS custom properties
- [ ] Set up base typography styles
- [ ] Create color utility classes
- [ ] Configure spacing scale
- [ ] Set up icon system

**Components:** None (foundational)

**Dependencies:** Phase 0 complete

**Outputs:**
- `tokens.css` with all design tokens
- Base stylesheet
- Typography styles
- Utility classes

**Estimated Time:** [N days]

---

### Phase 2: Atomic Components (Level 0-1)

**Goal:** Build foundational components with no/minimal dependencies

**Components:**
- [ ] Button (all variants: primary, secondary, destructive)
- [ ] Icon (wrapper/renderer)
- [ ] Badge (status indicators)
- [ ] Label (form labels)
- [ ] Link (styled anchor)

**Dependencies:** Phase 1 complete

**Outputs:**
- [N] atomic components
- Component documentation
- Storybook/demo pages

**Estimated Time:** [N days]

---

### Phase 3: Molecule Components (Level 2)

**Goal:** Build components that combine atomic elements

**Components:**
- [ ] Input (text, email, password, search variants)
- [ ] Textarea
- [ ] Select/Dropdown
- [ ] Checkbox
- [ ] Radio
- [ ] Card (content container)
- [ ] Alert (feedback messages)

**Dependencies:** Phase 2 complete

**Outputs:**
- [N] molecule components
- Form element suite
- Display components

**Estimated Time:** [N days]

---

### Phase 4: Organism Components (Level 3)

**Goal:** Build complex components with multiple dependencies

**Components:**
- [ ] Modal/Dialog (with focus trap, backdrop)
- [ ] Form (composition of inputs, validation)
- [ ] DataTable (sorting, pagination, selection)
- [ ] Navigation (header, sidebar, tabs)
- [ ] Pagination
- [ ] Toast/Notification system

**Dependencies:** Phases 2-3 complete

**Pattern Implementation:**
- [ ] Form validation pattern
- [ ] Modal focus management
- [ ] Data table interactions

**Outputs:**
- [N] organism components
- Pattern implementations
- Complex interaction handling

**Estimated Time:** [N days]

---

### Phase 5: Page Layouts (Level 4+)

**Goal:** Assemble components into full page templates

**Layouts:**
- [ ] [Layout 1 name - e.g., Dashboard]
- [ ] [Layout 2 name - e.g., Contact List]
- [ ] [Layout 3 name - e.g., Contact Detail]

**Dependencies:** All component phases complete

**Outputs:**
- [N] page layouts
- Component integration
- Navigation between pages
- Error boundaries

**Estimated Time:** [N days]

---

### Phase 6: Polish & Patterns

**Goal:** Add refinements, edge cases, and missing states

**Tasks:**
- [ ] Implement loading states for all async components
- [ ] Implement empty states
- [ ] Implement error states
- [ ] Add micro-interactions and transitions
- [ ] Accessibility audit and fixes
- [ ] Responsive testing and fixes
- [ ] Cross-browser testing
- [ ] Performance optimization

**Dependencies:** Phase 5 complete

**Outputs:**
- Polished, production-ready components
- Accessibility compliance (WCAG AA)
- Responsive across all breakpoints
- Browser compatibility verified

**Estimated Time:** [N days]

---

## Risk Assessment

### High-Risk Components

| Component | Risk Level | Risk Factors | Mitigation Strategy |
|-----------|------------|--------------|---------------------|
| [Component] | HIGH | [Complexity, new pattern, browser issues] | [Prototype early, extra testing, fallback plan] |

### Technical Risks

1. **[Risk 1 - e.g., Complex state management]**
   - **Impact:** High
   - **Likelihood:** Medium
   - **Mitigation:** [Strategy - e.g., Use established state library, prototype early]

2. **[Risk 2 - e.g., Browser compatibility]**
   - **Impact:** Medium
   - **Likelihood:** Low
   - **Mitigation:** [Strategy - e.g., Polyfills, progressive enhancement]

### Unknown Factors

- [ ] [Factor requiring research - e.g., Third-party API integration]
- [ ] [Factor requiring decision - e.g., State management approach]

---

## Dependency Graph

See `.planning/dependency-graph.mmd` for visual representation.

**Key Observations:**
- [N] Level 0 components (no dependencies)
- [N] Level 1 components (simple dependencies)
- [N] Level 2 components (moderate complexity)
- [N] Level 3+ components (high complexity)

**Critical Path:**
```
Foundation → Button → Input → Form → [Feature Page]
```

---

## Next Steps

### Immediate Actions

1. **Review this audit** — Validate component inventory and dependencies
2. **Gather assets** — Download/create all icons, images, fonts (see asset-inventory.json)
3. **Set up environment** — Complete Phase 0 setup tasks
4. **Start Phase 1** — Implement design tokens and base utilities

### Recommended Build Sequence

```
Week 1: Phase 0-1 (Setup, Foundation)
Week 2: Phase 2 (Atomic components)
Week 3-4: Phase 3 (Molecule components)
Week 5-6: Phase 4 (Organism components)
Week 7: Phase 5 (Page layouts)
Week 8: Phase 6 (Polish)
```

Adjust timeline based on team size, component complexity, and project constraints.

### Using This Audit

- **For developers:** Follow build order, reference complexity scores for estimation
- **For designers:** Review component specs, validate against design system
- **For PMs:** Use complexity scores and phases for sprint planning
- **For QA:** Focus testing on high-complexity components and detected patterns

---

## Appendix: Complexity Scoring Reference

### Scoring Factors

| Factor | Points |
|--------|--------|
| Has state management | +2 |
| Has async operations | +2 |
| Has forms/validation | +3 |
| Has focus management | +2 |
| Has animations | +1 |
| Has accessibility complexity | +2 |
| Has responsive behavior | +1 |
| Depends on 3+ components | +2 |

### Complexity Levels

- **Simple (1-3):** Button, Badge, Label, Icon — Quick to build, minimal logic
- **Medium (4-7):** Input, Card, Alert, Link — Some state/validation, standard patterns
- **High (8-12):** Modal, Form, DataTable — Complex interactions, multiple states
- **Very High (13+):** Page Layouts, Wizards — Orchestrates many components

---

## Revision History

| Date | Change | Author |
|------|--------|--------|
| [DATE] | Initial audit created | [Agent] |

---

*This audit was generated by the `implementation-readiness` skill. Use `slds-authoring` skill to implement components following this build order.*
