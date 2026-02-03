# Agent Development Examples

Complete prompt and command examples for Agentforce agent development.

---

## Example 1: Customer Support Agent

### Prompt
> "Create a customer support agent for Acme Corp that handles product questions, case management, and refund requests."

### Solution

**Step 1: Generate spec**
```bash
sf agent generate agent-spec \
  --type customer \
  --role "Handle customer support inquiries including product questions, case management, and refund requests" \
  --company-name "Acme Corp" \
  --company-description "Enterprise software solutions provider serving Fortune 500 companies" \
  --company-website "https://acme.example.com" \
  --max-topics 3 \
  --output-file ./specs/support-agent-spec.yaml \
  --target-org dev-org
```

**Step 2: Generate authoring bundle**
```bash
sf agent generate authoring-bundle \
  --spec ./specs/support-agent-spec.yaml \
  --name "Acme Customer Support" \
  --api-name AcmeCustomerSupport \
  --output-dir ./force-app/main/default \
  --target-org dev-org
```

**Step 3: Validate**
```bash
sf agent validate authoring-bundle \
  --api-name AcmeCustomerSupport \
  --target-org dev-org
```

**Step 4: Publish**
```bash
sf agent publish authoring-bundle \
  --api-name AcmeCustomerSupport \
  --target-org dev-org
```

**Step 5: Activate**
```bash
sf agent activate \
  --api-name AcmeCustomerSupport \
  --target-org dev-org
```

---

## Example 2: Sales Assistant Agent

### Prompt
> "Build a sales agent that helps reps with lead qualification, opportunity updates, and quote generation."

### Solution

```bash
# Generate spec with full interview for detailed configuration
sf agent generate agent-spec \
  --type sales \
  --role "Assist sales representatives with lead qualification, opportunity management, and quote generation" \
  --company-name "TechSales Inc" \
  --company-description "B2B technology sales enablement company" \
  --full-interview \
  --output-file ./specs/sales-agent-spec.yaml \
  --target-org dev-org

# Generate authoring bundle
sf agent generate authoring-bundle \
  --spec ./specs/sales-agent-spec.yaml \
  --name "Sales Assistant" \
  --api-name SalesAssistant \
  --output-dir ./force-app/main/default \
  --target-org dev-org

# Validate and publish in one flow
sf agent validate authoring-bundle --api-name SalesAssistant --target-org dev-org && \
sf agent publish authoring-bundle --api-name SalesAssistant --target-org dev-org && \
sf agent activate --api-name SalesAssistant --target-org dev-org
```

---

## Example 3: Testing an Agent

### Prompt
> "Create and run tests for my customer support agent."

### Solution

**Step 1: Generate test spec**
```bash
sf agent generate test-spec \
  --from-definition ./force-app/main/default/agents/AcmeCustomerSupport.agent-meta.xml \
  --output-file ./specs/support-agent-test.yaml
```

**Step 2: Review and customize test cases**

Edit `./specs/support-agent-test.yaml`:
```yaml
testCases:
  - name: ProductFeatureInquiry
    utterance: "What features does the Enterprise plan include?"
    expectedTopic: ProductQuestions
    expectedOutcome: "Agent lists Enterprise plan features"

  - name: ReportIssue
    utterance: "I'm having trouble logging into my account"
    expectedTopic: CaseManagement
    expectedActions:
      - createCase
    expectedOutcome: "Agent creates a support case"

  - name: RefundRequest
    utterance: "I want to cancel and get a refund"
    expectedTopic: RefundProcessing
    expectedActions:
      - checkEligibility
      - processRefund
    expectedOutcome: "Agent processes refund request"

  - name: Escalation
    utterance: "I want to speak to a human"
    expectedTopic: Escalation
    expectedOutcome: "Agent transfers to human agent"
```

**Step 3: Create test in org**
```bash
sf agent test create \
  --spec ./specs/support-agent-test.yaml \
  --api-name AcmeCustomerSupportTest \
  --target-org dev-org
```

**Step 4: Run tests**
```bash
sf agent test run \
  --api-name AcmeCustomerSupportTest \
  --wait 60 \
  --result-format human \
  --verbose \
  --target-org dev-org
```

