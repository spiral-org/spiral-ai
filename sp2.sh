#!/bin/bash
# Bundle + obfuscate spiralcord (no publish — local testing only)
# Usage: ./sp2.sh
# Runs from workspace root — build.js, obfuscate-custom.js live here,
# outside the published package.

set -e

SPIRAL_DIR="$(cd "$(dirname "$0")/spiral" && pwd)"

# Backup everything, always restore on exit
cp "$SPIRAL_DIR/package.json" "$SPIRAL_DIR/package.json.bak"
trap 'mv "$SPIRAL_DIR/package.json.bak" "$SPIRAL_DIR/package.json" 2>/dev/null; git checkout -- spiral/bin/ spiral/src/ spiral/spm/ 2>/dev/null; echo "Restored originals."' EXIT

echo "Bundle + Obfuscate (no publish)"
echo ""

# Bundle with esbuild
echo "Bundling with esbuild..."
node "$(dirname "$0")/build.js"

# Obfuscate
echo ""
echo "Obfuscating with custom encoding..."
node "$(dirname "$0")/obfuscate-custom.js"

# Pack for local testing
cd "$SPIRAL_DIR"
npm pack

echo ""
echo "Done! To test locally:"
echo "  npm i -g spiralcord-*.tgz"
echo "  spiral -V"
echo "  spiral run"
echo "  npm uninstall -g spiralcord"
