# Agentforce CLI Commands Reference

Complete reference for all `sf agent` commands.

---

## Command Overview

| Command | Description |
|---------|-------------|
| `sf agent activate` | Activate an agent in an org |
| `sf agent deactivate` | Deactivate an agent |
| `sf agent create` | Create agent from spec (legacy) |
| `sf agent generate agent-spec` | Generate agent specification YAML |
| `sf agent generate authoring-bundle` | Generate authoring bundle from spec |
| `sf agent generate template` | Generate agent template for packages |
| `sf agent generate test-spec` | Generate test specification YAML |
| `sf agent validate authoring-bundle` | Validate Agent Script compilation |
| `sf agent publish authoring-bundle` | Publish bundle to create/update agent |
| `sf agent preview` | Interactive agent conversation |
| `sf agent test create` | Create agent test in org |
| `sf agent test list` | List available agent tests |
| `sf agent test run` | Run agent test |
| `sf agent test results` | Get test results |
| `sf agent test resume` | Resume a running test |

---

## Agent Lifecycle Commands

### sf agent activate

Activates an agent in an org, making it available to users.

```bash
sf agent activate [flags]
```

**Flags:**
| Flag | Description | Required |
|------|-------------|----------|
| `-o, --target-org` | Target org alias or username | Yes |
| `-n, --api-name` | API name of the agent | No |
| `--api-version` | Override API version | No |
| `--json` | Output in JSON format | No |

**Example:**
```bash
sf agent activate --api-name CustomerSupport --target-org my-org
```

**Notes:**
- Agent must be published before activation
- An active agent is required for preview and production use

---

### sf agent deactivate

Deactivates an agent, making it unavailable to users.

```bash
sf agent deactivate [flags]
```

**Flags:**
| Flag | Description | Required |
|------|-------------|----------|
| `-o, --target-org` | Target org alias or username | Yes |
| `-n, --api-name` | API name of the agent | No |
| `--api-version` | Override API version | No |
| `--json` | Output in JSON format | No |

**Example:**
```bash
sf agent deactivate --api-name CustomerSupport --target-org my-org
```

**Notes:**
- Must deactivate before making changes to the agent
- Active conversations may be interrupted

---

### sf agent create

Creates an agent using a local agent spec file. **(Not recommended; use authoring bundles instead)**

```bash
sf agent create [flags]
```

**Flags:**
| Flag | Description | Required |
|------|-------------|----------|
| `-o, --target-org` | Target org alias or username | Yes |
| `--name` | Agent display name | No |
| `--api-name` | Agent API name | No |
| `--spec` | Path to agent spec file | No |
| `--preview` | Preview without creating | No |
| `--api-version` | Override API version | No |
| `--json` | Output in JSON format | No |

**Example:**
```bash
sf agent create --spec ./agent-spec.yaml --name "My Agent" --target-org my-org
```

---

## Generation Commands

### sf agent generate agent-spec

Generates a YAML file describing agent capabilities.

```bash
sf agent generate agent-spec [flags]
```

**Flags:**
| Flag | Description | Required |
|------|-------------|----------|
| `-o, --target-org` | Target org alias or username | Yes |
| `--type` | Agent type (customer, sales, service, custom) | No |
| `--role` | Agent role description | No |
| `--company-name` | Company name for grounding | No |
| `--company-description` | Company description | No |
| `--company-website` | Company website URL | No |
| `--max-topics` | Maximum topics to generate | No |
| `--agent-user` | User to run agent as | No |
| `--tone` | Agent tone/personality | No |
| `-f, --output-file` | Output file path | No |
| `--full-interview` | Enable interactive mode | No |
| `--spec` | Existing spec to extend | No |
| `--grounding-context` | Additional grounding context | No |
| `--prompt-template` | Custom prompt template | No |
| `--force-overwrite` | Overwrite existing file | No |
| `--api-version` | Override API version | No |
| `--json` | Output in JSON format | No |

**Examples:**
```bash
# Quick generation
sf agent generate agent-spec \
  --type customer \
  --role "Handle support requests" \
  --company-name "Acme Corp" \
  --output-file ./agent-spec.yaml \
  --target-org my-org

# Interactive mode
sf agent generate agent-spec \
  --full-interview \
  --output-file ./agent-spec.yaml \
  --target-org my-org
```

---

### sf agent generate authoring-bundle

Generates an authoring bundle from an agent spec file.

```bash
sf agent generate authoring-bundle [flags]
```

**Flags:**
| Flag | Description | Required |
|------|-------------|----------|
| `-o, --target-org` | Target org alias or username | Yes |
| `-f, --spec` | Path to agent spec file | No |
| `-n, --name` | Agent display name | No |
| `--api-name` | Agent API name | No |
| `-d, --output-dir` | Output directory | No |
| `--api-version` | Override API version | No |
| `--json` | Output in JSON format | No |

