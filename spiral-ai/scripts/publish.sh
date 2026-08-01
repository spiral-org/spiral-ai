#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ROOT_DIR="$(dirname "$SCRIPT_DIR")"
DIST_DIR="$ROOT_DIR/packages/opencode/dist"
CHANNEL="${SPIRAL_AI_CHANNEL:-latest}"

if [ ! -d "$DIST_DIR" ]; then
  echo "Error: dist/ directory not found. Run build-release.sh first."
  exit 1
fi

TGZ_FILES=$(ls "$DIST_DIR"/*.tgz 2>/dev/null)
if [ -z "$TGZ_FILES" ]; then
  echo "Error: No .tgz files found. Run build-release.sh first."
  exit 1
fi

echo "=== Publishing spiral-ai packages ==="
echo "Channel: $CHANNEL"
echo ""

# Check npm auth
if ! npm whoami 2>/dev/null; then
  echo "Error: Not logged in to npm. Run 'npm login' first."
  exit 1
fi

# Publish per-platform packages first
echo "--- Publishing platform packages ---"
for tgz in $TGZ_FILES; do
  BASENAME=$(basename "$tgz" .tgz)
  # Skip the wrapper package (spiral-ai-X.Y.Z.tgz)
  if [[ "$BASENAME" =~ ^spiral-ai-[0-9] ]]; then
    continue
  fi
  echo "Publishing $BASENAME..."
  npm publish "$tgz" --access public --tag "$CHANNEL" 2>&1 || {
    echo "  (already published or error, continuing)"
  }
done

echo ""
echo "--- Publishing wrapper package ---"
WRAPPER_TGZ=$(ls "$DIST_DIR"/spiral-ai-[0-9]*.tgz 2>/dev/null | head -1)
if [ -z "$WRAPPER_TGZ" ]; then
  echo "Error: Wrapper tgz not found"
  exit 1
fi
echo "Publishing $(basename "$WRAPPER_TGZ" .tgz)..."
npm publish "$WRAPPER_TGZ" --access public --tag "$CHANNEL" 2>&1 || {
  echo "  (already published or error, continuing)"
}

echo ""
echo "=== Publish complete ==="
echo ""
echo "Users can now install with:"
echo "  npm install -g spiral-ai"
