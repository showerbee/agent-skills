# Brand Extraction Workflow

Detailed step-by-step procedures for extracting brand design tokens. This document provides the agent prompts and extraction logic referenced by [SKILL.md](SKILL.md).

---

## Pre-flight Checks

Before starting, execute these checks:

```bash
# Create brand directory if needed
mkdir -p .planning/brand

# Check for existing tokens
[ -f .planning/brand/tokens.json ] && echo "TOKENS_EXIST=true" || echo "TOKENS_EXIST=false"
```

---

## Handling Existing Tokens

**If TOKENS_EXIST=true:**

Use AskQuestion:
```
header: "Existing Tokens"
question: "Brand tokens already exist. How do you want to proceed?"
options:
  - label: "Update existing"
    description: "Merge new values while preserving current tokens"
  - label: "Replace"
    description: "Start fresh with new tokens"
  - label: "View current"
    description: "Show existing tokens before deciding"
```

**If "View current":**
- Display contents of `.planning/brand/tokens.json`
- Re-ask the question

**If "Update existing":**
- Read current tokens
- Note which categories are populated
- Proceed with extraction, merging results

**If "Replace":**
```bash
mv .planning/brand/tokens.json .planning/brand/tokens.backup.json
```

---

## Source Selection

Use AskQuestion:
```
header: "Token Source"
question: "Where should I extract brand tokens from?"
options:
  - label: "Design file/screenshot"
    description: "Analyze image for colors and typography"
  - label: "Website URL"
    description: "Extract from live site using browser tools"
  - label: "Existing CSS"
    description: "Parse CSS custom properties or variables"
  - label: "Figma file"
    description: "Extract from Figma design file"
  - label: "Brand guidelines PDF"
    description: "Analyze brand documentation"
  - label: "Manual entry"
    description: "I'll provide values through guided questions"
```

Route to appropriate extraction procedure below.

---

## Image/Screenshot Extraction

### Input Gathering

Ask: "Please share the design file or screenshot to analyze."

Accept: PNG, JPG, WebP images. Multiple images are supported.

### Parallel Analysis Agents

Spawn three agents simultaneously:

#### Color Extraction Agent

```
Task(
  prompt="Extract the complete color palette from this design:

<design_input>
[Image provided]
</design_input>

Analyze systematically:

**1. Brand Colors:**
- Primary: Main action/brand color (buttons, links, key UI)
- Secondary: Supporting brand color
- Accent: Highlight/emphasis color (CTAs, badges)

**2. Neutral/Surface Colors:**
- Surface-1: Lightest background (page level)
- Surface-2: Card/container backgrounds
- Surface-3: Elevated surfaces, hover states
- (Note if dark mode: reverse the numbering)

**3. Text Colors:**
- On-surface-1: Primary text (headings, important)
- On-surface-2: Body text
- On-surface-3: Muted/secondary text

**4. Feedback Colors:**
- Success: Green tones for positive states
- Warning: Orange/yellow for caution
- Error: Red for errors/destructive
- Info: Blue for informational

**5. Border Colors:**
- Border: Default divider/input border
- Border-strong: Emphasized borders
- Border-subtle: Light dividers

For each color provide:
- Hex value (6-digit, e.g., #0070D2)
- Semantic name using convention: --color-[category]-[modifier]
- Confidence level (high/medium/low)
- Where observed in the design

Return as structured JSON.",
  subagent_type="generalPurpose",
  model="fast",
  description="Extract colors from image"
)
```

#### Typography Extraction Agent

```
Task(
  prompt="Extract typography tokens from this design:

<design_input>
[Image provided]
</design_input>

Analyze systematically:

**1. Font Families:**
- Identify heading font (if different from body)
- Identify body/base font
- Identify monospace font (if visible in code/technical content)
- Note: If you can't identify exact fonts, describe characteristics

**2. Font Size Scale:**
Identify distinct sizes and map to scale:
- xs: ~12px (captions, labels)
- sm: ~14px (secondary text)
- md: ~16px (body text, base)
- lg: ~18-20px (lead text)
- xl: ~24px (section headings)
- 2xl: ~32px (page headings)
- 3xl: ~40px+ (hero headings)

**3. Font Weights:**
- Identify weights used (400, 500, 600, 700)
- Note where each weight is applied

**4. Line Heights:**
- Tight: ~1.25 (headings)
- Normal: ~1.5 (body text)
- Relaxed: ~1.75 (long-form content)

Return as structured typography tokens.",
  subagent_type="generalPurpose",
  model="fast",
  description="Extract typography from image"
)
```

