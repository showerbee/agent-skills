# CLAUDE.md

This file provides guidance to Claude Code when working with this repository.

## Project Overview

This repository contains agent skills for building Salesforce Agentforce agents using the SF CLI. The primary skill is `agentforce-agent-development` which covers the complete agent development lifecycle.

## Key Concepts

### Agentforce

Agentforce is Salesforce's AI agent platform. Agents handle conversations and can perform actions like creating records, querying data, or calling external APIs.

### SF CLI Agent Commands

The `sf agent` commands provide CLI access to:
- Generate agent specifications (YAML)
- Create authoring bundles (deployable metadata)
- Validate and publish agents
- Test agents with automated test cases
- Preview agent conversations interactively

### Agent Development Flow

```
Spec → Bundle → Validate → Publish → Test → Activate
```

## File Structure

```
agentforce-skill/
├── skills/agentforce/agent-development/
│   ├── SKILL.md              # Main skill (max 500 lines)
│   ├── workflow.md           # Detailed step-by-step guide
│   ├── examples.md           # Complete command examples
│   ├── checklists.md         # Validation checklists
│   └── commands-reference.md # Full command reference
├── commands/agentforce/
│   └── agent-development.md  # Command wrapper
└── bin/install.js            # Multi-agent installer
```

## Common Tasks

### Add a New Example

1. Open `skills/agentforce/agent-development/examples.md`
2. Add example following the existing pattern:
   - Prompt (what user asks)
   - Solution (step-by-step commands)
   - Expected output

### Update Command Reference

1. Check latest commands at: https://github.com/salesforcecli/plugin-agent
2. Update `skills/agentforce/agent-development/commands-reference.md`
3. Update SKILL.md if new commands affect main workflow

### Add a Checklist Item

1. Open `skills/agentforce/agent-development/checklists.md`
2. Add item to appropriate section
3. Use checkbox format: `- [ ] **Item name** - Description`

## Dependencies

- Salesforce CLI (`@salesforce/cli`)
- Agent Plugin (`@salesforce/plugin-agent`)
- Node.js (for installer)
- prompts npm package (for interactive install)

## Code Style

### Markdown

- Use ATX-style headers (`#`, `##`, `###`)
- Use fenced code blocks with language identifier
- Keep SKILL.md under 500 lines
- Use tables for structured data

### Bash Examples

- Always include `--target-org` flag
- Use backslash for multi-line commands
- Include comments for complex commands

### YAML Frontmatter

```yaml
---
name: kebab-case-name
description: Single sentence with trigger phrases.
---
```

## Testing Changes

1. Run installer: `node bin/install.js --help`
2. Verify skill files exist after install
3. Test commands work with SF CLI
4. Validate YAML frontmatter is parseable

## External Resources

- **SF CLI Docs:** https://developer.salesforce.com/docs/atlas.en-us.sfdx_cli_reference.meta/sfdx_cli_reference
- **Agentforce Guide:** https://developer.salesforce.com/docs/einstein/genai/guide
- **Plugin Source:** https://github.com/salesforcecli/plugin-agent
