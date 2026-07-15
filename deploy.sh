#!/bin/bash
# QR-Code Generator - Build, Push & Deploy
# Usage: bash deploy.sh "commit message"

set -e
cd "$(dirname "$0")"

MSG="${1:-Update}"

echo "🔨 Building..."
npm run build 2>&1 | tail -3

echo "📦 Copying to Portal preview..."
cp -r dist/* /home/bahadir/production-system/static/websites/qrcode-no-abo/

echo "🚀 Pushing to GitHub..."
git add -A
git commit -m "$MSG" 2>/dev/null || echo "Nothing to commit"
git push 2>&1 | tail -3

# Kein Cache-Purge noetig: Worker liefert HTML mit Cache-Control: no-store,
# Assets sind content-gehasht. Deploys sind sofort sichtbar.
echo ""
echo "✅ Deploy complete! GitHub Action builds & deploys automatically."
echo "🌐 https://qrcode-no-abo.de"
