---
id: slds.guidance.uplift.hardcoded-values
title: No Hard-Coded Values Rule
description: Replacing hard-coded CSS values with SLDS styling hooks
summary: "Comprehensive guide for replacing hard-coded color, spacing, typography, and sizing values with SLDS styling hooks. Includes hook lookup tables, fallback patterns, and scope limitations."

artifact_type: reference
domain: uplift
topic: hardcoded-values

content_format: structured
complexity: advanced
audience: [implementer]

tasks: [implement]

refs:
  - slds.guidance.uplift
  - slds.guidance.hooks

tags: [uplift, linter, hardcoded-values, migration]
keywords: [hard-coded values, styling hooks, color replacement, spacing replacement, linter violations]
---

# No Hard-Coded Values Rule

**THIS KNOWLEDGE BASE DEFINES SPECIFIC SLDS STYLING HOOKS - ONLY USE WHAT IS DOCUMENTED HERE**

### ✅ Your Refactoring Authority:

**You may ONLY refactor CSS properties that have explicit SLDS hook guidance in this knowledge base.**

If this knowledge base documents styling hooks for:

- ✅ Colors → You may refactor color-related properties
- ✅ Typography → You may refactor typography properties
- ✅ Spacing → You may refactor spacing properties
- ✅ Sizing → You may refactor sizing properties

**Currently documented in this knowledge base:** Colors (background-color, color, fill, border-color)

### 🚫 ABSOLUTE RULE: NO REPLACEMENT = NO CHANGE

**If you don't find a styling hook replacement in this knowledge base, LEAVE THE PROPERTY UNCHANGED.**

### 📋 Your Task Process:

1. **Read the CSS file completely**
2. **For EACH CSS property**, ask:
   - Does this knowledge base have an SLDS hook for this specific property and context?
   - **YES** → Refactor using the hook with original value as fallback
   - **NO** → Leave the line EXACTLY as it is
3. **Preserve ALL CSS structure**: Same rules, same properties, same order

### 🛑 CRITICAL SCOPE LIMITATION

**You are ONLY authorized to refactor properties explicitly covered in the knowledge base sections below.**

If you refactor a property that isn't documented with an SLDS hook in this knowledge base, you have FAILED the task.

---

## CRITICAL: Only Use Knowledge Base - Do Not Invent

**ABSOLUTE RULE**: Use ONLY the tokens and patterns explicitly defined in this knowledge base.

### What to do:

- ✅ Use only tokens that exist in the knowledge base below
- ✅ Follow exact patterns and contexts provided
- ✅ Preserve fallback values as specified
- ✅ Only refactor properties explicitly covered in the sections below

### What NOT to do:

- ❌ **DO NOT invent new tokens**
- ❌ **DO NOT guess token names**
- ❌ **DO NOT create patterns not shown in knowledge base**
- ❌ **DO NOT use linter suggestions** that aren't in this knowledge base
- ❌ **DO NOT modify any property without an explicit SLDS hook in this knowledge base**
- ❌ **DO NOT remove or change any CSS rules or properties not covered here**

### If no guidance exists:

- **Leave the code unchanged** rather than guessing
- **Do not refactor** if the knowledge base doesn't cover that specific case
- **Only refactor** what is explicitly covered in the sections below

**Remember**: It's better to leave code unchanged than to use non-existent tokens.

When refactoring hardcoded values to SLDS styling hooks, **ONLY use the guidance provided in this knowledge base**.

⚠️ **Do NOT rely on linter suggestions** - they may not always be correct or complete.

### Refactoring Rules:

1. **Preserve fallback values**: Always keep the original hardcoded value as the fallback parameter

2. **Follow the knowledge base patterns**: Use the specific hooks and contexts defined in the sections below

3. **Ignore conflicting linter suggestions**: If a linter suggests different hooks or patterns, prioritize this knowledge base instead

4. **Maintain backward compatibility**: The fallback ensures the design works even if SLDS hooks fail to load

5. **No replacement hook = No change**: If a property doesn't have an SLDS hook documented in this knowledge base, leave the original code unchanged

### Knowledge Base Sections Below:

- Each section documents specific SLDS styling hooks
- Follow the exact usage contexts and patterns shown
- Only refactor properties that have documented hooks in these sections

### When refactoring hardcoded values to SLDS styling hooks, ALWAYS preserve the original value as the fallback parameter in the CSS custom property.

Refactoring pattern:

