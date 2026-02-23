# Implementation Readiness - Quick Reference

## One-Line Summary
Audit design plans → Generate dependency graphs, asset inventories, complexity scores, and build orders.

## When to Use
- After creating a design plan (or skill will help you create one)
- Before starting implementation
- To understand component dependencies
- To estimate implementation complexity
- To identify required assets (icons, images, fonts)

## Trigger Phrases
- "audit my design"
- "what do I need to build"
- "implementation plan"
- "build order"
- "component dependencies"

## Outputs

| File | Description |
|------|-------------|
| `.planning/IMPLEMENTATION-AUDIT.md` | Complete implementation guide with components, dependencies, patterns, assets, phases |
| `.planning/dependency-graph.mmd` | Visual Mermaid diagram showing component dependencies and build order |
| `.planning/asset-inventory.json` | Structured JSON of icons, images, fonts needed (icons mapped to SLDS) |

## Quick Workflow

### If you have a design plan:
```
Run implementation-readiness
↓
It reads .planning/DESIGN-PLAN.md
↓
Generates audit + graph + asset inventory
↓
Start building using the audit
```

### If you DON'T have a design plan:
```
Run implementation-readiness
↓
Choose: "Create plan first" 
↓
Design-planning runs automatically
↓
Returns to implementation-readiness
↓
Generates audit + graph + asset inventory
```

### If you have informal component list:
```
Run implementation-readiness
↓
Choose: "Manual input"
↓
Answer questions about components
↓
Generates audit with noted gaps
```

## What You Get

### Component Analysis
- Dependency levels (0 = foundation, 4+ = pages)
- Complexity scores (Simple/Medium/High/Very High)
- Build order by dependency

### Pattern Detection
Automatically detects:
- Form validation patterns
- Modal/dialog focus management
- Data table sorting/filtering
- Real-time data patterns
- Navigation patterns

### Asset Inventory
- Icons (mapped to SLDS utility:* icons)
- Images (with dimensions and purpose)
- Fonts (with weights and loading strategy)

### Build Phases
1. Foundation (tokens, utilities)
2. Atomic (buttons, icons, labels)
3. Molecule (inputs, cards, alerts)
4. Organism (modals, forms, tables)
5. Layouts (pages)
6. Polish (states, animations)

## Complexity Scoring

| Score | Level | Examples |
|-------|-------|----------|
| 1-3 | Simple | Button, Badge, Icon, Label |
| 4-7 | Medium | Input, Card, Alert, Select |
| 8-12 | High | Modal, Form, DataTable |
| 13+ | Very High | Page Layouts, Wizards |

**Scoring factors:**
- State management: +2
- Async operations: +2
- Forms/validation: +3
- Focus management: +2
- Animations: +1
- Accessibility complexity: +2
- Responsive behavior: +1
- 3+ dependencies: +2

## Integration with Other Skills

```
design → design-planning → implementation-readiness → slds-authoring
         ↓                  ↑
         brand-extraction ──┘
```

## Example Usage

### Scenario 1: Full workflow
```
User: "Here's my Figma design [attaches]. Get it ready for implementation."

Agent:
1. Runs design-planning (creates DESIGN-PLAN.md)
2. Runs implementation-readiness (creates audit + graph + inventory)
3. User reviews audit and starts building Phase 1
```

### Scenario 2: Existing plan
```
User: "I have a design plan. Audit it for implementation."

Agent:
1. Reads .planning/DESIGN-PLAN.md
2. Generates implementation audit
3. User has complete build roadmap
```

### Scenario 3: No plan
```
User: "Audit my contact management app."

Agent:
1. Checks for plan (not found)
2. Offers: Create plan / Manual input / Exit
3. User chooses "Create plan"
4. Invokes design-planning
5. Generates audit after plan created
```

## Tips

✅ **DO:**
- Run after design-planning for best results
- Review the dependency graph visually (open .mmd in VS Code)
- Use complexity scores for sprint planning
- Gather assets before starting Phase 1
- Follow the build order (respects dependencies)

❌ **DON'T:**
- Skip this if building >5 components (you'll save time)
- Ignore high-complexity component warnings
- Start building before gathering assets
- Skip foundation phase (tokens, utilities)

## Common Questions

**Q: Do I need a design plan first?**
A: No - the skill offers to create one if missing, or you can provide info manually.

**Q: Can I update the audit after adding components?**
A: Yes - just run the skill again after updating your design plan.

**Q: What if I'm not using SLDS?**
A: The dependency analysis, complexity scoring, and build order still work. Asset mapping will be generic instead of SLDS-specific.

**Q: How accurate is the complexity scoring?**
A: It's a guideline for estimation. Adjust based on your team's experience.

**Q: Can I use this for existing projects?**
A: Yes - create a design plan documenting current state, then audit for refactoring priorities.

## Key Benefits

1. **Visual clarity** - Dependency graph shows exactly what depends on what
2. **No surprises** - Asset inventory prevents mid-implementation blockers
3. **Better estimates** - Complexity scores help with sprint planning
4. **Pattern recognition** - Detects common requirements you might miss
5. **Risk awareness** - Flags complex components early
6. **Build order** - Never build components before their dependencies

## Getting Started

1. Ensure you have a design plan (or let the skill create one)
2. Run: "Audit my design for implementation readiness"
3. Review the three output files
4. Gather required assets
5. Start building Phase 1 (Foundation)
6. Follow build order through Phase 6 (Polish)

---

**Need more detail?** See `SKILL.md` for complete workflow and `examples.md` for detailed scenarios.
