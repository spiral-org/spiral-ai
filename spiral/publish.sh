#!/bin/bash
# Publish both spiralcord and spiralcord-full to npm
# Usage: ./publish.sh <version>

set -e

VERSION=$1

if [ -z "$VERSION" ]; then
  echo "Usage: ./publish.sh <version>"
  echo "Example: ./publish.sh 2.3.0"
  exit 1
fi

echo "Publishing v${VERSION}..."

# Update versions
sed -i "s/\"version\": \".*\"/\"version\": \"${VERSION}\"/" package.json
sed -i "s/\"version\": \".*\"/\"version\": \"${VERSION}\"/" package-full.json
sed -i "s/\"version\": \".*\"/\"version\": \"${VERSION}\"/" spm/package.json

echo "Updated version to ${VERSION} in package.json, package-full.json, spm/package.json"

# Publish spiralcord (minimal)
echo ""
echo "Publishing spiralcord@${VERSION}..."
npm publish

# Publish spiralcord-full
echo ""
echo "Publishing spiralcord-full@${VERSION}..."
cp package-full.json package.json
npm publish

# Restore minimal package.json
echo ""
echo "Restoring package.json..."
sed -i "s/\"version\": \".*\"/\"version\": \"${VERSION}\"/" package.json

echo ""
echo "Done! Published v${VERSION}:"
echo "  - spiralcord@${VERSION} (minimal: discord.js + CLI)"
echo "  - spiralcord-full@${VERSION} (everything: voice, music, AI, database, canvas)"
