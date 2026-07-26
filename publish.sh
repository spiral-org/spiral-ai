#!/bin/bash
# Publish both spiralcord and spiralcord-full to npm (with obfuscation)
# Usage: ./publish.sh <version>
# Runs from workspace root — obfuscate-custom.js and publish.sh live here,
# outside the published package.

set -e

VERSION=$1
SPIRAL_DIR="$(cd "$(dirname "$0")/spiral" && pwd)"

if [ -z "$VERSION" ]; then
  echo "Usage: ./publish.sh <version>"
  echo "Example: ./publish.sh 2.5.0"
  exit 1
fi

# Backup everything, always restore on exit
cp "$SPIRAL_DIR/package.json" "$SPIRAL_DIR/package.json.bak"
trap 'mv "$SPIRAL_DIR/package.json.bak" "$SPIRAL_DIR/package.json" 2>/dev/null; git checkout -- spiral/bin/ spiral/src/ spiral/spm/ 2>/dev/null; echo "Restored originals."' EXIT

echo "Publishing v${VERSION}..."

# Update versions
sed -i "s/\"version\": \".*\"/\"version\": \"${VERSION}\"/" "$SPIRAL_DIR/package.json"
sed -i "s/\"version\": \".*\"/\"version\": \"${VERSION}\"/" "$SPIRAL_DIR/package-full.json"
sed -i "s/\"version\": \".*\"/\"version\": \"${VERSION}\"/" "$SPIRAL_DIR/spm/package.json"

echo "Updated version to ${VERSION} in package.json, package-full.json, spm/package.json"

# Obfuscate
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
  npm publish
fi

# Check if spiralcord-full already published
if npm view spiralcord-full@$VERSION version 2>/dev/null; then
  echo ""
  echo "spiralcord-full@$VERSION already exists on npm, skipping."
else
  echo ""
  echo "Publishing spiralcord-full@${VERSION}..."
  cp package-full.json package.json
  npm publish
fi

# Restore originals (trap also does this)
cd "$SPIRAL_DIR/.."
git checkout -- spiral/bin/ spiral/src/ spiral/spm/ 2>/dev/null
mv "$SPIRAL_DIR/package.json.bak" "$SPIRAL_DIR/package.json" 2>/dev/null

echo ""
echo "Done! Published v${VERSION}:"
echo "  - spiralcord@${VERSION} (minimal: discord.js + CLI)"
echo "  - spiralcord-full@${VERSION} (everything: voice, music, AI, database, canvas)"
