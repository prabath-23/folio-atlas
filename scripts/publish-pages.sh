#!/bin/sh
set -eu
cd "$(git rev-parse --show-toplevel)"
test "$(git branch --show-current)" = main
test "$(git remote get-url origin)" = https://github.com/prabath-23/folio-atlas.git
git fetch origin
test "$(git rev-parse HEAD)" = "$(git rev-parse origin/main)"
npm run build
git diff --quiet HEAD -- dist src public || { echo 'Commit and push the current build first.'; exit 1; }

# Build the Pages tree without changing the checkout or the working index.
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
export GIT_INDEX_FILE="$tmp/index"
git read-tree HEAD:dist
git update-index --force-remove .htaccess _redirects
git update-index --add --cacheinfo "100644,$(printf 'test.prabath.in\n' | git hash-object -w --stdin),CNAME"
git update-index --add --cacheinfo "100644,$(git hash-object -w --stdin </dev/null),.nojekyll"
# Pages serves extensionless URLs from matching HTML files.
node --input-type=module <<'JS' > "$tmp/paths"
import profiles from './src/data/profiles.json' with {type:'json'}
import categories from './src/data/categories.json' with {type:'json'}
import guides from './src/data/guides.json' with {type:'json'}
import legal from './src/data/legal.json' with {type:'json'}
console.log(['profiles','saved','areas','categories','booking','guide','faq','gallery','escorts','locations','blog','contact-us','about',
 ...profiles.map(p=>'profiles/'+p.slug), ...categories.map(c=>'categories/'+c.slug),
 ...guides.map((_,i)=>'guide/'+(i+1)), ...Object.keys(legal).map(k=>'legal/'+k)].join('\n'))
JS
html=$(git rev-parse HEAD:dist/index.html)
while read -r path; do
  git update-index --add --cacheinfo "100644,$html,$path.html"
done < "$tmp/paths"
set --
if git rev-parse --verify --quiet origin/gh-pages >/dev/null; then
  set -- -p origin/gh-pages
fi
commit=$(git commit-tree "$(git write-tree)" "$@" -m "Publish $(git rev-parse --short HEAD) to test.prabath.in")
git push origin "$commit:refs/heads/gh-pages"
