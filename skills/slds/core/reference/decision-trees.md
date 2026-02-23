# SLDS Decision Trees

Comprehensive decision guidance for selecting blueprints, components, tokens, and patterns.

---

## Blueprint Selection by Intent

### User Wants To...

| Intent | Primary Blueprint | LWC Component | Alternatives |
|--------|------------------|---------------|--------------|
| **Click a button** | Buttons | `lightning-button` | Button Icons |
| **Fill out a form** | Form Element, Input | `lightning-input` | Combobox, Textarea |
| **Pick from options** | Combobox | `lightning-combobox` | Picklist, Select |
| **Select multiple items** | Dueling Picklist | `lightning-dual-listbox` | Checkbox Group |
| **Pick a date** | Datepickers | `lightning-input[type=date]` | Datetime Picker |
| **Upload files** | File Selector | `lightning-file-upload` | Drop Zone |
| **View tabular data** | Data Tables | `lightning-datatable` | Tree Grid |
| **View hierarchical data** | Trees | `lightning-tree` | Tree Grid |
| **Navigate sections** | Tabs | `lightning-tabset` | Vertical Navigation |
| **Navigate hierarchy** | Breadcrumbs | `lightning-breadcrumbs` | Path |
| **See their location** | Breadcrumbs | `lightning-breadcrumbs` | Path |
| **Complete a process** | Progress Indicator | `lightning-progress-indicator` | Path |
| **View content cards** | Cards | `lightning-card` | Tiles |
| **See user avatars** | Avatar | `lightning-avatar` | Avatar Group |
| **See status badges** | Badges | `lightning-badge` | Pills |
| **Filter by tags** | Pills | `lightning-pill` | Badges |
| **See loading state** | Spinners | `lightning-spinner` | Progress Bar |
| **See completion** | Progress Bar | `lightning-progress-bar` | Progress Ring |
| **Get notifications** | Toast | N/A | Alert, Notifications |
| **Confirm an action** | Modals | N/A | Prompt, Popover |
| **See contextual info** | Tooltips | N/A | Popover |
| **See empty state** | Illustration | N/A | Alert |
| **Chat/message** | Chat | N/A | Feeds |
| **Pick a color** | Color Picker | N/A | Visual Picker |

---

## Blueprint by Category

### Actions (4)
```
Buttons ─────────────── lightning-button
Button Icons ────────── lightning-button-icon
Button Groups ───────── lightning-button-group
Docked Utility Bar ──── (no LBC)
```

### Input (20)
```
Checkbox ────────────── lightning-checkbox
Combobox ────────────── lightning-combobox
Input ───────────────── lightning-input
Textarea ────────────── lightning-textarea
Datepickers ─────────── lightning-input[type=date]
Dueling Picklist ────── lightning-dual-listbox
Radio Group ─────────── lightning-radio-group
Rich Text Editor ────── lightning-input-rich-text
Slider ──────────────── lightning-slider
Lookups ─────────────── lightning-record-picker
```

### Layout (10)
```
Cards ───────────────── lightning-card
Tiles ───────────────── lightning-tile
Accordion ───────────── lightning-accordion
Carousel ────────────── lightning-carousel
Page Headers ────────── lightning-record-view-form
Expandable Section ──── (no LBC)
Panels ──────────────── (no LBC)
Split View ──────────── (no LBC)
```

### Navigation (11)
```
Tabs ────────────────── lightning-tabset
Breadcrumbs ─────────── lightning-breadcrumbs
Vertical Navigation ─── lightning-vertical-navigation
Path ────────────────── lightning-path
Menus ───────────────── lightning-menu-item
Global Header ───────── (no LBC)
App Launcher ────────── (no LBC)
```

### Display (9)
```
Icons ───────────────── lightning-icon
Avatar ──────────────── lightning-avatar
Badges ──────────────── lightning-badge
Pills ───────────────── lightning-pill
Activity Timeline ───── lightning-activity-timeline
Illustration ────────── (no LBC)
Files ───────────────── (no LBC)
```

