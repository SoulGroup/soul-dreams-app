#!/bin/bash
# The owner's install of the Cohort 0 app (D213; CLAUDE.md R12): builds the
# founder flavour, checks what was built, prints when its signing profile
# ends, and installs it in place with devicectl. It never uninstalls, and
# never calls `flutter install`, which uninstalls first and so deletes the
# journal. Any mismatch stops it before the phone is touched.
# Only the owner runs it. Usage: tool/install_founder.sh <device id>
# (`xcrun devicectl list devices` prints the id).
set -euo pipefail
want=app.souldreams.founder
old_days=3
device=${1:-}
if [ -z "$device" ]; then
  echo 'usage: tool/install_founder.sh <device id>' >&2
  exit 2
fi
stop() {
  echo "install-founder: STOPPED, nothing installed: $1" >&2
  exit 1
}

top=$(cd "$(dirname "$0")/.." && pwd)
defines="$HOME/.soul-dreams/founder.json"
[ -f "$defines" ] || stop 'no founder.json in ~/.soul-dreams'
cd "$top/app"
fvm flutter build ios --release --flavor founder -t lib/main_founder.dart \
  --dart-define-from-file="$defines" || stop 'the build failed'

app="$top/app/build/ios/iphoneos/Runner.app"
[ -d "$app" ] || stop 'no Runner.app was built'
got=$(plutil -extract CFBundleIdentifier raw -o - "$app/Info.plist") || stop 'no bundle id'
[ "$got" = "$want" ] || stop "the bundle id is $got"
echo "install-founder: bundle id $got"

# The profile inside the built app: its end, in UTC, and its own id.
profile=$(security cms -D -i "$app/embedded.mobileprovision") || stop 'no signing profile'
ends=$(printf '%s' "$profile" | plutil -extract ExpirationDate raw -o - -) || stop 'no expiry date'
uuid=$(printf '%s' "$profile" | plutil -extract UUID raw -o - -) || stop 'no profile id'
at=$(date -j -u -f '%Y-%m-%dT%H:%M:%SZ' "$ends" +%s) || stop 'the expiry date is unreadable'
left=$((at - $(date +%s)))
day=$(date -r "$at" '+%Y-%m-%d %H:%M')
echo "install-founder: signing profile ends $day"
echo "install-founder: $((left / 86400)) full days left"

fresh() {
  echo 'To get a fresh one (Xcode signed in, the Mac online):'
  echo '  1. Move the old profile out of the way:'
  echo "     mv \"\$HOME/Library/Developer/Xcode/UserData/Provisioning Profiles/$uuid.mobileprovision\" ~/Desktop/"
  echo '  2. Run this script again. Never delete the app.'
}
if [ "$left" -le 0 ]; then
  fresh
  stop 'the signing profile has ended'
fi
if [ "$left" -lt $((old_days * 86400)) ]; then
  echo "install-founder: this is an OLD profile, about to end."
  fresh
fi

if ! xcrun devicectl device install app --device "$device" "$app"; then
  echo 'install-founder: the install FAILED. Never delete the app.' >&2
  echo 'Bring the message above to the Build chat.' >&2
  exit 1
fi
echo 'install-founder: installed in place'
