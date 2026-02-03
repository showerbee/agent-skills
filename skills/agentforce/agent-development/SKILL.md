---
name: agentforce-agent-development
description: Build, test, and deploy Agentforce agents using Salesforce CLI. Use when creating agents from specs, generating authoring bundles, running agent tests, previewing agent conversations, or activating/deactivating agents. Triggers include "create agent", "agent spec", "test agent", "agent preview", "authoring bundle", "Agentforce", "sf agent".
---

# Agentforce Agent Development

Build, test, and deploy Salesforce Agentforce agents using the Salesforce CLI (`sf agent` commands). This skill covers the complete agent development lifecycle from specification to production deployment.

> **Note:** Requires Salesforce CLI with the `@salesforce/plugin-agent` plugin installed. Run `sf plugins install @salesforce/plugin-agent` if needed.

## Quick Start

1. **Generate agent spec** - `sf agent generate agent-spec --type customer --role "Handle support requests"`
2. **Create authoring bundle** - `sf agent generate authoring-bundle --spec ./agent-spec.yaml`
3. **Publish to org** - `sf agent publish authoring-bundle --api-name MyAgent`
4. **Preview agent** - `sf agent preview --api-name MyAgent`
5. **Run tests** - `sf agent test run --api-name MyAgentTest`

---

## When to Use This Skill

- Creating new Agentforce agents from scratch
- Generating agent specifications (YAML) from requirements
- Building authoring bundles with Agent Script
- Testing agents with automated test cases
- Previewing agent conversations interactively
- Activating or deactivating agents in an org
- Publishing agent changes to production
- Generating agent templates for managed packages

## When NOT to Use This Skill

- Building UI components (use `slds-component-authoring` skill)
- Writing Apex code or triggers
- Configuring Salesforce metadata unrelated to agents
- Managing non-Agentforce Einstein features

## Inputs Expected

Before generating commands, gather:

1. **Target org alias**: Which org to deploy to (`--target-org`)
2. **Agent type**: customer, sales, service, or custom
3. **Agent role**: What the agent should do
4. **Company context**: Name, description, website for grounding
5. **Topics**: What jobs/tasks the agent should handle

---

## Command Categories

### Agent Lifecycle
```
┌─────────────────────────────────────────────────────────────────────┐
│ 1. GENERATE SPEC                                                     │
│    sf agent generate agent-spec                                      │
│    Creates YAML describing agent capabilities                        │
├─────────────────────────────────────────────────────────────────────┤
│ 2. GENERATE AUTHORING BUNDLE                                         │
│    sf agent generate authoring-bundle                                │
│    Creates Agent Script metadata from spec                           │
├─────────────────────────────────────────────────────────────────────┤
│ 3. VALIDATE BUNDLE                                                   │
│    sf agent validate authoring-bundle                                │
│    Checks Agent Script compiles successfully                         │
├─────────────────────────────────────────────────────────────────────┤
│ 4. PUBLISH BUNDLE                                                    │
│    sf agent publish authoring-bundle                                 │
│    Deploys bundle, creates/updates agent in org                      │
├─────────────────────────────────────────────────────────────────────┤
│ 5. ACTIVATE                                                          │
│    sf agent activate                                                 │
│    Makes agent available to users                                    │
└─────────────────────────────────────────────────────────────────────┘
```

### Decision Tree: Which Command to Use

```
Need to work with an agent?
├─ Starting fresh?
│   ├─ YES → sf agent generate agent-spec
│   │         Then → sf agent generate authoring-bundle
│   └─ NO (have existing agent) → Skip to validate/publish
│
├─ Ready to deploy?
│   ├─ Want to validate first?
│   │   └─ YES → sf agent validate authoring-bundle
│   └─ Deploy now → sf agent publish authoring-bundle
│
├─ Need to test?
│   ├─ Have test spec?
│   │   └─ NO → sf agent generate test-spec
│   └─ YES → sf agent test create
│            Then → sf agent test run
│
└─ Need to preview/debug?
    └─ sf agent preview --use-live-actions
```

---

## Core Workflow

### Phase 1: Specification

Generate an agent specification file:

```bash
sf agent generate agent-spec \
  --type customer \
  --role "Handle customer support inquiries and case management" \
  --company-name "Acme Corp" \
  --company-description "Enterprise software solutions provider" \
  --company-website "https://acme.example.com" \
  --max-topics 5 \
  --output-file ./agent-spec.yaml \
  --target-org my-dev-org
```

**Key flags:**
- `--type`: Agent type (customer, sales, service, custom)
- `--role`: Description of what the agent does
- `--company-*`: Context for agent grounding
- `--max-topics`: Maximum topics to generate (default 5)
- `--full-interview`: Enable interactive mode for detailed spec

### Phase 2: Authoring Bundle

Generate the authoring bundle from the spec:

```bash
sf agent generate authoring-bundle \
  --spec ./agent-spec.yaml \
  --name "Support Agent" \
  --api-name SupportAgent \
  --output-dir ./force-app/main/default \
  --target-org my-dev-org
```

