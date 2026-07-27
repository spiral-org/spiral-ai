#!/bin/bash
# Publish spiralcord to npm (bundle + obfuscate)
# Usage: ./publish3.sh <version>
# Runs from workspace root — build.js, obfuscate-custom2.js and publish3.sh live here,
# outside the published package.

set -e

VERSION=$1
SPIRAL_DIR="$(cd "$(dirname "$0")/spiral" && pwd)"

if [ -z "$VERSION" ]; then
  echo "Usage: ./publish3.sh <version>"
  echo "Example: ./publish3.sh 2.7.0"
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

# Confirmation before build + obfuscation
echo ""
echo "Ready to bundle + obfuscate. Continue? (y/n)"
read -r CONFIRM
if [ "$CONFIRM" != "y" ]; then
  echo "Aborted."
  exit 1
fi

# Bundle with esbuild
echo ""
echo "Bundling with esbuild..."
node "$(dirname "$0")/build.js"

# Remove individual src files now bundled into src/index.js
echo "Cleaning bundled files..."
rm -rf "$SPIRAL_DIR/src/runtime.js"
rm -rf "$SPIRAL_DIR/src/test.js"
rm -rf "$SPIRAL_DIR/src/test"
rm -rf "$SPIRAL_DIR/src/plugins"
rm -rf "$SPIRAL_DIR/src/onboard"
rm -rf "$SPIRAL_DIR/src/spi"
rm -rf "$SPIRAL_DIR/src/market"
rm -rf "$SPIRAL_DIR/src/generate"
rm -rf "$SPIRAL_DIR/src/graph"
rm -rf "$SPIRAL_DIR/spm/lib"

# Obfuscate
echo ""
echo "Obfuscating with custom encoding..."
node "$(dirname "$0")/obfuscate-custom2.js"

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
