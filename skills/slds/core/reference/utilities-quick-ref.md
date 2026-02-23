# SLDS Utility Classes Quick Reference

Auto-generated from corpus metadata. Total utilities: 1147

---

## Grid Layout

### Core Grid Classes

| Class | Description |
|-------|-------------|
| `slds-grid` | Initializes grid |
| `slds-wrap` | Allows columns to wrap when they exceed 100% of their parent |
| `slds-nowrap` | Keeps columns on one line. Allows columns to stretch and fil |
| `slds-gutters` | .slds-{size}-nowrap used for responsive design |
| `slds-col` | Initializes a grid column |

### Grid Alignment

| Class | Description |
|-------|-------------|
| `slds-grid_align-center` | Columns align in the center to the main axis and expand in e |
| `slds-grid_align-space` | Columns are evenly distributed with equal space around them  |
| `slds-grid_align-spread` | Columns align to the left and right followed by center. Spac |
| `slds-grid_align-end` | Columns start on the opposite end of the grid's main axis |
| `slds-grid_vertical-align-start` | Columns start at the beginning of the grid's cross axis |
| `slds-grid_vertical-align-center` | Columns align in the center to the cross axis and expand it  |
| `slds-grid_vertical-align-end` | Columns start on the opposite end of the grid's cross axis |
| `slds-align-top` | Vertically aligns element to top of `.slds-grid` |
| `slds-align-middle` | Vertically aligns element to middle of `.slds-grid` |
| `slds-align-bottom` | Vertically aligns element to bottom of `.slds-grid` |

### Column Sizing

Pattern: `slds-size_X-of-Y` where X/Y is the fraction

| Class | Width |
|-------|-------|
| `slds-size_1-of-1` | 100% |
| `slds-size_1-of-2` | 50% |
| `slds-size_1-of-3` | 33.33% |
| `slds-size_2-of-3` | 66.67% |
| `slds-size_1-of-4` | 25% |
| `slds-size_3-of-4` | 75% |
| `slds-size_1-of-6` | 16.67% |
| `slds-size_1-of-12` | 8.33% |

### Responsive Prefixes

| Prefix | Breakpoint |
|--------|------------|
| (none) | All sizes |
| `slds-small-` | 480px+ |
| `slds-medium-` | 768px+ |
| `slds-large-` | 1024px+ |
| `slds-x-large-` | 1280px+ |

Example: `slds-size_1-of-1 slds-medium-size_1-of-2 slds-large-size_1-of-3`

---

## Spacing

### Padding

Pattern: `slds-p-[direction]_[size]`

**Directions:** `around`, `vertical`, `horizontal`, `top`, `right`, `bottom`, `left`

**Sizes:** `none`, `xxx-small` (4px), `xx-small` (8px), `x-small` (8px), `small` (12px), `medium` (16px), `large` (24px), `x-large` (32px), `xx-large` (48px)

| Class | Description |
|-------|-------------|
| `slds-p-around_none` | No padding |
| `slds-p-around_x-small` | 8px all sides |
| `slds-p-around_small` | 12px all sides |
| `slds-p-around_medium` | 16px all sides |
| `slds-p-around_large` | 24px all sides |
| `slds-p-vertical_small` | 12px top/bottom |
| `slds-p-horizontal_medium` | 16px left/right |
| `slds-p-top_small` | 12px top |
| `slds-p-bottom_medium` | 16px bottom |

### Margin

Pattern: `slds-m-[direction]_[size]`

Same directions and sizes as padding.

| Class | Description |
|-------|-------------|
| `slds-m-around_none` | No margin |
| `slds-m-around_medium` | 16px all sides |
| `slds-m-bottom_small` | 12px bottom |
| `slds-m-bottom_medium` | 16px bottom |
| `slds-m-top_large` | 24px top |
| `slds-m-right_x-small` | 8px right |
| `slds-m-left_small` | 12px left |

---

## Typography

### Headings

| Class | Size |
|-------|------|
| `slds-text-heading_large` | 1.5rem (24px) |
| `slds-text-heading_medium` | 1.25rem (20px) |
| `slds-text-heading_small` | 1rem (16px) |

### Body Text

| Class | Size |
|-------|------|
| `slds-text-body_regular` | 0.8125rem (13px) |
| `slds-text-body_small` | 0.75rem (12px) |

### Text Color

| Class | Description |
|-------|-------------|
| `slds-text-color_default` | Default text color |
| `slds-text-color_weak` | Secondary/muted text |
| `slds-text-color_inverse` | White text for dark bg |
| `slds-text-color_error` | Error text color |
| `slds-text-color_success` | Success text color |

### Text Alignment

| Class | Alignment |
|-------|-----------|
| `slds-text-align_left` | Left |
| `slds-text-align_center` | Center |
| `slds-text-align_right` | Right |

---

## Visibility

### Show/Hide

| Class | Description |
|-------|-------------|
| `slds-hide` | Hide element |
| `slds-show` | Show element (display: block) |
| `slds-hidden` | visibility: hidden |
| `slds-visible` | visibility: visible |

### Responsive Visibility

| Class | Description |
|-------|-------------|
| `slds-hide_small` | Hide on small screens |
| `slds-hide_medium` | Hide on medium screens |
| `slds-hide_large` | Hide on large screens |
| `slds-show_small` | Show on small screens only |
| `slds-show_medium` | Show on medium screens+ |
| `slds-show_large` | Show on large screens+ |

### Accessibility

| Class | Description |
|-------|-------------|
| `slds-assistive-text` | Visually hidden, screen reader only |
| `slds-is-absolute-center` | Absolute center positioning |

---

## Text Truncation

| Class | Description |
|-------|-------------|
| `slds-truncate` | Single line truncation with ellipsis |
| `slds-line-clamp_2` | Truncate after 2 lines |
| `slds-line-clamp_3` | Truncate after 3 lines |

---

## Borders

| Class | Description |
|-------|-------------|
| `slds-border_bottom` | Bottom border |
| `slds-border_top` | Top border |
| `slds-border_left` | Left border |
| `slds-border_right` | Right border |

---

## Usage Examples

### Responsive Grid
```html
<div class="slds-grid slds-wrap slds-gutters">
  <div class="slds-col slds-size_1-of-1 slds-medium-size_1-of-2 slds-large-size_1-of-3">
    Column 1
  </div>
  <div class="slds-col slds-size_1-of-1 slds-medium-size_1-of-2 slds-large-size_1-of-3">
    Column 2
  </div>
  <div class="slds-col slds-size_1-of-1 slds-medium-size_1-of-2 slds-large-size_1-of-3">
    Column 3
  </div>
</div>
```

### Card with Padding
```html
<div class="slds-card slds-p-around_medium slds-m-bottom_small">
  <h2 class="slds-text-heading_medium slds-m-bottom_small">Title</h2>
  <p class="slds-text-body_regular">Content here</p>
</div>
```

### Mobile-First Visibility
```html
<!-- Show on mobile, hide on desktop -->
<div class="slds-show slds-hide_large">Mobile Only</div>

<!-- Hide on mobile, show on desktop -->
<div class="slds-hide slds-show_large">Desktop Only</div>
```
