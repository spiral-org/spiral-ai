#!/bin/bash
echo "Creating clean spiralbot export (no git history)..."

# Clean up
rm -rf spiralbot-export
git branch -D spiralbot-only 2>/dev/null

# Create clean copy
cp -r spiralbot spiralbot-export
rm -rf spiralbot-export/.git
rm -rf spiralbot-export/node_modules

# Init and push
cd spiralbot-export
git init
git add .
git commit -m "Initial spiralbot"
git remote add origin https://github.com/isam-ahmed0/spiralbot.git
git push -u origin main --force

cd ..
rm -rf spiralbot-export

echo "Done! spiralbot pushed to separate repo"