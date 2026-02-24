# Corpus Navigation Guide

How to effectively search and navigate the SLDS corpus using standard tools.

---

## Corpus Structure

```
_corpus/
├── guidance/           # Human-readable markdown (search with Grep)
│   ├── styling-hooks/  # Hook usage guidance by category
│   ├── utilities/      # Utility class guides (grid, spacing, etc.)
│   ├── blueprints/     # Component pattern index
│   ├── uplift/         # SLDS 1→2 migration rules
│   └── guides/         # Development guides
│
└── metadata/           # Structured JSON/YAML (parse with Read)
    ├── styling-hooks/  # hooks-index.json (469 hooks)
    ├── utilities/      # utilities-index.json (1,147 utilities)
    ├── blueprints/     # 85 YAML component files
    └── icons/          # 5 JSON files by sprite category
```

---

## Finding Styling Hooks

### By Name or Partial Name
```bash
# Search for hooks containing "brand"
Grep: pattern="--slds-g.*brand" path="_corpus/metadata/styling-hooks/"

# Search for surface color hooks
Grep: pattern="color-surface" path="_corpus/metadata/styling-hooks/"
```

### By CSS Value (Color, Size)
```bash
# Find hook that provides #0176d3 (brand blue)
Grep: pattern="#0176d3" path="_corpus/metadata/styling-hooks/hooks-index.json"

# Find hooks with 16px value
Grep: pattern='"16px"' path="_corpus/metadata/styling-hooks/hooks-index.json"
```

**Color search tips:**
- Normalize to 6-digit lowercase hex before searching: `#FFF` → `#ffffff`
- The corpus uses lowercase hex: `#0176d3`, not `#0176D3`
- RGB values stored as hex, not `rgb()` format

### By Category
```bash
# List all color hooks
Grep: pattern='"category":\s*"color"' path="_corpus/metadata/styling-hooks/hooks-index.json"

# List all spacing hooks
Grep: pattern='"category":\s*"spacing"' path="_corpus/metadata/styling-hooks/hooks-index.json"
```

### Hook JSON Structure
```json
{
  "name": "--slds-g-color-brand-base",
  "value": "#0176d3",
  "category": "color",
  "description": "Primary brand color",
  "themes": {
    "light": "#0176d3",
    "dark": "#1b96ff"
  }
}
```

**Searchable fields:** `name`, `value`, `category`, `description`

---

## Finding Utility Classes

### By Name or Pattern
```bash
# Find padding utilities
Grep: pattern="slds-p-" path="_corpus/metadata/utilities/utilities-index.json"

# Find grid utilities
Grep: pattern="slds-grid|slds-col" path="_corpus/metadata/utilities/utilities-index.json"
```

### By CSS Property
```bash
# Find utilities that set display property
Grep: pattern='"display":' path="_corpus/metadata/utilities/utilities-index.json"

# Find utilities that set margin
Grep: pattern='"margin' path="_corpus/metadata/utilities/utilities-index.json"
```

### By Specific Value
```bash
# Find utility that provides 1rem padding
Grep: pattern='"1rem"' path="_corpus/metadata/utilities/utilities-index.json"
```

### Utility JSON Structure
```json
{
  "name": "slds-p-around_medium",
  "css": {
    "padding": "1rem"
  },
  "category": "padding",
  "description": "Applies 1rem padding on all sides"
}
```

**Searchable fields:** `name`, `css` (nested), `category`, `description`

---

## Finding Blueprints

### List All Blueprints
```bash
Glob: pattern="_corpus/metadata/blueprints/components/*.yaml"
```

### Search by Component Name
```bash
# Find modal blueprint
Read: file_path="_corpus/metadata/blueprints/components/modals.yaml"

# Find button blueprints
Read: file_path="_corpus/metadata/blueprints/components/buttons.yaml"
```

### Search Blueprint Content
```bash
# Find blueprints with specific class
Grep: pattern="slds-modal" path="_corpus/metadata/blueprints/"

# Find blueprints mentioning accessibility
Grep: pattern="aria-" path="_corpus/metadata/blueprints/"
```

