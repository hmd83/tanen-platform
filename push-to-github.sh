#!/usr/bin/env bash
set -euo pipefail

REPO_NAME="${1:-tanen-platform}"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$SCRIPT_DIR"

export PATH="$HOME/.local/bin:$PATH"

if ! command -v gh >/dev/null 2>&1; then
  echo "Error: GitHub CLI (gh) not found in PATH."
  exit 1
fi

echo "=== Checking GitHub authentication ==="
if ! gh auth status >/dev/null 2>&1; then
  echo "Please sign in to GitHub to create the private repository:"
  gh auth login --git-protocol https --web
fi

GH_USER="$(gh api user -q .login)"
echo "Authenticated as: $GH_USER"

if git remote get-url origin >/dev/null 2>&1; then
  echo "Remote 'origin' already exists: $(git remote get-url origin)"
  git push -u origin main
else
  echo "Creating PRIVATE repository '$GH_USER/$REPO_NAME' and pushing..."
  gh repo create "$REPO_NAME" \
    --private \
    --description "Tanen & TanenBase Smart Bee Monitoring Platform (Backend + Arabic RTL Web App)" \
    --source=. \
    --remote=origin \
    --push
fi

echo ""
echo "✅ Done! Private repository URL: https://github.com/$GH_USER/$REPO_NAME"