### Data (3)
```
Data Tables ─────────── lightning-datatable
Tree Grid ───────────── lightning-tree-grid
Trees ───────────────── lightning-tree
```

### Feedback (8)
```
Spinners ────────────── lightning-spinner
Progress Bar ────────── lightning-progress-bar
Progress Indicator ──── lightning-progress-indicator
Progress Ring ───────── lightning-progress-ring
Alert ───────────────── (no LBC)
Toast ───────────────── (no LBC)
Notifications ───────── (no LBC)
```

### Overlay (5)
```
Modals ──────────────── (no LBC, use lightning-modal in JS)
Popovers ────────────── (no LBC)
Tooltips ────────────── (no LBC)
Prompt ──────────────── (no LBC)
Docked Composer ─────── (no LBC)
```

---

## Token Selection Decision Tree

### Background Color Selection

```
What kind of element needs a background?
│
├─ Page, modal, or overlay background
│  └─ Use: --slds-g-color-surface-1/2/3
│     └─ Text: --slds-g-color-on-surface-1/2/3
│
├─ Card, panel, or nested container
│  └─ Use: --slds-g-color-surface-container-1/2/3
│     └─ Text: --slds-g-color-on-surface-1/2/3
│
├─ Button or interactive element
│  └─ Use: --slds-g-color-accent-container-1/2/3
│     └─ Text: --slds-g-color-on-accent-1/2/3
│
├─ Selected or active state
│  └─ Use: --slds-g-color-accent-1
│     └─ Text: --slds-g-color-on-accent-1
│
├─ Error state
│  └─ Use: --slds-g-color-error-container-1
│     └─ Text: --slds-g-color-on-error-1
│
├─ Success state
│  └─ Use: --slds-g-color-success-container-1
│     └─ Text: --slds-g-color-on-success-1
│
├─ Warning state
│  └─ Use: --slds-g-color-warning-container-1
│     └─ Text: --slds-g-color-on-warning-1
│
└─ Info/neutral feedback
   └─ Use: --slds-g-color-info-container-1
      └─ Text: --slds-g-color-on-info-1
```

### Surface vs Container

```
Is this a stacking context (creates new layer)?
│
├─ YES (pages, modals, overlays, drawers)
│  └─ Use: surface-1/2/3
│
└─ NO (cards, panels, tiles within a surface)
   └─ Use: surface-container-1/2/3
```

### Level Selection (1/2/3)

```
Level 1: Default state (lightest in light mode)
Level 2: Hover state or subtle emphasis
Level 3: Active/pressed state or stronger emphasis
```

---

## Spacing Selection

### By Common Use Case

| Use Case | Hook | Utility Class |
|----------|------|---------------|
| Inline icon spacing | `--slds-g-spacing-1` (4px) | `slds-m-right_xxx-small` |
| Dense list items | `--slds-g-spacing-2` (8px) | `slds-p-around_x-small` |
| Form field gaps | `--slds-g-spacing-3` (12px) | `slds-m-bottom_small` |
| Standard padding | `--slds-g-spacing-4` (16px) | `slds-p-around_medium` |
| Section spacing | `--slds-g-spacing-5` (24px) | `slds-m-bottom_large` |
| Major sections | `--slds-g-spacing-6` (32px) | `slds-p-around_x-large` |

### Spacing Scale Reference

```
spacing-1  = 4px   (0.25rem) = xxx-small
spacing-2  = 8px   (0.5rem)  = x-small
spacing-3  = 12px  (0.75rem) = small
spacing-4  = 16px  (1rem)    = medium
spacing-5  = 24px  (1.5rem)  = large
spacing-6  = 32px  (2rem)    = x-large
spacing-7  = 40px  (2.5rem)  = xx-large
spacing-8  = 48px  (3rem)
spacing-9  = 56px  (3.5rem)
spacing-10 = 64px  (4rem)
spacing-11 = 72px  (4.5rem)
spacing-12 = 80px  (5rem)
```

---

## Typography Selection

### Font Weight by Purpose

