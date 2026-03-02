# SLDS Agent Skills + MCP Knowledge System — Implementation Spec

**Goal:** Standardize and scale SLDS guidance (6,000+ artifacts) by keeping the corpus as JSON/MD served via a small set of MCP tools, and adding a **Skills layer** that encodes repeatable workflows (“recipes”) for consistent outcomes.

---

## 0) Definitions

- **Artifact**: Any SLDS unit of knowledge (icon, CSS class, component, token, theming CSS variable, blueprint, pattern, etc.).
- **Blueprint**: High-level UI pattern/spec (e.g., “Record Page Header”, “Empty State”, etc.). ~85 today.
- **Corpus Store**: The source-of-truth JSON/MD repository (existing) containing workflows, overviews, guidance for artifacts.
- **MCP Tools**: Tools exposing corpus store operations (search, get, list, validate).
- **Skill**: A packaged set of guidance + lightweight reference docs that instructs agents how to use tools and apply SLDS rules consistently.

---

## 1) Architecture Overview

### 1.1 Principles
1. **Corpus stays canonical outside skills** (single update pipeline, no duplication).
2. **Skills are orchestration + rules**, not the full knowledge base.
3. **Progressive disclosure**: load small skill metadata by default; fetch specific references via tools as needed.
4. **Few, powerful tools**: minimize tool sprawl; schemas stay stable and composable.

### 1.2 Target System Components
- **MCP server**: exposes 4–7 high-leverage tools.
- **Skills repo**:
  - `slds-core` skill: decision trees + standard tool usage + shared rules.
  - 2–4 workflow skills (optional): implement UI, theming, migration, review/lint.
- **(Optional) Local scripts**: deterministic search/ranking helpers; output is fed back, not the whole file contents.

---

## 2) MCP Tooling Specification

> Keep tool count low. Prefer “search + get + validate” over “explore_* for every type”.

### 2.1 Data Model (minimum)
Each artifact MUST have:
- `id` (stable)
- `type` (enum: blueprint | component | token | css_class | icon | guideline | category | example | …)
- `name`
- `summary` (<= 280 chars)
- `tags` (list)
- `relationships` (optional):
  - `belongs_to_blueprints` [ids]
  - `uses_tokens` [ids]
  - `related_components` [ids]
  - `related_css_classes` [strings]
- `content_sections` (optional map): keys like `overview`, `usage`, `do_dont`, `a11y`, `theming`, `examples`, `api`, `migration`, `references`

### 2.2 Required MCP Tools

#### Tool A — `search_artifacts`
**Purpose:** Primary entry point; returns small results.
**Input:**
- `query: string`
- `filters?: { type?: string[], tags?: string[], blueprint?: string, component?: string }`
- `limit?: number` default 10
**Output:**
- `results: Array<{ id, type, name, summary, score?, tags? }>`
- `suggested_filters?: object`
- `warnings?: string[]`

#### Tool B — `get_artifact`
**Purpose:** Retrieve only what is needed.
**Input:**
- `id: string`
- `sections?: string[]` (e.g. ["overview","usage","do_dont","a11y","theming","examples"])
- `format?: "md"|"json"` default "md"
**Output:**
- `artifact: { id, type, name, sections: Record<string,string|object>, relationships? }`
- `citations?: { source_path: string, anchors?: string[] }[]` (optional)

#### Tool C — `list_blueprints`
**Purpose:** Enumerate available blueprints (lightweight).
**Input:**
- `category?: string`
- `limit?: number`
**Output:**
- `blueprints: Array<{ id, name, summary, tags? }>`  

#### Tool D — `get_blueprint`
**Purpose:** Convenience wrapper for blueprints (optional if `get_artifact` covers it).
**Input:**
- `name_or_id: string`
- `sections?: string[]`
**Output:**
- `blueprint: { id, name, sections, relationships }`

