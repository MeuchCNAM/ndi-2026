#!/bin/sh
# One-time GitHub setup (D-008), run by a person once the repo exists on
# GitHub and main is pushed:
#   gh repo create <owner>/ndi-2026 --private --source . --push
#   sh scripts/github-setup.sh
# Safe to run again: each step skips what already exists.
set -eu
cd "$(dirname "$0")/.."

repo=$(gh repo view --json nameWithOwner --jq .nameWithOwner)
echo "Setting up $repo"
git ls-remote --exit-code origin main >/dev/null ||
  { echo "Push main first (git push -u origin main)." >&2; exit 1; }

# Squash only, so the PR title is the commit on main; auto-merge, so a PR
# merges itself when CI passes; merged branches deleted.
gh repo edit "$repo" \
  --enable-squash-merge --enable-merge-commit=false --enable-rebase-merge=false \
  --enable-auto-merge --delete-branch-on-merge \
  --enable-projects=false --enable-wiki=false
gh api -X PATCH "repos/$repo" \
  -f squash_merge_commit_title=PR_TITLE -f squash_merge_commit_message=PR_BODY >/dev/null

# Labels. Challenges get theirs (`challenge:<name>`) when the subject is known.
gh label create "in progress" --color FBCA04 \
  --description "Claimed: an agent or a person is on it" --force
gh label create bug --color D73A4A --description "Something doesn't work" --force

# main: no direct push, no force push or deletion, the `CI passed` check
# required. Not strict (a PR needn't be up to date with main): with several
# agents merging all night, strict would make every PR re-run CI after each
# merge; main's own CI run catches the rare clash instead. No bypass, so an agent running
# with an admin's token can't skip CI either. GitHub Actions' app id: 15368.
if gh api "repos/$repo/rulesets" --jq '.[].name' | grep -qx 'Protect main'; then
  echo "Ruleset 'Protect main' exists"
else
  gh api -X POST "repos/$repo/rulesets" --input - >/dev/null <<'JSON' ||
{
  "name": "Protect main",
  "target": "branch",
  "enforcement": "active",
  "conditions": { "ref_name": { "include": ["~DEFAULT_BRANCH"], "exclude": [] } },
  "bypass_actors": [],
  "rules": [
    { "type": "deletion" },
    { "type": "non_fast_forward" },
    {
      "type": "pull_request",
      "parameters": {
        "required_approving_review_count": 0,
        "dismiss_stale_reviews_on_push": false,
        "require_code_owner_review": false,
        "require_last_push_approval": false,
        "required_review_thread_resolution": false,
        "allowed_merge_methods": ["squash"]
      }
    },
    {
      "type": "required_status_checks",
      "parameters": {
        "strict_required_status_checks_policy": false,
        "required_status_checks": [{ "context": "CI passed", "integration_id": 15368 }]
      }
    }
  ]
}
JSON
  { echo "Couldn't add the ruleset: a private repo needs GitHub Pro, Team or" >&2
    echo "an organization for it. Make the repo public, or upgrade, and run again." >&2
    exit 1; }
  echo "Ruleset 'Protect main' added"
fi

# The first issue, if there are none yet.
if [ -z "$(gh issue list --state all --limit 1 --json number --jq '.[].number')" ]; then
  gh issue create --title "Read the subject, fill docs/subject.md, split it into issues" \
    --body "When the subject is revealed: paste it and our reading of it into docs/subject.md, list the challenges we go for (one \`challenge:<name>\` label each), then open one issue per piece of work."
fi
echo "Done."
