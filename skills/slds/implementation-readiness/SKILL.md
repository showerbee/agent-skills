---
name: implementation-readiness
description: Audit design plans for implementation needs. Generates component dependency graphs, asset inventories (icons, images, fonts), pattern detection, complexity scoring, and build order. Use when you have a design plan and need to understand what to build, in what order, and what dependencies exist. Triggers include "audit my design", "what do I need to build", "implementation plan", "build order", "component dependencies".
extends: slds-core
corpus:
  guidance: ../_corpus/guidance/
  metadata: ../_corpus/metadata/
  uses:
    - ../_corpus/guidance/blueprints/index.md
    - ../_corpus/metadata/blueprints/
    - ../_corpus/metadata/icons/
  fallback: ../core/reference/
mcp_tools:
  optional:
    - name: search_artifacts
      fallback: "Use core/reference/decision-trees.md"
---

# Implementation Readiness

Analyze design plans to create comprehensive implementation audits. Produces dependency graphs, asset inventories, pattern detection, complexity scoring, and phased build orders.

## When to Use This Skill

- After creating a design plan (via design-planning or manually)
- Before starting implementation to understand scope
- To identify component dependencies and build order
- To inventory required assets (icons, images, fonts)
- To assess implementation complexity
- To detect common patterns requiring specialized handling

## When NOT to Use This Skill

- Before design planning is complete → use `design-planning` first
- During active implementation → this is pre-implementation planning
- For simple single-component builds → unnecessary overhead

## Prerequisites

**Recommended:**
- `.planning/DESIGN-PLAN.md` created by `design-planning` skill

**Alternative:**
- Any document describing components, layouts, and design tokens
- Manual input via questioning (fallback)

---

## Quick Start

```
1. Check for design plan
2. If not found, offer to create or gather info manually
3. Parse component inventory
4. Analyze dependencies
5. Detect patterns
6. Inventory assets
7. Calculate complexity
8. Generate outputs
```

---

## Phase 1: Prerequisites Check

**Check for existing design plan:**

```bash
[ -f .planning/DESIGN-PLAN.md ] && echo "PLAN_EXISTS=true" || echo "PLAN_EXISTS=false"
```

### If Plan Exists

Proceed to Phase 2 (parsing).

### If Plan Does Not Exist

Present options using AskQuestion:

```
questions: [
  {
    id: "no-plan-action",
    prompt: "No design plan found at .planning/DESIGN-PLAN.md. How would you like to proceed?",
    options: [
      {
        id: "create-plan",
        label: "Create design plan first",
        description: "Run design-planning skill to analyze designs and create DESIGN-PLAN.md"
      },
      {
        id: "manual-input",
        label: "I have component info in a different format",
        description: "Gather implementation info through questions (no design plan needed)"
      },
      {
        id: "exit",
        label: "Exit and create plan manually",
        description: "I'll create .planning/DESIGN-PLAN.md myself and run this again"
      }
    ]
  }
]
```

**Handle user choice:**

**If "create-plan":**
- Invoke the design-planning skill
- Wait for completion
- Return to Phase 2 with the newly created plan

**If "manual-input":**
- Skip to Phase 2B (manual gathering)
- Ask structured questions to collect minimal audit info

**If "exit":**
- Display helpful message:
  ```
  To run implementation-readiness, you'll need:
  - A design plan at .planning/DESIGN-PLAN.md (use design-planning skill)
  - OR component information you can provide through questions
  
  Run design-planning first, or create a design plan manually.
  ```
- Exit gracefully

---

## Phase 2A: Parse Design Plan (If Plan Exists)

**Read the design plan:**

```bash
cat .planning/DESIGN-PLAN.md
```

**Extract key sections:**

1. **Component Inventory** — Parse component list with categories
2. **Design Tokens** — Note colors, typography, spacing used
3. **Implementation Phases** — Existing phase structure (if present)
4. **Layout Specifications** — Grid, breakpoints, containers

**Structure extracted data:**

```markdown
Components Found: [N]
├─ Navigation: [count]
├─ Actions: [count]
├─ Inputs: [count]
├─ Display: [count]
├─ Feedback: [count]
└─ Layout: [count]

Tokens Defined: [N]
├─ Colors: [count]
├─ Typography: [count]
├─ Spacing: [count]
└─ Other: [count]
```

---

## Phase 2B: Manual Gathering (If No Plan)

