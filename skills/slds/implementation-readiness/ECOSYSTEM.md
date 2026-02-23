# SLDS Skills Ecosystem

This diagram shows how the implementation-readiness skill fits into the complete SLDS skills workflow.

## Complete Workflow

```mermaid
graph TD
    Start[User has design need]
    
    %% Design Creation Path
    Start -->|"I need a design"| DesignSkill[design skill]
    DesignSkill --> DesignOutput[Design specification]
    
    %% Design Analysis Path  
    Start -->|"I have designs"| DesignPlanningSkill[design-planning skill]
    DesignOutput --> DesignPlanningSkill
    
    %% Brand Extraction
    DesignPlanningSkill -->|"No brand tokens?"| BrandExtraction[brand-extraction skill]
    BrandExtraction --> BrandTokens[.planning/brand/tokens.json]
    BrandTokens --> DesignPlanningSkill
    
    %% Design Plan Output
    DesignPlanningSkill --> DesignPlan[.planning/DESIGN-PLAN.md]
    
    %% Implementation Readiness - NEW SKILL
    DesignPlan --> ImplReadiness[implementation-readiness skill]
    
    %% Soft Dependency Handling
    Start -->|"Audit implementation"| ImplReadiness
    ImplReadiness -->|"No plan found"| Question{Offer options}
    Question -->|"1. Create plan"| DesignPlanningSkill
    Question -->|"2. Manual input"| ManualQuestions[Structured questions]
    ManualQuestions --> ImplReadiness
    Question -->|"3. Exit"| HelpfulMessage[Display instructions]
    
    %% Implementation Readiness Outputs
    ImplReadiness --> Audit[.planning/IMPLEMENTATION-AUDIT.md]
    ImplReadiness --> Graph[.planning/dependency-graph.mmd]
    ImplReadiness --> Assets[.planning/asset-inventory.json]
    
    %% Build Process
    Audit --> Phase1[Phase 1: Foundation]
    Graph --> Phase1
    Assets --> Phase1
    
    Phase1 --> Phase2[Phase 2: Atomic Components]
    Phase2 --> Phase3[Phase 3: Molecule Components]
    Phase3 --> Phase4[Phase 4: Organism Components]
    Phase4 --> Phase5[Phase 5: Layouts]
    Phase5 --> Phase6[Phase 6: Polish]
    
    %% Implementation with slds-authoring
    Phase2 --> AuthoringSkill[slds-authoring skill]
    Phase3 --> AuthoringSkill
    Phase4 --> AuthoringSkill
    Phase5 --> AuthoringSkill
    
    AuthoringSkill --> Components[Built components]
    
    %% Migration path
    Components -->|"Need SLDS 2"| UpliftSkill[slds-uplift skill]
    UpliftSkill --> ModernComponents[SLDS 2 components]
    
    %% Styling
    style ImplReadiness fill:#ffd700,stroke:#333,stroke-width:4px
    style DesignPlanningSkill fill:#87ceeb,stroke:#333,stroke-width:2px
    style BrandExtraction fill:#98fb98,stroke:#333,stroke-width:2px
    style AuthoringSkill fill:#ffb6c1,stroke:#333,stroke-width:2px
    style UpliftSkill fill:#dda0dd,stroke:#333,stroke-width:2px
    style DesignSkill fill:#f0e68c,stroke:#333,stroke-width:2px
    
    style Audit fill:#ffe4b5,stroke:#333
    style Graph fill:#ffe4b5,stroke:#333
    style Assets fill:#ffe4b5,stroke:#333
```

## Skill Responsibilities

### 🎨 design
**Purpose:** Create visual designs with craft and taste
**Outputs:** Design specifications
**When:** Need to design new interfaces

### 📋 design-planning
**Purpose:** Analyze designs and create implementation specs
**Inputs:** Screenshots, Figma, URLs, text
**Outputs:** `.planning/DESIGN-PLAN.md`, optional brand tokens
**When:** Have designs, need implementation plan

### 🏷️ brand-extraction
**Purpose:** Extract brand tokens from various sources
**Inputs:** Images, URLs, CSS, Figma, manual input
**Outputs:** `.planning/brand/tokens.json`, optional CSS
**When:** Need brand tokens, invoked by design-planning if missing

### ⚡ implementation-readiness (NEW)
**Purpose:** Audit designs for implementation needs
**Inputs:** `.planning/DESIGN-PLAN.md` (or creates it, or gathers manually)
**Outputs:** 
- `.planning/IMPLEMENTATION-AUDIT.md`
- `.planning/dependency-graph.mmd`
- `.planning/asset-inventory.json`
**When:** Ready to understand build scope and order

### 🔨 slds-authoring
**Purpose:** Build SLDS-compliant components
**Inputs:** Component specs from audit
**Outputs:** LWC or web components
**When:** Building new components