#### Tool E — `validate_slds_output`
**Purpose:** Lint/check agent outputs against SLDS rules.
**Input:**
- `output_type: "html"|"jsx"|"css"|"md"|"json"`
- `content: string`
- `checks?: string[]` (e.g. ["classnames","tokens","a11y","blueprint_alignment"])
**Output:**
- `issues: Array<{ severity:"error"|"warn"|"info", message, location?: {line?,col?}, rule_id?, fix_suggestion? }>`
- `score?: number` (0–100)
- `autofixes?: Array<{ description, patch }>` (optional)

### 2.3 Optional Tools (only if needed)
- `resolve_token(name_or_alias)` → returns canonical token and usage
- `list_components()` / `get_component(name)` (if components are too frequent to route through search)
- `rank_blueprints(requirements)` (if blueprint selection needs special logic)

### 2.4 Tool Design Constraints
- Outputs should be compact by default.
- `get_*` tools must support **section-select** to avoid context bloat.
- Stable schemas: changes require versioning (e.g., `validate_slds_output_v2`).

---

## 3) Skills Specification

### 3.1 Skill Set

#### Skill 1 — `slds-core`
**Mission:** Shared SLDS “operating system”.
**Contains:**
- Decision trees:
  - requirement → blueprint shortlist
  - blueprint → components + classes + tokens
- Standard tool playbook:
  - search → narrow → get sections → implement → validate
- Global rules:
  - don’t invent classnames/tokens
  - theming variable precedence
  - accessibility baseline checks
- Output standards (what “good” looks like)

#### Skill 2 — `slds-implement-ui` (optional)
**Mission:** Turn product requirements into implementation output.
**Focus:**
- UI construction steps
- Common patterns and pitfalls
- Produces JSX/HTML/CSS guidance aligned to SLDS

#### Skill 3 — `slds-theme` (optional)
**Mission:** Apply theming via tokens + CSS variables.
**Focus:**
- token selection
- theming variables mapping
- multi-brand/tenant theming guidance

#### Skill 4 — `slds-migrate` (optional)
**Mission:** Migrate from old patterns to new.
**Focus:**
- deprecations
- replacements
- diff-style recommendations

#### Skill 5 — `slds-code-review` (optional)
**Mission:** Review outputs for SLDS correctness and accessibility.
**Focus:**
- validation workflow
- consistent review checklists
- suggests fixes

### 3.2 Skill Folder Structure (recommended)
```
skills/
  slds-core/
    SKILL.md
    reference/
      decision-trees.md
      naming-conventions.md
      a11y-baseline.md
      theming-overview.md
  slds-implement-ui/
    SKILL.md
    reference/
      output-templates.md
      common-blueprints.md
  slds-theme/
    SKILL.md
    reference/
      token-playbook.md
      css-variables.md
  slds-migrate/
    SKILL.md
    reference/
      migration-playbook.md
  slds-code-review/
    SKILL.md
    reference/
      review-checklist.md
```

> **Do not** store all 85 blueprint markdown files inside skills if the corpus already exists and is served via tools.
> If you do store some references in skills, keep them category-level, not artifact-level.

---

## 4) `SKILL.md` Content Requirements (per skill)

Each `SKILL.md` should include:

1. **Description (trigger-rich)**
   - Clearly states when to use this skill.
2. **Inputs / Outputs**
   - What the agent should ask for (if missing)
   - What the agent should produce (format, structure)
3. **Workflow**
   - Step-by-step procedure
   - Tool-calling sequence
4. **Rules & Guardrails**
   - Must not invent classnames/tokens
   - Always validate before final output
   - Cite source artifact IDs in notes
5. **Fallback Strategy**
   - If no blueprint matches: search broader, ask minimal clarifying info, propose closest pattern(s)

---

## 5) Standard Workflow (canonical)

### 5.1 “Implement UI from requirements”
1. Parse requirements:
   - layout, density, devices, states, data shape, a11y constraints
2. Find candidate blueprints:
   - call `search_artifacts(query, filters={type:["blueprint"]})`
   - optionally call `list_blueprints()` for browsing
3. Load blueprint essentials:
   - `get_artifact(id, sections=["overview","usage","do_dont","a11y","examples","theming"])`