```
What kind of text emphasis?
│
├─ Headings, titles
│  └─ --slds-g-font-weight-7 (700, bold)
│
├─ Subheadings, labels
│  └─ --slds-g-font-weight-6 (600, semi-bold)
│
├─ Emphasis within body
│  └─ --slds-g-font-weight-5 (500, medium)
│
└─ Regular body text
   └─ --slds-g-font-weight-4 (400, regular)
```

---

## Icon Selection

### By Category

```
What kind of icon do you need?
│
├─ UI action (search, close, edit, add)
│  └─ utility: sprite
│     Example: utility:search, utility:close
│
├─ Salesforce object (Account, Contact)
│  └─ standard: sprite
│     Example: standard:account, standard:opportunity
│
├─ Quick action (log call, new task)
│  └─ action: sprite
│     Example: action:new_task, action:log_a_call
│
├─ File type (PDF, Excel, Word)
│  └─ doctype: sprite
│     Example: doctype:pdf, doctype:excel
│
└─ Custom object placeholder
   └─ custom: sprite
      Example: custom:custom1 through custom:custom113
```

### Common UI Icons

| Action | Icon |
|--------|------|
| Search | `utility:search` |
| Close | `utility:close` |
| Add/New | `utility:add` |
| Edit | `utility:edit` |
| Delete | `utility:delete` |
| Save | `utility:save` |
| Refresh | `utility:refresh` |
| Download | `utility:download` |
| Upload | `utility:upload` |
| Settings | `utility:settings` |
| Help | `utility:help` |
| Info | `utility:info` |
| Warning | `utility:warning` |
| Error | `utility:error` |
| Success | `utility:success` |
| Chevron Right | `utility:chevronright` |
| Chevron Down | `utility:chevrondown` |
| Menu | `utility:rows` |

---

## Accessibility Decision Points

### Focus Management

```
Does this component create a new context?
│
├─ Modal/Dialog
│  ├─ Trap focus inside modal
│  ├─ Return focus to trigger on close
│  └─ Close on Escape key
│
├─ Dropdown/Popover
│  ├─ Focus first item on open
│  ├─ Arrow keys navigate items
│  └─ Close on Escape or outside click
│
├─ Form
│  ├─ Focus first field on load
│  ├─ Move focus to error on submit
│  └─ Tab through all inputs
│
└─ Page navigation
   └─ Move focus to main content on navigate
```

### Label Requirements

```
What kind of element?
│
├─ Input/Select/Textarea
│  └─ MUST have <label> or aria-label
│
├─ Icon-only button
│  └─ MUST have aria-label or alternative-text
│
├─ Decorative icon
│  └─ Use aria-hidden="true" or empty alternative-text
│
├─ Image
│  └─ MUST have alt attribute (can be empty if decorative)
│
└─ Section/Region
   └─ SHOULD have aria-labelledby or heading
```

---

## Common Anti-Patterns

### Wrong: Inventing Hooks

```css
/* WRONG */
background: var(--slds-g-color-custom-blue);
margin: var(--slds-g-spacing-medium);

/* RIGHT */
background: var(--slds-g-color-accent-1);
margin: var(--slds-g-spacing-4);
```

### Wrong: Overriding SLDS Classes

```css
/* WRONG */
.slds-button { background: red; }

/* RIGHT */
.my-component-button { background: var(--slds-g-color-error-1); }
```

### Wrong: Mismatched Background/Text

```css
/* WRONG - mixing families */
.card {
  background: var(--slds-g-color-surface-1);
  color: var(--slds-g-color-on-accent-1); /* Wrong pairing */
}

/* RIGHT - matching families */
.card {
  background: var(--slds-g-color-surface-1);
  color: var(--slds-g-color-on-surface-1); /* Correct pairing */
}
```

### Wrong: Named Spacing Hooks

```css
/* WRONG - these don't exist */
padding: var(--slds-g-spacing-small);
margin: var(--slds-g-spacing-medium);

/* RIGHT - use numbers */
padding: var(--slds-g-spacing-3);  /* 12px */
margin: var(--slds-g-spacing-4);   /* 16px */
```
