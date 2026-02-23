---
name: design-planning
description: Analyze visual designs (screenshots, Figma, URLs) and create comprehensive design plans. Decomposes designs into semantic components, extracts brand tokens, and generates implementation-ready specifications. Use when creating design specs, analyzing mockups, planning UI implementation, or when the user provides design images.
extends: slds-core
corpus:
  guidance: ../_corpus/guidance/
  metadata: ../_corpus/metadata/
  uses:
    - ../_corpus/guidance/blueprints/index.md
    - ../_corpus/metadata/blueprints/
  fallback: ../core/reference/
mcp_tools:
  optional:
    - name: search_artifacts
      fallback: "Use core/reference/decision-trees.md"
---

# Design Planning

Create comprehensive design plans from visual inputs (screenshots, Figma, URLs) or text descriptions. Outputs a framework-agnostic `DESIGN-PLAN.md` that can later be mapped to specific design systems like SLDS.

## When to Use This Skill

- Analyzing screenshots or mockups to plan implementation
- Creating design specifications from Figma designs
- Extracting component inventory from existing UIs
- Planning UI implementation phases
- Documenting design tokens and patterns

## When NOT to Use This Skill

- Implementing components (use after plan is created)
- Mapping to specific design systems (use `map-to-slds` after planning)
- Code review or linting (use appropriate linting tools)

## Prerequisites

- Access to design inputs (images, URLs, or text descriptions)
- Write access to `.planning/` directory

---

## Quick Start

```
1. Check for existing plan
2. Gather context through questioning
3. Analyze visual inputs (if provided)
4. Decompose into components
5. Check/extract brand tokens
6. Generate DESIGN-PLAN.md
```

---

## Phase 1: Setup

**Check for existing plan:**

```bash
[ -f .planning/DESIGN-PLAN.md ] && echo "EXISTING_PLAN=true" || echo "EXISTING_PLAN=false"
```

**If plan exists**, ask:
- "Update existing plan" — Merge new inputs with existing
- "Start fresh" — Archive old plan, create new

**Check for brand configuration:**

```bash
[ -f .planning/brand/tokens.json ] && echo "BRAND_TOKENS=true"
[ -f brand.json ] && echo "BRAND_JSON=true"
```

Store brand detection result for Phase 5.

---

## Phase 2: Deep Questioning

**Open the conversation:**

Ask freeform: "What are you trying to build? Share any design files, screenshots, or descriptions."

**Gather structured context:**

Use AskQuestion for key decisions:

```
questions: [
  {
    header: "Platform",
    question: "What platform(s) are you targeting?",
    options: [
      { label: "Web only", description: "Desktop and mobile browsers" },
      { label: "Mobile app", description: "iOS/Android native" },
      { label: "Both", description: "Web and native mobile" }
    ]
  },
  {
    header: "Design System",
    question: "Do you have an existing design system preference?",
    options: [
      { label: "SLDS (Salesforce)", description: "Lightning Design System" },
      { label: "Custom", description: "Building from scratch" },
      { label: "Other", description: "Material, Tailwind, etc." },
      { label: "Undecided", description: "Help me choose" }
    ]
  },
  {
    header: "Complexity",
    question: "What's the interaction complexity?",
    options: [
      { label: "Static", description: "Mostly display, minimal interaction" },
      { label: "Interactive", description: "Forms, buttons, navigation" },
      { label: "Data-driven", description: "Tables, charts, real-time updates" }
    ]
  }
]
```

**Probe for specifics:**

- What's the primary user action on this screen?
- Are there existing brand guidelines or colors?
- What accessibility level is required (WCAG A, AA, AAA)?
- Is this greenfield or adding to existing UI?

---

## Phase 3: Visual Analysis

**If image or URL provided**, spawn parallel analysis subagents:

### Layout Analysis Agent

```
Task(prompt="Analyze this design for layout structure:

<design_input>
[Image or URL]
</design_input>

Extract:
1. Grid structure (columns, gutters)
2. Spacing rhythm (consistent spacing values)
3. Visual hierarchy (what draws attention first)
4. Responsive hints (how might this adapt)

Return structured findings in markdown.
", subagent_type="generalPurpose", description="Layout analysis")
```

### Component Detection Agent

```
Task(prompt="Identify all UI components in this design:

<design_input>
[Image or URL]
</design_input>

For each component, identify:
1. Semantic type (button, input, card, modal, etc.)
2. Approximate position (header, sidebar, main, footer)
3. Visual variants observed (primary/secondary, sizes)
4. Estimated count

Return as structured inventory.
", subagent_type="generalPurpose", description="Component detection")
```

### Color Extraction Agent

```
Task(prompt="Extract the color palette from this design:

<design_input>
[Image or URL]
</design_input>

Categorize colors:
1. Primary brand color(s)
2. Secondary/accent colors
3. Surface/background colors
4. Text colors (headings, body, muted)
5. Feedback colors (success, warning, error, info)

Include hex values and suggested semantic names.
", subagent_type="generalPurpose", description="Color extraction")
```

