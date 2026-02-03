# Design Planning Examples

Complete prompt/response examples demonstrating design planning scenarios.

---

## Example 1: Screenshot Analysis

### User Prompt
> Here's a screenshot of the dashboard I need to build. Can you create a design plan?

*[User attaches dashboard-screenshot.png]*

### Agent Response

**Phase 1: Acknowledge and Analyze**

I'll analyze your dashboard design and create a comprehensive design plan.

Running parallel analysis on your screenshot...

**Phase 2: Gather Context**

Before I complete the plan, a few questions:

**Platform Target**
- [x] Web only — Desktop and mobile browsers

**Design System**
- [x] SLDS (Salesforce) — Lightning Design System

**Complexity Level**
- [x] Data-driven — Tables, charts, real-time updates

**Phase 3: Present Analysis**

```
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 DESIGN ► ANALYSIS COMPLETE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

## Layout Analysis

- Layout type: Sidebar + main content
- Grid: 12 columns, 24px gutter
- Spacing rhythm: 8px base (8, 16, 24, 32, 48)

## Components Detected (14)

| Category | Components |
|----------|------------|
| Navigation | Header (1), Sidebar (1) |
| Actions | Primary Button (3), Secondary Button (2) |
| Display | Card (4), Data Table (1), Badge (2) |
| Feedback | Alert (1) |

## Colors Extracted

| Token | Value | Source |
|-------|-------|--------|
| primary | #0070D2 | Primary buttons |
| surface-1 | #F3F3F3 | Page background |
| surface-2 | #FFFFFF | Cards |
| on-surface-1 | #181818 | Headings |
```

**Phase 4: Brand Detection**

No brand tokens found at `.planning/brand/tokens.json`.

Would you like me to:
1. **Extract from design** — Use brand-extraction skill (recommended)
2. **Use defaults** — Proceed with standard SLDS tokens

*User: Use defaults for now*

**Phase 5: Generate Plan**

```
Writing to .planning/DESIGN-PLAN.md...
```

```
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 DESIGN PLAN CREATED ✓
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

**Sales Dashboard**

| Category | Count |
|----------|-------|
| Components | 14 |
| Color Tokens | 12 |
| Typography Tokens | 8 |
| Implementation Phases | 5 |

| Artifact | Location |
|----------|----------|
| Design Plan | .planning/DESIGN-PLAN.md |

## Next Steps

1. Review `.planning/DESIGN-PLAN.md`
2. Use `slds-component-authoring` skill to build components
3. Start with Phase 1: Foundation
```

---

## Example 2: Text Description Only

### User Prompt
> I need to design a contact management page with a search bar, a table of contacts, and the ability to add/edit contacts via a modal.

### Agent Response

**Phase 1: Clarify Requirements**

I'll help you design the contact management page. Let me gather some details:

**Platform Target**
What platform(s) are you building for?
- *User: Web only*

**Design System**
Do you have an existing design system?
- *User: SLDS (Salesforce)*

**Complexity Level**
What's the interaction complexity?
- *User: Interactive - Forms, buttons, navigation*

**Additional Questions**

1. "What's the primary action users take on this page?"
   - *User: Searching and viewing contact details*

2. "How many contacts might be displayed at once?"
   - *User: Up to 100, paginated*

3. "What fields are shown in the contact table?"
   - *User: Name, Email, Phone, Company, Last Activity*

4. "What fields are in the add/edit modal?"
   - *User: First Name, Last Name, Email, Phone, Company, Notes*

**Phase 2: Component Decomposition**

Based on your requirements, here's the component inventory:

| Component | Type | Priority |
|-----------|------|----------|
| Search Bar | Input | Phase 2 |
| Contacts Table | Data Table | Phase 3 |
| Add Contact Button | Button | Phase 2 |
| Contact Modal | Modal | Phase 4 |
| Contact Form | Form | Phase 3 |
| Pagination | Navigation | Phase 3 |
| Empty State | Feedback | Phase 3 |
| Loading Spinner | Feedback | Phase 2 |

**Phase 3: Generate Plan**

```
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 DESIGN PLAN CREATED ✓
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

**Contact Management**

| Property | Value |
|----------|-------|
| Platform | Web |
| Design System | SLDS |
| Complexity | Interactive |

## Implementation Phases

**Phase 1: Foundation**
- Design tokens
- Base typography

**Phase 2: Core Components**
- Button (primary, secondary)
- Input (search)
- Spinner

**Phase 3: Data Display**
- Contacts Table (lightning-datatable)
- Pagination
- Empty State

**Phase 4: Modal & Form**
- Contact Modal (lightning-modal)
- Contact Form (6 fields)

**Phase 5: Integration**
- Page layout
- State management
- API integration
```

---

## Example 3: Website URL Analysis

### User Prompt
> Can you analyze our current site at https://example.com and create a design plan for rebuilding it with SLDS?

### Agent Response

**Phase 1: Capture Site**

I'll analyze your website and create a design plan for the SLDS rebuild.

```
browser_navigate("https://example.com")
browser_snapshot()
```

