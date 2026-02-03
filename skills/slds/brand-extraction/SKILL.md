---
name: brand-extraction
description: Extract brand design tokens (colors, typography, spacing) from design files, websites, CSS, or through guided questioning. Creates a tokens.json for use in design planning and implementation. Use when establishing brand identity, extracting tokens from existing assets, or when design-planning detects no brand configuration.
---

# Brand Extraction

Extract comprehensive brand design tokens from various sources and generate a structured `tokens.json` file. This skill can be used standalone or is automatically invoked by design-planning when no brand configuration exists.

## When to Use This Skill

- Establishing brand tokens before design planning
- Extracting tokens from existing websites or applications
- Converting brand guidelines into design tokens
- Creating tokens.json from screenshots or mockups
- Migrating from CSS variables to structured tokens

## When NOT to Use This Skill

- Brand tokens already exist and don't need updating
- Only need to verify existing tokens (use design-planning instead)
- Creating components (use after tokens are established)

## Prerequisites

- Access to brand source (image, URL, CSS, or knowledge of brand)
- Write access to `.planning/brand/` directory

---

## Quick Start

```
1. Check for existing tokens at .planning/brand/tokens.json
2. Determine extraction source (image, URL, CSS, Figma, manual)
3. Extract tokens by category
4. Review and confirm with user
5. Generate tokens.json (and optional tokens.css)
```

For detailed step-by-step procedures, see [workflow.md](workflow.md).

---

## Token Categories

This skill extracts the following brand elements:

### Colors (Most Critical)

| Category | Tokens | Purpose |
|----------|--------|---------|
| **Brand** | primary, secondary, accent | Core brand identity |
| **Surfaces** | surface-1, surface-2, surface-3 | Background layers |
| **Text** | on-surface-1, on-surface-2, on-surface-3 | Text hierarchy |
| **Feedback** | success, warning, error, info | Status communication |
| **Borders** | border, border-strong, border-subtle | Dividers and outlines |

### Typography

| Category | Tokens | Purpose |
|----------|--------|---------|
| **Families** | base, heading, mono | Font stacks |
| **Sizes** | xs, sm, md, lg, xl, 2xl, 3xl | Type scale |
| **Weights** | normal, medium, semibold, bold | Emphasis levels |
| **Line Heights** | tight, normal, relaxed | Reading comfort |

### Spacing

| Category | Tokens | Purpose |
|----------|--------|---------|
| **Scale** | xs, sm, md, lg, xl, 2xl, 3xl | Consistent spacing rhythm |

### Border Radius

| Category | Tokens | Purpose |
|----------|--------|---------|
| **Scale** | none, sm, md, lg, xl, full | Corner rounding |

### Shadows

| Category | Tokens | Purpose |
|----------|--------|---------|
| **Scale** | sm, md, lg, xl | Elevation levels |

---

## Extraction Sources

| Source | Best For | Method |
|--------|----------|--------|
| **Image/Screenshot** | Mockups, design files | Visual AI analysis |
| **Website URL** | Existing live sites | Browser extraction |
| **CSS File** | Existing codebases | Property parsing |
| **Figma** | Design tool users | API or export |
| **PDF Guidelines** | Brand documentation | Document analysis |
| **Manual Entry** | Known brand specs | Guided questions |

---

## Core Workflow

### Phase 1: Setup

Check for existing tokens:

```bash
mkdir -p .planning/brand
[ -f .planning/brand/tokens.json ] && echo "TOKENS_EXIST=true" || echo "TOKENS_EXIST=false"
```

If tokens exist, use AskQuestion:
- "Update existing" — Merge new values with current tokens
- "Replace" — Start fresh with new tokens
- "View current" — Show existing tokens first

### Phase 2: Determine Source

Use AskQuestion to let user choose extraction source from the table above, then route to the appropriate extraction method in [workflow.md](workflow.md).

### Phase 3: Extract Tokens

Based on source type, extract tokens using parallel analysis agents:

- **Image extraction**: Spawn Color, Typography, and Spacing agents in parallel
- **URL extraction**: Use browser MCP tools to capture and analyze
- **CSS extraction**: Parse custom properties and map to token structure
- **Manual entry**: Guide through structured questions for each category

See [workflow.md](workflow.md) for detailed agent prompts and extraction procedures.

### Phase 4: Review and Confirm

Display extracted tokens in a summary table:

```
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 BRAND ► EXTRACTED TOKENS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

## Colors

| Token | Value | Preview |
|-------|-------|---------|
| --color-primary | #0070D2 | 🟦 |
| --color-surface-1 | #FFFFFF | ⬜ |
| --color-on-surface-1 | #181818 | ⬛ |
```

