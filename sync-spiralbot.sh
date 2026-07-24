#!/bin/bash
echo "Syncing spiralbot to separate repo..."
git subtree split --prefix=spiralbot -b spiralbot-only
git push https://github.com/isam-ahmed0/spiralbot.git spiralbot-only:main
rm -rf .git-rewrite
echo "Done! spiralbot synced to separate repo"