### Blueprint YAML Structure
```yaml
name: modal
description: Modal dialog component
variants:
  - name: base
    html: |
      <section class="slds-modal slds-fade-in-open">
        ...
      </section>
    classes:
      - slds-modal
      - slds-modal__container
    accessibility:
      - role: dialog
      - aria-modal: true
```

**Searchable fields:** `name`, `description`, `variants[].html`, `variants[].classes`, `accessibility`

---

## Finding Icons

### Icon Files by Sprite Set
| File | Icons | Use Case |
|------|-------|----------|
| `icons-utility.json` | 200+ | UI actions (close, search, add) |
| `icons-standard.json` | 100+ | Object types (account, contact) |
| `icons-action.json` | 60+ | Quick actions |
| `icons-doctype.json` | 30+ | File types |
| `icons-custom.json` | 100+ | Custom objects |

### Search for Icon
```bash
# Find icon by name
Grep: pattern='"close"' path="_corpus/metadata/icons/"

# Find all icons in utility set
Read: file_path="_corpus/metadata/icons/icons-utility.json"
```

### Icon JSON Structure
```json
{
  "name": "close",
  "sprite": "utility",
  "description": "Close or dismiss",
  "keywords": ["close", "x", "dismiss", "remove"]
}
```

---

## Finding Guidance (Markdown)

For conceptual understanding rather than specific values:

```bash
# How to use color hooks
Read: file_path="_corpus/guidance/styling-hooks/color/index.md"

# Grid utility guide
Read: file_path="_corpus/guidance/utilities/grid.md"

# Uplift migration rules
Grep: pattern="--lwc-" path="_corpus/guidance/uplift/"
```

### Guidance Index
```bash
# See all available guidance
Read: file_path="_corpus/guidance/catalog.json"
```

---

## Common Search Patterns

### "What hook should I use for X?"

1. Check quick-ref first: `core/reference/hooks-quick-ref.md`
2. Search by semantic term: `Grep: pattern="surface|background" path="hooks-index.json"`
3. Read category guidance: `_corpus/guidance/styling-hooks/color/`

### "What's the SLDS class for X?"

1. Check quick-ref first: `core/reference/utilities-quick-ref.md`
2. Search utilities: `Grep: pattern="<css-property>" path="utilities-index.json"`
3. Check blueprint for component: `_corpus/metadata/blueprints/components/`

### "How do I build component X?"

1. Find blueprint: `Read: _corpus/metadata/blueprints/components/<name>.yaml`
2. Check for LBC first in guidance
3. Extract classes and HTML structure

### "What icon represents X?"

1. Search by keyword: `Grep: pattern="<keyword>" path="_corpus/metadata/icons/"`
2. Check utility icons first (most common)
3. Read icon guidance: `_corpus/guidance/icons/`

### "How do I migrate from SLDS 1 to 2?"

1. Check uplift guidance: `_corpus/guidance/uplift/`
2. Search token mappings: `Grep: pattern="--lwc-<token>" path="_corpus/guidance/uplift/"`

---

## Performance Tips

1. **Start narrow, expand if needed**
   - Search specific file first (`hooks-index.json`)
   - Expand to directory if not found (`metadata/styling-hooks/`)

2. **Use quick-refs for common items**
   - `hooks-quick-ref.md` has top 50 hooks
   - `utilities-quick-ref.md` has top 50 utilities
   - Only search full corpus for uncommon items

3. **Prefer metadata over guidance for lookups**
   - Metadata is structured, faster to parse
   - Guidance is for understanding, not lookup

4. **Read full file for small JSON**
   - `hooks-index.json` and `utilities-index.json` are single files
   - Faster to read once than multiple grep calls

---

## File Sizes Reference

| File | Size | Best Approach |
|------|------|---------------|
| `hooks-index.json` | ~150KB | Read full, search in memory |
| `utilities-index.json` | ~200KB | Read full, search in memory |
| `blueprints/*.yaml` | ~5-20KB each | Read specific file |
| `icons/*.json` | ~10-30KB each | Grep across all, or read specific |
| `guidance/**/*.md` | ~5-15KB each | Grep for keywords |