**Example:**
```bash
sf agent generate authoring-bundle \
  --spec ./agent-spec.yaml \
  --name "Customer Support" \
  --api-name CustomerSupport \
  --output-dir ./force-app/main/default \
  --target-org my-org
```

**Notes:**
- The generated Agent Script is a first draft
- Review and customize before publishing

---

### sf agent generate template

Generates agent templates for managed packages.

```bash
sf agent generate template [flags]
```

**Flags:**
| Flag | Description | Required |
|------|-------------|----------|
| `-f, --agent-file` | Path to agent metadata file | Yes |
| `--agent-version` | Version number for template | Yes |
| `--api-version` | Override API version | No |
| `--json` | Output in JSON format | No |

**Example:**
```bash
sf agent generate template \
  --agent-file ./force-app/main/default/agents/MyAgent.agent-meta.xml \
  --agent-version 1.0
```

---

### sf agent generate test-spec

Generates a YAML file with test cases for an agent.

```bash
sf agent generate test-spec [flags]
```

**Flags:**
| Flag | Description | Required |
|------|-------------|----------|
| `-f, --output-file` | Output file path | No |
| `-d, --from-definition` | Agent definition file path | No |
| `--force-overwrite` | Overwrite existing file | No |
| `--json` | Output in JSON format | No |

**Example:**
```bash
sf agent generate test-spec \
  --from-definition ./force-app/main/default/agents/MyAgent.agent-meta.xml \
  --output-file ./agent-test-spec.yaml
```

**Notes:**
- No org connection required
- Review and customize generated test cases

---

## Validation & Publishing Commands

### sf agent validate authoring-bundle

Validates that an authoring bundle's Agent Script compiles successfully.

```bash
sf agent validate authoring-bundle [flags]
```

**Flags:**
| Flag | Description | Required |
|------|-------------|----------|
| `-o, --target-org` | Target org alias or username | Yes |
| `-n, --api-name` | Agent API name | No |
| `--api-version` | Override API version | No |
| `--json` | Output in JSON format | No |

**Example:**
```bash
sf agent validate authoring-bundle \
  --api-name CustomerSupport \
  --target-org my-org
```

**Output on error:**
```
Validation failed:
  Error: Syntax error in ProductQuestions.agentscript
  Line: 15
  Description: Unexpected token 'action'
```

---

### sf agent publish authoring-bundle

Publishes an authoring bundle, creating or updating an agent.

```bash
sf agent publish authoring-bundle [flags]
```

**Flags:**
| Flag | Description | Required |
|------|-------------|----------|
| `-o, --target-org` | Target org alias or username | Yes |
| `-n, --api-name` | Agent API name | No |
| `--skip-retrieve` | Skip retrieving updated metadata | No |
| `--api-version` | Override API version | No |
| `--json` | Output in JSON format | No |

**Example:**
```bash
sf agent publish authoring-bundle \
  --api-name CustomerSupport \
  --target-org my-org
```

**Notes:**
- Automatically validates before publishing
- Creates agent if it doesn't exist, updates if it does

---

## Preview Command

### sf agent preview

Enables natural language conversation with an agent for testing.

```bash
sf agent preview [flags]
```

**Flags:**
| Flag | Description | Required |
|------|-------------|----------|
| `-o, --target-org` | Target org alias or username | Yes |
| `-n, --api-name` | Agent API name | No |
| `--authoring-bundle` | Path to authoring bundle | No |
| `-d, --output-dir` | Output directory for logs | No |
| `-x, --apex-debug` | Enable Apex debugging | No |
| `--use-live-actions` | Execute actual actions | No |
| `--api-version` | Override API version | No |
| `--json` | Output in JSON format | No |

**Examples:**
```bash
# Simulated mode (default)
sf agent preview \
  --api-name CustomerSupport \
  --target-org my-org

# Live mode with actual actions
sf agent preview \
  --api-name CustomerSupport \
  --use-live-actions \
  --target-org my-org

# With debugging
sf agent preview \
  --api-name CustomerSupport \
  --apex-debug \
  --output-dir ./debug-logs \
  --target-org my-org
```

**Notes:**
- CLI equivalent of Agentforce Builder Preview panel
- Agent must be active for preview
- Use simulated mode for safe testing

---

## Testing Commands

### sf agent test create

Creates an agent test in an org using a test spec file.

```bash
sf agent test create [flags]
```

