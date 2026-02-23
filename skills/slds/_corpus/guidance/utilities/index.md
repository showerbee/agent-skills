---
id: slds.guidance.utilities
title: SLDS Utility Classes Index
description: Category index of 1,147 SLDS utility classes for rapid styling
summary: "Index of all SLDS utility classes across 26 categories including grid, spacing, sizing, typography, visibility, borders, and positioning. Provides quick access by need and common usage patterns."

artifact_type: index
domain: utilities
topic: utilities

content_format: structured
complexity: foundational
audience: [implementer]

tasks: [choose, implement]

tags: [utilities, css-classes, layout, spacing, typography]
keywords: [utility classes, grid, spacing, sizing, typography, visibility, borders, position, truncate]
---

# SLDS Utility Classes - Category Index

**1,147 utilities** across **26 categories** for rapid styling without custom CSS.

## Layout & Positioning (6)

### [Grid](./grid.md) - 80 utilities
Flexbox layout system for responsive grids. Use `slds-grid` + `slds-col` + `slds-wrap`.

### [Position](./position.md) - 4 utilities
CSS positioning: `slds-is-relative`, `slds-is-absolute`, `slds-is-fixed`. For dropdowns, modals, overlays.

### [Scrollable](./scrollable.md) - 4 utilities
`slds-scrollable`, `slds-scrollable_x`, `slds-scrollable_y` for scrollable containers.

### [Floats](./floats.md) - 4 utilities
`slds-float_left`, `slds-float_right`. Legacy - prefer Grid.

### [Alignment](./alignment.md) - 1 utility
`slds-align_absolute-center` for centering content.

### [Layout](./layout.md) - 4 utilities
`slds-has-buffer`, `slds-has-full-bleed` for global spacing.

## Spacing (2) - Most Used

### [Margin](./margin.md) - 119 utilities
`slds-m-[direction]_[size]` for all margin directions and sizes.
Scale: `none`, `xxx-small` (2px) to `xx-large` (48px)

### [Padding](./padding.md) - 120 utilities
`slds-p-[direction]_[size]` for all padding directions and sizes.
Scale: `none`, `xxx-small` (2px) to `xx-large` (48px)

## Sizing (1)

### [Sizing](./sizing.md) - 613 utilities
Fractional widths: `slds-size_1-of-2` (50%), `slds-size_1-of-3` (33%)  
Responsive: `slds-small-size_*`, `slds-medium-size_*`, `slds-large-size_*`  
Full width: `slds-width_full`

## Typography (4)

### [Typography](./typography.md) - 24 utilities
Headings: `slds-text-heading_large/medium/small`  
Body: `slds-text-body_regular/small`  
Colors: `slds-text-color_weak/error/success`  
Alignment: `slds-text-align_left/center/right`

### [Truncate](./truncate.md) - 6 utilities
Single-line: `slds-truncate` (with `title` attribute)
Partial: `slds-truncate_container_25/50/75`

### [Line Clamp](./line-clamp.md) - 5 utilities
Multi-line truncation:
- `slds-line-clamp` - 3 lines (default)
- `slds-line-clamp_x-small` - 2 lines
- `slds-line-clamp_medium` - 5 lines
- `slds-line-clamp_large` - 7 lines

### [Hyphenation](./hyphenation.md) - 1 utility
`slds-hyphenate` for long word breaking.

## Visual Styling (6)

### [Color](./color.md) - 48 utilities
`slds-color__text_gray-1` through `gray-12`
`slds-color__background_gray-1` through `gray-12`
**Prefer** styling hooks for colors.

### [Borders](./borders.md) - 4 utilities
**Borders**: `slds-border_top/bottom/left/right` for directional borders.

### [Box](./box.md) - 5 utilities
`slds-box`, `slds-box_small/large` for bordered containers.

### [Themes](./themes.md) - 11 utilities
`slds-theme_default`, `slds-theme_shade`, `slds-theme_inverse` for themed containers.

### [Visibility](./visibility.md) - 46 utilities
Show/hide: `slds-show`, `slds-hide`
Responsive: `slds-show_medium`, `slds-hide_medium`
Screen reader: `slds-assistive-text`
Collapsed: `slds-is-collapsed`, `slds-is-expanded`

### [Dark Mode](./dark-mode.md) - 0 utilities
Future dark mode support (currently use styling hooks).

## Specialized (5)

### [Description List](./description-list.md) - 6 utilities
`slds-dl_horizontal`, `slds-dl_inline` for name-value pairs.

### [Media Object](./media-object.md) - 8 utilities
`slds-media`, `slds-media__figure`, `slds-media__body` for image+text layouts.

### [Name-Value List](./name-value-list.md) - 5 utilities
`slds-item_label`, `slds-item_detail` for structured data.

### [Horizontal List](./horizontal-list.md) - 3 utilities
`slds-list_horizontal`, `slds-list__item` for inline lists.

### [Vertical List](./vertical-list.md) - 13 utilities
`slds-list__item`, `slds-has-divider`, `slds-is-selected` for navigation/lists.

## Special Purpose (2)

### [Interactions](./interactions.md) - 5 utilities
`slds-text-link`, `slds-text-link_reset`, `slds-has-blur-focus` for interactive elements.

### [Print](./print.md) - 1 utility
`slds-no-print` hides elements when printing.

---

## Quick Access by Need

**Layout**: [Grid](./grid.md) • [Position](./position.md) • [Sizing](./sizing.md) • [Alignment](./alignment.md) • [Layout](./layout.md)
**Spacing**: [Margin](./margin.md) • [Padding](./padding.md)
**Text**: [Typography](./typography.md) • [Truncate](./truncate.md) • [Line Clamp](./line-clamp.md) • [Hyphenation](./hyphenation.md)
**Display**: [Visibility](./visibility.md) • [Print](./print.md)
**Style**: [Borders](./borders.md) • [Box](./box.md) • [Color](./color.md) • [Themes](./themes.md)
**Lists**: [Horizontal List](./horizontal-list.md) • [Vertical List](./vertical-list.md) • [Name-Value List](./name-value-list.md) • [Description List](./description-list.md) • [Media Object](./media-object.md)
**Interactive**: [Interactions](./interactions.md)
**Scrolling**: [Scrollable](./scrollable.md) • [Floats](./floats.md)
**Theme**: [Dark Mode](./dark-mode.md)

## Usage Patterns

**Card Layout**:
```html
<div class="slds-card slds-m-bottom_medium">
  <div class="slds-card__body slds-p-around_medium">
    Content
  </div>
</div>
```

**Responsive Grid**:
```html
<div class="slds-grid slds-wrap slds-gutters">
  <div class="slds-col slds-size_1-of-1 slds-medium-size_1-of-3">
    Column
  </div>
</div>
```

**Typography**:
```html
<h1 class="slds-text-heading_large slds-m-bottom_medium">Title</h1>
<p class="slds-text-body_regular slds-text-color_weak">Description</p>
```

For detailed guidance on any category, see the linked category guides.

