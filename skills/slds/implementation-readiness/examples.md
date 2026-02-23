# Implementation Readiness Examples

Complete examples demonstrating the implementation-readiness workflow.

---

## Example 1: With Existing Design Plan

### User Prompt
> I have a design plan. Can you audit it for implementation readiness?

### Agent Response

**Phase 1: Check Prerequisites**

```bash
Checking for .planning/DESIGN-PLAN.md...
✓ Found design plan
```

**Phase 2: Parse Design Plan**

Reading `.planning/DESIGN-PLAN.md`...

```
Components Found: 12
├─ Navigation: 2 (Header, Tabs)
├─ Actions: 2 (Button variants)
├─ Inputs: 3 (Text, Select, Checkbox)
├─ Display: 3 (Card, Table, Badge)
├─ Feedback: 2 (Alert, Modal)
└─ Layout: 0

Tokens Defined: 24
├─ Colors: 10
├─ Typography: 8
├─ Spacing: 6
```

**Phase 3: Analyze Dependencies**

Building dependency map...

```
Level 0 (Foundation): Button, Icon, Badge
Level 1 (Atomic): Input, Label
Level 2 (Molecule): Card, Alert, Select, Checkbox
Level 3 (Organism): Modal, Table, Form
Level 4 (Layout): Dashboard Page
```

**Phase 4: Detect Patterns**

```
✓ Form Pattern detected (3 input components)
✓ Modal Pattern detected (focus management required)
✓ Data Table Pattern detected (sorting, pagination)
```

**Phase 5: Inventory Assets**

```
Icons needed: 8
├─ Actions: add, edit, delete, close
├─ Feedback: success, error, warning, info

Images needed: 2
├─ empty-state-contacts.svg
├─ logo.svg

Fonts: Inter (400, 600, 700) from Google Fonts
```

**Phase 6: Calculate Complexity**

```
Component Complexity:
├─ Simple (1-3): 5 components
├─ Medium (4-7): 4 components
├─ High (8-12): 3 components

Project Complexity: MEDIUM
- Components: 12 × 1 = 12
- Patterns: 3 × 3 = 9
- High complexity: 3 × 2 = 6
- Total: 27 points
```

**Phase 7: Generate Build Order**

```
Phase 1: Foundation (tokens, utilities)
Phase 2: Atomic (Button, Icon, Badge, Label)
Phase 3: Molecule (Input, Card, Alert, Select, Checkbox)
Phase 4: Organism (Modal, Table, Form)
Phase 5: Layout (Dashboard Page)
Phase 6: Polish (loading states, transitions)
```

**Phase 8: Output**

```
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
| IMPLEMENTATION AUDIT CREATED ✓
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

**Contact Management Dashboard**

| Metric | Value |
|--------|-------|
| Components | 12 |
| Dependencies | 18 |
| Patterns | 3 |
| Complexity | Medium |
| Build Phases | 6 |

| Artifact | Location |
|----------|----------|
| Implementation Audit | .planning/IMPLEMENTATION-AUDIT.md |
| Dependency Graph | .planning/dependency-graph.mmd |
| Asset Inventory | .planning/asset-inventory.json |

───────────────────────────────────────────────────────────────

## Next Steps

1. Review .planning/IMPLEMENTATION-AUDIT.md
2. Gather assets (8 icons, 2 images, 1 font)
3. Start Phase 1: Set up design tokens
4. Build Phase 2: Button, Icon, Badge, Label

Estimated timeline: 4-5 weeks for complete implementation
```

---

## Example 2: No Design Plan - Create First

### User Prompt
> Can you audit my project for implementation readiness?

### Agent Response

**Phase 1: Check Prerequisites**

```bash
Checking for .planning/DESIGN-PLAN.md...
✗ No design plan found
```

No design plan found at `.planning/DESIGN-PLAN.md`.

**How would you like to proceed?**

1. **Create design plan first** — Run design-planning skill to analyze designs
2. **I have component info in a different format** — Gather info through questions
3. **Exit and create plan manually** — I'll create DESIGN-PLAN.md myself

*User selects: "Create design plan first"*

**Invoking design-planning skill...**

*[design-planning skill runs, user provides screenshots/Figma, plan is created]*

```
✓ DESIGN-PLAN.md created at .planning/DESIGN-PLAN.md
```

**Returning to implementation-readiness...**

Reading newly created design plan...

*[Continues with Phase 2-8 as in Example 1]*

---

## Example 3: No Design Plan - Manual Input

