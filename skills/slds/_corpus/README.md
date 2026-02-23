# SLDS Corpus

Comprehensive SLDS knowledge base bundled with the agent skills.

> **Note:** This corpus is copied from [`slds-mcp`](https://github.com/salesforce-ux/slds-mcp) and tracked in git. When slds-mcp is published to npm, this will become an imported dependency.

## Contents

### guidance/ (680KB)
Human-readable guidance documents for AI agents:

| Directory | Content |
|-----------|---------|
| `styling-hooks/` | Hook usage guidance (color, spacing, typography, borders, shadows) |
| `utilities/` | Utility class guides (grid, margin, padding, visibility, etc.) |
| `blueprints/` | Component pattern index (85 blueprints) |
| `uplift/` | SLDS 1→2 migration rules |
| `guides/` | Root-level development guides |
| `catalog.json` | Content index for agent discovery |

### metadata/ (1.7MB)
Structured data in JSON/YAML format:

| Directory | Content |
|-----------|---------|
| `styling-hooks/` | 469 hooks with values, descriptions, theme variants |
| `utilities/` | 1,147 utility classes with CSS rules |
| `blueprints/` | 85 YAML component files with HTML, classes, a11y |
| `icons/` | 434 icons across 5 sprite sets |

## Updating the Corpus

When slds-mcp is updated, sync the corpus:

```bash
# From repo root
./scripts/sync-corpus.sh

# Or with custom slds-mcp path
./scripts/sync-corpus.sh /path/to/slds-mcp
```

This will:
1. Remove old guidance/ and metadata/
2. Copy fresh content from slds-mcp
3. Regenerate quick-ref files
4. Prompt you to commit

## How Skills Use This

Skills reference corpus via relative paths in their frontmatter:

```yaml
corpus:
  guidance: ../_corpus/guidance/
  metadata: ../_corpus/metadata/
  uses:
    - ../_corpus/guidance/blueprints/index.md
    - ../_corpus/metadata/styling-hooks/hooks-index.json
  fallback: ../core/reference/
```

The fallback chain:
1. Skill's own reference files
2. Core skill's reference files
3. Corpus guidance/ files
4. Corpus metadata/ JSON/YAML
5. MCP tools (if available)

## Future: npm Integration

When slds-mcp is published to npm:

```bash
npm install @salesforce-ux/slds-knowledge
```

Then this bundled corpus will be replaced with an imported dependency, keeping the same directory structure for compatibility.

## Last Synced

<!-- Update this when syncing -->
**Date:** 2025-02-23
**Source:** slds-mcp (local)
