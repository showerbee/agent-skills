# SLDS Tool Playbook

Standard workflows for completing SLDS tasks, with MCP tool integration and fallback strategies.

---

## Standard Workflow (Universal)

### Phase 1: Understand Requirements

```
INPUTS TO GATHER:
├─ Framework: LWC, React, Vue, Angular, plain HTML?
├─ User Task: What is the user trying to accomplish?
├─ Data Shape: What data will be displayed/collected?
├─ States: Loading, empty, error, success needed?
├─ Constraints:
│   ├─ Responsive requirements?
│   ├─ Accessibility needs?
│   ├─ Theming requirements?
│   └─ Performance constraints?
└─ Context: New component or modifying existing?
```

### Phase 2: Search for Existing Solutions

```
SEARCH ORDER:
1. Lightning Base Components (if LWC)
   └─ Check: developer.salesforce.com/docs/component-library

2. SLDS Blueprints
   └─ Check: lightningdesignsystem.com/components

3. Existing patterns in codebase
   └─ Search for similar implementations

4. Styling hooks/utilities for customization
   └─ Check corpus or MCP tools
```

### Phase 3: Select Components/Patterns

```
SELECTION HIERARCHY:
1. Use LBC if:
   ├─ Building in LWC
   └─ A matching component exists

2. Use Blueprint if:
   ├─ No LBC exists, OR
   └─ Non-LWC framework

3. Use Custom with Hooks if:
   ├─ Need customization beyond LBC/Blueprint, AND
   └─ Hooks exist for needed properties

4. Use Custom CSS only if:
   └─ No hook/utility exists for the property
```

### Phase 4: Implement

```
IMPLEMENTATION ORDER:
1. Structure (HTML)
   ├─ Use LBC markup OR
   └─ Use Blueprint HTML structure

2. Styling
   ├─ Apply styling hooks for colors/spacing/typography
   ├─ Apply utility classes for layout
   └─ Add custom CSS only when necessary

3. Behavior (JS)
   ├─ Event handlers
   ├─ State management
   └─ Data binding

4. Accessibility
   ├─ Labels and ARIA
   ├─ Keyboard navigation
   └─ Focus management
```

### Phase 5: Validate

```
VALIDATION CHECKLIST:
├─ Run SLDS Linter
├─ Check all states work
├─ Test keyboard navigation
├─ Verify responsive behavior
└─ Review against skill checklists
```

---

## MCP-Enhanced Workflow

When MCP tools are available, use this enhanced workflow:

### Step 1: Search for Artifacts

```
Tool: search_artifacts

Purpose: Find relevant blueprints, components, tokens

Example calls:
- search_artifacts({ query: "modal", filters: { type: ["blueprint"] } })
- search_artifacts({ query: "surface color", filters: { type: ["token"] } })
- search_artifacts({ query: "grid layout", filters: { type: ["utility"] } })

Output: List of matching artifacts with IDs, names, summaries
```

### Step 2: Get Detailed Information

```
Tool: get_artifact

Purpose: Retrieve specific sections of an artifact

Example calls:
- get_artifact({ id: "buttons", sections: ["usage", "a11y", "examples"] })
- get_artifact({ id: "color-surface-1", sections: ["usage", "theming"] })

Output: Detailed information for requested sections
```

### Step 3: Implement Code

Generate code using retrieved information:
- Use exact class names from blueprints
- Use exact hook names from token docs
- Follow usage patterns from examples

### Step 4: Validate Output

```
Tool: validate_slds_output

Purpose: Lint generated code for SLDS compliance

Example calls:
- validate_slds_output({
    output_type: "html",
    content: "<button class='slds-button'>...",
    checks: ["classnames", "a11y"]
  })
- validate_slds_output({
    output_type: "css",
    content: ".my-class { ... }",
    checks: ["tokens", "classnames"]
  })

Output: List of issues with severity, message, and fix suggestions
```

### Step 5: Iterate

If validation fails:
1. Review issues from validate_slds_output
2. Search for correct patterns if needed
3. Apply fixes
4. Re-validate until no errors

---

## Fallback Workflow (No MCP)

When MCP tools are unavailable, use local resources:

### Finding Blueprints

```
SOURCE: _corpus/guidance/blueprints/index.md
        _corpus/metadata/blueprints/*.yaml

PROCESS:
1. Read blueprints index for overview
2. Find matching category (Actions, Input, Layout, etc.)
3. Read specific blueprint YAML for details
4. Use HTML structure and classes from blueprint
```

### Finding Styling Hooks

