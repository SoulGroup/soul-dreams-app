#!/bin/sh
# The owner's second intake of the Draft 2 documents (head's message 43, item 60):
# the fixtures and known-bad sections, copied byte-exact. Usage:
#   tool/import_draft2_fixtures.sh <zip> <sha256 of the zip>
# Run it on the zip the instructions intake checked. Only the owner runs it:
# Claude Code never reads the zip (R6; R7).
set -eu
top=$(cd "$(dirname "$0")/.." && pwd)
[ $# -eq 2 ] || { echo "draft2: refused usage"; exit 1; }
exec python3 -I -B "$top/tool/checks/draft2_fixtures_import.py" --zip "$1" --sha "$2"