**Expected output:**
```
Running agent test: AcmeCustomerSupportTest
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Test Results:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
✓ ProductFeatureInquiry                    PASS
✓ ReportIssue                              PASS
✓ RefundRequest                            PASS
✓ Escalation                               PASS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Total: 4 | Passed: 4 | Failed: 0
```

---

## Example 4: Interactive Preview

### Prompt
> "Test my agent interactively before going live."

### Solution

**Simulated mode (no actual actions):**
```bash
sf agent preview \
  --api-name AcmeCustomerSupport \
  --target-org dev-org
```

**Interactive session:**
```
Agentforce Preview - AcmeCustomerSupport (Simulated Mode)
Type 'exit' to quit, 'clear' to reset conversation
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

You: Hi, I have a question about my recent order

Agent: Hello! I'd be happy to help you with your order. Could you please
       provide your order number so I can look up the details?

You: It's ORDER-12345

Agent: Thank you! I found your order ORDER-12345 for the Professional
       subscription placed on January 15th. What would you like to know
       about this order?

You: When will it ship?

Agent: Your order ORDER-12345 is a digital subscription and doesn't
       require shipping. Your subscription is already active and you
       should have received login credentials via email. Would you like
       me to resend the activation email?

You: Yes please

Agent: [Simulated] I would send the activation email to john@example.com.
       Is there anything else I can help you with?

You: exit
```

**Live mode (executes real actions):**
```bash
sf agent preview \
  --api-name AcmeCustomerSupport \
  --use-live-actions \
  --target-org dev-org
```

---

## Example 5: Update Existing Agent

### Prompt
> "Add a new topic for handling subscription upgrades to my existing support agent."

### Solution

**Step 1: Deactivate the agent**
```bash
sf agent deactivate \
  --api-name AcmeCustomerSupport \
  --target-org dev-org
```

**Step 2: Update the authoring bundle**

Add new topic file `./force-app/main/default/agentscript/AcmeCustomerSupport/SubscriptionUpgrades.agentscript`:
```agentscript
topic SubscriptionUpgrades {
    description: "Handle subscription plan upgrades and tier changes"

    instruction: {
        "When users want to upgrade, first show available plans."
        "Highlight the benefits of upgrading."
        "Process the upgrade after user confirmation."
    }

    action getAvailablePlans {
        description: "Retrieve available subscription plans"
        type: flow
        flowName: Get_Subscription_Plans
    }

    action processUpgrade {
        description: "Process subscription upgrade"
        type: flow
        flowName: Process_Subscription_Upgrade
    }
}
```

**Step 3: Validate changes**
```bash
sf agent validate authoring-bundle \
  --api-name AcmeCustomerSupport \
  --target-org dev-org
```

**Step 4: Publish updates**
```bash
sf agent publish authoring-bundle \
  --api-name AcmeCustomerSupport \
  --target-org dev-org
```

**Step 5: Update tests**
```bash
# Add test case for new topic
sf agent test create \
  --spec ./specs/support-agent-test-updated.yaml \
  --api-name AcmeCustomerSupportTest \
  --force-overwrite \
  --target-org dev-org

# Run updated tests
sf agent test run \
  --api-name AcmeCustomerSupportTest \
  --wait 60 \
  --target-org dev-org
```

**Step 6: Reactivate**
```bash
sf agent activate \
  --api-name AcmeCustomerSupport \
  --target-org dev-org
```

---

## Example 6: CI/CD Pipeline

### Prompt
> "Set up automated deployment for my agent in a CI/CD pipeline."

### Solution

