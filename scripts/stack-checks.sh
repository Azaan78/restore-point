#!/usr/bin/env sh
# Checks that only make sense against the full Compose stack, run through nginx.
#
# Usage: scripts/stack-checks.sh BASE_URL ADMIN_API_KEY
#
# 1. the catalogue cache works (second request is a HIT)
# 2. the admin routes refuse a missing or wrong key and accept the right one
# 3. a sold-out product is refused with 409
# 4. cancelling an order works
#
# It changes stock for product 3 and puts it back, so run it against a throwaway stack.
set -eu

BASE="${1:?usage: stack-checks.sh BASE_URL ADMIN_API_KEY}"
KEY="${2:?usage: stack-checks.sh BASE_URL ADMIN_API_KEY}"

fail() {
  echo "FAIL: $1"
  exit 1
}

code() {
  curl -sS -o /dev/null -w '%{http_code}' --max-time 10 "$@"
}

# 1. Cache. Ask twice in a row; the second answer must come from nginx's cache.
curl -fsS -o /dev/null --max-time 10 "$BASE/api/products"
second="$(curl -sS -D - -o /dev/null --max-time 10 "$BASE/api/products")"
echo "$second" | grep -qi '^x-cache-status: HIT' || fail "second /api/products was not a cache HIT"
echo "ok: second /api/products is a cache HIT"

# 2. Admin key.
[ "$(code "$BASE/api/admin/orders")" = "401" ] || fail "admin without a key was not 401"
[ "$(code -H 'X-API-Key: wrong-key' "$BASE/api/admin/orders")" = "401" ] || fail "admin with a wrong key was not 401"
[ "$(code -H "X-API-Key: $KEY" "$BASE/api/admin/orders")" = "200" ] || fail "admin with the right key was not 200"
echo "ok: admin routes need the right key"

# 3. Oversell. Empty the shelf, try to buy, put some back.
set_stock() {
  code -X PATCH -H "X-API-Key: $KEY" -H 'content-type: application/json' \
    -d "{\"stock\":$1}" "$BASE/api/admin/products/3/stock"
}
[ "$(set_stock 0)" = "200" ] || fail "could not set stock to 0"
order='{"items":[{"productId":3,"quantity":1}]}'
[ "$(code -X POST -H 'content-type: application/json' -d "$order" "$BASE/api/orders")" = "409" ] || fail "ordering a sold-out product was not 409"
echo "ok: a sold-out product is refused with 409"
[ "$(set_stock 5)" = "200" ] || fail "could not restock"

# 4. Cancel. Buy one, cancel it, expect the status to change.
placed="$(curl -sS --max-time 10 -X POST -H 'content-type: application/json' -d "$order" "$BASE/api/orders")"
id="$(echo "$placed" | sed -n 's/.*"id":\([0-9][0-9]*\).*/\1/p')"
[ -n "$id" ] || fail "could not read the new order id from: $placed"
cancelled="$(curl -sS --max-time 10 -X POST "$BASE/api/orders/$id/cancel")"
echo "$cancelled" | grep -q '"status":"cancelled"' || fail "order $id was not cancelled: $cancelled"
echo "ok: order $id was cancelled"

echo "Stack checks passed for $BASE"
