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

# Backup package.json, always restore on exit
cp package.json package.json.bak
trap 'mv package.json.bak package.json; echo "Restored package.json."' EXIT

echo "Publishing v${VERSION}..."

# Update versions
sed -i "s/\"version\": \".*\"/\"version\": \"${VERSION}\"/" package.json
sed -i "s/\"version\": \".*\"/\"version\": \"${VERSION}\"/" package-full.json
sed -i "s/\"version\": \".*\"/\"version\": \"${VERSION}\"/" spm/package.json

echo "Updated version to ${VERSION} in package.json, package-full.json, spm/package.json"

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

echo ""
echo "Done! Published v${VERSION}:"
echo "  - spiralcord@${VERSION} (minimal: discord.js + CLI)"
echo "  - spiralcord-full@${VERSION} (everything: voice, music, AI, database, canvas)"
