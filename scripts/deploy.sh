#!/bin/sh
# Publishes dist/ to the gh-pages branch, which GitHub Pages serves. Run it with: npm run deploy
set -eu
cd "$(dirname "$0")/.."
test -f dist/index.html
touch dist/.nojekyll
parent=$(git ls-remote origin refs/heads/gh-pages | cut -f1)
[ -z "$parent" ] || git fetch -q origin gh-pages
# A separate index, so the working branch and anything staged on it stay as they are.
tmp=$(mktemp -d); trap 'rm -rf "$tmp"' EXIT
export GIT_INDEX_FILE="$tmp/index"
git --work-tree=dist add -A -f .
tree=$(git write-tree)
commit=$(git commit-tree "$tree" ${parent:+-p "$parent"} -m "Publish site from $(git rev-parse --short HEAD)")
git push origin "$commit:refs/heads/gh-pages"