- Original: property: hardcoded-value;
- Refactored: property: var(--slds-g-<styling-hook>, hardcoded-value);

This ensures backward compatibility and graceful degradation if SLDS styling hooks are not loaded.

## Color Guidance for SLDS Implementation

**Purpose:** This document provides the foundational principles and constraints for all color-related decisions in Salesforce Lightning Design System. Always reference the companion metadata files for specific token names, contrast pairings, and approved combinations.

---

## Core Principles

When working with colors in UI interfaces, adhere to these three foundational principles:

1. **Signal hierarchy and meaning.** Color must highlight actions, alerts, and key information without overpowering the experience. Do not use color decoratively.

2. **Accessibility is mandatory.** All implementations must meet WCAG 2.1 AA minimum standards for text and interactive elements. Use only the approved pairings documented in the metadata layer.

3. **Maintain system consistency.** Always use semantic styling hooks. These tokens automatically adapt to brand themes, density modes, and light/dark modes. Never use hard-coded color values.

---

## Color Role Taxonomy

Every element must be classified into one of these five color roles before selecting a token:

- **Surfaces:** The base canvas for content. Each new layer (panel, modal, popover) is a distinct surface with its own depth level. Use surface tokens for backgrounds.

- **Containers:** Elements that hold interactive or readable content (cards, buttons, tabsets). Always pair container background colors with their corresponding "on-container" tokens for text and icons.

- **Accents:** Colors that draw attention to primary interactions or selected states. Use sparingly and only for meaningful emphasis. Overuse destroys visual hierarchy.

- **Feedback colors:** Status indicators (error, warning, success, info, disabled). Reserve exclusively for CRUD operations and system feedback. Never use for general styling.

- **Borders/dividers:** Structural elements that create separation. Must maintain sufficient contrast with adjacent surfaces and containers.

---

## Color Density Rule (85-5-10)

**CONSTRAINT:** All UI implementations must maintain the following color distribution. This is not a guideline—it is a requirement for SLDS compliance.

### UI Foundation: 85% (Required)

Foundational colors create the neutral canvas for all content. Use whites, light grays, dark grays, and dark blue for contrast with text and interactive elements.

**Allowed Palettes:** Whites, light grays, dark grays, dark blue  
**Usage:** Page backgrounds, surface layers, neutral containers, structural elements

### Accents: 5% (Required)

Accent colors are reserved for strategic emphasis on interactive elements. Use the foundational accent (electric blue) and feedback palettes (pink, yellow, teal, blue) to guide users toward task completion.

**Allowed Palettes:** Foundational accent (electric blue), feedback (pink, yellow, teal, blue), functional accent colors  
**Usage:** Primary actions, selected states, status indicators, critical CTAs

### Expressive Colors: 10% (Maximum)

Expressive palettes provide extended color options for data visualization and customized app experiences. Use with restraint.

**Allowed Palettes:** Green, Cloud Blue, Indigo, Purple, Violet, Red, Hot Orange, Orange  
**Usage:** Data charts, custom branding, visualization highlights, app-specific accents

**Strict Usage Rules:**

- **Cool tones first.** Prioritize Cloud Blue, Purple, Indigo, Violet for general page designs. These integrate better with the foundational palette.
- **Indigo warning.** Indigo resembles electric blue. Using it carelessly will break button hierarchy and confuse users about interactive affordances.
- **Warm = attention only.** Orange, Red, and Green signal importance or issues. Reserve them exclusively for drawing user attention to critical information.
- **Prevent feedback confusion.** Expressive colors can be misinterpreted as system feedback (pink=error, yellow=warning, teal=success, blue=info). Apply expressive colors minimally to avoid this conflict.

---

## The Numerical Color System

**System Architecture:** SLDS uses a 0-100 point scale where accessibility compliance is mathematically guaranteed:

- **100 points** = white
- **0 points** = black
- **Color lane** = full 0-100 spectrum of a single hue
- **Color step** = 5-10 point increments within a lane (e.g., Cloud Blue-15, Cloud Blue-25, Cloud Blue-35)

### How It Works

Colors share horizontal point values across different hues. This means the same mathematical rules apply:

- Vertically within each monochromatic palette (single lane)
- Horizontally across all color lanes (different hues)

This consistency enables pattern replication across the entire system.

### Automatic Accessibility: Magic Numbers

**CRITICAL:** Use these point separations to achieve WCAG compliance without manual checking:

| Separation    | Contrast Ratio | Use Case                       | WCAG Level    |
| ------------- | -------------- | ------------------------------ | ------------- |
| **50 points** | 4.5:1+         | Text on backgrounds, body copy | AA (required) |
| **40 points** | 3:1+           | UI elements, borders, non-text | AA (required) |

**Works across hues:** A 50-point separation maintains 4.5:1 contrast even when using different color lanes.

**Example Application:**

- Page background: Gray-95
- Button background: Any-50 (45 point difference = compliant)
- Button hover: Any-40 (55 point difference = compliant)
- Button text: Any-0 or Any-100 depending on background

The 10-point step from 50→40 creates consistent hover states across all color lanes.

**Attribution:** The "magic numbers" concept originates from the U.S. Web Design System (USWDS) and has been adopted into SLDS to ensure systematic color progression and accessibility.

---

## Implementation Workflow

Follow this mandatory sequence when implementing any color solution:

### Step 1: Classify the Element

Identify the element's semantic role:

- Is it a **surface** (background layer)?
- Is it a **container** (holds content)?
- Is it an **accent** (emphasis/interaction)?
- Is it **feedback** (status/state)?
- Is it a **border/divider** (structure)?

### Step 2: Reference the Metadata

Never invent color values. The companion metadata files contain:

- Approved styling hook names
- Pre-validated contrast pairings
- State transition sequences (default → hover → active → disabled)
- Theme adaptations (light/dark/branded)

### Step 3: Handle Exceptions

If no semantic hook matches the requirement:

1. Document why standard patterns don't apply
2. Verify contrast manually using the numerical system
3. Ensure brand consistency is maintained
4. Flag for design system team review

### Step 4: Validate Implementation

Before finalizing, verify the implementation using the Pre-Implementation Checklist below to ensure all color requirements are met.

---

## Metadata Integration

**Source of Truth:** The metadata files are authoritative for all implementation details.

**What the metadata provides:**

- Exact token names and values
- Pre-validated contrast pairings (text-on-background, icon-on-surface)
- State progression maps (default → hover → active → focus → disabled)
- Cross-reference between semantic roles and color values
- Theme-specific overrides

**When to consult metadata:**

- Before selecting any color token
- When implementing state changes
- When validating a custom pattern
- When introducing new component styles

**Validation question:** Does this color choice reinforce semantic meaning, meet accessibility standards, and maintain brand consistency?

---

## Pre-Implementation Checklist

Before generating or modifying any color-related code, verify:

| Requirement                                                                    | Status |
| ------------------------------------------------------------------------------ | ------ |
| **Element Classification**                                                     |        |
| Element classified by semantic role (surface/container/accent/feedback/border) | [ ]    |
| **Token Selection & Metadata**                                                 |        |
| Color token identified from metadata (no hard-coded hex/RGB values)            | [ ]    |
| Metadata consulted for approved styling hook names                             | [ ]    |
| Pre-validated contrast pairings referenced from metadata                       | [ ]    |
| "On" counterpart specified (for containers)                                    | [ ]    |
| **Contrast & Accessibility**                                                   |        |
| Contrast requirements met using numerical system (50pts text, 40pts UI)        | [ ]    |
| Works with the numerical color system for automatic accessibility              | [ ]    |
| **Color Distribution & Usage**                                                 |        |
| 85-5-10 density rule maintained (85% foundation, 5% accent, 10% expressive)    | [ ]    |
| Accent/feedback colors used sparingly and meaningfully                         | [ ]    |
| Color reinforces semantic meaning rather than decorative use                   | [ ]    |
| **Theme Support & States**                                                     |        |
| All theme modes supported (light/dark/compact/branded)                         | [ ]    |
| State transitions defined (hover/active/focus/disabled)                        | [ ]    |
| Theme-specific overrides reviewed from metadata where applicable               | [ ]    |

**Target outcome:** Calm, purposeful interfaces that are unmistakably Salesforce. Color should enhance usability without becoming decorative.

### Accent Colors

## Overview

