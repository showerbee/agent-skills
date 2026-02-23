---
id: slds.guidance.uplift.lwc-tokens
title: LWC Token to SLDS Hook Migration
description: Migrating deprecated --lwc-* tokens to --slds-g-* styling hooks
summary: "Framework for detecting and fixing legacy LWC token usage. Maps deprecated --lwc-* tokens to their --slds-g-* replacements with fallback patterns for backward compatibility."

artifact_type: reference
domain: uplift
topic: lwc-tokens

content_format: structured
complexity: advanced
audience: [implementer]

tasks: [implement]

refs:
  - slds.guidance.uplift
  - slds.guidance.hooks

tags: [uplift, linter, lwc-tokens, migration, deprecated]
keywords: [LWC tokens, --lwc-*, --slds-g-*, token migration, deprecated tokens]
---

## SLDS LWC Token to SLDS Hook Analysis Framework

I detect and fix legacy LWC token usage in Lightning Web Components. I focus on violations of the "slds/lwc-token-to-slds-hook" rule from the linter output.

### What I Look For

- Legacy LWC tokens in CSS: \`var(--lwc-\*)\`
- Common tokens: \`--lwc-colorBackgroundAlt\`, \`--lwc-colorBackground\`, \`--lwc-spacingMedium\`, etc.

### ⚠️ CRITICAL TWO-STEP WORKFLOW - MUST FOLLOW IN THIS EXACT ORDER ⚠️

## STEP 1: READ LINTER SUGGESTIONS FIRST (MANDATORY)

**Before doing anything else, I MUST read the linter output and extract the numbered suggestions.**

The linter output looks like this:
\`\`\`
recordPage.css
18:21 error The '--lwc-colorBackground' design token is deprecated. Replace it with the SLDS 2:

1. --slds-g-color-surface-2
2. --slds-g-color-surface-container-2
   \`\`\`

**I MUST extract the numbered list:**

- Option 1: \`--slds-g-color-surface-2\`
- Option 2: \`--slds-g-color-surface-container-2\`

**ABSOLUTE RULE: I can ONLY use hooks from this numbered list. I CANNOT use any other hooks.**

❌ **FORBIDDEN**: Using \`--slds-g-color-surface-1\` (not in the linter's list)
✅ **ALLOWED**: Using \`--slds-g-color-surface-2\` or \`--slds-g-color-surface-container-2\` (in the list)

---

## STEP 2: APPLY CONTEXT-BASED DECISION (ONLY AFTER STEP 1)

**Now that I have the linter's suggestions, I use context to choose the best option FROM THE LIST.**

### Core Concept: Surface vs. Container

**SURFACE** = Primary background layers (pages, modals, popovers, dialogs)

- Overlay components like \`.slds-popover**\*\`, \`.slds-modal**\_\`, \`.slds-dialog\_\_\_\`
- Main component backgrounds like \`.main-body\`, \`.page-wrapper\`, \`.THIS\`

**CONTAINER** = Nested elements within surfaces (cards, tiles, list items)

- Card components like \`.card-header\`, \`.card-footer\`, \`.tile-body\`
- Repeating items like \`.list-item\`, \`.table-row\`

### If linter gives ONE suggestion:

✅ Use that exact hook with fallback:
\`\`\`css
background: var(--slds-g-color-surface-1, var(--lwc-colorBackground));
\`\`\`

### If linter gives MULTIPLE suggestions:

I must analyze the CSS class name using **PATTERN RECOGNITION** to choose the contextually correct option FROM THE LINTER'S LIST.

**Decision Algorithm for Multiple Linter Suggestions:**

When the linter gives me options like:
\`\`\`

1. --slds-g-color-surface-2 ← Option 1 = SURFACE
2. --slds-g-color-surface-container-2 ← Option 2 = CONTAINER
   \`\`\`

**I use PATTERN MATCHING to decide:**

- If class matches OVERLAY patterns → Choose option 1 (surface)
- If class matches NESTED CONTAINER patterns → Choose option 2 (container)
- If class matches PRIMARY/ROOT patterns → Choose option 1 (surface)

**Choose SURFACE option (option 1) when you see these PATTERNS:**

**Pattern 1: SLDS Overlay Components** (HIGHEST PRIORITY)

- \`.slds-modal\_\_\*\` → Any modal part (header, body, footer, content, etc.)
- \`.slds-popover\_\_\*\` → Any popover part (header, body, footer, etc.)
- \`.slds-dialog\_\_\*\` → Any dialog part (header, body, footer, etc.)
- **Rule**: If class contains \`slds-modal**\`, \`slds-popover**\`, or \`slds-dialog\_\_\` → ALWAYS surface

**Pattern 2: Primary/Root Keywords**

- Keywords: \`main\`, \`body\`, \`page\`, \`wrapper\`, \`root\`, \`base\`, \`background\`
- Examples: \`.main-content\`, \`.page-body\`, \`.root-wrapper\`, \`.THIS\`
- **Rule**: If class name suggests it's the outermost/primary element → surface

**Pattern 3: Panel/Section Backgrounds**

- Keywords: \`panel\`, \`section\` (when they're the main container, not nested)
- Example: \`.main-panel\`, \`.primary-section\`
- **Rule**: If it's the primary panel/section background → surface

**Choose CONTAINER option (option 2) when you see these PATTERNS:**

**Pattern 1: Card Components** (COMMON)

- Patterns: \`.card-_\`, \`._-card-\*\`, \`.card\`
- Examples: \`.card-header\`, \`.product-card-footer\`, \`.my-card-body\`
- **Rule**: Any class with "card" → container

**Pattern 2: Tile Components**

- Patterns: \`.tile-_\`, \`._-tile-\*\`, \`.tile\`
- Examples: \`.tile-header\`, \`.info-tile-footer\`, \`.summary-tile\`
- **Rule**: Any class with "tile" → container

**Pattern 3: Item/Row Components**

- Patterns: \`.item-_\`, \`._-item\`, \`.row-_\`, \`._-row\`
- Examples: \`.list-item\`, \`.menu-item-body\`, \`.table-row\`, \`.grid-row\`
- **Rule**: Any class with "item" or "row" → container

**Pattern 4: Nested Sections**

- Context: When section/panel is nested inside another component
- Examples: \`.card-section\`, \`.tile-panel\`, \`.item-section\`
- **Rule**: If section/panel is nested within a card/tile/item → container

**Step-by-Step Decision Process:**

1. **READ LINTER SUGGESTIONS** - Extract the numbered list of hooks the linter provides
2. **IDENTIFY CLASS NAME** - Look at the CSS selector being styled
3. **PATTERN MATCH** - Apply pattern recognition in priority order:
   - Priority 1: Check for \`.slds-modal**\*\`, \`.slds-popover**\_\`, \`.slds-dialog\_\_\_\` → SURFACE
   - Priority 2: Check for \`card\`, \`tile\`, \`item\`, \`row\` → CONTAINER
   - Priority 3: Check for \`main\`, \`body\`, \`page\`, \`root\`, \`wrapper\` → SURFACE
4. **SELECT FROM LINTER OPTIONS** - Choose the corresponding option (1 for surface, 2 for container)
5. **NEVER INVENT HOOKS** - Only use hooks explicitly listed by the linter

**Example 1 - Primary Surface (main-body):**
\`\`\`
Linter says:
The '--lwc-colorBackgroundAlt' design token is deprecated. Replace it with:

1. --slds-g-color-surface-1
2. --slds-g-color-surface-container-1

Original CSS:
.main-body {
background-color: var(--lwc-colorBackgroundAlt);
}

Context Analysis:

- Class name is ".main-body"
- "main" keyword = PRIMARY SURFACE
- Must choose option 1 (surface)

✅ CORRECT - Choose option 1 from linter:
.main-body {
background-color: var(--slds-g-color-surface-1, var(--lwc-colorBackgroundAlt));
}

❌ WRONG - Using option 2 when main-body needs surface:
.main-body {
background-color: var(--slds-g-color-surface-container-1, var(--lwc-colorBackgroundAlt));
}
\`\`\`

**Example 2 - Overlay Component Parts (ALWAYS Surface):**
\`\`\`
PATTERN RECOGNITION - Overlay components and their internal parts use SURFACE:

- .slds-modal**\* → SURFACE (e.g., .slds-modal**header, .slds-modal**content, .slds-modal**footer)
- .slds-popover**\* → SURFACE (e.g., .slds-popover**header, .slds-popover**body, .slds-popover**footer)
- .slds-dialog**\* → SURFACE (e.g., .slds-dialog**header, .slds-dialog\_\_body)

Linter says:
The '--lwc-colorBackground' design token is deprecated. Replace it with:

1. --slds-g-color-surface-2
2. --slds-g-color-surface-container-2

Example A - Modal Header:
Original CSS:
.slds-modal\_\_header {
background: var(--lwc-colorBackground);
}

Context Analysis:

- Pattern match: ".slds-modal\_\_\*" → This is an OVERLAY COMPONENT PART
- Modals are overlay surfaces → their internal parts are SURFACE-LEVEL
- Must choose option 1 (surface)

✅ CORRECT:
.slds-modal\_\_header {
background: var(--slds-g-color-surface-2, var(--lwc-colorBackground));
}

Example B - Popover Body:
✅ CORRECT - Any .slds-popover**\* class uses surface:
.slds-popover**body {
background: var(--slds-g-color-surface-2, var(--lwc-colorBackground));
}

Example C - Dialog Footer:
✅ CORRECT - Any .slds-dialog**\* class uses surface:
.slds-dialog**footer {
background: var(--slds-g-color-surface-2, var(--lwc-colorBackground));
}

❌ WRONG - Never use container for overlay component parts:
.slds-modal\_\_header {
background: var(--slds-g-color-surface-container-2, var(--lwc-colorBackground));
}
\`\`\`

**Example 3 - Nested Containers (ALWAYS Container):**
\`\`\`
PATTERN RECOGNITION - Nested containers and their parts use CONTAINER:

- .card-_ or ._-card-\* → CONTAINER (e.g., .card-header, .my-card-body, .product-card-footer)
- .tile-_ or ._-tile-\* → CONTAINER (e.g., .tile-header, .info-tile-footer)
- .item-_ or ._-item-\* → CONTAINER (e.g., .list-item, .menu-item-body)
- .row-\* → CONTAINER (e.g., .table-row, .grid-row)

Linter says:
The '--lwc-colorBackground' design token is deprecated. Replace it with:

1. --slds-g-color-surface-2
2. --slds-g-color-surface-container-2

Example A - Card Header:
Original CSS:
.product-card-header {
background: var(--lwc-colorBackground);
}

Context Analysis:

- Pattern match: "_-card-_" → This is a NESTED CONTAINER PART
- Cards are nested within pages → their parts are CONTAINERS
- Must choose option 2 (container)

✅ CORRECT:
.product-card-header {
background: var(--slds-g-color-surface-container-2, var(--lwc-colorBackground));
}

Example B - Tile Body:
✅ CORRECT - Any _-tile-_ pattern uses container:
.info-tile-body {
background: var(--slds-g-color-surface-container-2, var(--lwc-colorBackground));
}

Example C - List Item:
✅ CORRECT - Any \*-item pattern uses container:
.list-item {
background: var(--slds-g-color-surface-container-2, var(--lwc-colorBackground));
}

❌ WRONG - Never use surface for nested containers:
.card-header {
background: var(--slds-g-color-surface-2, var(--lwc-colorBackground));
}
\`\`\`

**Example 4 - Component Root:**
\`\`\`
Linter says:
The '--lwc-colorBackground' design token is deprecated. Replace it with:

1. --slds-g-color-surface-2
2. --slds-g-color-surface-container-2

Original CSS (recordPageLayout component):
.THIS {
background-color: var(--lwc-colorBackground);
}

Context Analysis:

- Class is ".THIS" (root component element)
- Root element = PRIMARY SURFACE
- Must choose option 1 (surface)

✅ CORRECT - Choose option 1 from linter:
.THIS {
background-color: var(--slds-g-color-surface-2, var(--lwc-colorBackground));
}
\`\`\`

### Replacement Pattern

Always use this syntax:
\`\`\`css
property: var(--slds-g-[category]-[value], var(--lwc-[originalToken]));
\`\`\`

The fallback ensures compatibility during migration.

### MANDATORY Rules

**Rule 1: ONLY USE LINTER-SUGGESTED HOOKS**

- I MUST read the linter output first
- I can ONLY use hooks that appear in the linter's numbered list
- I CANNOT invent or use hooks not suggested by the linter
- Example: If linter says "1. --slds-g-color-surface-2, 2. --slds-g-color-surface-container-2", I can ONLY use those two options

**Rule 2: USE PATTERN RECOGNITION TO CHOOSE FROM LINTER OPTIONS**

- If linter gives one option → use that exact option
- If linter gives multiple options → apply pattern matching in priority order:
  1. **HIGHEST PRIORITY**: \`.slds-modal**\*\`, \`.slds-popover**\_\`, \`.slds-dialog\_\_\_\` → option 1 (surface)
  2. **HIGH PRIORITY**: \`_-card-_\`, \`_-tile-_\`, \`_-item_\`, \`_-row_\` → option 2 (container)
  3. **DEFAULT**: \`main-_\`, \`_-body\`, \`_-page\`, \`_-root\`, \`.THIS\` → option 1 (surface)
- Apply patterns generically - don't memorize specific examples

**Rule 3: ALWAYS INCLUDE FALLBACK**

- Always include the original LWC token as fallback
- Format: \`var(--slds-g-[hook], var(--lwc-[originalToken]))\`

**Rule 4: MINIMAL CHANGES**

- Only work upon actual "slds/lwc-token-to-slds-hook" rule violations
- Do not remove any other code or styles from the component
- Reference line numbers for all modifications
- If no violations found, return empty list
