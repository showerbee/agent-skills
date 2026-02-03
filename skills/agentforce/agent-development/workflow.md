# Agent Development Workflow

This document provides a detailed step-by-step workflow for developing Agentforce agents using the Salesforce CLI.

## Prerequisites

Before starting, ensure you have:

- [ ] Salesforce CLI installed (`sf --version`)
- [ ] Agent plugin installed (`sf plugins install @salesforce/plugin-agent`)
- [ ] Authenticated to a Salesforce org (`sf org login web --alias my-org`)
- [ ] Org has Agentforce enabled
- [ ] Appropriate permissions (System Administrator or Agent Builder)

---

## Workflow Overview

```
┌─────────────────────────────────────────────────────────────────────┐
│                    AGENT DEVELOPMENT LIFECYCLE                       │
├─────────────────────────────────────────────────────────────────────┤
│                                                                      │
│  ┌──────────┐    ┌──────────┐    ┌──────────┐    ┌──────────┐      │
│  │ 1. PLAN  │───>│ 2. SPEC  │───>│ 3. BUILD │───>│ 4. TEST  │      │
│  └──────────┘    └──────────┘    └──────────┘    └──────────┘      │
│       │                                                │             │
│       │         ┌──────────┐    ┌──────────┐          │             │
│       └────────>│ 5. DEPLOY│───>│ 6. MONITOR│<────────┘             │
│                 └──────────┘    └──────────┘                        │
│                                                                      │
└─────────────────────────────────────────────────────────────────────┘
```

---

## Phase 1: Planning

### 1.1 Define Agent Purpose

Document the following before generating any specs:

```markdown
## Agent Planning Document

**Agent Name:** [Human-readable name]
**API Name:** [DeveloperName format, no spaces]
**Type:** [customer | sales | service | custom]

### Role Description
[What is this agent responsible for? What tasks should it handle?]

### Company Context
- **Company Name:** [Your company name]
- **Description:** [Brief company description]
- **Website:** [Company website URL]

### Topics (Jobs the agent handles)
1. [Topic 1: e.g., "Answer product questions"]
2. [Topic 2: e.g., "Process refund requests"]
3. [Topic 3: e.g., "Schedule appointments"]

### Actions Required
- [ ] List Apex actions needed
- [ ] List Flow actions needed
- [ ] List external API integrations

### Success Criteria
- [ ] Agent correctly handles [scenario 1]
- [ ] Agent correctly handles [scenario 2]
- [ ] Response time under [X] seconds
```

### 1.2 Verify Org Readiness

```bash
# Check org connection
sf org display --target-org my-dev-org

# Verify Agentforce is enabled
sf data query --query "SELECT Id, DeveloperName FROM AIApplication LIMIT 1" --target-org my-dev-org
```

---

## Phase 2: Specification

### 2.1 Generate Agent Spec (Quick Mode)

For a basic spec with defaults:

```bash
sf agent generate agent-spec \
  --type customer \
  --role "Handle customer support inquiries" \
  --company-name "Acme Corp" \
  --company-description "Leading provider of cloud solutions" \
  --output-file ./specs/agent-spec.yaml \
  --target-org my-dev-org
```

### 2.2 Generate Agent Spec (Interactive Mode)

For a detailed, guided specification:

```bash
sf agent generate agent-spec \
  --full-interview \
  --output-file ./specs/agent-spec.yaml \
  --target-org my-dev-org
```

The interactive mode will prompt for:
- Agent type and role
- Company information
- Tone and personality
- Topic definitions
- Action mappings
- Grounding context

### 2.3 Review Generated Spec

Open and review `agent-spec.yaml`:

```yaml
# Example structure
agentSpec:
  name: SupportAgent
  type: customer
  role: Handle customer support inquiries
  company:
    name: Acme Corp
    description: Leading provider of cloud solutions
    website: https://acme.example.com
  topics:
    - name: ProductQuestions
      description: Answer questions about products
      actions:
        - getProductInfo
        - searchKnowledge
    - name: CaseManagement
      description: Create and update support cases
      actions:
        - createCase
        - updateCase
```

### 2.4 Customize Spec

Manually edit the YAML to:
- Add custom topics
- Configure specific actions
- Adjust grounding context
- Define escalation rules

---

## Phase 3: Build

### 3.1 Generate Authoring Bundle

Convert spec to deployable metadata:

```bash
sf agent generate authoring-bundle \
  --spec ./specs/agent-spec.yaml \
  --name "Customer Support Agent" \
  --api-name CustomerSupportAgent \
  --output-dir ./force-app/main/default \
  --target-org my-dev-org
```

### 3.2 Review Generated Files

The command creates:

```
force-app/main/default/
├── agents/
│   └── CustomerSupportAgent.agent-meta.xml
├── agentscript/
│   └── CustomerSupportAgent/
│       ├── ProductQuestions.agentscript
│       └── CaseManagement.agentscript
├── topics/
│   ├── ProductQuestions.topic-meta.xml
│   └── CaseManagement.topic-meta.xml
└── actions/
    └── [action definitions]
```

### 3.3 Customize Agent Script

Edit `.agentscript` files to refine agent behavior:

```agentscript
// ProductQuestions.agentscript
topic ProductQuestions {
    description: "Answer questions about our products"

    instruction: {
        "When users ask about products, search the knowledge base first."
        "If no relevant articles found, offer to connect with a specialist."
    }

    action getProductInfo {
        description: "Retrieve product details"
        // Action configuration
    }
}
```

### 3.4 Validate Bundle

Check for compilation errors:

```bash
sf agent validate authoring-bundle \
  --api-name CustomerSupportAgent \
  --target-org my-dev-org
```

