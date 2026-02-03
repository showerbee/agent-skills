# AGENTS.md

This file provides guidance to AI coding agents (Claude Code, Cursor, Copilot, etc.) when working with code in this repository.

## Project Overview

Agentforce Skill is a collection of skills for building Salesforce Agentforce agents using the SF CLI. Skills follow the [Agent Skills specification](https://agentskills.io/specification).

## Directory Structure

```
agentforce-skill/
├── README.md               # Project documentation
├── AGENTS.md               # This file
├── CLAUDE.md               # Claude Code guidance
├── LICENSE                 # MIT License
├── package.json            # npm configuration
├── bin/
│   └── install.js          # Multi-agent installer
└── skills/
    └── agentforce/
        └── agent-development/
            ├── SKILL.md              # Main skill file
            ├── workflow.md           # Detailed workflow
            ├── examples.md           # Command examples
            ├── checklists.md         # Validation checklists
            └── commands-reference.md # Full command reference
```

## Skill Format

### SKILL.md Structure

```markdown
---
name: skill-name
description: One sentence describing when to use this skill. Include trigger phrases.
---

# Skill Title

Brief description of what the skill does.

## When to Use This Skill

Bullet points of appropriate use cases.

## When NOT to Use This Skill

Bullet points of inappropriate use cases.

## Quick Start

Numbered steps for quick usage.

## Core Workflow

Main instructions with detailed steps.

## Additional Resources

Links to supporting files.
```

### Naming Conventions

- **Skill directory:** kebab-case (e.g., `agent-development`)
- **SKILL.md:** Always uppercase, exact filename
- **Supporting files:** kebab-case.md (e.g., `workflow.md`, `examples.md`)

### Content Guidelines

1. **Keep SKILL.md under 500 lines** — use supporting files for detailed material
2. **Write specific descriptions** — include trigger phrases for skill activation
3. **Use progressive disclosure** — main instructions in SKILL.md, details in supporting files
4. **Include practical examples** — real commands, not just theory
5. **Provide checklists** — actionable validation checklists

## Writing Guidelines

### For CLI Commands

Always show complete commands with all required flags:

```markdown
**Example:**
```bash
sf agent generate agent-spec \
  --type customer \
  --role "Handle support requests" \
  --target-org my-org
```
```

### For Workflows

Use numbered steps with clear outcomes:

```markdown
1. **Generate spec** - Creates YAML file describing agent
2. **Generate bundle** - Creates deployable metadata
3. **Validate** - Checks Agent Script compiles
4. **Publish** - Deploys to org
5. **Activate** - Makes agent available
```

### For Agentforce-Specific Content

Use correct terminology:

- **Agent Spec:** YAML file describing agent capabilities
- **Authoring Bundle:** Deployable metadata including Agent Script
- **Agent Script:** `.agentscript` files defining agent behavior
- **Topics:** Categories of tasks the agent handles
- **Actions:** Operations the agent can perform (Flows, Apex)

## Command Categories

### Agent Lifecycle
- `sf agent generate agent-spec` - Create specification
- `sf agent generate authoring-bundle` - Create deployable files
- `sf agent validate authoring-bundle` - Check compilation
- `sf agent publish authoring-bundle` - Deploy to org
- `sf agent activate` / `deactivate` - Control availability

### Testing
- `sf agent generate test-spec` - Create test specification
- `sf agent test create` - Deploy tests to org
- `sf agent test run` - Execute tests
- `sf agent test results` - Get results
- `sf agent preview` - Interactive testing

## Priority Rules

When helping with Agentforce development:

1. **Always use authoring bundles** — Not the legacy `sf agent create` command
2. **Validate before publishing** — Catch errors early
3. **Test before activating** — Ensure agent works correctly
4. **Deactivate before updating** — Required for changes

## Testing Skills

Before submitting a skill update:

1. Verify YAML frontmatter is valid
2. Check that description includes activation triggers
3. Test that command examples work
4. Ensure all referenced files exist
5. Validate commands against SF CLI documentation

## Prerequisites

Skills assume users have:

- Salesforce CLI installed (`sf --version`)
- Agent plugin installed (`sf plugins install @salesforce/plugin-agent`)
- Authenticated to a Salesforce org
- Agentforce enabled in the org

## External Resources

- [Salesforce CLI Reference](https://developer.salesforce.com/docs/atlas.en-us.sfdx_cli_reference.meta/sfdx_cli_reference)
- [Agentforce Developer Guide](https://developer.salesforce.com/docs/einstein/genai/guide)
- [Agent Plugin GitHub](https://github.com/salesforcecli/plugin-agent)
- [Agent Skills Specification](https://agentskills.io/specification)