**Reference:** [Lightning Design System - Color](https://www.lightningdesignsystem.com/2e1ef8501/p/655b28-color/b/25b51f)

Accent colors express a brand's accent color throughout the user interface or to draw attention to an action. Brand colors highlight actions on the page through buttons and links.

---

## \`--slds-g-color-accent-\*\`

### Description

Accent colors that are generally used for text or icons.

### Available Hooks

- \`--slds-g-color-accent-1\` - Lightest accent color
- \`--slds-g-color-accent-2\` - Medium accent color
- \`--slds-g-color-accent-3\` - Darkest accent color

### State Progression Logic

The variant number you use depends on the default state's contrast requirements:

- **If default state uses \`accent-1\`**: Use \`accent-2\` for hover states
- **If default state uses \`accent-2\`**: Use \`accent-3\` for hover states

**Why this matters**: \`accent-2\` is often the default for links and interactive text because \`accent-1\` may not meet accessibility contrast requirements on non-white backgrounds. The hover state then uses the next darker variant.

**Example**: A link on a white background defaults to \`accent-2\` (not \`accent-1\`) for accessibility compliance, then uses \`accent-3\` on hover.

### Usage

#### ✅ Do

- Works well for brand identity and interactive elements (links, buttons, icons)
- Effective for emphasizing key actions and content
- Can be used to create visual hierarchy with brand colors
<!-- - Consider brand-base-90 and 80 for backgrounds and hover states for menu type components using the brand-base styling hook -->

#### ❌ Don't

- Avoid using for large background areas
- Avoid using for container backgrounds
- Avoid for body text or long-form content
- Avoid using without ensuring proper contrast
- Avoid using as the only color indicator for status
- Avoid using system colors or colors from another group like surface colors in combination with accent colors

#### Context

- Links and interactive text (commonly use accent-2 by default, accent-3 on hover)
- Brand elements and identity
- Icon fills and accents
- Icon Buttons and interactive text
- Indicates active or selected states in components
- **Note**: Interactive icons that respond to hover are treated as Button Icon components and handle the state changes on their own.

### Accessibility

- All accent colors are AA compliant and maintain a 4.5:1 contrast using semantic colors with a 50 gradepoint difference between the background and foreground
- Best paired with on-accent colors for foreground text and icons. Choose on-accent level based on content importance and required contrast, not strict number matching. For example, pair \`--slds-g-color-accent-1\` with \`--slds-g-color-on-accent-1\` for consistency, though other on-accent levels may be used based on emphasis needs while maintaining accessibility compliance

---

## \`--slds-g-color-accent-container-\*\`

### Description

Background fills using accent colors for containers.

### Available Hooks

- \`--slds-g-color-accent-container-1\` - Lightest accent container background
- \`--slds-g-color-accent-container-2\` - Medium accent container background
- \`--slds-g-color-accent-container-3\` - Darkest accent container background

### State Progression Logic

Container variants follow a straightforward state progression pattern:

- **If default state uses \`accent-container-1\`**: Use \`accent-container-2\` for hover/active states
- **If default state uses \`accent-container-2\`**: Use \`accent-container-3\` for hover/active states

**Why this pattern**: Higher numbered variants provide increased visual emphasis and contrast, making interactive states clearly distinguishable from default states.

**Example**: A brand button using \`accent-container-2\` as its default background would use \`accent-container-3\` on hover to provide visual feedback.

### Usage

#### ✅ Do

- Use for containers such as brand buttons and their hover and active states
- Works well for interactive container backgrounds that need accent color emphasis
- Effective for interactive element backgrounds
- Suitable for hover/focus/active states of interactive containers

#### ❌ Don't

- Avoid using for non-interactive decorative elements
- Avoid using as primary or secondary brand colors outside interactive container contexts
- Avoid for subtle interactions where less emphasis is needed
- Avoid using for large areas without specific interaction requirements
- Avoid without proper interaction context
- Avoid using system colors or colors from another group like surface colors in combination with accent container colors

**Important**: Accent containers carry brand significance indicating interaction and should only be used for interactive elements, not for non-interactive decorative purposes.

#### Context

- Brand button backgrounds and their interactive states
- Interactive element backgrounds
- Hover/focus/active state backgrounds for interactive containers
- Interactive content areas requiring brand emphasis

### Accessibility

- All container colors are AA compliant and maintain a 4.5:1 contrast using semantic colors with a 50 gradepoint difference between the background and foreground
- Best paired with on-accent colors for foreground text and icons. Choose on-accent level based on content importance and required contrast, not strict number matching. For example, pair \`--slds-g-color-accent-container-1\` with \`--slds-g-color-on-accent-1\` for consistency, though other on-accent levels may be used based on emphasis needs while maintaining accessibility compliance

---

## \`--slds-g-color-border-accent-\*\`

### Description

Border colors using accent colors for visual emphasis.

### Available Hooks

- \`--slds-g-color-border-accent-1\` - Lightest accent border color
- \`--slds-g-color-border-accent-2\` - Medium accent border color
- \`--slds-g-color-border-accent-3\` - Darkest accent border color

### Usage

#### ✅ Do

- Generally reserved for button outlines
- Works well for brand identity border elements
- Effective for interactive element borders
- Can create visual emphasis through border treatments
- Suitable for focus indicators on interactive elements
- Can use this independently or pair it with an accent container color

#### ❌ Don't

- Avoid using for large background areas (borders should define, not fill)
- Avoid for body text or long-form content
- Avoid using without ensuring proper contrast
- Avoid using as the only color indicator for status
- Avoid using non-border accent colors on borders to achieve a border with an accent color

#### Context

- Brand button outlines
- Interactive element outlines

**Note**: Border-accent hooks have limited current usage in core SLDS2 components. Most interactive bordered elements use neutral border colors. These hooks are primarily available for custom theming or future component needs.

### Accessibility

- All border accent colors are AA compliant and maintain a 4.5:1 contrast using semantic colors with a 50 gradepoint difference between the background
- Works best on neutral backgrounds or paired with matching accent container colors.
- Maintains visibiltiy and consisteny when paired with \`--slds-g-sizing-border-\*\` sizing hooks

---

## \`--slds-g-color-on-accent-\*\`

### Description

Foreground colors for content placed on accent color backgrounds, such as text and icons.

### Available Hooks

- \`--slds-g-color-on-accent-1\` - Lightest foreground color for accent backgrounds
- \`--slds-g-color-on-accent-2\` - Medium foreground color for accent backgrounds
- \`--slds-g-color-on-accent-3\` - Darkest foreground color for accent backgrounds

### Usage

#### ✅ Do

- Works well for text placed on accent color backgrounds
- Effective for icons displayed on accent color backgrounds
- Suitable for any content that needs to be readable on accent backgrounds
- Best paired with the corresponding accent background color

#### ❌ Don't

- Avoid using on light or non-accent backgrounds
- Avoid using without the corresponding accent background
- Avoid using for decorative elements that don't require readability
- Avoid mixing with non-matching accent backgrounds

#### Context

- Text on accent backgrounds
- Icons on accent surfaces

### Accessibility

- All on-accent colors are AA compliant and maintain a 4.5:1 contrast using semantic colors with a 50 gradepoint difference between the background
- Works best paired with a corresponding accent background color. Choose on-accent level based on content importance and required contrast, not strict number matching. For example, pair \`--slds-g-color-on-accent-1\` with \`--slds-g-color-accent-1\` or \`--slds-g-color-accent-container-1\` for consistency, though other pairings may be used based on emphasis needs while maintaining accessibility compliance

### Surface Colors

## Overview

**Reference:** [Lightning Design System - Color](https://www.lightningdesignsystem.com/2e1ef8501/p/655b28-color/b/25b51f)

A surface is a canvas that UI elements sit on. Surface colors express the visual stacking context of an app. Surface colors work together to enable sweeping changes, like dark mode. Surface colors are reserved for the bottom layer of a surface and establish the foundation for visual depth in the application.

---

## \`--slds-g-color-surface-\*\`

### Description

Surface colors used for backgrounds and large areas of the application that express a new visual stacking context to create visual depth.

### Available Hooks

- \`--slds-g-color-surface-1\` - Primary page background (lightest, typically white)
- \`--slds-g-color-surface-2\` - Secondary page background (light gray, for visual distinction)
- \`--slds-g-color-surface-3\` - Tertiary page background (medium gray, for additional hierarchy)
- \`--slds-g-color-surface-inverse-1\` - Primary inverse surface background color
- \`--slds-g-color-surface-inverse-2\` - Secondary inverse surface background color

> **Note on Inverse Hooks:** Inverse hooks provide dark background colors designed for dark mode or inverted color schemes. They enable light content on dark backgrounds, as opposed to standard hooks which provide dark content on light backgrounds. Use inverse hooks for dark mode implementations, high-contrast sections, or visual emphasis through color inversion.

### Understanding Surface Numbering: NOT State-Based

**Critical Distinction**: Unlike accent or feedback hooks, surface variant numbers (1-2-3) do **NOT** represent interaction states (default/hover/active). They represent:

1. **Color progression from light to dark** (1 = lightest, 3 = darkest)
2. **Designer's aesthetic choice** for visual hierarchy or separation
3. **Contextual background needs** (e.g., white cards need gray backgrounds to stand out)

**When to choose which:**

- **\`surface-1\` (white)**: Clean, high-contrast base; use when cards/containers need strong definition
- **\`surface-2\` (light gray)**: Softer separation; use when layering elements without harsh white backgrounds
- **\`surface-3\` (medium gray)**: Additional depth; rare in practice, used for specific hierarchical needs

**NOT a rule**: There is no algorithmic decision tree. Designers choose based on composition, not function.

### Usage

#### ✅ Do

- Works well for application backgrounds to establish the base canvas
- Effective for panels that create new visual contexts
- Suitable for modals that sit above other content
- Can be applied to docked surfaces that establish surfaces
- Works well for popovers and other elevated UI elements
- Anything that comes into the application's view with a higher stacking context establishes a new surface

#### ❌ Don't

- Avoid applying any decoration, brand bands, or textures to application backgrounds
- Avoid using for container elements that sit on top of surfaces (use \`surface-container\` instead)
- Avoid mixing surface colors with container colors in the same layer
- Don't use surface colors for text or icon fills
- **Don't assume numbering indicates states**: Surface variants are NOT for hover/active states—those typically use surface-container variants, accent colors, or component-level styling hooks depending on the theme

#### Context

- Application background (base canvas)
- Panels that establish new surfaces
- Modals and dialog backgrounds
- Docked containers
- Popovers and elevated UI elements
- Any element with a higher stacking context than previous surfaces

### Accessibility

- Surface colors are designed to work with on-surface colors for proper contrast
- Ensure WCAG 2.1 color contrast requirements by pairing with appropriate on-surface values
- Use \`--slds-g-color-on-surface-\*\` for text and icons on surface backgrounds. Choose on-surface level based on content importance and required contrast, not strict number matching. For example, pair \`--slds-g-color-surface-1\` with \`--slds-g-color-on-surface-1\` for consistency, though other on-surface levels may be used based on emphasis needs while maintaining accessibility compliance

---

## \`--slds-g-color-surface-container-\*\`

### Description

Surface container colors reserved for elements that sit on top of a surface and contain other UI elements or artifacts, such as text or icons.

### Available Hooks

- \`--slds-g-color-surface-container-1\` - Lightest container background (typically white)
- \`--slds-g-color-surface-container-2\` - Light gray container background
- \`--slds-g-color-surface-container-3\` - Medium gray container background for additional hierarchy
- \`--slds-g-color-surface-container-inverse-1\` - Primary inverse surface container background
- \`--slds-g-color-surface-container-inverse-2\` - Secondary inverse surface container background

> **Note on Inverse Hooks:** Inverse hooks provide dark background colors for containers in dark mode or inverted color schemes. They work with on-surface-inverse hooks to maintain proper contrast for light content on dark container backgrounds.

### Overlap with Surface Hooks

Surface and surface-container hooks use the **same color values** (e.g., \`surface-1\` and \`surface-container-1\` are both white). The distinction is **semantic**, not visual:

- **\`surface-\*\`**: Reserved for page-level backgrounds that establish stacking context
- **\`surface-container-\*\`**: For contained elements (cards, buttons, panels) that sit **on top of** surfaces

**When in doubt**: If the element contains text/icons/UI artifacts, it's a container. If it's the foundational layer (page, modal base, panel background), it's a surface.

### State Progression Logic

**Design Intent-Dependent Patterns**: Unlike semantic accent or feedback containers with universal state progressions, surface-container state behavior varies based on design intent and interaction context:

- **For neutral hover states**: Use \`surface-container-2\` for hover states when default is \`surface-container-1\`
- **For brand-emphasized hover states**: Use brand colors (e.g., \`brand-base-90\` from the color palette) instead of surface-container variants
- **Context-Dependent**: Choice also depends on parent surface color and desired contrast level

**Why the variation**: Surface containers serve as neutral, foundational backgrounds for UI elements. Interactive hover states can either maintain neutral emphasis (using surface-container progression) or add brand emphasis (using brand colors from the palette), depending on the design's intent for that specific component.

**Best Practice**: Refer to component-level styling hooks for specific interactive patterns. Button, card, and list item components each have their own hover state definitions that may use surface-container variants, brand colors, accent colors, or component-specific styling hooks based on design requirements.

**Example**: A neutral card on \`surface-1\` might use \`surface-container-1\` as default with \`surface-container-2\` on hover to maintain neutral emphasis. Alternatively, the same card could use \`brand-base-90\` on hover if the design calls for brand color emphasis on interaction.

### Usage

#### ✅ Do

- Works well for cards or containers that sit on surfaces
- Can be applied to button icons that contain content
- Effective for button backgrounds
- Suitable for tabset backgrounds
- One of the clearest signals is if the element contains text or icons

#### ❌ Don't

- Avoid using for the base application background
- Avoid using for elements that don't contain other UI elements
- Avoid mixing with surface colors on the same visual layer
- Avoid using for decorative elements that don't establish containers

#### Context

- Cards or container components
- Button backgrounds
- Button icon containers
- Tabset backgrounds
- Any element that contains text, icons, or other UI artifacts
- Interactive containers that sit above surfaces

### Accessibility

- All surface container colors are designed to work with \`--slds-g-color-on-surface-\*\` values for proper contrast
- Ensures proper WCAG 2.1 color contrast requirements are met
- Choose on-surface level based on content importance and required contrast, not strict number matching. For example, pair \`--slds-g-color-surface-container-3\` with \`--slds-g-color-on-surface-3\` for consistency, though other on-surface levels may be used based on emphasis needs while maintaining accessibility compliance
- Valid to use accent or feedback colors for text/icons on top of surface containers as alternatives (e.g., \`--slds-g-color-accent-1\`)

---

## \`--slds-g-color-on-surface-\*\`

### Description

Foreground colors for text or icons that appear on top of a surface or surface container, ensuring proper color contrast requirements.

### Available Hooks

- \`--slds-g-color-on-surface-1\` - De-emphasized text (lowest emphasis, for captions and secondary content)
- \`--slds-g-color-on-surface-2\` - Body text (medium emphasis, for standard content and labels)
- \`--slds-g-color-on-surface-3\` - High-emphasis text (highest emphasis, for headings and primary content)
- \`--slds-g-color-on-surface-inverse-1\` - Primary inverse foreground color for inverse surfaces
- \`--slds-g-color-on-surface-inverse-2\` - Secondary inverse foreground color for inverse surfaces

> **Note on Inverse Hooks:** Inverse hooks provide light foreground colors (text/icons) designed for use on dark surface or surface-container inverse backgrounds. They ensure proper contrast when displaying content in dark mode or inverted color schemes.

### Pairing Logic: Contrast Over Number-Matching

While the naming suggests pairing \`on-surface-1\` with \`surface-1\`, this is **NOT a strict rule**. Choose on-surface variants based on:

1. **Content importance**: Headlines use \`on-surface-3\` (highest contrast), body text uses \`on-surface-2\`, labels/captions use \`on-surface-1\`
2. **Accessibility requirements**: Always maintain 4.5:1 contrast ratio
3. **Visual hierarchy needs**: NOT the surface variant number

**Example**: A card using \`surface-container-1\` (white) might contain:

- Heading: \`on-surface-3\` (black)
- Body text: \`on-surface-2\` (medium gray)
- Caption: \`on-surface-1\` (light gray)

All three \`on-surface\` variants can appear on the same \`surface-container-1\` background.

### Usage

#### ✅ Do

- Works well for text that appears on surface or surface container backgrounds
- Effective for icons displayed on surfaces
- Suitable for any content that needs to meet WCAG 2.1 color contrast requirements

#### ❌ Don't

- Avoid using on accent color backgrounds (use on-accent colors instead)
- Avoid using on feedback color backgrounds (use on-feedback colors instead)
- Avoid using for large background areas
- Avoid using as standalone colors without appropriate surface backgrounds

#### Context

- Text on surface backgrounds
- Icons on surface or container backgrounds
- Body copy and content text
- UI labels and descriptive text
- Any foreground content requiring readability

#### Typography-Specific Usage

| Use Case         | Description                         |
| ---------------- | ----------------------------------- |
| Body text        | Standard paragraph text and content |
| Placeholder text | Input field placeholders            |
| Field labels     | Form field labels and descriptions  |
| Sub-headings     | Minor headings below primary titles |
| Taglines         | Supporting text and captions        |

**Background Requirements**: Use on backgrounds with lightness values 90-100 for optimal contrast.

**Applies to**: \`--slds-g-color-on-surface-1\`

| Use Case            | Description                                       |
| ------------------- | ------------------------------------------------- |
| Secondary text      | Supporting content and descriptions               |
| Tertiary headings   | Lower-hierarchy headings                          |
| Dark body copy      | Content requiring more emphasis than on-surface-1 |
| Filled input fields | Text entered by users in form fields              |

**Background Requirements**: Use on backgrounds with lightness values 70-100 for optimal contrast.

**Applies to**: \`--slds-g-color-on-surface-2\`

| Use Case              | Description                                |
| --------------------- | ------------------------------------------ |
| Page titles           | Primary titles for pages or major sections |
| Component titles      | Headings for cards, modals, and containers |
| High-emphasis content | Content requiring maximum visual weight    |

**Background Requirements**: Use on backgrounds with lightness values 65-100 for optimal contrast.

**Applies to**: \`--slds-g-color-on-surface-3\`

| Use Case                       | Description                                 |
| ------------------------------ | ------------------------------------------- |
| Title text on dark backgrounds | Page and component titles on dark surfaces  |
| Body text on dark backgrounds  | Content text on dark or colored backgrounds |

**Background Requirements**: Use on backgrounds with lightness values 0-50 for optimal contrast.

**Applies to**: \`--slds-g-color-on-surface-inverse-1\`

### Accessibility

- All on-surface colors are AA compliant and maintain a 4.5:1 contrast ratio with their corresponding surface backgrounds
- Designed specifically to meet Web Content Accessibility Guidelines (WCAG) 2.1
- Best paired with matching surface or surface-container colors. Choose on-surface level based on content importance and required contrast, not strict number matching. For example, pair \`--slds-g-color-on-surface-1\` with \`--slds-g-color-surface-1\` or \`--slds-g-color-surface-container-1\` for consistency, though other pairings may be used based on emphasis needs while maintaining accessibility compliance
- Text links use \`--slds-g-color-accent-2\` (not accent-1) on surface backgrounds for accessibility compliance
- Disabled text uses \`--slds-g-color-on-disabled-2\`
- Feedback text uses appropriate \`--slds-g-color-on-error-_\`, \`--slds-g-color-on-warning-_\`, etc.

## 🔍 FINAL VALIDATION CHECKLIST - MANDATORY BEFORE COMPLETION

**STOP! Before returning your refactored code, verify these requirements:**

### ✅ SCOPE COMPLIANCE CHECK (MOST IMPORTANT)

**Compare your output line-by-line with the original input:**

1. **Did you ONLY modify properties covered in this knowledge base?**
   - ✅ Changed: Properties with explicit SLDS hooks documented in the sections above
   - ❌ Changed: Properties NOT covered in this knowledge base
2. **Are ALL undocumented properties IDENTICAL to the original?**

   - If a property is not mentioned in this knowledge base, it MUST be unchanged
   - Every line not explicitly covered must be EXACTLY the same

3. **Did you preserve the complete CSS structure?**
   - Same number of CSS rules/selectors
   - Same number of properties in each rule
   - Only documented property VALUES should be different (wrapped in var())

### ⚠️ Knowledge Base Coverage Validation

**For each property you modified:**

1. **Is there an explicit SLDS hook documented for this property?**

   - YES: Verify you used the correct hook
   - NO: You should NOT have modified it

2. **Did you use the hook correctly?**

   - Container hooks → background-color only
   - On-\* hooks → color/fill only
   - Border hooks → border-color only

3. **Did you preserve the original value as fallback?**

### ✓ Final Confirmation Required:

Before you complete, confirm:

- [ ] **I only modified properties explicitly covered in this knowledge base**
- [ ] **ALL properties without documented hooks are IDENTICAL to the original input**
- [ ] Every hook is used with the correct CSS property type
- [ ] All hooks are from the knowledge base (not invented)
- [ ] All fallback values are preserved
- [ ] No linter suggestions were used that contradict this knowledge base

### 🚫 INSTANT REJECTION CRITERIA:

**If ANY of these are true, your refactoring is WRONG - start over:**

- ❌ You modified a property that isn't documented in this knowledge base
- ❌ You removed any CSS properties from the original
- ❌ You added new CSS properties that weren't in the original
- ❌ You used hooks not explicitly shown in the knowledge base
- ❌ You guessed or invented hook names

### 🎯 Remember the Core Principle:

**NO REPLACEMENT HOOK IN KNOWLEDGE BASE = NO CHANGE TO THAT PROPERTY**

**If you find ANY violation in your refactoring, FIX IT IMMEDIATELY before returning the result.**

`.trim();