### ⬆️ slds-uplift
**Purpose:** Migrate from SLDS 1 to SLDS 2
**Inputs:** Existing SLDS 1 components
**Outputs:** SLDS 2 components with styling hooks
**When:** Migrating legacy code

## Key Innovation: Soft Dependencies

```mermaid
graph TD
    User[User runs implementation-readiness]
    Check{DESIGN-PLAN.md exists?}
    
    User --> Check
    
    Check -->|Yes| Parse[Parse plan]
    Parse --> Analyze[Analyze dependencies]
    Analyze --> Generate[Generate audit]
    
    Check -->|No| Options{Offer 3 options}
    
    Options -->|1| CreatePlan[Invoke design-planning]
    CreatePlan --> Return[Return to implementation-readiness]
    Return --> Parse
    
    Options -->|2| Manual[Ask questions]
    Manual --> BuildMinimal[Build minimal inventory]
    BuildMinimal --> Analyze
    
    Options -->|3| Exit[Show helpful message]
    Exit --> End[Graceful exit]
    
    Generate --> Outputs[3 output files]
    
    style Options fill:#ffd700,stroke:#333,stroke-width:4px
    style Check fill:#87ceeb,stroke:#333,stroke-width:2px
    style CreatePlan fill:#98fb98,stroke:#333,stroke-width:2px
    style Manual fill:#ffb6c1,stroke:#333,stroke-width:2px
    style Exit fill:#dda0dd,stroke:#333,stroke-width:2px
```

## File Flow

```
User provides designs/mockups
         ↓
.planning/DESIGN-PLAN.md (from design-planning)
         ↓
.planning/IMPLEMENTATION-AUDIT.md (from implementation-readiness)
.planning/dependency-graph.mmd
.planning/asset-inventory.json
         ↓
Component files (from slds-authoring)
         ↓
Modernized components (from slds-uplift, if needed)
```

## Integration Points

### Upstream (What feeds implementation-readiness)
- `design-planning` → Provides DESIGN-PLAN.md
- `design` → Can provide design specifications
- User input → Manual component list via questions

### Downstream (What implementation-readiness feeds)
- `slds-authoring` → Uses audit for build order
- `slds-uplift` → Uses audit for migration priorities
- Project management tools → Uses audit for story generation
- Developers → Uses audit for estimation and planning

### Parallel (Works alongside)
- `brand-extraction` → Asset inventory references brand tokens

## Decision Tree: Which Skill to Use?

```
Need to...
├─ Create a new design?
│   └─ Use: design
│
├─ Analyze existing designs?
│   └─ Use: design-planning
│
├─ Extract brand tokens?
│   └─ Use: brand-extraction
│       (or let design-planning invoke it)
│
├─ Understand what to build?
│   └─ Use: implementation-readiness ⭐
│
├─ Build components?
│   └─ Use: slds-authoring
│
└─ Migrate to SLDS 2?
    └─ Use: slds-uplift
```

## Typical User Journeys

### Journey 1: From Figma to Code
```
1. User provides Figma link
2. design-planning analyzes Figma
3. design-planning creates DESIGN-PLAN.md
4. implementation-readiness audits plan
5. implementation-readiness creates audit + graph + assets
6. User starts building with slds-authoring
```

### Journey 2: From Idea to Code
```
1. User describes app concept
2. design creates visual specification
3. design-planning documents components
4. implementation-readiness audits implementation
5. User starts building with slds-authoring
```

### Journey 3: Audit Existing Plan
```
1. User already has DESIGN-PLAN.md
2. implementation-readiness audits it
3. User gets build order and asset list
4. User starts building with slds-authoring
```

### Journey 4: No Formal Plan
```
1. User wants to audit informal component list
2. implementation-readiness detects no plan
3. User chooses "Manual input"
4. implementation-readiness gathers via questions
5. Generates audit with noted gaps
6. User can optionally create formal plan later
```

## Output Artifacts

```
.planning/
├── DESIGN-PLAN.md              ← design-planning
├── IMPLEMENTATION-AUDIT.md     ← implementation-readiness ⭐
├── dependency-graph.mmd        ← implementation-readiness ⭐
├── asset-inventory.json        ← implementation-readiness ⭐
└── brand/
    ├── tokens.json             ← brand-extraction
    └── brand-sheet.html        ← brand-extraction (optional)
```

## Summary

**implementation-readiness** is the bridge between design planning and implementation. It:

✅ Converts design plans into actionable build orders
✅ Identifies all dependencies so you build in correct order
✅ Inventories assets so nothing blocks implementation
✅ Detects patterns requiring specialized handling
✅ Scores complexity for better estimation
✅ Works with or without formal design plans (soft dependency)
✅ Offers to create missing prerequisites
✅ Never blocks the user with hard errors

**Result:** You know exactly what to build, in what order, with what assets, before writing any code.
