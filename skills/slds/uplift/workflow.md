# SLDS Uplift Workflow

Detailed step-by-step process for migrating components from SLDS 1 to SLDS 2.

---

## Phase 1: Preparation

### 1.1 Identify Target Components

Determine which components need uplift:
- Components using `--lwc-*` tokens
- Components overriding `.slds-*` classes in CSS
- Components with hardcoded color/spacing values

### 1.2 Create Backup

Before making changes, ensure you have a way to revert:
```bash
git status
git add .
git commit -m "Pre-uplift backup"
```

### 1.3 Verify Node.js

Ensure Node.js is installed:
```bash
node --version  # Should be 14.x or higher
```

---

## Phase 2: Run SLDS Linter

### 2.1 Execute Linter with Auto-Fix

Run the linter in the component directory:

```bash
npx @salesforce-ux/slds-linter@latest lint --fix .
```

**What happens**:
- Linter analyzes all CSS/HTML files
- Auto-fixes simple violations
- Reports remaining violations that need manual fixes

### 2.2 Review Auto-Fixed Changes

Check what the linter changed:
```bash
git diff
```

Review the auto-fixed files to understand the changes made.

### 2.3 Capture Remaining Violations

The linter output shows remaining violations:

```
componentName.css
  15:3  error  slds/class-override       Direct override of SLDS class .slds-button
  23:5  error  slds/lwc-token-to-slds-hook  The '--lwc-colorBackground' token is deprecated
  30:8  error  slds/no-hardcoded-values  Hardcoded color value #ffffff should use styling hook
```

Note:
- **File name**: Which file has the violation
- **Line:Column**: Exact location
- **Rule name**: Type of violation
- **Description**: What needs to be fixed

---

## Phase 3: Fix Violations by Type

### 3.1 Class Override Violations (`slds/class-override`)

**Reference**: [rules/class-overrides.md](rules/class-overrides.md)

**Process**:

1. **Identify the component name** (e.g., `myComponent`)

2. **For each violation**:
   - Locate the CSS selector targeting `.slds-*`
   - Create component-specific class: `{componentName}-{element}`
   - Update CSS selector to use component class
   - Add component class to HTML alongside SLDS class

3. **Example**:
   ```css
   /* Before */
   .slds-button { background: pink; }
   
   /* After */
   .myComponent-button { background: pink; }
   ```
   ```html
   <!-- Before -->
   <button class="slds-button">
   
   <!-- After -->
   <button class="slds-button myComponent-button">
   ```

### 3.2 LWC Token Violations (`slds/lwc-token-to-slds-hook`)

**Reference**: [rules/lwc-tokens.md](rules/lwc-tokens.md)

**Process**:

1. **Read linter suggestions** for each violation
   ```
   Replace with:
     1. --slds-g-color-surface-2
     2. --slds-g-color-surface-container-2
   ```

2. **Choose based on context**:
   - Surface (option 1): Page backgrounds, modals, popovers
   - Container (option 2): Cards, tiles, nested elements
   - **See [hooks-decision-guide.md](hooks-decision-guide.md) for detailed decision logic**

3. **Apply with fallback**:
   ```css
   /* Before */
   background: var(--lwc-colorBackground);
   
   /* After */
   background: var(--slds-g-color-surface-2, var(--lwc-colorBackground));
   ```

### 3.3 Hardcoded Value Violations (`slds/no-hardcoded-values`)

**Reference**: [rules/hardcoded-values.md](rules/hardcoded-values.md)

**Process**:

1. **Identify the value type** (color, spacing, typography)

2. **Find appropriate hook** using MCP tools:
   ```
   explore_slds_styling({ search: 'surface' })
   explore_slds_styling({ prefix: '--slds-g-spacing-' })
   ```
   - **See [hooks-decision-guide.md](hooks-decision-guide.md) for comprehensive hook selection guidance**

3. **Apply with fallback**:
   ```css
   /* Before */
   background-color: #ffffff;
   
   /* After */
   background-color: var(--slds-g-color-surface-1, #ffffff);
   ```

4. **Leave unchanged** if no hook exists

---

## Phase 4: Validation

### 4.1 Run Linter Again

Verify all violations are fixed:

```bash
npx @salesforce-ux/slds-linter@latest lint .
```

Expected output: No errors or warnings.

### 4.2 Validation Checklist

**CSS Validation**:
- [ ] No `.slds-*` classes in CSS selectors
- [ ] No `var(--lwc-*)` tokens without SLDS 2 replacement
- [ ] No hardcoded colors where hooks exist
- [ ] All hooks include fallback values

**HTML Validation**:
- [ ] Original SLDS classes preserved in HTML
- [ ] Component-specific classes added alongside
- [ ] One-to-one mapping (each SLDS class → one component class)

**Functional Validation**:
- [ ] Component renders correctly
- [ ] Styling matches original appearance
- [ ] Interactive states work (hover, focus, active)

### 4.3 Visual Verification

Verify the component still looks and works correctly:

**Appearance:**
- [ ] Light mode appearance matches pre-uplift
- [ ] Dark mode appearance (if supported)
- [ ] Different density modes (if applicable)

**Interactive States:**
- [ ] Hover states display correctly
- [ ] Focus states visible and correct
- [ ] Active/pressed states work
- [ ] Disabled states appear correctly

**Regression Check:**
If you have access to the pre-uplift version:
1. Compare side-by-side in same environment
2. Check that colors, spacing, and typography match
3. Verify no unintended visual changes

**Using Browser Tools:**
```
# If browser MCP tools available, capture before/after
browser_snapshot()
# Compare with pre-uplift screenshot
```

---

## Phase 5: Commit and Document

### 5.1 Commit Changes

```bash
git add .
git commit -m "Uplift component to SLDS 2

- Fixed class override violations
- Replaced LWC tokens with SLDS 2 hooks
- Replaced hardcoded values with styling hooks"
```

### 5.2 Document Any Issues

Note any violations that couldn't be fixed and why:
- No SLDS hook available
- Custom styling requirement
- Edge case not covered by guidance

---

## Troubleshooting

### Linter Not Finding Files

Ensure you're in the correct directory:
```bash
pwd
ls *.css *.html
```

### Multiple Options from Linter

Use context to choose:
- **Surface**: Page backgrounds, modals, popovers, panels
- **Container**: Cards, tiles, list items, nested elements

**For comprehensive decision guidance**, see [hooks-decision-guide.md](hooks-decision-guide.md), which includes:
- Context-first inspection methodology
- Surface vs container detailed decision trees
- Background-foreground pairing rules
- HTML context examples

### Component Styling Looks Different

Check:
1. Did you preserve original SLDS classes in HTML?
2. Is the fallback value correct?
3. Are the hooks applied to the correct properties?

### Hook Doesn't Exist

If no SLDS hook exists for a value:
1. Leave the value unchanged
2. Do not invent hook names
3. Document as a known limitation

---

## Quick Reference: Fix Commands

```bash
# Run linter with auto-fix
npx @salesforce-ux/slds-linter@latest lint --fix .

# Run linter (check only, no fix)
npx @salesforce-ux/slds-linter@latest lint .

# Check specific file
npx @salesforce-ux/slds-linter@latest lint ./path/to/component.css
```

---

## Quick Reference: MCP Tools

```
# Find styling hooks
explore_slds_styling({ search: 'surface' })
explore_slds_styling({ prefix: '--slds-g-color-' })

# Get styling guidance
guide_slds_styling({ topic: 'colors' })
guide_slds_styling({ topic: 'spacing' })
```