4. Map to components/classes/tokens:
   - call `search_artifacts()` for each component or token concept
   - `get_artifact()` for minimal sections needed
5. Generate output:
   - structured plan + code snippet + notes
6. Validate:
   - `validate_slds_output(output_type, content, checks=[...])`
7. Iterate fixes until no “error” issues remain.

### 5.2 “Theme change”
1. Identify current token/variable usage:
   - search tokens/vars referenced
2. Retrieve canonical mappings:
   - `search_artifacts(query, filters={type:["token"]})`
   - `get_artifact(..., sections=["usage","theming"])`
3. Propose changes:
   - minimal changes, avoid breaking semantics
4. Validate:
   - `validate_slds_output("css", ...)`

---

## 6) Decision Trees (minimum set to implement)

Create in `slds-core/reference/decision-trees.md`:

- **Blueprint selection** by intent:
  - forms, lists, record pages, modals, empty states, navigation, onboarding, search, settings, tables, etc.
- **Component selection**:
  - field types, button types, feedback messages, spinners, overlays
- **Token selection**:
  - semantic token categories (color, spacing, typography, radius, elevation)
- **Accessibility checks**:
  - focus order, labels, contrast, keyboard interactions, ARIA roles

---

## 7) Versioning & Source of Truth

- Corpus store is canonical and versioned (git tags or semver).
- MCP server exposes:
  - `corpus_version` in tool outputs (optional but recommended).
- Skills include a `Compatible corpus versions:` note (e.g., `>= 2.3.0`).
- Breaking schema changes require new tool names or versions.

---

## 8) Testing & Evaluation Plan

### 8.1 Test Categories
1. **Blueprint selection accuracy**
2. **No invented classnames/tokens**
3. **Correct theming variables usage**
4. **A11y baseline adherence**
5. **Tool economy** (calls and tokens)

### 8.2 Golden Test Cases
Create 30–50 prompts across:
- common UI patterns (forms, tables, empty state, modals)
- theming updates (brand color, spacing, typography)
- migration tasks (deprecated class to new pattern)
- code review tasks (find and fix SLDS violations)

### 8.3 Automated Checks
- Run `validate_slds_output` on all generated outputs.
- Track regression metrics: error count, warnings, score distribution.

---

## 9) Implementation Tasks (for Coding Agent)

### Phase 1 — MCP tool consolidation
- [ ] Audit existing 10+ tools; map to the required set (A–E).
- [ ] Implement `search_artifacts` (index + filters).
- [ ] Implement `get_artifact` with `sections` selection.
- [ ] Implement `validate_slds_output` (rules engine / integration with existing lints).
- [ ] Add lightweight `list_blueprints`.

### Phase 2 — Skills creation
- [ ] Create `slds-core` skill with:
  - decision trees
  - standard workflows
  - guardrails
- [ ] Add `slds-implement-ui` + `slds-theme` first (highest ROI).
- [ ] Ensure descriptions are specific enough to trigger.

### Phase 3 — Evaluation harness
- [ ] Build a test runner that:
  - feeds golden prompts
  - captures tool calls + outputs
  - runs validator
  - produces a report

### Phase 4 — Rollout
- [ ] Enable skills in the agent runtime
- [ ] Monitor tool usage, failure modes, and update decision trees

---

## 10) Deliverables

1. MCP server with tools A–E.
2. Skills repo with `slds-core` + at least 2 workflow skills.
3. Golden test set + evaluation harness.
4. A short “Operating Guide” for internal users (optional).

---

## 11) Non-Goals (explicit)
- Duplicating the full artifact corpus into skills.
- One tool per artifact type (avoid explosion).
- Loading all blueprints into context by default.

---

## 12) Acceptance Criteria
- Given a typical UI requirement, the agent:
  - selects a relevant SLDS blueprint (or provides 2–3 candidates)
  - uses only canonical SLDS classnames/tokens
  - produces implementable output (JSX/HTML/CSS)
  - passes `validate_slds_output` with zero errors
  - references artifact IDs used for decisions