**Ask structured questions:**

### Component Count
```
question: "How many components do you need to build?"
options: [
  "1-5 components (Small project)",
  "6-15 components (Medium project)",
  "16+ components (Large project)",
  "Unsure"
]
```

### Component Types
```
question: "What types of components are you building?" (allow multiple)
options: [
  "Forms (inputs, validation, submission)",
  "Data tables (sorting, filtering, pagination)",
  "Modals/Dialogs (focus management, backdrop)",
  "Navigation (header, sidebar, tabs)",
  "Cards/Lists (data display)",
  "Charts/Visualizations",
  "Other (specify)"
]
```

### Design System
```
question: "What design system are you using?"
options: [
  "SLDS (Salesforce Lightning)",
  "Custom design system",
  "Other (Material, Tailwind, etc.)",
  "None / Building from scratch"
]
```

**Build minimal component list from responses.**

---

## Phase 3: Dependency Analysis

For each component in the inventory:

### Detect Direct Dependencies

**Pattern matching:**

```javascript
// Example dependency rules
Modal → requires Button, FocusTrap, Backdrop
Form → requires Input, Button, Validation
DataTable → requires Pagination, SortButton, Checkbox
Card → requires Button (optional), Badge (optional)
Navigation → requires Link/Button
```

**Build dependency map:**

```markdown
Button
├─ (no dependencies - foundational)

Input
├─ Label
└─ ErrorMessage (optional)

Card
├─ Button (optional)
└─ Badge (optional)

Modal
├─ Button (close, actions)
├─ FocusTrap (accessibility)
└─ Backdrop (visual)

Form
├─ Input
├─ Button
├─ Validation (pattern)
└─ ErrorSummary (optional)

DataTable
├─ Pagination
├─ SortButton
├─ Checkbox (for selection)
└─ EmptyState (feedback)
```

### Calculate Dependency Depth

```
Level 0: No dependencies (Button, Icon, Badge, Label)
Level 1: Depends on Level 0 (Input, Link, Avatar)
Level 2: Depends on Level 0-1 (Card, Form Field, Alert)
Level 3: Depends on Level 0-2 (Modal, DataTable, Form)
Level 4+: Complex compositions (Page Layouts, Wizards)
```

---

## Phase 4: Pattern Detection

**Detect common patterns requiring specialized handling:**

### Form Pattern
**Triggers:** 3+ Input components, Button with "submit" context

**Requirements:**
- Validation strategy (client-side, server-side, both)
- Error handling and display
- Field-level vs form-level validation
- Submit/reset handlers
- Accessibility: aria-invalid, aria-describedby

### Data Table Pattern
**Triggers:** Table component with 5+ columns or pagination

**Requirements:**
- Sorting logic (client or server)
- Filtering/search
- Pagination strategy
- Row selection (single, multiple)
- Responsive behavior (mobile view)
- Accessibility: sortable column announcements, row navigation

### Modal/Dialog Pattern
**Triggers:** Modal, Dialog, or Popover component

**Requirements:**
- Focus management (trap, return focus)
- Backdrop click behavior
- Escape key handler
- Scroll lock on body
- Accessibility: aria-modal, aria-labelledby

### Navigation Pattern
**Triggers:** Nav, Sidebar, or Tabs component

**Requirements:**
- Active state management
- Keyboard navigation (arrow keys)
- Mobile responsiveness (hamburger menu)
- Accessibility: aria-current, role="navigation"

### Real-time Data Pattern
**Triggers:** "live", "real-time", "polling", "websocket" in component descriptions

**Requirements:**
- Data fetching strategy
- Loading states
- Error recovery
- Optimistic updates
- Accessibility: live region announcements

**Output patterns detected:**

```markdown
## Patterns Detected

### Form Validation Pattern
- Components: ContactForm, SearchForm, LoginForm
- Complexity: Medium
- Requirements:
  - [ ] Client-side validation
  - [ ] Field-level error display
  - [ ] Form-level error summary
  - [ ] Accessibility: aria-invalid, aria-describedby

### Data Table Pattern
- Components: ContactsTable, OrdersTable
- Complexity: High
- Requirements:
  - [ ] Sorting (client-side)
  - [ ] Pagination (10 rows per page)
  - [ ] Responsive card view (mobile)
  - [ ] Accessibility: sortable announcements
```

---

## Phase 5: Asset Inventory

