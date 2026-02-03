---
description: Migrate components from SLDS 1 to SLDS 2 using the linter and fix patterns
---

Follow the skill at `skills/slds/uplift/SKILL.md` to migrate components to SLDS 2.

1. Run `npx @salesforce-ux/slds-linter@latest lint --fix .` on the target files
2. Review remaining violations
3. Apply fixes using the rule guides in `skills/slds/uplift/rules/`
4. Validate with linter
