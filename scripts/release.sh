#!/bin/sh
# Puts main in production (D-021): checks it, tags it `prod-<date>-<time>` and
# moves `release`, the only branch Vercel deploys, to that commit.
set -eu

git fetch --quiet --tags origin

if [ -n "$(git status --porcelain)" ]; then
  echo "release: uncommitted changes here, commit or remove them first" >&2
  exit 1
fi
if [ "$(git rev-parse HEAD)" != "$(git rev-parse origin/main)" ]; then
  echo "release: run this on an up-to-date main (git switch main && git pull)" >&2
  exit 1
fi

pnpm install --frozen-lockfile
pnpm check
pnpm build

tag="prod-$(date -u +%Y%m%d-%H%M)"
git tag -a "$tag" -m "Production release $tag"
# Both or neither. Never forced: `release` only moves forward.
git push --atomic origin "HEAD:refs/heads/release" "refs/tags/$tag"
echo "release: $tag pushed, Vercel deploys it"
