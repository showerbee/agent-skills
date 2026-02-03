# Agentforce Skill

Agent kit for building Salesforce Agentforce agents using the SF CLI. This skill enables AI coding assistants to help you create, test, and deploy Agentforce agents.

## Quick Start

```bash
# Install to your AI coding agent
npx agentforce-skill

# Or install directly
npx agentforce-skill --cursor --global
npx agentforce-skill --claude-code --local
```

## Prerequisites

Before using this skill, ensure you have:

1. **Salesforce CLI** installed:
   ```bash
   npm install -g @salesforce/cli
   ```

2. **Agent Plugin** installed:
   ```bash
   sf plugins install @salesforce/plugin-agent
   ```

3. **Authenticated to an org** with Agentforce enabled:
   ```bash
   sf org login web --alias my-dev-org
   ```

## Available Skills

| Skill | Description | Triggers |
|-------|-------------|----------|
| `agentforce-agent-development` | Build, test, and deploy Agentforce agents | "create agent", "agent spec", "test agent", "agent preview" |

## Usage Examples

Once installed, ask your AI assistant:

- "Create a customer support agent for Acme Corp"
- "Generate a test spec for my agent"
- "How do I preview my agent?"
- "Deploy my agent to production"
- "Add a new topic for handling refunds"

## Installation Options

### Interactive Mode

```bash
npx agentforce-skill
```

Select your AI coding agent(s) and installation location.

### Non-Interactive Mode

```bash
# Single agent
npx agentforce-skill --cursor --global
npx agentforce-skill --claude-code --local

# Multiple agents
npx agentforce-skill --cursor --windsurf --global
```

### Supported AI Agents

- **Cursor** - AI-powered code editor
- **Claude Code** - Anthropic Claude CLI
- **Windsurf** - Codeium AI editor
- **OpenCode** - Open source AI coding CLI
- **Zed** - High-performance code editor
- **Cline** - AI coding assistant for VS Code
- **Codex** - OpenAI Codex CLI

## Skill Contents

```
skills/
└── agentforce/
    └── agent-development/
        ├── SKILL.md           # Main skill file
        ├── workflow.md        # Detailed workflow guide
        ├── examples.md        # Command examples
        ├── checklists.md      # Validation checklists
        └── commands-reference.md  # Full command reference
```

## SF Agent Commands Covered

### Agent Lifecycle
- `sf agent generate agent-spec` - Generate agent specification
- `sf agent generate authoring-bundle` - Create authoring bundle
- `sf agent validate authoring-bundle` - Validate Agent Script
- `sf agent publish authoring-bundle` - Deploy agent
- `sf agent activate` / `deactivate` - Control agent availability

### Testing
- `sf agent generate test-spec` - Generate test specification
- `sf agent test create` - Create test in org
- `sf agent test run` - Execute tests
- `sf agent test results` - Get test results
- `sf agent preview` - Interactive testing

## Documentation

- [SKILL.md](skills/agentforce/agent-development/SKILL.md) - Main skill reference
- [workflow.md](skills/agentforce/agent-development/workflow.md) - Step-by-step guide
- [examples.md](skills/agentforce/agent-development/examples.md) - Practical examples
- [checklists.md](skills/agentforce/agent-development/checklists.md) - Validation checklists
- [commands-reference.md](skills/agentforce/agent-development/commands-reference.md) - Command reference

## External Resources

- [Agentforce Developer Guide](https://developer.salesforce.com/docs/einstein/genai/guide)
- [SF CLI Agent Commands](https://developer.salesforce.com/docs/atlas.en-us.sfdx_cli_reference.meta/sfdx_cli_reference/cli_reference_agent_commands_unified.htm)
- [Agent Plugin GitHub](https://github.com/salesforcecli/plugin-agent)

## License

MIT
