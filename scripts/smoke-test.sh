#!/usr/bin/env sh
# Smoke test for a running Restore Point stack.
#
# Usage: scripts/smoke-test.sh BASE_URL [ATTEMPTS] [write]
#
#   BASE_URL  where the stack answers, e.g. http://localhost:8080 or the Azure URL
#   ATTEMPTS  how many times to try /health and /ready, five seconds apart (default 30)
#   write     also place a test order; leave it out against anything that keeps real data
#
# Used by the end-to-end workflow (against Docker Compose) and by the deploy workflow
# (against Azure). Exits non-zero on the first failed check.
set -eu

BASE="${1:?usage: smoke-test.sh BASE_URL [ATTEMPTS] [write]}"
ATTEMPTS="${2:-30}"
MODE="${3:-}"

wait_for() {
  path="$1"
  tries=0
  until curl -fsS --max-time 10 "$BASE$path" >/dev/null 2>&1; do
    tries=$((tries + 1))
    if [ "$tries" -ge "$ATTEMPTS" ]; then
      echo "FAIL: $path did not answer after $ATTEMPTS tries"
      return 1
    fi
    sleep 5
  done
  echo "ok: $path answers"
}

wait_for /health
wait_for /ready

products="$(curl -fsS --max-time 10 "$BASE/api/products")"
case "$products" in
  *'"name"'*) echo "ok: /api/products returns a catalogue" ;;
  *)
    echo "FAIL: /api/products did not return any products"
    exit 1
    ;;
esac

if [ "$MODE" = "write" ]; then
  status="$(curl -sS -o /dev/null -w '%{http_code}' --max-time 10 -X POST \
    -H 'content-type: application/json' \
    -d '{"items":[{"productId":1,"quantity":1}]}' "$BASE/api/orders")"
  if [ "$status" != "201" ]; then
    echo "FAIL: POST /api/orders returned $status, expected 201"
    exit 1
  fi
  echo "ok: POST /api/orders returned 201"
fi

echo "Smoke test passed for $BASE"
