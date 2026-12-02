#!/usr/bin/env bash
# Stop: before Claude hands back, typecheck and lint if code changed. A failure
# is reported back (exit 2) so the work isn't left broken. Runs once per stop:
# if Claude is already continuing because of this hook, let it stop.
set -uo pipefail

active=$(node -e 'let s="";process.stdin.on("data",d=>s+=d).on("end",()=>{try{console.log(!!JSON.parse(s).stop_hook_active)}catch{console.log(false)}})')
[[ "$active" == "true" ]] && exit 0

# Check the checkout the session is working in (may be a git worktree).
cd "$(git rev-parse --show-toplevel 2>/dev/null || echo "$CLAUDE_PROJECT_DIR")" || exit 0
[[ -d node_modules ]] || exit 0

# Skip when the code is exactly as it was at the last passing check: a turn
# that only talked costs nothing, even with uncommitted work on the branch.
paths=('*.ts' '*.tsx' '*.mjs' '*.mts' ':!.claude/**')
fingerprint=$({
  git rev-parse HEAD
  git diff HEAD -- "${paths[@]}"
  git ls-files -o --exclude-standard -z -- "${paths[@]}" | xargs -0 -r sha1sum
} 2>/dev/null | sha1sum | cut -d' ' -f1)
stamp="$(git rev-parse --git-dir)/claude-stop-check"
[[ "$(cat "$stamp" 2>/dev/null)" == "$fingerprint" ]] && exit 0

if [[ -z "$(git status --porcelain -- "${paths[@]}" 2>/dev/null)" ]]; then
  echo "$fingerprint" >"$stamp"
  exit 0
fi

if ! out=$(pnpm typecheck 2>&1); then
  echo "Typecheck failed:" >&2
  echo "$out" | tail -40 >&2
  exit 2
fi
if ! out=$(pnpm lint 2>&1); then
  echo "Lint failed:" >&2
  echo "$out" | tail -40 >&2
  exit 2
fi
echo "$fingerprint" >"$stamp"
exit 0