**Flags:**
| Flag | Description | Required |
|------|-------------|----------|
| `-o, --target-org` | Target org alias or username | Yes |
| `--spec` | Path to test spec file | No |
| `--api-name` | Test API name | No |
| `--preview` | Preview without creating | No |
| `--force-overwrite` | Overwrite existing test | No |
| `--api-version` | Override API version | No |
| `--json` | Output in JSON format | No |

**Example:**
```bash
sf agent test create \
  --spec ./agent-test-spec.yaml \
  --api-name CustomerSupportTest \
  --target-org my-org
```

---

### sf agent test list

Lists available agent tests in an org.

```bash
sf agent test list [flags]
```

**Flags:**
| Flag | Description | Required |
|------|-------------|----------|
| `-o, --target-org` | Target org alias or username | Yes |
| `--api-version` | Override API version | No |
| `--json` | Output in JSON format | No |

**Example:**
```bash
sf agent test list --target-org my-org
```

**Output:**
```
Name                      ID                  Created Date
────────────────────────  ──────────────────  ────────────────
CustomerSupportTest       0Atxx0000000001     2024-01-15
SalesAssistantTest        0Atxx0000000002     2024-01-10
```

---

### sf agent test run

Starts an agent test in an org.

```bash
sf agent test run [flags]
```

**Flags:**
| Flag | Description | Required |
|------|-------------|----------|
| `-o, --target-org` | Target org alias or username | Yes |
| `-n, --api-name` | Test API name | No |
| `-w, --wait` | Minutes to wait for completion | No |
| `--result-format` | Output format (json, human, junit, tap) | No |
| `-d, --output-dir` | Output directory for results | No |
| `--verbose` | Show detailed output | No |
| `--api-version` | Override API version | No |
| `--json` | Output in JSON format | No |

**Examples:**
```bash
# Human-readable output
sf agent test run \
  --api-name CustomerSupportTest \
  --wait 60 \
  --result-format human \
  --verbose \
  --target-org my-org

# JUnit format for CI/CD
sf agent test run \
  --api-name CustomerSupportTest \
  --wait 120 \
  --result-format junit \
  --output-dir ./test-results \
  --target-org my-org
```

---

### sf agent test results

Retrieves results from a completed test run.

```bash
sf agent test results [flags]
```

**Flags:**
| Flag | Description | Required |
|------|-------------|----------|
| `-o, --target-org` | Target org alias or username | Yes |
| `-i, --job-id` | Test run job ID | Yes |
| `--result-format` | Output format (json, human, junit, tap) | No |
| `-d, --output-dir` | Output directory for results | No |
| `--verbose` | Show detailed output | No |
| `--api-version` | Override API version | No |
| `--json` | Output in JSON format | No |

**Example:**
```bash
sf agent test results \
  --job-id 0Axxxxxxxxxxxxxxx \
  --result-format human \
  --verbose \
  --target-org my-org
```

---

### sf agent test resume

Resumes a previously started agent test to view results.

```bash
sf agent test resume [flags]
```

**Flags:**
| Flag | Description | Required |
|------|-------------|----------|
| `-o, --target-org` | Target org alias or username | Yes |
| `-i, --job-id` | Test run job ID | No |
| `-r, --use-most-recent` | Use most recent test run | No |
| `-w, --wait` | Minutes to wait for completion | No |
| `--result-format` | Output format (json, human, junit, tap) | No |
| `-d, --output-dir` | Output directory for results | No |
| `--verbose` | Show detailed output | No |
| `--api-version` | Override API version | No |
| `--json` | Output in JSON format | No |

**Examples:**
```bash
# Resume specific test
sf agent test resume \
  --job-id 0Axxxxxxxxxxxxxxx \
  --wait 30 \
  --target-org my-org

# Resume most recent test
sf agent test resume \
  --use-most-recent \
  --wait 30 \
  --target-org my-org
```

---

## Global Flags

These flags are available for all commands:

| Flag | Description |
|------|-------------|
| `--json` | Format output as JSON |
| `--help` | Show help for command |

---

## Exit Codes

| Code | Meaning |
|------|---------|
| 0 | Success |
| 1 | General error |
| 2 | Invalid arguments |
| 68 | Request timeout |

---

## Environment Variables

| Variable | Description |
|----------|-------------|
| `SF_TARGET_ORG` | Default target org |
| `SF_API_VERSION` | Default API version |

---

## Related Documentation

- [Salesforce CLI Setup Guide](https://developer.salesforce.com/docs/atlas.en-us.sfdx_setup.meta/sfdx_setup)
- [Agentforce Developer Guide](https://developer.salesforce.com/docs/einstein/genai/guide)
- [Agent Plugin GitHub](https://github.com/salesforcecli/plugin-agent)
