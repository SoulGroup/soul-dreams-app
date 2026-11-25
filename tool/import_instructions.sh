#!/bin/sh
# The owner's intake of the model's instructions (head's message 35). Usage:
#   tool/import_instructions.sh <zip> <sha256 of the zip> "<label>" "<settings table name>"
# Only the owner runs it: Claude Code never reads the zip (R6; R7).
set -eu
top=$(cd "$(dirname "$0")/.." && pwd)
[ $# -eq 4 ] || { echo "instructions: refused usage"; exit 1; }
exec python3 -I -B "$top/tool/checks/instructions_import.py" --zip "$1" --sha "$2" --label "$3" --settings "$4"
