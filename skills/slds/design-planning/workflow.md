# Design Planning Workflow

Detailed step-by-step process for creating comprehensive design plans.

---

## Pre-flight Checks

Before starting, execute these checks:

```bash
# Check for existing plan
[ -f .planning/DESIGN-PLAN.md ] && echo "PLAN_EXISTS=true" || echo "PLAN_EXISTS=false"

# Check for brand configuration
[ -f .planning/brand/tokens.json ] && echo "BRAND_TOKENS=true" || echo "BRAND_TOKENS=false"
[ -f brand.json ] && echo "BRAND_ROOT=true" || echo "BRAND_ROOT=false"

# Create planning directory if needed
mkdir -p .planning
```

---

## Step 1: Handle Existing Plan

**If PLAN_EXISTS=true:**

Present options:
```
A design plan already exists at .planning/DESIGN-PLAN.md

Options:
1. Update existing plan — Merge new inputs while preserving existing work
2. Start fresh — Archive old plan as DESIGN-PLAN.backup.md, create new
3. View current plan — Show existing plan before deciding
```

**If "Update existing plan":**
- Read current `.planning/DESIGN-PLAN.md`
- Note existing components and tokens
- Proceed with analysis, merging rather than replacing

**If "Start fresh":**
```bash
mv .planning/DESIGN-PLAN.md .planning/DESIGN-PLAN.backup.md
```

---

## Step 2: Gather Context

### Opening Question

Ask freeform (not structured):

> "What are you trying to build? Share any design files, screenshots, URLs, or descriptions you have."

Wait for response. This establishes:
- What inputs are available
- Initial scope understanding
- User's vocabulary and priorities

### Structured Follow-ups

After initial response, use structured questions:

**Platform Selection:**
```
Header: Platform Target
Question: What platform(s) are you building for?
Options:
- Web only — Desktop and mobile browsers
- Mobile app — iOS/Android native
- Both — Web and native mobile
- Responsive web — Mobile-first web application
```

**Design System Preference:**
```
Header: Design System
Question: Do you have an existing design system?
Options:
- SLDS (Salesforce) — Lightning Design System
- Custom — Building from scratch
- Other — Material, Tailwind, Chakra, etc.
- Undecided — Help me choose based on needs
```

**Interaction Complexity:**
```
Header: Complexity Level
Question: What's the interaction complexity?
Options:
- Static — Mostly display, minimal user interaction
- Interactive — Forms, buttons, navigation flows
- Data-driven — Tables, charts, real-time updates, complex state
```

**Accessibility Requirements:**
```
Header: Accessibility
Question: What accessibility level is required?
Options:
- WCAG AA (Recommended) — Standard compliance for most applications
- WCAG AAA — Highest level, specialized accessibility needs
- Basic — Minimum viable accessibility
- Unsure — Help me understand requirements
```

### Probing Questions

Ask naturally based on context:

1. "What's the primary action users take on this screen?"
2. "Are there existing brand colors or fonts I should match?"
3. "Is this a new project or adding to existing UI?"
4. "Who are the primary users of this interface?"
5. "Are there any technical constraints I should know about?"

---

## Step 3: Input Analysis

### Detect Input Type

| Input Type | Detection | Analysis Method |
|------------|-----------|-----------------|
| Image file | `.png`, `.jpg`, `.webp`, `.gif` extension | Direct visual analysis |
| Figma URL | `figma.com` in URL | Fetch preview or request export |
| Website URL | `http://` or `https://` | Browser snapshot or fetch |
| Text only | No media attached | Conversational extraction |

### Image Analysis

For each image, spawn 4 parallel analysis agents:

**Agent 1: Layout Analysis**
```
Prompt: Analyze this design image for layout structure.

Focus on:
1. Overall layout type (single column, sidebar, split, grid)
2. Number of grid columns (if detectable)
3. Consistent spacing values (margins, padding, gaps)
4. Visual hierarchy — what elements have highest prominence
5. Responsive considerations — how might this adapt to smaller screens

Output format:
- Layout type: [type]
- Grid: [columns] columns, [gutter]px gutter
- Spacing scale: [list of consistent spacing values]
- Hierarchy: [ordered list of prominent elements]
- Responsive notes: [observations]
```

**Agent 2: Component Detection**
```
Prompt: Identify all UI components visible in this design.

For each component:
1. Type (button, input, card, modal, table, etc.)
2. Location (header, sidebar, main content, footer)
3. Variants visible (primary/secondary, sizes, states)
4. Count of instances

Group by:
- Navigation components
- Action components (buttons, links)
- Input components (forms)
- Display components (cards, lists, tables)
- Feedback components (alerts, badges)

Output as structured inventory with counts.
```

