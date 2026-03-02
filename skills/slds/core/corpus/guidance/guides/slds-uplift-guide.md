---
id: slds.guidance.uplift
title: SLDS2 Migration Workflow
description: Step-by-step workflow for migrating components from SLDS 1 to SLDS 2
summary: "Migration workflow covering linter execution, processing results, reviewing violations, and applying fixes using the uplift rule guides."

artifact_type: guide
domain: uplift
topic: uplift

content_format: structured
complexity: intermediate
audience: [implementer]

tasks: [implement]

refs:
  - slds.guidance.development

tags: [uplift, migration, linter, slds2]
keywords: [SLDS migration, linter, uplift, SLDS2, deprecated tokens]
---

# SLDS2 Migration Workflow

## Step 1: Execute the SLDS Linter

Run the linter to identify violations:

```bash
npx @salesforce-ux/slds-linter@latest lint --fix .
```

**Important rules:**
1. Execute the linter before any manual analysis
2. Do not proceed with fixes before getting linter output
3. Wait for complete results before moving to the next step

---

## Step 2: Process Linter Results

Review the linter output for:
- Auto-fixed changes (already applied)
- Remaining violations (require manual fixes)
- Required manual fixes (listed by rule)

---

## Step 3: Apply Manual Fixes

For each remaining violation, consult the appropriate fix guide:

- **slds.guidance.uplift.hardcoded-values** — Replacing hard-coded colors, spacing, typography with styling hooks
- **slds.guidance.uplift.class-overrides** — Fixing SLDS class override violations
- **slds.guidance.uplift.lwc-tokens** — Migrating deprecated `--lwc-*` tokens to `--slds-g-*` hooks

Fix all violations using the guidance provided. Do not invent replacements — only use documented hooks and patterns.

---

## Step 4: Verify

- Re-run the linter to confirm all violations are resolved
- Verify all changes are properly implemented
- Check that no regressions were introduced

---

## Expected Deliverables

1. Linter execution results
2. Auto-fixed component files
3. Manual fix recommendations applied
4. Final compliance verification
