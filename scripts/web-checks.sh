#!/usr/bin/env sh
# Checks the web tier through nginx on a running Compose stack.
#
# Usage: scripts/web-checks.sh BASE_URL
#
# 1. the page, its stylesheets and its scripts answer
# 2. every image the page references answers
# 3. a missing asset is a real 404, not the page
# 4. hashed assets are cached as immutable and text assets are compressed
# 5. the API returns the SKUs the site matches its products on
#
# Read-only. Only for the Compose stack: Azure serves the API but not the web tier.
set -eu

BASE="${1:?usage: web-checks.sh BASE_URL}"

fail() {
  echo "FAIL: $1"
  exit 1
}

code() {
  curl -sS -o /dev/null -w '%{http_code}' --max-time 10 "$@"
}

page="$(curl -fsS --max-time 10 "$BASE/")" || fail "the page did not answer"
case "$page" in
  *'Restore Point'*) echo "ok: the page answers" ;;
  *) fail "the page does not look like the Restore Point site" ;;
esac

for path in css/site.css css/shop.css js/assets.js js/scene.bundle.js js/shop.js js/catalogue-api.js js/checkout-api.js; do
  [ "$(code "$BASE/$path")" = "200" ] || fail "/$path did not answer 200"
done
echo "ok: stylesheets and scripts answer"

images="$(printf '%s' "$page" | grep -o 'src="a/[^"]*"' | sed 's/^src="//; s/"$//' | sort -u)"
count=0
for path in $images; do
  [ "$(code "$BASE/$path")" = "200" ] || fail "/$path did not answer 200"
  count=$((count + 1))
done
[ "$count" -gt 0 ] || fail "the page references no images"
echo "ok: $count images referenced by the page answer"

[ "$(code "$BASE/a/does-not-exist.png")" = "404" ] || fail "a missing asset did not return 404"
echo "ok: a missing asset is a 404"

first="$(printf '%s\n' "$images" | head -n 1)"
curl -sSI --max-time 10 "$BASE/$first" | grep -qi '^cache-control:.*immutable' || fail "/$first is not cached as immutable"
curl -sSI --max-time 10 -H 'Accept-Encoding: gzip' "$BASE/js/shop.js" | grep -qi '^content-encoding: gzip' || fail "/js/shop.js is not compressed"
echo "ok: hashed assets are cached and scripts are compressed"

products="$(curl -fsS --max-time 10 "$BASE/api/products")"
case "$products" in
  *'"sku":"SU00025224"'*) echo "ok: /api/products carries the site's SKUs" ;;
  *) fail "/api/products does not carry the site's SKUs" ;;
esac

echo "Web checks passed for $BASE"