#!/bin/bash
# Publish both spiralcord and spiralcord-full to npm

set -e

cp package.json package-backup.json

echo "Publishing spiralcord (minimal)..."
npm publish

echo ""
echo "Publishing spiralcord-full (with all features)..."
cp package-full.json package.json
npm publish

echo ""
echo "Restoring original package.json..."
cp package-backup.json package.json
rm package-backup.json

echo ""
echo "Done! Published:"
echo "  - spiralcord (minimal: discord.js + CLI)"
echo "  - spiralcord-full (everything: voice, music, AI, database, canvas)"