### User Prompt
> I need an implementation audit but I don't have a formal design plan.

### Agent Response

**Phase 1: Check Prerequisites**

```bash
Checking for .planning/DESIGN-PLAN.md...
✗ No design plan found
```

**How would you like to proceed?**

1. Create design plan first
2. **I have component info in a different format**
3. Exit and create plan manually

*User selects: "I have component info in a different format"*

**Phase 2B: Manual Gathering**

Let me gather the information needed for the audit.

**Question 1: Component Count**
How many components do you need to build?
- *User: 6-15 components (Medium project)*

**Question 2: Component Types** (select all that apply)
What types of components are you building?
- *User: Forms, Data tables, Modals*

**Question 3: Design System**
What design system are you using?
- *User: SLDS (Salesforce Lightning)*

**Question 4: Specific Components**
Please list the components you need to build:
- *User: Login form, User table, Edit user modal, Navigation header*

**Building component inventory from your responses...**

```
Components: 4
├─ Forms: Login form
├─ Tables: User table
├─ Modals: Edit user modal
├─ Navigation: Header
```

**Question 5: Data Operations**
Do any components need:
- Sorting/filtering? *User: Yes (user table)*
- Form validation? *User: Yes (login form)*
- Async data loading? *User: Yes (user table)*

*[Continues with dependency analysis, pattern detection, etc.]*

**Phase 3: Analyze Dependencies**

Based on your components, here's the dependency structure:

```
Level 0: Button, Icon, Input, Label
Level 1: Form Field (Input + Label)
Level 2: Login Form (Form Field + Button + Validation)
Level 2: User Table (complex, multiple dependencies)
Level 3: Edit User Modal (Modal + Form + Button)
Level 3: Navigation Header (complex layout)
```

**Phase 4: Detect Patterns**

```
✓ Form Pattern detected
  - Login Form requires validation
  - Edit User Modal requires validation
  
✓ Data Table Pattern detected
  - User Table requires sorting, filtering
  
✓ Modal Pattern detected
  - Edit User Modal requires focus management
```

*[Continues with asset inventory, complexity scoring, build order, outputs]*

---

## Example 4: Existing Plan - Update Audit

### User Prompt
> I've added 3 new components to my design plan. Can you update the implementation audit?

### Agent Response

**Phase 1: Check Prerequisites**

```bash
Checking for .planning/DESIGN-PLAN.md...
✓ Found design plan

Checking for .planning/IMPLEMENTATION-AUDIT.md...
✓ Found existing audit
```

Found existing audit. I'll analyze the updated design plan and refresh the audit.

**Phase 2: Parse Design Plan**

Reading `.planning/DESIGN-PLAN.md`...

```
Previous component count: 12
Current component count: 15
New components: 3
```

**New Components Detected:**
1. Notification Dropdown (Display, Level 3)
2. User Profile Menu (Navigation, Level 2)
3. Loading Spinner (Feedback, Level 0)

**Phase 3: Analyze Dependencies**

```
Notification Dropdown
├─ Depends on: Icon, Badge, Button, Popover
├─ Level 3 component
└─ Used by: Header

User Profile Menu
├─ Depends on: Avatar, Dropdown, Button
├─ Level 2 component
└─ Used by: Header

Loading Spinner
├─ No dependencies (Level 0)
└─ Used by: Multiple components
```

**Phase 4: Update Pattern Detection**

```
New Pattern: Popover/Dropdown Pattern
- Notification Dropdown requires popover positioning
- User Profile Menu requires dropdown behavior
- Both need click-outside handling
- Both need keyboard navigation
```

**Updated Complexity:**

```
Previous: Medium (27 points)
Updated: Medium (33 points)
- Added 3 components: +3
- Added 1 pattern: +3
```

**Phase 8: Update Outputs**

```
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
| IMPLEMENTATION AUDIT UPDATED ✓
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

**Contact Management Dashboard**

| Metric | Previous | Current |
|--------|----------|---------|
| Components | 12 | 15 (+3) |
| Patterns | 3 | 4 (+1) |
| Complexity | 27 | 33 |

New components added to Phase 3 (User Profile Menu) and Phase 4 (Notification Dropdown, Popover pattern)

Updated files:
- .planning/IMPLEMENTATION-AUDIT.md
- .planning/dependency-graph.mmd
- .planning/asset-inventory.json
```

---

## Example 5: Exit - No Plan, User Wants Manual

### User Prompt
> Audit my implementation.

### Agent Response

**Phase 1: Check Prerequisites**

