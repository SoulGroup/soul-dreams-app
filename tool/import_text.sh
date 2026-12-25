#!/bin/sh
# The owner puts in or swaps one of the model's four texts (D213;
# docs/plans/one-conversation.md §5). Usage:
#   tool/import_text.sh <practice|frame|mirror|scenery> <file> <sha256>
# The file is copied unchanged, its fingerprint written, the guards run and
# the change committed. Then the server is redeployed. Only the owner runs it
# (R7). G2 refuses a text that differs from its fingerprint.
set -eu
top=$(cd "$(dirname "$0")/.." && pwd)
refuse() { echo "import_text: refused $1"; exit 1; }

[ $# -eq 3 ] || refuse usage
case "$1" in
  practice) name=practice.md ;;
  frame) name=frame.md ;;
  mirror) name=mirror.md ;;
  scenery) name=scenery-lists.json ;;
  *) refuse which ;;
esac
[ -f "$2" ] && [ ! -L "$2" ] || refuse file
given=$(cd "$(dirname "$2")" && pwd)/$(basename "$2")
[ "$(shasum -a 256 "$given" | cut -d' ' -f1)" = "$3" ] || refuse hash
cd "$top"
[ "$(git rev-parse --abbrev-ref HEAD)" != main ] || refuse on-main
[ -z "$(git status --porcelain --untracked-files=no)" ] || refuse not-clean

prints=server/instructions/FINGERPRINTS.txt
cp "$given" "server/instructions/$name"
grep -v "  $name\$" "$prints" > "$prints.new"
echo "$3  $name" >> "$prints.new"
mv "$prints.new" "$prints"
git add "server/instructions/$name" "$prints"
python3 -I -B tool/checks/guards.py --staged || refuse guards
git commit -q -m "The model's $1 text, as the owner gave it (tool/import_text.sh)"
echo "import_text: $name committed"