### Icons

**Extract icon references from component specs:**

- Look for "icon" in component descriptions
- Common icon needs by component type:
  - Button → action icons (add, delete, edit, save, close)
  - Input → search icon, validation icons (checkmark, x)
  - Alert → status icons (info, warning, error, success)
  - Navigation → menu icon (hamburger), chevrons

**Map to SLDS icons:**

```markdown
## Icon Inventory

| Icon Need | SLDS Icon | Category |
|-----------|-----------|----------|
| Add/Create | utility:add | Actions |
| Delete | utility:delete | Actions |
| Edit | utility:edit | Actions |
| Search | utility:search | Inputs |
| Success | utility:success | Feedback |
| Error | utility:error | Feedback |
| Warning | utility:warning | Feedback |
| Info | utility:info | Feedback |
| Close | utility:close | Actions |
| Menu | utility:threedots | Navigation |
```

### Images

**Extract image requirements:**

- Avatar placeholders
- Empty state illustrations
- Hero images
- Logos/branding

### Fonts

**Check design tokens for custom fonts:**

- Parse `--font-family-*` tokens
- Identify web fonts needing loading
- Note fallback stacks

**Output asset inventory:**

Generate `.planning/asset-inventory.json`:

```json
{
  "icons": {
    "utility": ["add", "delete", "edit", "search", "success", "error", "warning", "info", "close"],
    "standard": [],
    "custom": []
  },
  "images": {
    "avatars": ["user-placeholder.svg"],
    "illustrations": ["empty-state-contacts.svg"],
    "branding": ["logo.svg"]
  },
  "fonts": {
    "primary": {
      "family": "Inter",
      "weights": [400, 500, 600, 700],
      "source": "Google Fonts",
      "fallback": "system-ui, -apple-system, sans-serif"
    }
  }
}
```

---

## Phase 6: Complexity Scoring

### Per-Component Complexity

**Scoring factors:**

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

**Complexity levels:**

- **Simple (1-3 points):** Button, Badge, Label, Icon
- **Medium (4-7 points):** Input, Card, Alert, Link
- **High (8-12 points):** Modal, Form, DataTable, Navigation
- **Very High (13+ points):** Page Layouts, Wizards, Complex Dashboards

### Project Overall Complexity

```markdown
Project Complexity: [SIMPLE | MEDIUM | HIGH | VERY HIGH]

Calculation:
- Component count: [N] × 1 = [score]
- Patterns detected: [N] × 3 = [score]
- High complexity components: [N] × 2 = [score]
- Total score: [sum]

Ranges:
- Simple: 0-15
- Medium: 16-40
- High: 41-80
- Very High: 81+
```

---

## Phase 7: Build Order

**Generate implementation phases based on dependency depth:**

### Phase 1: Foundation (Level 0 components)
- Design tokens (CSS custom properties)
- Base typography
- Color utilities
- Spacing utilities

### Phase 2: Atomic Components (Level 0-1)
- Button
- Icon
- Badge
- Label
- Link

### Phase 3: Molecule Components (Level 2)
- Input (depends on Label)
- Card (depends on Button, Badge)
- Alert (depends on Icon, Button)

### Phase 4: Organism Components (Level 3)
- Modal (depends on Button, Backdrop, FocusTrap)
- Form (depends on Input, Button, Validation)
- DataTable (depends on Pagination, Button, Checkbox)

### Phase 5: Page Layouts (Level 4+)
- Assemble organisms into full pages
- Integrate navigation
- Add error boundaries

### Phase 6: Patterns & Polish
- Implement detected patterns (validation, data fetching)
- Add loading/empty/error states
- Refinements and accessibility testing

**Build order considerations:**

- Components with no dependencies build first
- Test each phase before moving to next
- Patterns can be implemented alongside components
- Assets should be gathered before starting implementation

---

## Phase 8: Generate Outputs

### Output 1: IMPLEMENTATION-AUDIT.md

Write to `.planning/IMPLEMENTATION-AUDIT.md` using template from [templates/implementation-audit.md](templates/implementation-audit.md).

**Key sections:**
1. Executive Summary (component count, complexity, estimated phases)
2. Component Inventory (with dependencies and complexity scores)
3. Patterns Detected (with requirements)
4. Asset Inventory (icons, images, fonts)
5. Build Order (phased implementation plan)
6. Risk Assessment (complex components flagged)
7. Next Steps (what to build first)