**If errors occur:**
1. Read error message and location
2. Fix the Agent Script syntax
3. Re-validate until successful

---

## Phase 4: Test

### 4.1 Generate Test Spec

Create test cases from agent definition:

```bash
sf agent generate test-spec \
  --from-definition ./force-app/main/default/agents/CustomerSupportAgent.agent-meta.xml \
  --output-file ./specs/agent-test-spec.yaml
```

### 4.2 Customize Test Cases

Edit the test spec to add specific scenarios:

```yaml
testCases:
  - name: ProductInquiry
    utterance: "What are the features of Product X?"
    expectedTopic: ProductQuestions
    expectedActions:
      - getProductInfo
    expectedOutcome: "Agent provides product features"

  - name: CaseCreation
    utterance: "I need to report an issue with my order"
    expectedTopic: CaseManagement
    expectedActions:
      - createCase
    expectedOutcome: "Agent creates a support case"
```

### 4.3 Deploy Test to Org

```bash
sf agent test create \
  --spec ./specs/agent-test-spec.yaml \
  --api-name CustomerSupportAgentTest \
  --target-org my-dev-org
```

### 4.4 Run Tests

Execute the test suite:

```bash
sf agent test run \
  --api-name CustomerSupportAgentTest \
  --wait 30 \
  --result-format human \
  --verbose \
  --target-org my-dev-org
```

### 4.5 Review Results

**For passed tests:**
```bash
✓ ProductInquiry - PASS
✓ CaseCreation - PASS
```

**For failed tests:**
```bash
✗ RefundRequest - FAIL
  Expected topic: RefundProcessing
  Actual topic: CaseManagement
  Recommendation: Add RefundProcessing topic or update routing
```

### 4.6 Interactive Preview

Test conversationally:

```bash
# Simulated mode (safe for testing)
sf agent preview \
  --api-name CustomerSupportAgent \
  --target-org my-dev-org
```

Enter test utterances and verify responses:
```
You: What are the features of Product X?
Agent: [Response about Product X features]

You: I need help with my order
Agent: [Response offering case creation]
```

**For live testing (executes real actions):**
```bash
sf agent preview \
  --api-name CustomerSupportAgent \
  --use-live-actions \
  --target-org my-dev-org
```

---

## Phase 5: Deploy

### 5.1 Publish to Target Org

```bash
sf agent publish authoring-bundle \
  --api-name CustomerSupportAgent \
  --target-org my-dev-org
```

### 5.2 Activate Agent

Make the agent available to users:

```bash
sf agent activate \
  --api-name CustomerSupportAgent \
  --target-org my-dev-org
```

### 5.3 Verify Deployment

```bash
# List agents in org
sf data query \
  --query "SELECT Id, DeveloperName, Status FROM BotDefinition" \
  --target-org my-dev-org

# Check agent is active
sf agent preview \
  --api-name CustomerSupportAgent \
  --target-org my-dev-org
```

---

## Phase 6: Monitor & Iterate

### 6.1 Monitor Performance

Use Salesforce reporting to track:
- Conversation volumes
- Resolution rates
- Escalation rates
- User satisfaction

### 6.2 Update Agent

When changes are needed:

```bash
# 1. Deactivate first
sf agent deactivate --api-name CustomerSupportAgent --target-org my-dev-org

# 2. Make changes to authoring bundle

# 3. Validate
sf agent validate authoring-bundle --api-name CustomerSupportAgent --target-org my-dev-org

# 4. Publish updates
sf agent publish authoring-bundle --api-name CustomerSupportAgent --target-org my-dev-org

# 5. Reactivate
sf agent activate --api-name CustomerSupportAgent --target-org my-dev-org
```

### 6.3 Regression Testing

After updates, run test suite:

```bash
sf agent test run \
  --api-name CustomerSupportAgentTest \
  --wait 30 \
  --result-format junit \
  --output-dir ./test-results \
  --target-org my-dev-org
```

---

## Environment Promotion

### Sandbox to Production

```bash
# 1. Export from sandbox
sf agent generate template \
  --agent-file ./force-app/main/default/agents/CustomerSupportAgent.agent-meta.xml \
  --agent-version 1.0

# 2. Deploy to production
sf agent publish authoring-bundle \
  --api-name CustomerSupportAgent \
  --target-org production-org

# 3. Run smoke tests
sf agent test run \
  --api-name CustomerSupportAgentTest \
  --target-org production-org

# 4. Activate in production
sf agent activate \
  --api-name CustomerSupportAgent \
  --target-org production-org
```

---

## Troubleshooting

### Common Issues

| Issue | Solution |
|-------|----------|
| "Agent not found" | Verify API name matches exactly |
| "Validation failed" | Check Agent Script syntax errors |
| "Cannot activate" | Ensure agent is published first |
| "Test timeout" | Increase `--wait` value |
| "Permission denied" | Check user has Agent Builder permission |

### Debug Mode

Enable debug logging:

```bash
sf agent preview \
  --api-name CustomerSupportAgent \
  --apex-debug \
  --output-dir ./debug-logs \
  --target-org my-dev-org
```

Review logs in `./debug-logs/` for:
- Action invocations
- Response generation
- Error details

---

## Best Practices

1. **Version control all specs** - Keep YAML specs in git
2. **Use meaningful API names** - PascalCase, descriptive
3. **Test before activating** - Always run test suite first
4. **Document topics clearly** - Help the agent route correctly
5. **Start simple** - Begin with 2-3 topics, expand gradually
6. **Monitor after deployment** - Watch for unexpected behaviors
7. **Iterate based on data** - Use conversation logs to improve
