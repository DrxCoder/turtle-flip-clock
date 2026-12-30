#!/bin/bash
# macOS 1-click launcher for Turtle — Study Flip Clock
# Opens the local copy (no internet needed). Pass "online" to open the website.
DIR="$(cd "$(dirname "$0")/.." && pwd)"
URL="file://$DIR/web/index.html"
if [ "$1" = "online" ]; then
  URL="https://drxcoder.github.io/turtle-flip-clock/"
fi

if [ -d "/Applications/Google Chrome.app" ]; then
  open -na "Google Chrome" --args --app="$URL"
elif [ -d "/Applications/Microsoft Edge.app" ]; then
  open -na "Microsoft Edge" --args --app="$URL"
elif [ -d "/Applications/Brave Browser.app" ]; then
  open -na "Brave Browser" --args --app="$URL"
else
  open "$URL"
fi