This creates:
- Agent definition metadata
- Topic definitions
- Action configurations
- Agent Script files (`.agentscript`)

### Phase 3: Validation

Validate the Agent Script compiles:

```bash
sf agent validate authoring-bundle \
  --api-name SupportAgent \
  --target-org my-dev-org
```

If errors occur, the output includes:
- Error descriptions
- File locations
- Line numbers

### Phase 4: Publishing

Deploy the authoring bundle to create/update the agent:

```bash
sf agent publish authoring-bundle \
  --api-name SupportAgent \
  --target-org my-dev-org
```

**Note:** Publishing automatically validates before deployment.

### Phase 5: Activation

Activate the agent to make it available:

```bash
sf agent activate \
  --api-name SupportAgent \
  --target-org my-dev-org
```

**Important:** Deactivate before making changes:

```bash
sf agent deactivate \
  --api-name SupportAgent \
  --target-org my-dev-org
```

---

## Testing Workflow

### Generate Test Spec

Create a test specification file:

```bash
sf agent generate test-spec \
  --from-definition ./force-app/main/default/agents/SupportAgent.agent-meta.xml \
  --output-file ./agent-test-spec.yaml
```

### Create Test in Org

Deploy test cases to your org:

```bash
sf agent test create \
  --spec ./agent-test-spec.yaml \
  --api-name SupportAgentTest \
  --target-org my-dev-org
```

### Run Tests

Execute the test:

```bash
sf agent test run \
  --api-name SupportAgentTest \
  --wait 10 \
  --result-format human \
  --target-org my-dev-org
```

**Result formats:** `human`, `json`, `junit`, `tap`

### Check Results

Get results from a specific test run:

```bash
sf agent test results \
  --job-id 0Axxxxxxxxxxxxxxx \
  --result-format human \
  --verbose \
  --target-org my-dev-org
```

Or resume a running test:

```bash
sf agent test resume \
  --use-most-recent \
  --wait 5 \
  --target-org my-dev-org
```

---

## Interactive Preview

Test agent conversations interactively:

```bash
# Simulated mode (default) - no actual actions executed
sf agent preview \
  --api-name SupportAgent \
  --target-org my-dev-org

# Live mode - executes actual actions
sf agent preview \
  --api-name SupportAgent \
  --use-live-actions \
  --target-org my-dev-org

# With Apex debugging
sf agent preview \
  --api-name SupportAgent \
  --apex-debug \
  --output-dir ./debug-logs \
  --target-org my-dev-org
```

**Preview modes:**
- **Simulated (default):** Agent responds without executing actions
- **Live (`--use-live-actions`):** Actually executes actions in the org

---

## Common Patterns

### Create Agent from Scratch

```bash
# 1. Generate spec interactively
sf agent generate agent-spec \
  --full-interview \
  --target-org my-dev-org

# 2. Generate authoring bundle
sf agent generate authoring-bundle \
  --spec ./agent-spec.yaml \
  --target-org my-dev-org

# 3. Publish
sf agent publish authoring-bundle \
  --api-name MyAgent \
  --target-org my-dev-org

# 4. Activate
sf agent activate \
  --api-name MyAgent \
  --target-org my-dev-org
```

### Update Existing Agent

```bash
# 1. Deactivate first
sf agent deactivate \
  --api-name MyAgent \
  --target-org my-dev-org

# 2. Make changes to authoring bundle files

# 3. Validate changes
sf agent validate authoring-bundle \
  --api-name MyAgent \
  --target-org my-dev-org

# 4. Publish updates
sf agent publish authoring-bundle \
  --api-name MyAgent \
  --target-org my-dev-org

# 5. Reactivate
sf agent activate \
  --api-name MyAgent \
  --target-org my-dev-org
```

### CI/CD Pipeline Pattern

```bash
# In your CI/CD script
sf agent validate authoring-bundle --api-name $AGENT_NAME --target-org $TARGET_ORG
sf agent test run --api-name $TEST_NAME --wait 30 --result-format junit --output-dir ./test-results --target-org $TARGET_ORG
sf agent publish authoring-bundle --api-name $AGENT_NAME --target-org $TARGET_ORG
```

---

## Global Flags

These flags work with most commands:

| Flag | Description |
|------|-------------|
| `--target-org, -o` | Org alias or username (required) |
| `--api-version` | Override API version |
| `--json` | Output in JSON format |

---

## Validation

Before finalizing agent development, run against [checklists.md](checklists.md).

---

## Additional References

- [workflow.md](workflow.md) - Detailed step-by-step workflow
- [examples.md](examples.md) - Complete command examples
- [checklists.md](checklists.md) - Validation checklists
- [commands-reference.md](commands-reference.md) - Full command reference

## External Resources

- **Agentforce Documentation:** https://developer.salesforce.com/docs/einstein/genai/guide
- **SF CLI Agent Plugin:** https://github.com/salesforcecli/plugin-agent
- **Salesforce CLI Reference:** https://developer.salesforce.com/docs/atlas.en-us.sfdx_cli_reference.meta/sfdx_cli_reference/cli_reference_agent_commands_unified.htm
