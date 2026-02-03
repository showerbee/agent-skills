# Agent Development Checklists

Use these checklists to validate your Agentforce agent at each stage of development.

---

## Pre-Development Checklist

Before starting agent development:

- [ ] **Salesforce CLI installed** - Run `sf --version` to verify
- [ ] **Agent plugin installed** - Run `sf plugins | grep agent` to verify
- [ ] **Authenticated to org** - Run `sf org display --target-org <alias>` to verify
- [ ] **Agentforce enabled** - Check Setup > Agentforce in the org
- [ ] **Permissions assigned** - User has "Agent Builder" or "System Administrator" profile
- [ ] **Project structure ready** - SFDX project with `force-app/main/default/` directory

---

## Agent Specification Checklist

When generating or reviewing an agent spec:

### Required Fields
- [ ] **Agent type defined** - customer, sales, service, or custom
- [ ] **Role description** - Clear, concise description of agent purpose
- [ ] **Company name** - For grounding context
- [ ] **Company description** - Brief company overview
- [ ] **At least one topic** - Agents need topics to route conversations

### Quality Checks
- [ ] **Topics are distinct** - No overlapping responsibilities
- [ ] **Topic descriptions are specific** - Help routing accuracy
- [ ] **Actions are mapped** - Each topic has relevant actions
- [ ] **Escalation path defined** - How to hand off to humans

### Spec File Validation
```bash
# Validate YAML syntax
cat ./agent-spec.yaml | python -c "import sys, yaml; yaml.safe_load(sys.stdin)"
```

---

## Authoring Bundle Checklist

After generating the authoring bundle:

### File Structure
- [ ] **Agent metadata exists** - `agents/<ApiName>.agent-meta.xml`
- [ ] **Topics defined** - `topics/<TopicName>.topic-meta.xml` for each topic
- [ ] **Agent Script files** - `agentscript/<AgentName>/*.agentscript`
- [ ] **Actions configured** - Flow/Apex actions referenced exist

### Agent Script Quality
- [ ] **Each topic has instructions** - Guide agent behavior
- [ ] **Actions have descriptions** - Clear purpose for each action
- [ ] **No syntax errors** - Validated with `sf agent validate`
- [ ] **Consistent naming** - PascalCase for names, camelCase for actions

### Validation Command
```bash
sf agent validate authoring-bundle \
  --api-name <AgentApiName> \
  --target-org <org-alias>
```

Expected output: `Validation successful`

---

## Testing Checklist

Before deploying to production:

### Test Coverage
- [ ] **Happy path tests** - Standard user interactions
- [ ] **Edge case tests** - Unusual inputs, empty values
- [ ] **Error handling tests** - Invalid requests, system errors
- [ ] **Escalation tests** - Handoff to human agents
- [ ] **Multi-turn tests** - Conversations with context

### Test Spec Quality
- [ ] **Realistic utterances** - How users actually speak
- [ ] **Expected topics mapped** - Verify routing accuracy
- [ ] **Expected actions defined** - Verify correct action invocation
- [ ] **Expected outcomes clear** - What success looks like

### Test Execution
```bash
# Run tests
sf agent test run \
  --api-name <TestApiName> \
  --wait 60 \
  --result-format human \
  --verbose \
  --target-org <org-alias>
```

### Minimum Test Results
- [ ] **All tests pass** - 100% pass rate for production
- [ ] **Topic routing accurate** - >95% correct routing
- [ ] **Actions execute correctly** - Expected actions triggered
- [ ] **Response quality acceptable** - Responses are helpful

---

## Preview Testing Checklist

During interactive preview:

### Simulated Mode Tests
- [ ] **Basic greeting works** - Agent responds appropriately
- [ ] **Topic routing correct** - Utterances go to right topics
- [ ] **Multi-turn works** - Agent maintains context
- [ ] **Clarifying questions asked** - Agent seeks needed info
- [ ] **Escalation triggers** - "Talk to human" works

### Live Mode Tests (with `--use-live-actions`)
- [ ] **Actions execute** - Real data is created/updated
- [ ] **Data integrity** - Actions don't corrupt data
- [ ] **Error handling** - Failures are handled gracefully
- [ ] **Performance acceptable** - Responses within SLA

