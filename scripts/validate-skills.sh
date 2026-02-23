#!/bin/bash
# SLDS Skills Validation Script
# Run this to verify skills structure is correct

set -e

SKILLS_DIR="skills/slds"
CORPUS_DIR="$SKILLS_DIR/_corpus"
CORE_DIR="$SKILLS_DIR/core"

echo "=== SLDS Skills Validation ==="
echo ""

# Check 1: Corpus symlinks exist and resolve
echo "1. Checking corpus symlinks..."
if [ -L "$CORPUS_DIR/guidance" ] && [ -d "$CORPUS_DIR/guidance" ]; then
  echo "   ✓ guidance symlink valid"
else
  echo "   ✗ guidance symlink missing or broken"
  exit 1
fi

if [ -L "$CORPUS_DIR/metadata" ] && [ -d "$CORPUS_DIR/metadata" ]; then
  echo "   ✓ metadata symlink valid"
else
  echo "   ✗ metadata symlink missing or broken"
  exit 1
fi

# Check 2: Core skill exists
echo ""
echo "2. Checking core skill..."
if [ -f "$CORE_DIR/SKILL.md" ]; then
  echo "   ✓ core/SKILL.md exists"
else
  echo "   ✗ core/SKILL.md missing"
  exit 1
fi

# Check 3: Reference files exist
echo ""
echo "3. Checking core reference files..."
for ref in decision-trees.md guardrails.md tool-playbook.md hooks-quick-ref.md utilities-quick-ref.md; do
  if [ -f "$CORE_DIR/reference/$ref" ]; then
    echo "   ✓ $ref"
  else
    echo "   ✗ $ref missing"
    exit 1
  fi
done

# Check 4: All skills have required frontmatter
echo ""
echo "4. Checking skill frontmatter..."
for skill in design authoring uplift design-planning brand-extraction implementation-readiness; do
  skill_file="$SKILLS_DIR/$skill/SKILL.md"
  if [ -f "$skill_file" ]; then
    if grep -q "extends: slds-core" "$skill_file"; then
      echo "   ✓ $skill extends slds-core"
    else
      echo "   ✗ $skill missing 'extends: slds-core'"
      exit 1
    fi
  else
    echo "   ✗ $skill/SKILL.md not found"
    exit 1
  fi
done

# Check 5: Corpus has expected content
echo ""
echo "5. Checking corpus content..."
hooks_count=$(node -e "const d=require('./$CORPUS_DIR/metadata/styling-hooks/hooks-index.json'); console.log(d.total_hooks)" 2>/dev/null || echo "0")
if [ "$hooks_count" -gt 400 ]; then
  echo "   ✓ Hooks metadata: $hooks_count hooks"
else
  echo "   ✗ Hooks metadata incomplete (found $hooks_count, expected 400+)"
  exit 1
fi

utils_count=$(node -e "const d=require('./$CORPUS_DIR/metadata/utilities/utilities-index.json'); console.log(d.total_utilities)" 2>/dev/null || echo "0")
if [ "$utils_count" -gt 1000 ]; then
  echo "   ✓ Utilities metadata: $utils_count utilities"
else
  echo "   ✗ Utilities metadata incomplete (found $utils_count, expected 1000+)"
  exit 1
fi

# Check 6: Generator script works
echo ""
echo "6. Testing quick-ref generator..."
if node scripts/generate-quick-refs.js > /dev/null 2>&1; then
  echo "   ✓ Generator runs successfully"
else
  echo "   ✗ Generator failed"
  exit 1
fi

echo ""
echo "=== All validations passed ✓ ==="
