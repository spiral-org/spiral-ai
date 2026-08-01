#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ROOT_DIR="$(dirname "$SCRIPT_DIR")"
OPENCODE_DIR="$ROOT_DIR/packages/opencode"
RELEASE_DIR="$ROOT_DIR/release/spiral-ai"
BUN="${HOME}/.bun/bin/bun"
VERSION="${SPIRAL_AI_VERSION:-0.1.0}"
CHANNEL="${SPIRAL_AI_CHANNEL:-latest}"

# Only these 4 platform packages (no musl, no baseline, no darwin)
PLATFORMS=(
  "spiral-ai-linux-arm64"
  "spiral-ai-linux-x64"
  "spiral-ai-windows-arm64"
  "spiral-ai-windows-x64"
)

if [ ! -f "$BUN" ]; then
  echo "Error: bun not found at $BUN"
  exit 1
fi

cd "$ROOT_DIR"
echo "Using bun $("$BUN" --version)"

# Ensure models-snapshot.json exists for generate.ts
if [ ! -f "$ROOT_DIR/models-snapshot.json" ]; then
  echo '[]' > "$ROOT_DIR/models-snapshot.json"
fi

echo ""
echo "=== Building all platform binaries ==="
cd "$OPENCODE_DIR"
MODELS_DEV_API_JSON="$ROOT_DIR/models-snapshot.json" \
SPIRAL_AI_VERSION="$VERSION" \
SPIRAL_AI_CHANNEL="$CHANNEL" \
"$BUN" run script/build.ts --skip-embed-web-ui --skip-install

echo ""
echo "=== Cleaning unwanted targets ==="
cd "$OPENCODE_DIR/dist"
# Keep only the 4 platforms we want
for dir in spiral-ai-*/; do
  NAME="${dir%/}"
  KEEP=false
  for p in "${PLATFORMS[@]}"; do
    if [ "$NAME" = "$p" ]; then KEEP=true; break; fi
  done
  if [ "$KEEP" = false ]; then
    rm -rf "$dir"
    echo "  removed $NAME"
  fi
done

echo ""
echo "=== Creating wrapper package ==="
WRAPPER_DIR="$OPENCODE_DIR/dist/spiral-ai"
rm -rf "$WRAPPER_DIR"
mkdir -p "$WRAPPER_DIR/bin"
mkdir -p "$WRAPPER_DIR/skills"
mkdir -p "$WRAPPER_DIR/contexts"

# Get version from first platform package
PKG_VERSION=$(cat "${PLATFORMS[0]}/package.json" | grep '"version"' | sed 's/.*"version": *"\([^"]*\)".*/\1/')
echo "Version: $PKG_VERSION"

# Build optionalDependencies - only the 4 platforms
OPTIONAL_DEPS="{"
FIRST=true
for p in "${PLATFORMS[@]}"; do
  PVER=$(cat "${p}/package.json" | grep '"version"' | sed 's/.*"version": *"\([^"]*\)".*/\1/')
  if [ "$FIRST" = true ]; then FIRST=false; else OPTIONAL_DEPS+=","; fi
  OPTIONAL_DEPS+="\"${p}\": \"${PVER}\""
done
OPTIONAL_DEPS+="}"

# Copy postinstall script
cp "$OPENCODE_DIR/script/postinstall.mjs" "$WRAPPER_DIR/postinstall.mjs"

# Copy LICENSE
cp "$ROOT_DIR/LICENSE" "$WRAPPER_DIR/LICENSE" 2>/dev/null || echo "MIT" > "$WRAPPER_DIR/LICENSE"

# Copy skills and contexts
cp -r "$RELEASE_DIR/skills/"* "$WRAPPER_DIR/skills/" 2>/dev/null || true
cp -r "$RELEASE_DIR/contexts/"* "$WRAPPER_DIR/contexts/" 2>/dev/null || true

# Create stub binary (Linux/Mac)
cat > "$WRAPPER_DIR/bin/spiral-ai" << 'STUB_EOF'
#!/bin/sh
echo "Error: spiral-ai's postinstall script was not run." >&2
echo "" >&2
echo "This occurs when using --ignore-scripts during installation, or when using a" >&2
echo "package manager like pnpm that does not run postinstall scripts by default." >&2
echo "" >&2
echo "To fix this, run the postinstall script manually:" >&2
echo "  cd node_modules/spiral-ai && node postinstall.mjs" >&2
echo "" >&2
echo "Or reinstall spiral-ai without the --ignore-scripts flag." >&2
exit 1
STUB_EOF
chmod +x "$WRAPPER_DIR/bin/spiral-ai"

# Create Windows stub
cp "$WRAPPER_DIR/bin/spiral-ai" "$WRAPPER_DIR/bin/spiral-ai.exe"

# Create wrapper package.json
cat > "$WRAPPER_DIR/package.json" << EOF
{
  "name": "spiral-ai",
  "version": "${PKG_VERSION}",
  "description": "Spiral AI - AI-powered development assistant",
  "license": "MIT",
  "bin": {
    "spiral-ai": "./bin/spiral-ai"
  },
  "scripts": {
    "postinstall": "node ./postinstall.mjs"
  },
  "files": [
    "bin/",
    "skills/",
    "contexts/",
    "postinstall.mjs",
    "LICENSE"
  ],
  "os": ["linux", "win32"],
  "cpu": ["arm64", "x64"],
  "optionalDependencies": ${OPTIONAL_DEPS},
  "engines": {
    "node": ">=18.0.0"
  }
}
EOF

echo ""
echo "=== Packing packages ==="
cd "$OPENCODE_DIR/dist"
for p in "${PLATFORMS[@]}"; do
  echo "Packing $p..."
  cd "$OPENCODE_DIR/dist/$p"
  npm pack --pack-destination "$OPENCODE_DIR/dist" 2>/dev/null
  cd "$OPENCODE_DIR/dist"
done

echo "Packing wrapper..."
cd "$WRAPPER_DIR"
npm pack --pack-destination "$OPENCODE_DIR/dist" 2>/dev/null
cd "$OPENCODE_DIR/dist"

echo ""
echo "=== Build complete ==="
echo ""
echo "Packages:"
ls -1 "$OPENCODE_DIR/dist"/*.tgz 2>/dev/null
echo ""
echo "Total: $(ls -1 "$OPENCODE_DIR/dist"/*.tgz 2>/dev/null | wc -l) packages"
echo ""
echo "To test locally:"
echo "  npm install -g $OPENCODE_DIR/dist/spiral-ai-linux-x64-0.1.0.tgz"
echo "  npm install -g $OPENCODE_DIR/dist/spiral-ai-0.1.0.tgz"
