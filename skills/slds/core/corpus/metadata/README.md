# SLDS Metadata

> **Temporary Location:** This metadata is temporary and will eventually be sourced from `sds-metadata` (the canonical SLDS metadata repository).

This folder contains structured metadata about SLDS design system resources. The metadata is processed and piped into the `packages/knowledge` folder, which is consumed by the MCP server tools.

## Folder Contents

```
metadata/
├── blueprints/
│   └── components/          # YAML files for each SLDS blueprint (85 components)
│                            # Includes: classes, variants, accessibility, examples
│
├── icons/
│   ├── icons-actions.json   # Action sprite icons
│   ├── icons-custom.json    # Custom sprite icons
│   ├── icons-doctype.json   # Document type icons
│   ├── icons-standard.json  # Standard object icons
│   └── icons-utility.json   # Utility icons
│
├── styling-hooks/
│   └── hooks-index.json     # Complete index of SLDS styling hooks (v2.0.0 schema)
│                            # Transform: pnpm hooks-index:transform
│
└── utilities/
    └── utilities-index.json # Index of all SLDS utility classes
```

## Data Flow

```
sds-metadata (future)     packages/knowledge/
        │                        │
        ▼                        ▼
  packages/metadata/  ──────►  MCP Server Tools
        │
        └── Processing scripts transform raw metadata
            into agent-optimized knowledge files
```

## Usage

This metadata is not consumed directly by the MCP server. Instead, it serves as source data that gets transformed into the knowledge files used by tools like:

- `explore_slds_blueprints`
- `explore_slds_icons`
- `explore_slds_styling`
- `explore_slds_utilities`
