#!/usr/bin/env bash
set -euo pipefail

# Standardized ship pipeline:
#   1. Create a standardized GitHub issue
#   2. Create branch issue<N>
#   3. Commit changes and push to origin
#   4. Open a pull request linked to the issue

usage() {
  cat <<'EOF'
Usage: pnpm ship [options]

Options:
  -t, --type <type>        Commit/issue type: feat | fix | style | refactor | chore (default: feat)
  -m, --title <title>      Short title for the issue, commit, and PR
  -s, --summary <summary>  1-2 sentence summary for the issue body
  -v, --verify <step>      Task-specific verification step (can be repeated)
  -h, --help               Show this help message
EOF
}

TYPE="feat"
TITLE=""
SUMMARY=""
VERIFY_STEPS=()

while [[ $# -gt 0 ]]; do
  case "$1" in
    -t|--type)
      TYPE="$2"
      shift 2
      ;;
    -m|--title)
      TITLE="$2"
      shift 2
      ;;
    -s|--summary)
      SUMMARY="$2"
      shift 2
      ;;
    -v|--verify)
      VERIFY_STEPS+=("$2")
      shift 2
      ;;
    -h|--help)
      usage
      exit 0
      ;;
    *)
      echo "Unknown option: $1" >&2
      usage
      exit 1
      ;;
  esac
done

if ! command -v gh >/dev/null 2>&1; then
  echo "Error: gh CLI is not installed." >&2
  exit 1
fi

if ! gh auth status >/dev/null 2>&1; then
  echo "Error: gh CLI is not authenticated. Run 'gh auth login'." >&2
  exit 1
fi

if [[ -z "$(git status --porcelain)" ]]; then
  echo "Error: No uncommitted changes found." >&2
  exit 1
fi

if [[ -z "$TITLE" ]]; then
  read -r -p "Issue/PR type [feat|fix|style|refactor|chore] (default: $TYPE): " INPUT_TYPE
  if [[ -n "$INPUT_TYPE" ]]; then
    TYPE="$INPUT_TYPE"
  fi

  read -r -p "Short title (without '$TYPE: ' prefix): " TITLE
  if [[ -z "$TITLE" ]]; then
    echo "Error: Title is required." >&2
    exit 1
  fi
fi

if [[ -z "$SUMMARY" ]]; then
  read -r -p "Summary (1-2 sentences): " SUMMARY
  if [[ -z "$SUMMARY" ]]; then
    SUMMARY="$TITLE"
  fi
fi

if [[ ${#VERIFY_STEPS[@]} -eq 0 ]]; then
  read -r -p "Task verification step (optional, e.g. 'Verified responsive UI in browser'): " INPUT_VERIFY
  if [[ -n "$INPUT_VERIFY" ]]; then
    VERIFY_STEPS+=("$INPUT_VERIFY")
  fi
fi

CHANGED_FILES="$(git status --short | sed 's/^/- `/' | sed 's/$/`/')"

if [[ ${#VERIFY_STEPS[@]} -gt 0 ]]; then
  VERIFICATION_BLOCK=""
  for step in "${VERIFY_STEPS[@]}"; do
    VERIFICATION_BLOCK+="- [x] ${step}"$'\n'
  done
else
  VERIFICATION_BLOCK="- [ ] Verified behavior manually for this task"
fi

ISSUE_BODY="$(cat <<EOF
## Summary
${SUMMARY}

## Changes
${CHANGED_FILES}

## Acceptance Criteria
- [ ] Implementation matches requirements
- [ ] Responsive across desktop and mobile viewports
- [ ] Works in both light and dark modes

## Verification
${VERIFICATION_BLOCK}
EOF
)"

echo "==> Creating GitHub issue..."
ISSUE_URL="$(gh issue create --title "${TYPE}: ${TITLE}" --body "$ISSUE_BODY" --assignee @me)"
ISSUE_NUM="${ISSUE_URL##*/}"
echo "Created issue #${ISSUE_NUM}: ${ISSUE_URL}"

BRANCH_NAME="issue${ISSUE_NUM}"
echo "==> Creating branch ${BRANCH_NAME}..."
git checkout -b "$BRANCH_NAME"

if git diff --cached --quiet; then
  echo "==> Staging changes (src/ public/ .github/ scripts/ package.json pnpm-lock.yaml next.config.ts)..."
  git add --ignore-errors src/ public/ .github/ scripts/ package.json pnpm-lock.yaml next.config.ts 2>/dev/null || git add -u
fi

echo "==> Committing..."
git commit -m "${TYPE}: ${TITLE} (#${ISSUE_NUM})"

echo "==> Pushing ${BRANCH_NAME}..."
git push -u origin "$BRANCH_NAME"

PR_BODY="$(cat <<EOF
Closes #${ISSUE_NUM}

## Summary
${SUMMARY}

## Changes
${CHANGED_FILES}

## Verification
${VERIFICATION_BLOCK}
EOF
)"

echo "==> Creating Pull Request..."
PR_URL="$(gh pr create --base main --head "$BRANCH_NAME" --title "${TYPE}: ${TITLE}" --body "$PR_BODY" --assignee @me)"
echo "Created PR: ${PR_URL}"