```bash
Checking for .planning/DESIGN-PLAN.md...
✗ No design plan found
```

No design plan found at `.planning/DESIGN-PLAN.md`.

**How would you like to proceed?**

1. Create design plan first — Run design-planning skill
2. I have component info in a different format — Answer questions
3. **Exit and create plan manually** — I'll create DESIGN-PLAN.md myself

*User selects: "Exit and create plan manually"*

**Understood.** To run implementation-readiness, you'll need:

**Option 1: Create a design plan** (recommended)
- Run the `design-planning` skill with your design files/screenshots
- This will create `.planning/DESIGN-PLAN.md`
- Then run `implementation-readiness` again

**Option 2: Create design plan manually**
- Create `.planning/DESIGN-PLAN.md` with your component inventory
- Use the template at `skills/slds/design-planning/templates/design-plan.md`
- Then run `implementation-readiness` again

**Option 3: Provide component info directly**
- Run `implementation-readiness` again
- Choose "I have component info in a different format"
- Answer questions about your components

Run `design-planning` first if you have design files ready!

---

## Key Workflow Patterns

### Pattern 1: Standard Flow (With Plan)
```
User has design plan
  ↓
Run implementation-readiness
  ↓
Parse plan → Analyze → Generate audit
  ↓
Start building (Phase 1 → 6)
```

### Pattern 2: Create Plan First
```
User has designs, no plan
  ↓
Run implementation-readiness
  ↓
No plan found → Offer to create
  ↓
Invoke design-planning
  ↓
Return to implementation-readiness
  ↓
Parse plan → Analyze → Generate audit
```

### Pattern 3: Manual Input
```
User has informal component list
  ↓
Run implementation-readiness
  ↓
No plan found → Offer manual input
  ↓
Ask structured questions
  ↓
Build minimal component inventory
  ↓
Analyze → Generate audit (with noted gaps)
```

### Pattern 4: Graceful Exit
```
User wants to create plan manually
  ↓
Run implementation-readiness
  ↓
No plan found → Offer exit
  ↓
Display helpful instructions
  ↓
Exit (no error)
```

---

## Audit Output Examples

### Simple Project Audit

```markdown
# Implementation Audit: Simple Landing Page

**Components:** 5
**Complexity:** Simple (12 points)
**Phases:** 4

Components:
1. Button (Level 0) - Simple
2. Card (Level 1) - Simple
3. Hero Section (Level 2) - Medium
4. Feature Grid (Level 2) - Medium
5. Contact Form (Level 3) - High

Patterns: 1 (Form validation)

Build order: 2 weeks
```

### Medium Project Audit

```markdown
# Implementation Audit: Contact Management App

**Components:** 14
**Complexity:** Medium (38 points)
**Phases:** 6

Key Components:
- 5 atomic (Button, Icon, Badge, Label, Input)
- 4 molecule (Card, Alert, Form Field, Select)
- 5 organism (Modal, DataTable, Form, Header, Sidebar)

Patterns: 3 (Forms, Modals, Data Tables)
High-risk: DataTable (sorting, filtering, pagination)

Build order: 5-6 weeks
```

### Complex Project Audit

```markdown
# Implementation Audit: Enterprise Dashboard

**Components:** 28
**Complexity:** Very High (94 points)
**Phases:** 8

Key Components:
- 8 atomic
- 10 molecule
- 10 organism
- Multiple page layouts

Patterns: 6 (Forms, Tables, Modals, Real-time updates, Charts, Navigation)
High-risk: Real-time data sync, Complex charts, Multi-step wizard

Build order: 12-16 weeks
```

---

## Integration Examples

### With design-planning Skill

```
User: "Here's my Figma design. Get it ready for implementation."

Agent workflow:
1. Run design-planning (analyze Figma, create DESIGN-PLAN.md)
2. Automatically run implementation-readiness (parse plan, create audit)
3. User has both planning artifacts ready to start building
```

### With slds-authoring Skill

```
User: "Start building the components from the audit."

Agent workflow:
1. Read IMPLEMENTATION-AUDIT.md
2. Identify Phase 1 components (Foundation)
3. For each component, invoke slds-authoring
4. Build in dependency order
5. Mark components complete in audit
```

### With BMAD Workflows

```
User: "Create stories for this project."

Agent workflow:
1. Read IMPLEMENTATION-AUDIT.md
2. Each component becomes a story
3. Complexity score → story points
4. Dependencies → story prerequisites
5. Patterns → technical spike stories
6. Generate sprint plan based on phases
```