**Phase 2: Run Analysis**

Analyzing the captured page...

**Layout Analysis:**
- Current layout: Fixed header, 3-column content, sticky footer
- Grid: Custom 16-column grid
- Spacing: Inconsistent (12px, 20px, 24px, 32px)

**Component Detection:**
- Navigation: Header with logo, nav links (7), mobile hamburger
- Hero: Full-width banner with CTA
- Cards: Feature cards (3) with icons
- Footer: 4-column footer with links

**Color Extraction:**
- Primary: #2563EB (buttons, links)
- Text: #1F2937 (headings), #4B5563 (body)
- Background: #FFFFFF, #F9FAFB

**Typography:**
- Font: Inter (headings), System sans-serif (body)
- Sizes: 14px, 16px, 20px, 24px, 36px, 48px

**Phase 3: Propose Token Mapping**

I'll map your current design to SLDS conventions:

| Current | SLDS Token | Mapping |
|---------|------------|---------|
| #2563EB | --slds-g-color-brand-1 | Primary actions |
| #1F2937 | --slds-g-color-on-surface-1 | Headings |
| #4B5563 | --slds-g-color-on-surface-2 | Body text |
| #F9FAFB | --slds-g-color-surface-2 | Alternate backgrounds |

**Phase 4: Generate Plan**

Would you like me to also extract comprehensive brand tokens using the brand-extraction skill?

*User: Yes, extract the brand tokens*

Invoking brand-extraction skill...

*[Brand extraction completes, returns to design-planning]*

```
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 DESIGN PLAN CREATED ✓
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

**Example.com Rebuild**

| Artifact | Location |
|----------|----------|
| Design Plan | .planning/DESIGN-PLAN.md |
| Brand Tokens | .planning/brand/tokens.json |

## Components to Build

| Component | SLDS Equivalent |
|-----------|-----------------|
| Header Nav | lightning-navigation-header |
| Hero Banner | Custom with slds-utilities |
| Feature Card | lightning-card |
| Footer | slds-footer blueprint |
```

---

## Example 4: Updating Existing Plan

### User Prompt
> We already have a design plan. Can you add specifications for a new notification dropdown component?

### Agent Response

**Phase 1: Check Existing Plan**

Found existing plan at `.planning/DESIGN-PLAN.md`.

Reading current component inventory...

Current plan has 12 components. I'll add the notification dropdown.

**Phase 2: Gather Requirements**

A few questions about the notification dropdown:

1. "What triggers the dropdown to open?"
   - *User: Clicking a bell icon in the header*

2. "What content shows in each notification?"
   - *User: Icon, title, description, timestamp, read/unread status*

3. "How many notifications shown at once?"
   - *User: Up to 10, with 'View All' link*

4. "Any actions on notifications?"
   - *User: Click to navigate, mark as read, dismiss*

**Phase 3: Create Component Spec**

```markdown
### Notification Dropdown

- **Type**: Composite (popover + list)
- **Priority**: Phase 4

**Variants:**
- Default: Shows notifications list
- Empty: "No new notifications" message

**States:**
- Closed
- Open (triggered by bell icon click)
- Loading (fetching notifications)

**Visual Properties:**
| Property | Value | Token |
|----------|-------|-------|
| Width | 320px | - |
| Max Height | 400px | - |
| Background | #FFFFFF | --slds-g-color-surface-1 |
| Border Radius | 8px | --slds-g-radius-border-2 |
| Shadow | elevation-3 | --slds-g-shadow-3 |

**Content Slots:**
- Bell icon with badge (unread count)
- Notification list (max 10 items)
- View All link

**Accessibility:**
- Role: menu
- Keyboard: Escape closes, Arrow keys navigate
- ARIA: aria-expanded, aria-haspopup
```

**Phase 4: Update Plan**

```
Updating .planning/DESIGN-PLAN.md...

Added: Notification Dropdown to Display Components
Updated: Implementation Phases (added to Phase 4)
```

```
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 DESIGN PLAN UPDATED ✓
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

**Added Component:** Notification Dropdown

| Property | Value |
|----------|-------|
| Category | Display |
| Priority | Phase 4 |
| Depends On | Bell Icon Button |

Total components: 13
```

---

## Key Patterns

### Visual vs Text Input

**With image/URL:** Run parallel analysis agents to extract:
- Layout structure
- Component inventory
- Colors
- Typography

**Text only:** Use structured questioning to gather:
- Component requirements
- Data shapes
- Interaction patterns
- Accessibility needs

### Brand Token Integration

1. Check for existing tokens first
2. If found, validate design against tokens
3. If not found, offer brand-extraction
4. Never duplicate token extraction logic

### Plan Outputs

Every design planning session produces:
- `.planning/DESIGN-PLAN.md` (always)
- `.planning/brand/tokens.json` (if extracted)

### Phased Implementation

Always organize components by dependency:
1. Foundation (tokens, base styles)
2. Core (buttons, inputs, typography)
3. Composite (cards, forms)
4. Complex (modals, tables)
5. Pages (layouts, integration)