```
SOURCE: _corpus/guidance/styling-hooks/index.md
        _corpus/guidance/styling-hooks/color/
        _corpus/metadata/styling-hooks/hooks-index.json

PROCESS:
1. Identify property to style (background, color, padding)
2. Read relevant guidance file (color/, spacing/, etc.)
3. Find semantic hook that matches context
4. Apply with fallback value
```

### Finding Utility Classes

```
SOURCE: _corpus/guidance/utilities/*.md
        _corpus/metadata/utilities/utilities-index.json

PROCESS:
1. Identify layout/spacing need
2. Read relevant utility guide (grid.md, margin.md, etc.)
3. Find class that matches requirement
4. Apply to HTML element
```

### Validating Without MCP

```
PROCESS:
1. Run SLDS Linter CLI:
   npx @salesforce-ux/slds-linter@latest lint ./path

2. Review output for violations

3. For each violation:
   ├─ class-override → Use component-prefixed class
   ├─ lwc-token-to-slds-hook → Replace with --slds-g-*
   └─ no-hardcoded-values → Use styling hook

4. Re-run linter until clean
```

---

## Task-Specific Workflows

### Build New Component

```
1. Gather requirements (Phase 1)
2. Search for LBC or Blueprint
3. If LBC exists (LWC):
   └─ Use LBC, customize with styling hooks
4. If Blueprint exists:
   └─ Use Blueprint HTML/CSS structure
5. If neither:
   ├─ Build with SLDS utility classes
   └─ Style with hooks
6. Implement accessibility
7. Handle all states
8. Validate with linter
```

### Migrate SLDS 1 to 2

```
1. Run linter with --fix:
   npx @salesforce-ux/slds-linter@latest lint --fix .

2. Review remaining violations

3. For each violation type:
   ├─ class-override:
   │   ├─ Create component-prefixed class
   │   └─ Add to HTML alongside SLDS class
   │
   ├─ lwc-token-to-slds-hook:
   │   ├─ Accept linter suggestion
   │   └─ Add original token as fallback
   │
   └─ no-hardcoded-values:
       ├─ Find appropriate hook
       └─ Keep original as fallback

4. Re-run linter to verify

5. Test component functionality
```

### Theme Customization

```
1. Identify elements to customize

2. For each element:
   ├─ Find semantic hook (not palette color)
   ├─ Create custom property referencing hook:
   │   --my-app-primary: var(--slds-g-color-accent-1);
   └─ Apply to component

3. For brand colors:
   ├─ Use styling hooks as values
   └─ Override at component level, not globally

4. Validate contrast ratios:
   ├─ Text: 4.5:1 minimum
   └─ UI elements: 3:1 minimum
```

### Code Review

```
1. Run SLDS linter on changed files

2. Check for:
   ├─ Hardcoded color/spacing/typography values
   ├─ Direct .slds-* class overrides
   ├─ Deprecated --lwc-* tokens
   ├─ Missing accessibility attributes
   └─ Missing state handling

3. For each issue:
   ├─ Cite the rule violated
   ├─ Provide corrected code
   └─ Reference documentation

4. Verify fixes don't break functionality
```

---

## Quick Reference Commands

### SLDS Linter

```bash
# Run with auto-fix
npx @salesforce-ux/slds-linter@latest lint --fix ./path

# Run without fix (report only)
npx @salesforce-ux/slds-linter@latest lint ./path

# Run on specific file
npx @salesforce-ux/slds-linter@latest lint ./path/component.css
```

### Common MCP Tool Calls

```javascript
// Find blueprints
search_artifacts({ query: "modal", filters: { type: ["blueprint"] } })

// Find tokens
search_artifacts({ query: "background color", filters: { type: ["token"] } })

// Get blueprint details
get_artifact({ id: "modals", sections: ["usage", "a11y", "examples"] })

// Validate HTML
validate_slds_output({
  output_type: "html",
  content: "...",
  checks: ["classnames", "a11y"]
})

// Validate CSS
validate_slds_output({
  output_type: "css",
  content: "...",
  checks: ["tokens", "classnames"]
})
```

---

## Troubleshooting

### "Hook not found"

1. Verify exact hook name (check spelling, hyphens)
2. Use numbered spacing/font-weight (not named)
3. Check if hook exists in corpus
4. Use fallback value

### "Class not recognized"

1. Verify class name against SLDS docs
2. Check for typos in `slds-` prefix
3. Ensure using current SLDS version syntax

### "Linter still reports errors after fix"

1. Verify fix was saved
2. Check that new class is in HTML (for class-override)
3. Ensure fallback uses original value
4. Re-run linter from correct directory