### Preview Command
```bash
# Simulated
sf agent preview --api-name <AgentApiName> --target-org <org-alias>

# Live
sf agent preview --api-name <AgentApiName> --use-live-actions --target-org <org-alias>
```

---

## Deployment Checklist

Before activating in production:

### Pre-Deployment
- [ ] **All tests pass** - In target environment
- [ ] **Dependencies deployed** - Flows, Apex, permissions
- [ ] **Rollback plan documented** - How to revert if issues
- [ ] **Stakeholders notified** - Users know about new agent

### Deployment Commands
```bash
# Validate
sf agent validate authoring-bundle --api-name <ApiName> --target-org <org-alias>

# Deploy
sf agent publish authoring-bundle --api-name <ApiName> --target-org <org-alias>

# Activate
sf agent activate --api-name <ApiName> --target-org <org-alias>
```

### Post-Deployment
- [ ] **Agent is active** - Status shows "Active"
- [ ] **Preview works** - Can interact with agent
- [ ] **Users can access** - Appropriate permissions set
- [ ] **Monitoring configured** - Logging and alerts set up

---

## Update Checklist

When modifying an existing agent:

### Pre-Update
- [ ] **Deactivate agent** - `sf agent deactivate --api-name <ApiName>`
- [ ] **Backup current state** - Export current configuration
- [ ] **Document changes** - What's being modified and why

### During Update
- [ ] **Make changes** - Update authoring bundle files
- [ ] **Validate** - Run `sf agent validate authoring-bundle`
- [ ] **Test** - Run test suite with new changes

### Post-Update
- [ ] **Publish changes** - `sf agent publish authoring-bundle`
- [ ] **Run regression tests** - Ensure existing functionality works
- [ ] **Reactivate** - `sf agent activate --api-name <ApiName>`
- [ ] **Verify in preview** - Manual testing of changes

---

## Security Checklist

Security considerations for agents:

### Data Access
- [ ] **Principle of least privilege** - Agent only accesses needed data
- [ ] **Sensitive data masked** - PII not exposed in responses
- [ ] **Audit logging enabled** - Actions are logged
- [ ] **Data retention configured** - Conversation data lifecycle

### Action Security
- [ ] **Actions validate inputs** - No injection vulnerabilities
- [ ] **Actions use sharing rules** - Respect org security model
- [ ] **No hardcoded credentials** - Use named credentials
- [ ] **External APIs secured** - Use OAuth, API keys protected

### User Access
- [ ] **Permission sets configured** - Control who uses agent
- [ ] **Rate limiting considered** - Prevent abuse
- [ ] **Terms of service** - Users acknowledge AI interaction

---

## Performance Checklist

Performance considerations:

### Response Time
- [ ] **Actions optimized** - No unnecessary queries
- [ ] **Caching configured** - For frequently accessed data
- [ ] **Async where possible** - Long operations don't block

### Scalability
- [ ] **Load tested** - Verified under expected volume
- [ ] **Limits understood** - Know API and governor limits
- [ ] **Monitoring in place** - Alert on performance degradation

---

## Go-Live Checklist

Final checklist before production launch:

### Technical Readiness
- [ ] All above checklists completed
- [ ] Production deployment successful
- [ ] Agent activated in production
- [ ] Monitoring and alerting configured
- [ ] Rollback procedure tested

### Business Readiness
- [ ] Documentation complete for users
- [ ] Support team trained on agent capabilities
- [ ] Escalation procedures documented
- [ ] Success metrics defined
- [ ] Feedback mechanism in place

### Communication
- [ ] Launch announcement prepared
- [ ] User training scheduled
- [ ] Support FAQ updated
- [ ] Known limitations documented

---

## Quick Validation Commands

Copy-paste these commands for quick validation:

```bash
# Check CLI and plugin
sf --version && sf plugins | grep agent

# Validate agent bundle
sf agent validate authoring-bundle --api-name $AGENT_NAME --target-org $ORG

# Run tests
sf agent test run --api-name ${AGENT_NAME}Test --wait 60 --target-org $ORG

# Quick preview test
sf agent preview --api-name $AGENT_NAME --target-org $ORG
```