**GitHub Actions workflow:**
```yaml
# .github/workflows/agent-deploy.yml
name: Deploy Agentforce Agent

on:
  push:
    branches: [main]
    paths:
      - 'force-app/main/default/agents/**'
      - 'force-app/main/default/agentscript/**'

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4

      - name: Install Salesforce CLI
        run: npm install -g @salesforce/cli

      - name: Install Agent Plugin
        run: sf plugins install @salesforce/plugin-agent

      - name: Authenticate
        run: |
          echo "${{ secrets.SFDX_AUTH_URL }}" > auth.txt
          sf org login sfdx-url --sfdx-url-file auth.txt --alias target-org

      - name: Validate Agent Bundle
        run: |
          sf agent validate authoring-bundle \
            --api-name ${{ vars.AGENT_API_NAME }} \
            --target-org target-org

      - name: Run Agent Tests
        run: |
          sf agent test run \
            --api-name ${{ vars.AGENT_TEST_NAME }} \
            --wait 120 \
            --result-format junit \
            --output-dir ./test-results \
            --target-org target-org

      - name: Upload Test Results
        uses: actions/upload-artifact@v4
        if: always()
        with:
          name: agent-test-results
          path: ./test-results

      - name: Publish Agent
        if: success()
        run: |
          sf agent publish authoring-bundle \
            --api-name ${{ vars.AGENT_API_NAME }} \
            --target-org target-org
```

---

## Example 7: Managed Package Template

### Prompt
> "Create a template from my agent for distribution in a managed package."

### Solution

```bash
# Generate template for packaging
sf agent generate template \
  --agent-file ./force-app/main/default/agents/AcmeCustomerSupport.agent-meta.xml \
  --agent-version 1.0

# The template can be included in your managed package
# and installed in subscriber orgs
```

---

## Example 8: Debug Agent Issues

### Prompt
> "My agent isn't routing to the correct topic. How do I debug?"

### Solution

**Step 1: Enable debug logging**
```bash
sf agent preview \
  --api-name AcmeCustomerSupport \
  --apex-debug \
  --output-dir ./debug-logs \
  --target-org dev-org
```

**Step 2: Test the problematic utterance**
```
You: I want to upgrade my subscription

Agent: [Response]
```

**Step 3: Review debug logs**
```bash
# Check the debug output
cat ./debug-logs/agent-preview-*.log
```

**Debug log output:**
```
[DEBUG] Utterance received: "I want to upgrade my subscription"
[DEBUG] Topic routing scores:
  - ProductQuestions: 0.23
  - CaseManagement: 0.45
  - RefundProcessing: 0.12
  - SubscriptionUpgrades: 0.89  <-- Highest
[DEBUG] Selected topic: SubscriptionUpgrades
[DEBUG] Executing action: getAvailablePlans
```

**Step 4: If routing is wrong, improve topic descriptions**

Update the topic instruction to be more specific:
```agentscript
topic SubscriptionUpgrades {
    description: "Handle subscription upgrades, plan changes, tier upgrades, and account expansion requests"

    instruction: {
        "This topic handles: upgrade, plan change, tier change, expand subscription"
        "Route here when users mention: upgrade, better plan, more features, higher tier"
    }
}
```

---

## Example 9: Bulk Test Runs

### Prompt
> "Run tests across multiple agents and aggregate results."

### Solution

```bash
#!/bin/bash
# run-all-agent-tests.sh

AGENTS=("CustomerSupport" "SalesAssistant" "ServiceBot")
TARGET_ORG="dev-org"
OUTPUT_DIR="./test-results"

mkdir -p $OUTPUT_DIR

for agent in "${AGENTS[@]}"; do
    echo "Running tests for ${agent}..."

    sf agent test run \
        --api-name "${agent}Test" \
        --wait 120 \
        --result-format junit \
        --output-dir "${OUTPUT_DIR}/${agent}" \
        --target-org $TARGET_ORG

    if [ $? -eq 0 ]; then
        echo "✓ ${agent} tests passed"
    else
        echo "✗ ${agent} tests failed"
    fi
done

echo "Test results saved to ${OUTPUT_DIR}"
```

---

## Example 10: JSON Output for Automation

### Prompt
> "Get machine-readable output for scripting."

### Solution

```bash
# Get agent list as JSON
sf agent test list --target-org dev-org --json | jq '.result'

# Run test with JSON output
sf agent test run \
  --api-name AcmeCustomerSupportTest \
  --wait 60 \
  --result-format json \
  --target-org dev-org \
  --json > test-results.json

# Parse results
cat test-results.json | jq '.result.testResults[] | {name: .testCaseName, status: .status}'
```

**Output:**
```json
{
  "name": "ProductFeatureInquiry",
  "status": "PASS"
}
{
  "name": "ReportIssue",
  "status": "PASS"
}
{
  "name": "RefundRequest",
  "status": "PASS"
}
```
