# Brand Extraction Examples

Complete prompt/response examples demonstrating brand token extraction scenarios.

---

## Example 1: Website URL Extraction

### User Prompt
> Extract brand tokens from our marketing site at https://example.com

### Agent Response

**Phase 1: Navigate and Capture**

I'll analyze your website to extract brand tokens.

```
browser_navigate("https://example.com")
browser_snapshot()
```

**Phase 2: Extract Styles**

Analyzing the page structure and computed styles...

**Extracted from page:**
- Primary button: `background-color: #0066CC`, `color: #FFFFFF`
- Body text: `font-family: Inter, sans-serif`, `font-size: 16px`, `color: #333333`
- Headings: `font-weight: 700`, `color: #1A1A1A`
- Cards: `background: #FFFFFF`, `border-radius: 8px`, `box-shadow: 0 2px 8px rgba(0,0,0,0.1)`
- Page background: `#F5F7FA`

**Phase 3: Present Tokens**

```
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 BRAND ► EXTRACTED TOKENS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

## Colors

| Token | Value | Source |
|-------|-------|--------|
| --color-primary | #0066CC | Primary button background |
| --color-surface-1 | #F5F7FA | Page background |
| --color-surface-2 | #FFFFFF | Card backgrounds |
| --color-on-surface-1 | #1A1A1A | Headings |
| --color-on-surface-2 | #333333 | Body text |

## Typography

| Token | Value |
|-------|-------|
| --font-family-base | Inter, sans-serif |
| --font-size-md | 16px |
| --font-weight-bold | 700 |

## Radius

| Token | Value |
|-------|-------|
| --radius-lg | 8px |
```

Do these tokens look correct? I can adjust any values before saving.

**Phase 4: Save**

User confirms.

```
Writing to .planning/brand/tokens.json...
```

```
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 BRAND ► TOKENS EXTRACTED ✓
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

| Artifact | Location |
|----------|----------|
| Token JSON | .planning/brand/tokens.json |
```

---

## Example 2: Screenshot Extraction

### User Prompt
> Here's a screenshot of our app design. Extract the brand tokens from it.

*[User attaches dashboard-mockup.png]*

### Agent Response

**Phase 1: Analyze Image**

I'll analyze your design screenshot to extract brand tokens. Running parallel analysis...

**Color Extraction Results:**
- Primary action color: #0070D2 (from buttons, links)
- Secondary color: #1B5297 (from secondary buttons)
- Accent: #FF9E2C (from badges, highlights)
- Background: #FFFFFF (page), #F3F3F3 (cards)
- Text: #181818 (headings), #444444 (body), #706E6B (muted)
- Success: #2E844A, Warning: #FE9339, Error: #C23934

**Typography Analysis Results:**
- Font appears to be a system sans-serif (SF Pro or similar)
- Size scale detected: 12px, 14px, 16px, 20px, 24px, 32px
- Weights: 400 (body), 500 (emphasis), 700 (headings)

**Spacing Analysis Results:**
- Base unit appears to be 8px
- Common values: 8px, 16px, 24px, 32px
- Border radius: 4px (inputs), 8px (cards)
- Shadows: subtle elevation on cards

**Phase 2: Present Tokens**

```
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 BRAND ► EXTRACTED TOKENS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

## Colors (14 tokens)

| Token | Value | Preview |
|-------|-------|---------|
| --color-primary | #0070D2 | 🟦 |
| --color-secondary | #1B5297 | 🟦 |
| --color-accent | #FF9E2C | 🟧 |
| --color-surface-1 | #FFFFFF | ⬜ |
| --color-surface-2 | #F3F3F3 | ⬜ |
| --color-on-surface-1 | #181818 | ⬛ |
| --color-on-surface-2 | #444444 | ⬛ |
| --color-on-surface-3 | #706E6B | ⬛ |
| --color-success | #2E844A | 🟩 |
| --color-warning | #FE9339 | 🟧 |
| --color-error | #C23934 | 🟥 |
| --color-info | #0070D2 | 🟦 |

## Typography

| Token | Value |
|-------|-------|
| --font-family-base | system-ui, -apple-system, sans-serif |
| --font-size-xs | 12px |
| --font-size-sm | 14px |
| --font-size-md | 16px |
| --font-size-lg | 20px |
| --font-size-xl | 24px |
| --font-size-2xl | 32px |

## Spacing

| Token | Value |
|-------|-------|
| --spacing-sm | 8px |
| --spacing-md | 16px |
| --spacing-lg | 24px |
| --spacing-xl | 32px |
```

---

## Example 3: Manual Entry

### User Prompt
> I want to set up brand tokens manually. Our brand color is #2563EB and we use the Inter font.

### Agent Response

**Phase 1: Gather Details**

Great, I'll help you set up your brand tokens. Let me ask a few questions to complete the configuration.

**Primary color:** #2563EB ✓

**Secondary color:**
Do you have a secondary brand color?
- *User: Skip, just use a darker shade*

