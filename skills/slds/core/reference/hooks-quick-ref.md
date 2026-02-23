# SLDS Styling Hooks Quick Reference

Auto-generated from corpus metadata. Total hooks: 469

---

## Color Hooks

### Surface (Page/Modal Backgrounds)

| Hook | Description | Fallback |
|------|-------------|----------|
| `--slds-g-color-surface-1` | Color surface used for page backgrounds. | `#fff` |
| `--slds-g-color-surface-2` | Color surface used for darker page backgrounds. | `#f3f3f3` |
| `--slds-g-color-surface-3` | Color surface used for containers. | `#f3f3f3` |
| `--slds-g-color-surface-inverse-1` | Inverse page background. Always pair with on-surface-inverse-1. | `#032d60` |
| `--slds-g-color-surface-inverse-2` | Darker inverse page background. Always pair with on-surface-inverse-2. | `#03234d` |

### Container (Cards/Panels)

| Hook | Description | Fallback |
|------|-------------|----------|
| `--slds-g-color-surface-container-1` | Default container background fill for components such as cards and modals. | `#fff` |
| `--slds-g-color-surface-container-2` | Darker color for container background fill for components. | `#f3f3f3` |
| `--slds-g-color-surface-container-3` | Darkest color for container background fill for components. | `#e5e5e5` |
| `--slds-g-color-surface-container-inverse-1` | Inverse color container background fill for components. Always pair with on-surface-inverse-1. | `#032d60` |
| `--slds-g-color-surface-container-inverse-2` | Inverse darker color container background fill for components. Always pair with on-surface-inverse-2. | `#03234d` |

### Accent (Interactive Elements)

| Hook | Description | Fallback |
|------|-------------|----------|
| `--slds-g-color-accent-1` | Emphasis color for large text and icon fills. | `#066afe` |
| `--slds-g-color-accent-2` | Emphasis color for text, links, and icon color fills. Hover state color for interactive elements. | `#0250d9` |
| `--slds-g-color-accent-3` | Emphasis color for text, links, and icon alternative colors. Hover state color for interactive elements. | `#022ac0` |
| `--slds-g-color-accent-container-1` | Background fill for containers that emphasize branded component and interactive elements such as Brand buttons. Always pair with on-accent-1. | `var(--slds-g-color-brand-base-50)` |
| `--slds-g-color-accent-container-2` | Background fill on hover state for containers that emphasize branded component and interactive elements such as Brand buttons. Always pair with on-accent-2. | `#0250d9` |
| `--slds-g-color-accent-container-3` | Alternative background fill on hover state for containers that emphasize branded component and interactive elements such as Brand buttons. Always pair with on-accent-3. | `#022ac0` |
| `--slds-g-color-border-accent-1` | Border color for branded containers. | `#066afe` |
| `--slds-g-color-border-accent-2` | Border color for branded containers. | `#0250d9` |
| `--slds-g-color-border-accent-3` | Hover border color for branded containers. | `#022ac0` |

### On-Colors (Text/Icons on Backgrounds)

| Hook | Use With | Fallback |
|------|----------|----------|
| `--slds-g-color-on-accent-1` | `accent-1` backgrounds | `#fff` |
| `--slds-g-color-on-accent-2` | `accent-2` backgrounds | `#fff` |
| `--slds-g-color-on-accent-3` | `accent-3` backgrounds | `#fff` |
| `--slds-g-color-on-disabled-1` | `disabled-1` backgrounds | `#757575` |
| `--slds-g-color-on-disabled-2` | `disabled-2` backgrounds | `#757575` |
| `--slds-g-color-on-error-1` | `error-1` backgrounds | `#b60554` |
| `--slds-g-color-on-error-2` | `error-2` backgrounds | `#8a033e` |
| `--slds-g-color-on-info-1` | `info-1` backgrounds | `#0b5cab` |
| `--slds-g-color-on-success-1` | `success-1` backgrounds | `#056764` |
| `--slds-g-color-on-success-2` | `success-2` backgrounds | `` |
| `--slds-g-color-on-surface-1` | `surface-1` backgrounds | `#5c5c5c` |
| `--slds-g-color-on-surface-2` | `surface-2` backgrounds | `#2e2e2e` |
| `--slds-g-color-on-surface-3` | `surface-3` backgrounds | `#03234d` |
| `--slds-g-color-on-surface-inverse-1` | `surface-inverse-1` backgrounds | `#fff` |
| `--slds-g-color-on-surface-inverse-2` | `surface-inverse-2` backgrounds | `#a8cbff` |

### Border

| Hook | Description | Fallback |
|------|-------------|----------|
| `--slds-g-color-border-1` | Borders for decorative components or divider lines between content. | `#c9c9c9` |
| `--slds-g-color-border-2` | Border for functional or interactive components. | `#5c5c5c` |
| `--slds-g-color-border-accent-1` | Border color for branded containers. | `#066afe` |
| `--slds-g-color-border-accent-2` | Border color for branded containers. | `#0250d9` |
| `--slds-g-color-border-accent-3` | Hover border color for branded containers. | `#022ac0` |
| `--slds-g-color-border-disabled-1` | Border color for disabled containers (border-2 becomes border-disabled-1 for disabled states). | `#757575` |
| `--slds-g-color-border-disabled-2` | Border color for disabled UI elements. This is one step darker than disabled-border-1. | `` |
| `--slds-g-color-border-error-1` | Border color for error containers such as destructive buttons. | `#b60554` |
| `--slds-g-color-border-error-2` | Hover border color for error containers such as destructive buttons. | `#8a033e` |
| `--slds-g-color-border-inverse-1` | Border for functional or interactive components on dark backgrounds. | `#f3f3f3` |