Use AskQuestion:
- "Save tokens" — Write to .planning/brand/tokens.json
- "Adjust values" — Let me modify some values
- "Re-extract" — Try extraction again with different source

### Phase 5: Generate Output

Write tokens to `.planning/brand/tokens.json`:

```json
{
  "metadata": {
    "generated": "2024-01-15T10:30:00Z",
    "source": "image extraction",
    "version": "1.0.0"
  },
  "colors": {
    "primary": "#0070D2",
    "secondary": "#1B5297",
    "accent": "#FF9E2C",
    "surface-1": "#FFFFFF",
    "surface-2": "#F3F3F3",
    "surface-3": "#E5E5E5",
    "on-surface-1": "#181818",
    "on-surface-2": "#444444",
    "on-surface-3": "#706E6B",
    "success": "#2E844A",
    "warning": "#FE9339",
    "error": "#C23934",
    "info": "#0070D2",
    "border": "#C9C9C9"
  },
  "typography": {
    "font-family-base": "system-ui, -apple-system, sans-serif",
    "font-family-heading": "inherit",
    "font-family-mono": "ui-monospace, monospace",
    "font-size-xs": "12px",
    "font-size-sm": "14px",
    "font-size-md": "16px",
    "font-size-lg": "20px",
    "font-size-xl": "24px",
    "font-size-2xl": "32px",
    "font-weight-normal": "400",
    "font-weight-medium": "500",
    "font-weight-semibold": "600",
    "font-weight-bold": "700",
    "line-height-tight": "1.25",
    "line-height-normal": "1.5",
    "line-height-relaxed": "1.75"
  },
  "spacing": {
    "xs": "4px",
    "sm": "8px",
    "md": "16px",
    "lg": "24px",
    "xl": "32px",
    "2xl": "48px",
    "3xl": "64px"
  },
  "radius": {
    "none": "0",
    "sm": "2px",
    "md": "4px",
    "lg": "8px",
    "xl": "12px",
    "full": "9999px"
  },
  "shadows": {
    "sm": "0 1px 2px 0 rgba(0, 0, 0, 0.05)",
    "md": "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
    "lg": "0 10px 15px -3px rgba(0, 0, 0, 0.1)",
    "xl": "0 20px 25px -5px rgba(0, 0, 0, 0.1)"
  }
}
```

Optionally generate `.planning/brand/tokens.css` if user requests CSS output.

### Phase 6: Present Results

```
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 BRAND ► TOKENS EXTRACTED ✓
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

| Category | Count |
|----------|-------|
| Colors | 14 |
| Typography | 12 |
| Spacing | 7 |
| Radius | 6 |
| Shadows | 4 |

| Artifact | Location |
|----------|----------|
| Token JSON | .planning/brand/tokens.json |
| Token CSS | .planning/brand/tokens.css |
```

---

## Validation Checklist

Before completing, verify:

- [ ] `.planning/brand/` directory created
- [ ] Token source determined and processed
- [ ] All color categories extracted (brand, surface, text, feedback)
- [ ] Typography tokens extracted (families, sizes, weights)
- [ ] Spacing scale established
- [ ] Tokens reviewed and confirmed by user
- [ ] `tokens.json` written with complete structure
- [ ] `tokens.css` generated (if requested)
- [ ] Next steps presented

---

## Default Token Values

If extraction is incomplete, use these sensible defaults:

| Category | Token | Default Value |
|----------|-------|---------------|
| Colors | primary | #0070D2 |
| Colors | surface-1 | #FFFFFF |
| Colors | on-surface-1 | #181818 |
| Typography | font-family-base | system-ui, sans-serif |
| Typography | font-size-md | 16px |
| Spacing | md | 16px |
| Radius | md | 4px |

---

## Integration with Design Planning

When invoked from design-planning:
1. Design-planning detects no brand tokens exist
2. User chooses "Extract from design" option
3. Brand-extraction runs and creates tokens.json
4. Control returns to design-planning with tokens available

When used standalone:
1. Run brand-extraction directly
2. Tokens created in `.planning/brand/`
3. User can then run design-planning which will find and use the tokens

---

## Additional Resources

- [Detailed Workflow](workflow.md) — Step-by-step extraction procedures and agent prompts
- [Examples](examples.md) — Complete extraction scenarios
- [Design Planning Skill](../design-planning/SKILL.md) — Use tokens in design plans
