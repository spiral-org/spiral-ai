#!/bin/bash
# Publish spiralcord to npm (obfuscation only — no bytecode compilation)
# Usage: ./publish2.sh <version>
# Runs from workspace root — obfuscate-custom.js and publish2.sh live here,
# outside the published package.

set -e

VERSION=$1
SPIRAL_DIR="$(cd "$(dirname "$0")/spiral" && pwd)"

if [ -z "$VERSION" ]; then
  echo "Usage: ./publish2.sh <version>"
  echo "Example: ./publish2.sh 2.7.0"
  exit 1
fi

# Backup everything, always restore on exit
cp "$SPIRAL_DIR/package.json" "$SPIRAL_DIR/package.json.bak"
trap 'mv "$SPIRAL_DIR/package.json.bak" "$SPIRAL_DIR/package.json" 2>/dev/null; git checkout -- spiral/bin/ spiral/src/ spiral/spm/ 2>/dev/null; echo "Restored originals."' EXIT

echo "Publishing v${VERSION}..."
echo ""

# Update versions
sed -i "s/\"version\": \".*\"/\"version\": \"${VERSION}\"/" "$SPIRAL_DIR/package.json"
sed -i "s/\"version\": \".*\"/\"version\": \"${VERSION}\"/" "$SPIRAL_DIR/package-full.json"
sed -i "s/\"version\": \".*\"/\"version\": \"${VERSION}\"/" "$SPIRAL_DIR/spm/package.json"

echo "Updated version to ${VERSION} in package.json, package-full.json, spm/package.json"

# Confirmation before obfuscation
echo ""
echo "Ready to obfuscate 29 files. Continue? (y/n)"
read -r CONFIRM
if [ "$CONFIRM" != "y" ]; then
  echo "Aborted."
  exit 1
fi

# Obfuscate only (no bytecode compilation)
echo ""
echo "Obfuscating with custom encoding..."
node "$(dirname "$0")/obfuscate-custom.js"

# Navigate to spiral/ for npm publish
cd "$SPIRAL_DIR"

# Check if spiralcord already published
if npm view spiralcord@$VERSION version 2>/dev/null; then
  echo ""
  echo "spiralcord@$VERSION already exists on npm, skipping."
else
  echo ""
  echo "Publishing spiralcord@${VERSION}..."
  npm publish --tag latest
fi

# Restore originals (trap also does this)
cd "$SPIRAL_DIR/.."
git checkout -- spiral/bin/ spiral/src/ spiral/spm/ 2>/dev/null
mv "$SPIRAL_DIR/package.json.bak" "$SPIRAL_DIR/package.json" 2>/dev/null

echo ""
echo "Done! Published v${VERSION}:"
echo "  - spiralcord@${VERSION}"