### Feedback States

| Hook | Description | Fallback |
|------|-------------|----------|
| `--slds-g-color-border-error-1` | Border color for error containers such as destructive buttons. | `#b60554` |
| `--slds-g-color-border-error-2` | Hover border color for error containers such as destructive buttons. | `#8a033e` |
| `--slds-g-color-border-success-1` | Step 1 in the Border Success scale for colors that define the borders of success containers. | `` |
| `--slds-g-color-border-success-2` | Step 2 in the Border Success scale for colors that define the borders of success containers. | `` |
| `--slds-g-color-border-warning-1` | Step 1 in the Border Warning scale for colors that define the borders of warning containers. | `#dd7a01` |
| `--slds-g-color-error-1` | Fill color for text and icons displaying an error. | `#b60554` |
| `--slds-g-color-error-base-10` |  | `#370114` |
| `--slds-g-color-error-base-100` |  | `` |
| `--slds-g-color-error-base-15` |  | `#4b0620` |
| `--slds-g-color-error-base-20` |  | `#61022a` |
| `--slds-g-color-error-base-30` |  | `#8a033e` |
| `--slds-g-color-error-base-40` |  | `#b60554` |
| `--slds-g-color-error-base-50` |  | `` |
| `--slds-g-color-error-base-60` |  | `#ff538a` |
| `--slds-g-color-error-base-65` |  | `#fe7298` |

---

## Spacing Hooks

**Important:** Use numbered hooks only. Named hooks like `--slds-g-spacing-medium` do not exist.

| Hook | Value | Pixels | Legacy Name |
|------|-------|--------|-------------|
| `--slds-g-spacing-1` | 0.25rem | 4px | xxx-small |
| `--slds-g-spacing-2` | 0.5rem | 8px | x-small |
| `--slds-g-spacing-3` | 0.75rem | 12px | small |
| `--slds-g-spacing-4` | 1rem | 16px | medium |
| `--slds-g-spacing-5` | 1.5rem | 24px | large |
| `--slds-g-spacing-6` | 2rem | 32px | x-large |
| `--slds-g-spacing-7` | 2.5rem | 40px | xx-large |
| `--slds-g-spacing-8` | 3rem | 48px | xxx-large |
| `--slds-g-spacing-9` | 3.5rem | 56px | - |
| `--slds-g-spacing-10` | 4rem | 64px | - |
| `--slds-g-spacing-11` | 4.5rem | 72px | - |
| `--slds-g-spacing-12` | 5rem | 80px | - |

---

## Typography Hooks

### Font Weight

**Important:** Use numbered hooks only. Named hooks like `--slds-g-font-weight-bold` do not exist.

| Hook | Value | Common Name |
|------|-------|-------------|
| `--slds-g-font-weight-bold` | bold |  |
| `--slds-g-font-weight-1` | 100 | Light |
| `--slds-g-font-weight-2` | 200 | Light |
| `--slds-g-font-weight-3` | 300 | Regular |
| `--slds-g-font-weight-4` | 400 | Regular |
| `--slds-g-font-weight-5` | 500 | Medium |
| `--slds-g-font-weight-6` | 600 | Semi-Bold |
| `--slds-g-font-weight-7` | 700 | Bold |

### Font Family

| Hook | Description |
|------|-------------|
| `--slds-g-font-family` |  |
| `--slds-g-font-family-base` |  |
| `--slds-g-font-family-monospace` |  |

---

## Shadow Hooks

| Hook | Description |
|------|-------------|
| `--slds-g-shadow-1` |  |
| `--slds-g-shadow-2` |  |
| `--slds-g-shadow-3` |  |
| `--slds-g-shadow-4` |  |
| `--slds-g-shadow-5` |  |
| `--slds-g-shadow-6` |  |
| `--slds-g-shadow-blockend-1` |  |
| `--slds-g-shadow-blockend-2` |  |
| `--slds-g-shadow-blockend-3` |  |
| `--slds-g-shadow-blockend-4` |  |

---

## Border Radius Hooks

| Hook | Description |
|------|-------------|
| `--slds-g-radius-border-1` |  |
| `--slds-g-radius-border-2` |  |
| `--slds-g-radius-border-3` |  |
| `--slds-g-radius-border-4` |  |
| `--slds-g-radius-border-circle` |  |
| `--slds-g-radius-border-pill` |  |

---

## Usage Examples

### Card with Surface Background
```css
.my-card {
  background: var(--slds-g-color-surface-container-1, #ffffff);
  color: var(--slds-g-color-on-surface-1, #181818);
  padding: var(--slds-g-spacing-4, 1rem);
  border: 1px solid var(--slds-g-color-border-1, #c9c9c9);
  border-radius: var(--slds-g-radius-border-2, 0.25rem);
}
```

### Button with Accent Colors
```css
.my-button {
  background: var(--slds-g-color-accent-container-1, #0176d3);
  color: var(--slds-g-color-on-accent-1, #ffffff);
  padding: var(--slds-g-spacing-2, 0.5rem) var(--slds-g-spacing-4, 1rem);
  font-weight: var(--slds-g-font-weight-6, 600);
}

.my-button:hover {
  background: var(--slds-g-color-accent-container-2, #014486);
}
```

### Error State
```css
.my-error {
  background: var(--slds-g-color-error-container-1, #feded8);
  color: var(--slds-g-color-on-error-1, #8e030f);
  border-left: 4px solid var(--slds-g-color-error-1, #ea001e);
  padding: var(--slds-g-spacing-3, 0.75rem);
}
```