### Typography Analysis Agent

```
Task(prompt="Analyze typography in this design:

<design_input>
[Image or URL]
</design_input>

Extract:
1. Font families (headings, body, code)
2. Size scale (approximate px values)
3. Weight variations used
4. Line height patterns
5. Text color hierarchy

Return as typography tokens.
", subagent_type="generalPurpose", description="Typography analysis")
```

**Synthesize results** after all agents complete.

---

## Phase 4: Component Decomposition

For each detected component, create a specification:

### Component Spec Template

```markdown
### [Semantic Name]

- **Type**: [button | input | card | modal | navigation | table | ...]
- **Variants**: [List observed variants]
- **States**: [default, hover, focus, active, disabled, loading]
- **Properties**:
  - Size: [small | medium | large | specific dimensions]
  - Border Radius: [token reference]
  - Background: [color token reference]
  - Border: [style, width, color token]
  - Shadow: [token reference if applicable]
- **Content**:
  - Required: [text, icon, etc.]
  - Optional: [badge, avatar, etc.]
- **Accessibility**:
  - Role: [button, link, dialog, etc.]
  - ARIA: [attributes needed]
  - Keyboard: [expected interactions]
```

**Group components by category:**
- Navigation (header, sidebar, breadcrumbs)
- Actions (buttons, links, menus)
- Inputs (text, select, checkbox, radio)
- Display (cards, tables, lists, badges)
- Feedback (alerts, toasts, modals)
- Layout (containers, grids, dividers)

---

## Phase 5: Brand Detection

**Check for existing brand tokens:**

1. `.planning/brand/tokens.json`
2. `brand.json` in project root
3. `package.json` → `design-tokens` field
4. CSS custom properties file (e.g., `tokens.css`, `variables.css`)

**If brand found:**

```markdown
Brand tokens detected in [location].

Validating design against existing tokens...
- Colors: [X matched, Y new]
- Typography: [X matched, Y new]
- Spacing: [X matched, Y new]

[List any conflicts or new tokens needed]
```

**If no brand found:**

Use AskQuestion:
```
questions: [
  {
    header: "Brand Tokens",
    question: "No brand configuration found. How should we proceed?",
    options: [
      { label: "Extract from design", description: "Use brand-extraction skill (recommended)" },
      { label: "I'll provide manually", description: "Skip extraction, I'll add brand config later" },
      { label: "Use defaults", description: "Use neutral design tokens for now" }
    ]
  }
]
```

**If "Extract from design":**

Delegate to the [brand-extraction skill](../brand-extraction/SKILL.md). This skill provides:
- Multiple extraction sources (images, URLs, CSS, Figma, manual entry)
- Guided questioning for each token category
- Review and confirmation workflow
- Optional CSS output generation

After brand-extraction completes, return to design-planning to continue with component decomposition.

**If "Use defaults":**

Use default tokens from the brand-extraction skill. See [brand-extraction/SKILL.md](../brand-extraction/SKILL.md#default-token-values) for the default values.

---

## Phase 6: Synthesis

Generate `.planning/DESIGN-PLAN.md` using the template from [templates/design-plan.md](templates/design-plan.md).

**Key sections:**

1. **Overview** — Project goal, platform, design system choice
2. **Design Tokens** — Semantic tokens (colors, typography, spacing, shadows)
3. **Component Inventory** — All components with specs
4. **Layout Specifications** — Grid, breakpoints, containers
5. **Implementation Phases** — Ordered build plan
6. **Accessibility Requirements** — Checklist
7. **Next Steps** — Commands to run next

---

## Validation Checklist

Before completing, verify:

### Plan Quality
- [ ] All detected components documented
- [ ] Design tokens are semantic (not raw values)
- [ ] Implementation phases are ordered by dependency
- [ ] Accessibility requirements listed

### File Outputs
- [ ] `.planning/DESIGN-PLAN.md` created
- [ ] `.planning/brand/tokens.json` created (if extracted)
- [ ] No filesystem paths in knowledge content

### Next Steps Clear
- [ ] User knows what command to run next
- [ ] Brand extraction offered if needed
- [ ] Design system mapping mentioned

---

## Additional Resources

- [Detailed Workflow](workflow.md) — Step-by-step process
- [Templates](templates/) — Output templates
- [Brand Extraction Skill](../brand-extraction/SKILL.md) — Comprehensive brand token extraction from multiple sources

---

## Example Output Summary

```
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 DESIGN PLAN CREATED ✓
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

**[Project Name]**

| Artifact       | Location                        |
|----------------|---------------------------------|
| Design Plan    | `.planning/DESIGN-PLAN.md`      |
| Brand Tokens   | `.planning/brand/tokens.json`   |

**[N] components** | **[X] design tokens** | Ready for implementation ✓

───────────────────────────────────────────────────────────────

## Next Steps

- Review `.planning/DESIGN-PLAN.md`
- Use `slds-authoring` skill to build components
- Start implementing Phase 1 (Foundation) components

───────────────────────────────────────────────────────────────
```