**Agent 3: Color Extraction**
```
Prompt: Extract the color palette from this design.

Identify:
1. Primary brand color(s) — most prominent action colors
2. Secondary colors — supporting brand colors
3. Accent colors — highlights, call-to-action
4. Surface colors — backgrounds at different elevations
5. Text colors — headings, body, muted/secondary
6. Border colors — dividers, input borders
7. Feedback colors — success (green), warning (orange/yellow), error (red), info (blue)

For each color provide:
- Hex value
- Suggested semantic name
- Where it's used

Output as categorized color tokens.
```

**Agent 4: Typography Analysis**
```
Prompt: Analyze typography patterns in this design.

Extract:
1. Font families — heading, body, monospace (if visible)
2. Size scale — approximate pixel values for each text level
3. Font weights — which weights are used where
4. Line heights — observed line height patterns
5. Letter spacing — if notably tight or loose
6. Text colors — how color maps to text hierarchy

Create typography tokens:
- font-family-base, font-family-heading, font-family-mono
- font-size-xs through font-size-2xl
- font-weight-normal, font-weight-medium, font-weight-bold
- line-height-tight, line-height-normal, line-height-relaxed
```

### URL Analysis

For website URLs:

1. **Option A**: Use browser MCP tool to capture screenshot
2. **Option B**: Describe the URL and ask user to provide screenshot
3. **Option C**: Fetch page and analyze HTML/CSS structure

Prefer Option A if browser tools available, fall back to B.

### Figma Analysis

For Figma URLs:

1. Check if Figma MCP integration available
2. If not, request user to export screens as PNG
3. Analyze exported images

---

## Step 4: Component Decomposition

### Process Each Detected Component

For every component identified in analysis:

```markdown
### [Component Name]

**Classification:**
- Type: [semantic type: button, input, card, etc.]
- Category: [navigation | action | input | display | feedback | layout]

**Variants Observed:**
- [variant 1]: [description, where used]
- [variant 2]: [description, where used]

**States Required:**
- [ ] Default
- [ ] Hover
- [ ] Focus
- [ ] Active/Pressed
- [ ] Disabled
- [ ] Loading (if applicable)

**Visual Properties:**
| Property | Value | Token Reference |
|----------|-------|-----------------|
| Background | #0070D2 | --color-primary |
| Text Color | #FFFFFF | --color-on-primary |
| Border Radius | 4px | --radius-md |
| Padding | 12px 24px | --spacing-sm --spacing-md |
| Font Size | 14px | --font-size-sm |
| Font Weight | 600 | --font-weight-semibold |

**Content Slots:**
- Required: [label text]
- Optional: [icon left, icon right, badge]

**Sizing:**
- Small: [dimensions/padding]
- Medium: [dimensions/padding] (default)
- Large: [dimensions/padding]

**Accessibility:**
- Role: button
- ARIA: aria-pressed (if toggle), aria-disabled
- Keyboard: Enter/Space to activate
- Focus: Visible focus ring required
```

### Component Categories

Organize into standard categories:

1. **Navigation**
   - Header/Navbar
   - Sidebar
   - Breadcrumbs
   - Tabs
   - Pagination

2. **Actions**
   - Buttons (primary, secondary, tertiary, destructive)
   - Links
   - Dropdown menus
   - Action icons

3. **Inputs**
   - Text input
   - Textarea
   - Select/Dropdown
   - Checkbox
   - Radio
   - Toggle/Switch
   - Date picker
   - File upload

4. **Display**
   - Cards
   - Tables
   - Lists
   - Badges/Tags
   - Avatars
   - Icons
   - Progress indicators

5. **Feedback**
   - Alerts/Banners
   - Toasts
   - Modals/Dialogs
   - Tooltips
   - Empty states
   - Loading states

6. **Layout**
   - Containers
   - Grids
   - Dividers
   - Spacing utilities

---

## Step 5: Brand Token Resolution

### Check Existing Brand Config

Search order:
1. `.planning/brand/tokens.json`
2. `brand.json` (project root)
3. `package.json` → `designTokens` or `design-tokens` field
4. `src/tokens/` or `tokens/` directory
5. CSS with custom properties (`--brand-*`, `--color-*`)

### If Brand Found

Read existing tokens and compare:

```markdown
## Brand Token Validation

Found brand configuration at: [location]

### Color Comparison
| Design Color | Nearest Token | Match |
|--------------|---------------|-------|
| #0070D2 | --color-primary | Exact |
| #1B5297 | --color-secondary | Close (−10% lightness) |
| #FF9E2C | (no match) | NEW |

### Typography Comparison
| Design Font | Token | Match |
|-------------|-------|-------|
| SF Pro 16px | --font-size-md | Exact |
| SF Pro 24px | --font-size-xl | Exact |

### New Tokens Needed
- --color-accent: #FF9E2C (accent color from design)
- --font-size-2xl: 32px (larger heading size)
```

### If No Brand Found

Present extraction options:

```
No brand configuration detected.

Options:
1. Extract from design — Generate tokens.json from analyzed colors/typography
2. Provide manually — I'll add brand config later
3. Use defaults — Proceed with neutral design tokens
```

**If "Extract from design":**

Create `.planning/brand/tokens.json`:

```bash
mkdir -p .planning/brand
```

Generate JSON from analysis results (see SKILL.md Phase 5 for template).

---

## Step 6: Generate DESIGN-PLAN.md

### Assemble Sections

1. Read template from `templates/design-plan.md`
2. Populate with gathered data:
   - Overview from questioning
   - Tokens from analysis/brand
   - Components from decomposition
   - Layout from analysis
   - Phases from dependency analysis

### Write File

```bash
# Write the plan
cat > .planning/DESIGN-PLAN.md << 'EOF'
[Generated content]
EOF
```

### Determine Implementation Phases

Order phases by dependency:

1. **Foundation** (always first)
   - Design tokens (CSS custom properties)
   - Base typography
   - Color utilities

2. **Core Components** (no dependencies)
   - Buttons
   - Inputs
   - Typography components

3. **Composite Components** (depend on core)
   - Cards (uses buttons, typography)
   - Forms (uses inputs, buttons)
   - Navigation (uses links, buttons)

4. **Layout Components**
   - Grid system
   - Containers
   - Page layouts

5. **Complex Components** (depend on multiple)
   - Modals (layout + buttons + content)
   - Data tables (grid + typography + actions)

6. **Pages** (final assembly)
   - Combine all components
   - Integration testing

---

## Step 7: Present Results

### Summary Banner

```
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 DESIGN PLAN CREATED ✓
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

**[Project Name]**

| Category | Count |
|----------|-------|
| Components | [N] |
| Color Tokens | [X] |
| Typography Tokens | [Y] |
| Spacing Tokens | [Z] |
| Implementation Phases | [P] |

Files created:
- .planning/DESIGN-PLAN.md
- .planning/brand/tokens.json (if extracted)
```

### Next Steps

Present appropriate next actions:

```
───────────────────────────────────────────────────────────────

## Next Steps

1. **Review the plan**
   Open `.planning/DESIGN-PLAN.md` and verify component inventory

2. **Map to design system** (if using SLDS)
   Use `slds-component-authoring` skill to implement components

3. **Start implementation**
   Begin with Phase 1: Foundation (design tokens)

───────────────────────────────────────────────────────────────
```

---

## Error Handling

### No Visual Input Provided

If user provides only text:
- Proceed with text-based specification
- Ask clarifying questions about visual details
- Offer to generate placeholder component specs
- Note that visual analysis can be added later

### Analysis Agent Failure

If any analysis agent fails:
- Report which analysis couldn't complete
- Continue with available results
- Offer manual input for missing data
- Note gaps in final plan

### Ambiguous Components

If component type unclear:
- List possibilities
- Ask user to clarify
- Document uncertainty in spec

---

## Appendix: Token Naming Conventions

### Colors
- `--color-primary` — Main brand action color
- `--color-secondary` — Supporting brand color
- `--color-accent` — Highlight/emphasis color
- `--color-surface-[1-3]` — Background surfaces (1 = lightest)
- `--color-on-surface-[1-3]` — Text on surfaces (1 = highest contrast)
- `--color-border` — Default border color
- `--color-[success|warning|error|info]` — Feedback colors

### Typography
- `--font-family-[base|heading|mono]`
- `--font-size-[xs|sm|md|lg|xl|2xl|3xl]`
- `--font-weight-[normal|medium|semibold|bold]`
- `--line-height-[tight|normal|relaxed]`

### Spacing
- `--spacing-[xs|sm|md|lg|xl|2xl|3xl]`
- Use consistent scale (e.g., 4px base: 4, 8, 16, 24, 32, 48, 64)

### Radius
- `--radius-[none|sm|md|lg|xl|full]`

### Shadows
- `--shadow-[sm|md|lg|xl]`
