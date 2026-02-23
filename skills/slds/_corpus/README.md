# SLDS Corpus

This directory provides access to the comprehensive SLDS knowledge base.

> **Note:** This directory is a sibling to all skills (not inside `core/`). For corpus access to work, agents must load the entire `skills/slds/` directory, not just individual skill files. Skills reference corpus via relative paths like `../_corpus/guidance/`.

## Overview

The corpus contains:
- **guidance/** - Human-readable guidance documents (47 files)
- **metadata/** - Structured data in JSON/YAML format

## Setup Options

### Option 1: Symlinks (Development - Recommended)

Create symbolic links to the slds-mcp package:

```bash
# From this directory
ln -s /path/to/slds-mcp/packages/guidance guidance
ln -s /path/to/slds-mcp/packages/metadata metadata
```

Example for typical setup:
```bash
ln -s /Users/shubick/slds-mcp/packages/guidance guidance
ln -s /Users/shubick/slds-mcp/packages/metadata metadata
```

### Option 2: Copy (Distribution)

Copy the guidance and metadata directories from the slds-mcp package:

```bash
cp -r /path/to/slds-mcp/packages/guidance ./guidance
cp -r /path/to/slds-mcp/packages/metadata ./metadata
```

### Option 3: MCP Tools Only

Skills can function without a local corpus when MCP server is running.
The server provides `search_artifacts`, `get_artifact`, and `validate_slds_output` tools.

## Directory Structure

When set up, the structure should be:

```
_corpus/
├── README.md (this file)
├── guidance/
│   ├── blueprints/         # Component patterns (85 blueprints)
│   ├── styling-hooks/      # Hook usage guidance
│   │   ├── index.md        # Main hooks guide
│   │   ├── color/          # Color hooks
│   │   ├── typography/     # Typography hooks
│   │   ├── spacing-and-sizing/
│   │   ├── borders/
│   │   └── shadows/
│   ├── utilities/          # Utility class guides (1,147 classes)
│   │   ├── grid.md
│   │   ├── margin.md
│   │   ├── padding.md
│   │   └── ...
│   ├── uplift/             # Migration rules
│   ├── guides/             # Root-level guides
│   └── catalog.json        # Content index
└── metadata/
    ├── blueprints/         # 85 YAML component files
    ├── styling-hooks/      # 469 hooks in JSON
    │   └── hooks-index.json
    ├── utilities/          # 1,147 utilities in JSON
    │   └── utilities-index.json
    └── icons/              # 434 icons across 5 sprite sets
        ├── icons-utility.json
        ├── icons-standard.json
        ├── icons-actions.json
        ├── icons-custom.json
        └── icons-doctype.json
```

## Usage in Skills

Skills reference corpus content via relative paths:

```markdown
See [Styling Hooks Guide](_corpus/guidance/styling-hooks/index.md)
See [Button Blueprint](_corpus/metadata/blueprints/buttons.yaml)
```

When corpus is unavailable, skills fall back to:
- `core/reference/` quick reference files
- External SLDS documentation URLs
- MCP tools (if available)

## Verification

To verify your setup:

```bash
# Check symlinks exist
ls -la _corpus/

# Check guidance content
ls _corpus/guidance/

# Check metadata content
ls _corpus/metadata/

# Count blueprints
ls _corpus/metadata/blueprints/ | wc -l  # Should be ~85

# Count hooks
cat _corpus/metadata/styling-hooks/hooks-index.json | jq '.hooks | length'  # Should be ~469
```

## Keeping Up to Date

If using symlinks:
- Corpus updates automatically when slds-mcp is updated
- Run `git pull` in slds-mcp repository

If using copies:
- Periodically update by re-copying from slds-mcp
- Track version in corpus metadata
