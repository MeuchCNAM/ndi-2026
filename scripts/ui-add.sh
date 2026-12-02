#!/bin/sh
# Adds shadcn components, then points their `cn` import at '@/lib/utils', the
# one place lint lets import the merge library (D-003). Usage: pnpm ui:add dialog tabs
set -e
cd "$(dirname "$0")/.."
pnpm exec shadcn add -y "$@"
grep -rlE "from ['\"]cn['\"]" components hooks 2>/dev/null |
  xargs -r sed -i -E "s#from ['\"]cn['\"]#from '@/lib/utils'#"
pnpm exec oxfmt components hooks >/dev/null
pnpm exec oxlint components hooks