I'll derive #1D4ED8 (10% darker) as the secondary.

**Background color:**
What's your main background color? (default: #FFFFFF)
- *User: Use the default*

**Text color:**
What's your primary text color? (default: #111827)
- *User: #111827 is fine*

**Font family:**
You mentioned Inter. Should I use it for both headings and body text?
- *User: Yes, Inter for everything*

**Spacing base:**
What base unit for spacing? (4px compact / 8px standard)
- *User: 8px standard*

**Corner style:**
What's your preferred corner radius? (Sharp / Subtle / Rounded / Pill)
- *User: Rounded (8px)*

**Phase 2: Present Tokens**

```
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 BRAND ► MANUAL ENTRY COMPLETE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

## Colors

| Token | Value | Source |
|-------|-------|--------|
| --color-primary | #2563EB | User provided |
| --color-secondary | #1D4ED8 | Derived |
| --color-surface-1 | #FFFFFF | Default |
| --color-on-surface-1 | #111827 | User provided |

## Typography

| Token | Value |
|-------|-------|
| --font-family-base | Inter, sans-serif |
| --font-family-heading | Inter, sans-serif |

## Spacing (8px base)

| Token | Value |
|-------|-------|
| --spacing-xs | 4px |
| --spacing-sm | 8px |
| --spacing-md | 16px |
| --spacing-lg | 24px |
| --spacing-xl | 32px |

## Radius

| Token | Value |
|-------|-------|
| --radius-md | 8px |
```

---

## Example 4: CSS File Extraction

### User Prompt
> We have existing CSS variables in our styles. Here's our tokens.css file.

```css
:root {
  --brand-primary: #6366F1;
  --brand-secondary: #4F46E5;
  --bg-light: #F9FAFB;
  --bg-white: #FFFFFF;
  --text-dark: #1F2937;
  --text-gray: #6B7280;
  --font-sans: 'Nunito', sans-serif;
  --spacing-4: 1rem;
  --spacing-8: 2rem;
  --rounded: 0.5rem;
}
```

### Agent Response

**Phase 1: Parse Properties**

I found 11 custom properties. Mapping them to standard token structure...

**Mapping:**
| Original | Maps To |
|----------|---------|
| `--brand-primary` | `--color-primary` |
| `--brand-secondary` | `--color-secondary` |
| `--bg-light` | `--color-surface-2` |
| `--bg-white` | `--color-surface-1` |
| `--text-dark` | `--color-on-surface-1` |
| `--text-gray` | `--color-on-surface-2` |
| `--font-sans` | `--font-family-base` |
| `--spacing-4` | `--spacing-md` (16px) |
| `--spacing-8` | `--spacing-xl` (32px) |
| `--rounded` | `--radius-md` (8px) |

**Phase 2: Present Tokens**

```
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 BRAND ► CSS EXTRACTION COMPLETE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

## Extracted Tokens

| Token | Value | Original Property |
|-------|-------|-------------------|
| --color-primary | #6366F1 | --brand-primary |
| --color-secondary | #4F46E5 | --brand-secondary |
| --color-surface-1 | #FFFFFF | --bg-white |
| --color-surface-2 | #F9FAFB | --bg-light |
| --color-on-surface-1 | #1F2937 | --text-dark |
| --color-on-surface-2 | #6B7280 | --text-gray |
| --font-family-base | 'Nunito', sans-serif | --font-sans |
| --spacing-md | 16px | --spacing-4 |
| --spacing-xl | 32px | --spacing-8 |
| --radius-md | 8px | --rounded |

## Gaps Filled with Defaults

| Token | Value | Reason |
|-------|-------|--------|
| --color-success | #2E844A | Not in source CSS |
| --color-error | #C23934 | Not in source CSS |
| --spacing-sm | 8px | Inferred from scale |
| --spacing-lg | 24px | Inferred from scale |
```

---

## Example 5: Adjustment Flow

### User Prompt
> The primary color should be #0052CC, not #0070D2

### Agent Response

Updating the primary color...

**Before:** `--color-primary: #0070D2`
**After:** `--color-primary: #0052CC`

```
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 BRAND ► TOKEN UPDATED
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

| Token | New Value |
|-------|-----------|
| --color-primary | #0052CC |
```

Would you like to adjust any other tokens, or shall I save these?

---

## Key Patterns

### Confidence Levels

When extracting from images, indicate confidence:
- **High**: Clear, unambiguous values (primary button color)
- **Medium**: Reasonable inference (derived text hierarchy)
- **Low**: Guessed or defaulted (feedback colors not visible)

### Source Attribution

Always note where values came from:
- "User provided" — explicit user input
- "Extracted from [element]" — visual/CSS extraction
- "Derived" — calculated from other values
- "Default" — standard fallback

### Gap Handling

When source doesn't provide all tokens:
1. Note what's missing
2. Use sensible defaults
3. Mark as "default" in output
4. Ask user to confirm or override