#### Spacing & Layout Agent

```
Task(
  prompt="Analyze spacing patterns in this design:

<design_input>
[Image provided]
</design_input>

Identify consistent spacing values:

**1. Spacing Scale:**
Look for repeated spacing values and map to:
- xs: ~4px (tight grouping, icon gaps)
- sm: ~8px (related elements)
- md: ~16px (component padding, standard gaps)
- lg: ~24px (section spacing)
- xl: ~32px (major section breaks)
- 2xl: ~48px (page-level spacing)
- 3xl: ~64px (hero spacing)

**2. Border Radius:**
Identify corner rounding patterns:
- none: 0 (sharp corners)
- sm: ~2-4px (subtle)
- md: ~6-8px (standard)
- lg: ~12-16px (cards, containers)
- xl: ~20-24px (modals)
- full: pill/circle shapes

**3. Shadows:**
Identify elevation patterns:
- sm: Subtle lift
- md: Card elevation
- lg: Dropdown/popover
- xl: Modal elevation

Return as structured spacing/layout tokens.",
  subagent_type="generalPurpose",
  model="fast",
  description="Extract spacing from image"
)
```

### Synthesis

After all agents complete:
1. Merge results into single token structure
2. Resolve conflicts (prefer higher confidence)
3. Fill gaps with defaults from SKILL.md
4. Proceed to review phase

---

## Website URL Extraction

### Input Gathering

Ask: "What's the website URL to extract tokens from?"

