#!/usr/bin/env bash
set -euo pipefail

root="$(cd "$(dirname "$0")/.." && pwd)"
project="$(mktemp -d)"
trap 'rm -rf -- "$project"' EXIT

cd "$root"
tarball="$(npm pack --ignore-scripts --silent --pack-destination "$project")"
mkdir "$project/bundled" "$project/tracked"

cd "$project/bundled"
npx --offline --yes --package="$project/$tarball" wjexstudio install
diff -r "$root/skills/wjexstudio" .agents/skills/wjexstudio

cd "$project/tracked"
git init -q
npx --yes skills@1.11.0 add "$root" --agent codex --project --yes --no-telemetry --no-config
test -s skills-lock.json
test -s .agents/skills/wjexstudio/SKILL.md
diff -r "$root/skills/wjexstudio" .agents/skills/wjexstudio