### Output 2: dependency-graph.mmd

Generate Mermaid diagram showing component dependencies.

**Example:**

```mermaid
graph TD
    Button[Button - Level 0]
    Icon[Icon - Level 0]
    Label[Label - Level 0]
    
    Input[Input - Level 1] --> Label
    Card[Card - Level 2] --> Button
    
    Modal[Modal - Level 3] --> Button
    Modal --> Backdrop
    Modal --> FocusTrap
    
    Form[Form - Level 3] --> Input
    Form --> Button
    Form --> Validation
    
    DataTable[DataTable - Level 3] --> Pagination
    DataTable --> Button
    DataTable --> Checkbox
    
    ContactPage[Contact Page - Level 4] --> DataTable
    ContactPage --> Modal
    ContactPage --> Form
    
    style Button fill:#e1f5e1
    style Icon fill:#e1f5e1
    style Label fill:#e1f5e1
    style Input fill:#fff4e1
    style Card fill:#fff4e1
    style Modal fill:#ffe1e1
    style Form fill:#ffe1e1
    style DataTable fill:#ffe1e1
    style ContactPage fill:#f0e1ff
```

Write to `.planning/dependency-graph.mmd`.

### Output 3: asset-inventory.json

Write asset inventory JSON (from Phase 5) to `.planning/asset-inventory.json`.

---

## Validation Checklist

Before completing, verify:

### Audit Quality
- [ ] All components from design plan included
- [ ] Dependencies correctly identified
- [ ] Patterns detected and requirements listed
- [ ] Asset inventory complete (icons, images, fonts)
- [ ] Complexity scores calculated for each component
- [ ] Build order respects dependencies

### File Outputs
- [ ] `.planning/IMPLEMENTATION-AUDIT.md` created
- [ ] `.planning/dependency-graph.mmd` created
- [ ] `.planning/asset-inventory.json` created

### Next Steps Clear
- [ ] User knows which phase to start with
- [ ] Foundation requirements listed (tokens, utilities)
- [ ] First components to build identified

---

## Additional Resources

- [Detailed Workflow](workflow.md) — Step-by-step process with examples
- [Templates](templates/) — Output templates for audit and dependency graph
- [Examples](examples.md) — Complete audit examples for different project types

---

## Example Output Summary

```
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
| IMPLEMENTATION AUDIT CREATED ✓
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

**Contact Management Application**

| Metric | Value |
|--------|-------|
| Components | 14 |
| Dependencies | 23 |
| Patterns | 3 (Forms, Modals, Data Tables) |
| Complexity | Medium |
| Build Phases | 6 |

| Artifact | Location |
|----------|----------|
| Implementation Audit | .planning/IMPLEMENTATION-AUDIT.md |
| Dependency Graph | .planning/dependency-graph.mmd |
| Asset Inventory | .planning/asset-inventory.json |

───────────────────────────────────────────────────────────────

## Next Steps

1. **Review audit** — Check .planning/IMPLEMENTATION-AUDIT.md
2. **Start Phase 1** — Set up design tokens and base utilities
3. **Build atoms** — Start with Button, Icon, Label (no dependencies)
4. **View dependencies** — Open dependency-graph.mmd in VS Code

───────────────────────────────────────────────────────────────
```

---

## Integration with Other Skills

**Upstream (Before):**
- `design-planning` → Creates DESIGN-PLAN.md consumed by this skill
- `design` → Provides design specifications for planning

**Downstream (After):**
- `slds-authoring` → Uses audit to implement components in correct order
- `uplift` → Uses audit to identify migration priorities

**Parallel:**
- `brand-extraction` → Asset inventory references brand tokens

---

## Error Handling

### No Design Plan, User Exits

Display helpful message and exit gracefully. No error thrown.

### Invalid Design Plan Format

If design plan exists but can't be parsed:
- Attempt best-effort parsing
- Flag sections that couldn't be parsed
- Offer manual input fallback
- Continue with partial information

### Missing Component Information

If component specs are incomplete:
- Use sensible defaults for complexity
- Flag components needing more definition
- Note gaps in audit output

---

## Notes

- This skill is **pre-implementation planning**, not implementation itself
- Dependency graphs help visualize build order
- Asset inventory prevents mid-implementation surprises
- Complexity scores help estimate effort
- Build phases can be adjusted based on team priorities
