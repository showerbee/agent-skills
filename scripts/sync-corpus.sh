#!/bin/bash
# Sync SLDS corpus from slds-mcp repository
#
# Usage:
#   ./scripts/sync-corpus.sh [path-to-slds-mcp]
#
# Examples:
#   ./scripts/sync-corpus.sh                           # Uses default path
#   ./scripts/sync-corpus.sh ~/projects/slds-mcp      # Custom path
#
# This script copies guidance/ and metadata/ from slds-mcp into
# skills/slds/_corpus/. Run this when slds-mcp is updated.

set -e

# Default slds-mcp location (adjust for your setup)
DEFAULT_SLDS_MCP_PATH="/Users/shubick/slds-mcp"

SLDS_MCP_PATH="${1:-$DEFAULT_SLDS_MCP_PATH}"
CORPUS_DIR="skills/slds/_corpus"

echo "=== SLDS Corpus Sync ==="
echo ""

# Verify source exists
if [ ! -d "$SLDS_MCP_PATH/packages/guidance" ]; then
  echo "Error: slds-mcp not found at $SLDS_MCP_PATH"
  echo "Usage: $0 [path-to-slds-mcp]"
  exit 1
fi

echo "Source: $SLDS_MCP_PATH"
echo "Target: $CORPUS_DIR"
echo ""

# Remove old corpus (keep README.md)
echo "Removing old corpus..."
rm -rf "$CORPUS_DIR/guidance"
rm -rf "$CORPUS_DIR/metadata"

# Copy new corpus
echo "Copying guidance/..."
cp -r "$SLDS_MCP_PATH/packages/guidance" "$CORPUS_DIR/"

echo "Copying metadata/..."
cp -r "$SLDS_MCP_PATH/packages/metadata" "$CORPUS_DIR/"

# Show results
echo ""
echo "=== Sync Complete ==="
echo ""
echo "Guidance:"
ls "$CORPUS_DIR/guidance/" | head -10

echo ""
echo "Metadata:"
ls "$CORPUS_DIR/metadata/"

# Show sizes
echo ""
echo "Sizes:"
du -sh "$CORPUS_DIR/guidance"
du -sh "$CORPUS_DIR/metadata"

# Regenerate quick-refs
echo ""
echo "Regenerating quick-ref files..."
node scripts/generate-quick-refs.js

echo ""
echo "Done! Don't forget to commit the updated corpus."
echo ""
echo "Suggested commit message:"
echo "  chore: sync corpus from slds-mcp ($(date +%Y-%m-%d))"