Validate URL format (http:// or https://).

### Browser Analysis

Using browser MCP tools:

1. **Navigate to URL**
   ```
   browser_navigate(url)
   ```

2. **Capture snapshot**
   ```
   browser_snapshot()
   ```

3. **Extract computed styles** from key elements:
   - Primary button → background-color, color, font
   - Body text → font-family, font-size, color
   - Headings (h1-h3) → font properties
   - Cards/containers → background, shadow, border-radius
   - Links → color

4. **Look for CSS custom properties** in `:root`:
   - `--color-*`, `--brand-*`, `--primary`
   - `--font-*`, `--text-*`
   - `--spacing-*`, `--space-*`

### Style Extraction Script

If browser supports console execution:

```javascript
// Extract custom properties from :root
const root = document.documentElement;
const styles = getComputedStyle(root);
const customProps = {};
for (let i = 0; i < styles.length; i++) {
  const prop = styles[i];
  if (prop.startsWith('--')) {
    customProps[prop] = styles.getPropertyValue(prop).trim();
  }
}
console.log(JSON.stringify(customProps, null, 2));
```

---

## CSS File Extraction

### Input Gathering

Ask: "Provide the CSS file path or paste your CSS custom properties."

### Property Mapping

| CSS Pattern | Maps To |
|-------------|---------|
| `--color-primary`, `--brand-primary`, `--primary` | colors.primary |
| `--color-bg`, `--background`, `--surface` | colors.surface-1 |
| `--color-text`, `--text-color` | colors.on-surface-1 |
| `--font-family`, `--font-sans` | typography.font-family-base |
| `--font-size-*`, `--text-*` | typography.font-size.* |
| `--spacing-*`, `--space-*` | spacing.* |
| `--radius-*`, `--border-radius-*` | radius.* |
| `--shadow-*` | shadows.* |

### Handle Theme Variants

If CSS has theme variants:
```css
:root { /* light mode */ }
[data-theme="dark"] { /* dark mode */ }
```

Extract both and note dark mode values in metadata.

---

## Figma Extraction

### With Figma MCP Integration

If Figma tools available:
1. Get file styles (color, text, effect styles)
2. Map style names to tokens

### Without Integration

Guide user to export:

```
To export tokens from Figma:

**Option 1: Tokens Studio Plugin**
1. Install Tokens Studio for Figma
2. Export as JSON
3. Share the exported file

**Option 2: Manual Export**
1. Open your Figma file
2. Go to Local Styles panel
3. Screenshot the color styles
4. Screenshot the text styles
5. Share screenshots (use image extraction)
```

---

## PDF Guidelines Extraction

For brand guidelines PDFs:

1. **Look for sections:**
   - "Color Palette" or "Brand Colors"
   - "Typography" or "Fonts"
   - "Grid" or "Layout"

2. **Extract values:**
   - Color swatches with hex/RGB values
   - Font names and specifications
   - Spacing grid details

3. **Handle print specifications:**
   - CMYK values → convert to hex
   - Pantone references → approximate hex
   - Point sizes → convert to pixels

---

## Manual Entry

Guide through structured questions for each category.

### Colors

**Primary Color:**
```
header: "Primary Brand Color"
question: "What's your main brand/action color? (hex value like #0070D2)"
freeform: true
```

Ask sequentially:
1. Primary color — "What's your main brand/action color?"
2. Secondary color — "Do you have a secondary brand color? (or skip)"
3. Background — "What's your main background color? (default: #FFFFFF)"
4. Text color — "What's your primary text color? (default: #181818)"

### Typography

```
header: "Font Family"
question: "What font family for body text?"
options:
  - label: "System fonts"
    description: "system-ui, -apple-system, sans-serif"
  - label: "Inter"
    description: "Modern geometric sans-serif"
  - label: "Roboto"
    description: "Google's Material Design font"
  - label: "Custom"
    description: "I'll specify a custom font"
```

If "Custom", ask: "What font family should I use?"

### Spacing

```
header: "Spacing Base Unit"
question: "What base unit for your spacing scale?"
options:
  - label: "4px"
    description: "4, 8, 12, 16, 24, 32, 48 (compact)"
  - label: "8px"
    description: "8, 16, 24, 32, 48, 64 (standard)"
  - label: "Custom"
    description: "I'll specify values"
```

### Border Radius

```
header: "Corner Style"
question: "What's your preferred corner style?"
options:
  - label: "Sharp"
    description: "0-2px radius (minimal rounding)"
  - label: "Subtle"
    description: "4px radius (slightly rounded)"
  - label: "Rounded"
    description: "8px radius (clearly rounded)"
  - label: "Pill"
    description: "Large radius (very rounded)"
```

---

## Token Review Display

Show extracted tokens in this format:

```
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 BRAND ► TOKEN REVIEW
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

## Colors (14 tokens)

### Brand
| Token | Value | Sample |
|-------|-------|--------|
| primary | #0070D2 | 🟦 |
| secondary | #1B5297 | 🟦 |
| accent | #FF9E2C | 🟧 |

### Surfaces
| Token | Value | Sample |
|-------|-------|--------|
| surface-1 | #FFFFFF | ⬜ |
| surface-2 | #F3F3F3 | ⬜ |
| surface-3 | #E5E5E5 | ⬜ |

### Text
| Token | Value | Sample |
|-------|-------|--------|
| on-surface-1 | #181818 | ⬛ |
| on-surface-2 | #444444 | ⬛ |
| on-surface-3 | #706E6B | ⬛ |

### Feedback
| Token | Value | Sample |
|-------|-------|--------|
| success | #2E844A | 🟩 |
| warning | #FE9339 | 🟧 |
| error | #C23934 | 🟥 |
| info | #0070D2 | 🟦 |

## Typography (12 tokens)
...

## Spacing (7 tokens)
...
```

### Handling Adjustments

If user wants to adjust:

Ask: "Which tokens need changes? Format: `token-name: value`"

Parse responses like:
- `primary: #0066CC` → Update colors.primary
- `font-family-base: Inter` → Update typography
- `spacing-md: 20px` → Update spacing

Re-display after adjustments.

---

## CSS Output Generation

If user requests CSS output, generate `.planning/brand/tokens.css`:

```css
/**
 * Brand Design Tokens
 * Generated: [DATE]
 * Source: [source type]
 */

:root {
  /* Colors - Brand */
  --color-primary: #0070D2;
  --color-secondary: #1B5297;
  --color-accent: #FF9E2C;

  /* Colors - Surfaces */
  --color-surface-1: #FFFFFF;
  --color-surface-2: #F3F3F3;
  --color-surface-3: #E5E5E5;

  /* Colors - Text */
  --color-on-surface-1: #181818;
  --color-on-surface-2: #444444;
  --color-on-surface-3: #706E6B;

  /* Colors - Feedback */
  --color-success: #2E844A;
  --color-warning: #FE9339;
  --color-error: #C23934;
  --color-info: #0070D2;

  /* Colors - Borders */
  --color-border: #C9C9C9;

  /* Typography - Families */
  --font-family-base: system-ui, -apple-system, sans-serif;
  --font-family-heading: inherit;
  --font-family-mono: ui-monospace, monospace;

  /* Typography - Sizes */
  --font-size-xs: 12px;
  --font-size-sm: 14px;
  --font-size-md: 16px;
  --font-size-lg: 20px;
  --font-size-xl: 24px;
  --font-size-2xl: 32px;
  --font-size-3xl: 40px;

  /* Typography - Weights */
  --font-weight-normal: 400;
  --font-weight-medium: 500;
  --font-weight-semibold: 600;
  --font-weight-bold: 700;

  /* Typography - Line Heights */
  --line-height-tight: 1.25;
  --line-height-normal: 1.5;
  --line-height-relaxed: 1.75;

  /* Spacing */
  --spacing-xs: 4px;
  --spacing-sm: 8px;
  --spacing-md: 16px;
  --spacing-lg: 24px;
  --spacing-xl: 32px;
  --spacing-2xl: 48px;
  --spacing-3xl: 64px;

  /* Border Radius */
  --radius-none: 0;
  --radius-sm: 2px;
  --radius-md: 4px;
  --radius-lg: 8px;
  --radius-xl: 12px;
  --radius-full: 9999px;

  /* Shadows */
  --shadow-sm: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --shadow-md: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
  --shadow-lg: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
  --shadow-xl: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
}
```

---

## Error Handling

### Image Analysis Fails

If visual analysis returns poor results:
- Report which aspects couldn't be extracted
- Offer to try different image
- Fall back to manual entry for missing values

### URL Not Accessible

If website can't be reached:
- Check if URL requires authentication
- Offer to accept screenshot instead
- Provide browser tool troubleshooting

### Incomplete Extraction

If any category is empty:
- Use defaults from SKILL.md
- Clearly mark as "default" not "extracted"
- Ask user to confirm or override

---

## Token Naming Conventions

Follow consistent naming for interoperability:

### Colors
```
--color-{category}[-{modifier}]

--color-primary
--color-secondary
--color-accent
--color-surface-1
--color-on-surface-1
--color-success
--color-border
```

### Typography
```
--font-{property}-{variant}

--font-family-base
--font-size-md
--font-weight-bold
--line-height-normal
```

### Spacing & Radius
```
--spacing-{size}
--radius-{size}

--spacing-md
--radius-lg
```

### Shadows
```
--shadow-{size}

--shadow-md
```

---

## Optional Token Extraction

These tokens are extracted opportunistically when source materials contain them. They are NOT required and should only be included when clearly present.

### Logo Extraction

**From Image/Screenshot:**
- Look for logo in header area or brand guidelines
- Note if multiple variants visible (full color, mono, icon-only)
- Cannot extract actual files—note presence and describe for manual follow-up

**From Website:**
- Check `<link rel="icon">` for favicon/mark
- Look for `.logo`, `#logo`, or `[class*="logo"]` elements
- Extract `src` attributes from logo images

**From Brand Guidelines PDF:**
- Look for "Logo Usage" or "Logo Variants" sections
- Note available variants (primary, secondary, mono, mark)

**Manual Entry:**
```
header: "Logo Assets"
question: "Do you have logo files to include?"
options:
  - label: "Yes, I'll provide URLs/paths"
    description: "I have accessible logo files"
  - label: "Skip for now"
    description: "Add logos later"
```

If yes, ask for:
- Primary logo URL/path
- Secondary/dark variant (optional)
- Icon/mark version (optional)
- Monochrome version (optional)

### Gradient Extraction

**From Image/Screenshot:**

Add to Color Extraction Agent prompt:
```
**6. Gradients (if present):**
- Look for gradient backgrounds or elements
- Identify direction (linear: angle, radial: center)
- Note color stops and positions
- Name semantically (primary-gradient, accent-gradient, surface-gradient)
```

**From CSS:**

Look for patterns:
```
background: linear-gradient(...)
background: radial-gradient(...)
--gradient-*
```

**Manual Entry:**
```
header: "Gradients"
question: "Does your brand use any gradients?"
options:
  - label: "Yes"
    description: "I'll provide gradient definitions"
  - label: "No"
    description: "Skip gradients"
```

### Border Width Extraction

**From Image/Screenshot:**

Add to Spacing Agent prompt:
```
**4. Border Widths (if distinguishable):**
- Thin borders (~1px) for subtle dividers
- Medium borders (~2px) for emphasis
- Thick borders (~4px) for strong accents
```

**From CSS:**
Look for:
```
border-width: *
--border-width-*
```

**Manual Entry:**
```
header: "Border Style"
question: "What border widths does your design use?"
options:
  - label: "Standard (1px)"
    description: "Single weight for all borders"
  - label: "Varied"
    description: "Multiple border weights (1px, 2px, etc.)"
  - label: "Skip"
    description: "Use defaults"
```

### Letter Spacing Extraction

**From Image/Screenshot:**

Add to Typography Agent prompt:
```
**5. Letter Spacing:**
- Tight tracking on large headings (negative spacing)
- Normal tracking on body text
- Wide tracking on small caps, labels, or buttons
- Note any ALL CAPS text with modified spacing
```

**From CSS:**
Look for:
```
letter-spacing: *
--letter-spacing-*
--tracking-*
```

### Motion/Animation Extraction

**From Website (best source):**

Use browser console:
```javascript
// Extract transition properties
const allElements = document.querySelectorAll('*');
const transitions = new Set();
allElements.forEach(el => {
  const style = getComputedStyle(el);
  if (style.transition !== 'all 0s ease 0s') {
    transitions.add(style.transition);
  }
});
console.log([...transitions]);
```

Look for:
```
transition: * 150ms ease-out
transition-duration: *
--duration-*
--ease-*
```

**From CSS:**
Look for patterns:
```css
transition: * 150ms *
transition: * 300ms *
--transition-fast
--animation-duration
cubic-bezier(...)
```

**Manual Entry:**
```
header: "Animation Style"
question: "How should UI animations feel?"
options:
  - label: "Snappy"
    description: "Fast 150ms transitions"
  - label: "Smooth"
    description: "Standard 300ms transitions"
  - label: "Deliberate"
    description: "Slower 500ms transitions"
  - label: "Skip"
    description: "Use defaults"
```

### Icon Style Detection

**From Image/Screenshot:**

Look for icons and note:
- Style: outlined (stroked), filled (solid), duotone
- Consistent sizing patterns
- Icon library hints (Phosphor, Heroicons, etc.)

**From Website:**

Check for icon libraries:
- Font Awesome class patterns (`fa-*`)
- Material Icons
- SVG sprite references
- Icon component patterns

### Z-Index Extraction

**From Website:**

```javascript
// Extract z-index values
const allElements = document.querySelectorAll('*');
const zIndexes = new Map();
allElements.forEach(el => {
  const z = getComputedStyle(el).zIndex;
  if (z !== 'auto' && parseInt(z) > 0) {
    zIndexes.set(el.className || el.tagName, parseInt(z));
  }
});
console.log(Object.fromEntries([...zIndexes].sort((a, b) => a[1] - b[1])));
```

**Default scale (rarely needs customization):**
- base: 0
- dropdown: 100
- sticky: 200
- overlay: 300
- modal: 400
- toast: 500

### Aspect Ratio Extraction

**From Image/Screenshot:**

Look for:
- Image containers with consistent proportions
- Video embeds (typically 16:9)
- Card layouts with fixed ratios
- Avatar/profile images (typically 1:1)

**Usually use defaults unless specific ratios are evident.**

---

## Brand Sheet Generation

After tokens are confirmed and saved, generate the visual brand sheet.

### Generation Steps

1. **Read tokens.json** - Load the saved token configuration

2. **Determine sections** - Only include sections for token categories that exist:
   ```
   if (tokens.colors) → render color palette section
   if (tokens.logo) → render logo section
   if (tokens.gradients) → render gradients section
   // etc.
   ```

3. **Generate HTML** - Use the template at `templates/brand-sheet.html`

4. **Write file** - Save to `.planning/brand/brand-sheet.html`

### Brand Sheet Sections

The brand sheet should include these sections (when tokens exist):

1. **Header** - Brand name, generation date, source
2. **Logo** - Display logo variants if provided
3. **Colors** - Swatches grouped by category with labels and values
4. **Typography** - Live text samples at each size/weight
5. **Spacing** - Visual blocks showing the spacing scale
6. **Border Radius** - Example shapes demonstrating each radius
7. **Shadows** - Cards showing elevation levels
8. **Gradients** - Gradient swatches (if extracted)
9. **Border Widths** - Line samples at each width (if extracted)
10. **Motion** - Animation previews with timing info (if extracted)

See [templates/brand-sheet.html](templates/brand-sheet.html) for the complete template.
