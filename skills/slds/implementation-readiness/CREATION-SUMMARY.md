# Implementation Readiness Skill - Creation Summary

## Overview

Created a new `implementation-readiness` skill that audits design plans for implementation needs with **soft dependency** handling.

## Files Created

### 1. Main Skill File
**Location:** `skills/slds/implementation-readiness/SKILL.md`

**Features:**
- Soft dependency on `.planning/DESIGN-PLAN.md`
- Three-option handling when plan doesn't exist:
  1. Create design plan first (invokes design-planning)
  2. Manual input via questions
  3. Exit gracefully with helpful instructions
- Component dependency analysis
- Pattern detection (forms, modals, data tables, etc.)
- Asset inventory (icons, images, fonts)
- Complexity scoring
- Build order generation

**Outputs:**
- `.planning/IMPLEMENTATION-AUDIT.md`
- `.planning/dependency-graph.mmd` (Mermaid diagram)
- `.planning/asset-inventory.json`

### 2. Implementation Audit Template
**Location:** `skills/slds/implementation-readiness/templates/implementation-audit.md`

Comprehensive template with:
- Executive summary
- Component inventory by level (0-4+)
- Detailed complexity breakdown
- Pattern detection with requirements
- Asset inventory (icons mapped to SLDS)
- 6-phase build order
- Risk assessment
- Dependency graph visualization

### 3. Examples
**Location:** `skills/slds/implementation-readiness/examples.md`

Five complete workflow examples:
1. **With existing design plan** - Standard flow
2. **No plan - Create first** - Soft dependency invoke
3. **No plan - Manual input** - Question-based fallback
4. **Existing plan - Update audit** - Incremental updates
5. **Exit gracefully** - User wants manual control

## Workflow Logic

### Soft Dependency Flow

```
implementation-readiness starts
├─ Check for .planning/DESIGN-PLAN.md
│   ├─ Found? → Parse and proceed
│   └─ Not found? → AskQuestion with 3 options:
│       ├─ 1. Create plan first
│       │   └─ Invoke design-planning skill
│       │       └─ Return to implementation-readiness
│       ├─ 2. Manual input
│       │   └─ Gather via questions
│       │       └─ Build minimal inventory
│       └─ 3. Exit
│           └─ Show helpful message
│               └─ Exit (no error)
```

### Key Design Decisions

1. **Soft Dependency** - Offers to fix missing prerequisites instead of hard failing
2. **Graceful Exit** - Provides helpful instructions when user wants manual control
3. **Fallback Path** - Manual questions if user has info in different format
4. **Asset Mapping** - Icons mapped to SLDS utility/standard icons
5. **Pattern Detection** - Recognizes common patterns requiring special handling
6. **Complexity Scoring** - Transparent scoring system for estimation

## Integration Points

### Upstream (Consumes)
- `design-planning` skill → DESIGN-PLAN.md
- Can invoke `design-planning` if plan missing

### Downstream (Feeds)
- `slds-authoring` → Uses audit for build order
- `uplift` → Uses audit for migration priorities
- BMAD workflows → Can consume audit for story generation

### Parallel
- `brand-extraction` → Asset inventory references brand tokens

## Example Output

```
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
| IMPLEMENTATION AUDIT CREATED ✓
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

**Contact Management Application**

| Metric | Value |
|--------|-------|
| Components | 14 |
| Dependencies | 23 |
| Patterns | 3 (Forms, Modals, Data Tables) |
| Complexity | Medium |
| Build Phases | 6 |

| Artifact | Location |
|----------|----------|
| Implementation Audit | .planning/IMPLEMENTATION-AUDIT.md |
| Dependency Graph | .planning/dependency-graph.mmd |
| Asset Inventory | .planning/asset-inventory.json |

───────────────────────────────────────────────────────────────

## Next Steps

1. Review audit
2. Gather assets (8 icons, 2 images, 1 font)
3. Start Phase 1: Design tokens
4. Build Phase 2: Atomic components

───────────────────────────────────────────────────────────────
```

## Dependency Graph Example

```mermaid
graph TD
    Button[Button - Level 0]
    Icon[Icon - Level 0]
    Label[Label - Level 0]
    
    Input[Input - Level 1] --> Label
    Card[Card - Level 2] --> Button
    
    Modal[Modal - Level 3] --> Button
    Modal --> Backdrop
    Modal --> FocusTrap
    
    Form[Form - Level 3] --> Input
    Form --> Button
    Form --> Validation
    
    style Button fill:#e1f5e1
    style Icon fill:#e1f5e1
    style Label fill:#e1f5e1
    style Input fill:#fff4e1
    style Card fill:#fff4e1
    style Modal fill:#ffe1e1
    style Form fill:#ffe1e1
```

## README Updates

Updated `README.md` to include:
- New skill in Available Skills table
- New section in Skill Details with full description
- Updated repository structure
- Proper ordering (design → design-planning → implementation-readiness → authoring)

## Next Steps for Users

1. **Review the skill**: Check `skills/slds/implementation-readiness/SKILL.md`
2. **Try it out**: 
   - With design plan: Run after design-planning
   - Without plan: Let it invoke design-planning or use manual input
3. **Use outputs**:
   - Open `.planning/IMPLEMENTATION-AUDIT.md` for comprehensive guide
   - View `.planning/dependency-graph.mmd` in VS Code for visual dependencies
   - Reference `.planning/asset-inventory.json` for asset gathering

## Testing Scenarios

1. **Happy path**: design-planning → implementation-readiness → slds-authoring
2. **Missing plan**: implementation-readiness → offers to create plan
3. **Manual entry**: implementation-readiness → manual questions → generates audit
4. **Exit path**: implementation-readiness → user exits → helpful instructions
5. **Update path**: Re-run after adding components to design plan

## Key Innovations

1. **Soft dependency handling** - Never blocks the user, always offers options
2. **Asset-to-SLDS mapping** - Icons mapped to SLDS utility/standard icons automatically
3. **Pattern detection** - Recognizes forms, modals, tables, real-time data patterns
4. **Complexity transparency** - Clear scoring methodology with point breakdown
5. **Visual dependency graph** - Mermaid diagram showing build order at a glance
6. **Risk assessment** - Flags high-complexity components for extra attention

## Skill Metadata

```yaml
name: implementation-readiness
description: Audit design plans for implementation needs. Generates component dependency graphs, asset inventories (icons, images, fonts), pattern detection, complexity scoring, and build order. Use when you have a design plan and need to understand what to build, in what order, and what dependencies exist. Triggers include "audit my design", "what do I need to build", "implementation plan", "build order", "component dependencies".
```
