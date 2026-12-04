#!/usr/bin/env bash
# Run in a checkout of the catalogue. Without --publish, only compare snapshots.
set -euo pipefail

publish=false
netlify=false
for option in "$@"; do
  case "$option" in
    --publish) publish=true ;;
    --netlify) netlify=true ;;
    *) echo "Unknown option: $option" >&2; exit 2 ;;
  esac
done

remote=$(git remote get-url origin)
scratch=$(mktemp -d)
trap 'rm -rf "$scratch"' EXIT
git init --bare --quiet "$scratch"
cd "$scratch"
git remote add origin "$remote"
git fetch --quiet --no-tags origin refs/heads/main:refs/heads/main refs/heads/production:refs/heads/production refs/heads/gh-pages:refs/heads/gh-pages
revision=$(git rev-parse main)
echo "Weekly snapshot: $revision"

# The Pages branch serves the contents of web/ at its root with Jekyll disabled.
git read-tree main:web
empty=$(git hash-object -w --stdin </dev/null)
git update-index --add --cacheinfo "100644,$empty,.nojekyll"
if ! git cat-file -e main:web/CNAME 2>/dev/null && git cat-file -e gh-pages:CNAME 2>/dev/null; then
  git update-index --add --cacheinfo "100644,$(git rev-parse gh-pages:CNAME),CNAME"
fi
tree=$(git write-tree)
if [[ "$tree" == "$(git rev-parse 'gh-pages^{tree}')" ]]; then
  echo "GitHub Pages: no changes"
else
  echo "GitHub Pages: new snapshot"
  if "$publish"; then
    pages_commit=$(git -c user.name='Catalogue publisher' -c user.email='41898282+github-actions[bot]@users.noreply.github.com' commit-tree "$tree" -p gh-pages -m "Publish weekly catalogue from $revision")
    git push origin "$pages_commit:refs/heads/gh-pages"
  fi
fi

if ! "$netlify"; then
  echo "Netlify: deferred"
  exit 0
fi
git merge-base --is-ancestor production "$revision"
if git diff --quiet production "$revision" -- web netlify.toml; then
  echo "Netlify: no release branch changes"
else
  echo "Netlify: release branch ready to advance"
  if "$publish"; then
    git push origin "$revision:refs/heads/production"
  fi
fi
