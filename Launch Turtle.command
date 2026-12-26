#!/bin/bash
# macOS 1-click launcher for Turtle — Study Flip Clock
URL="https://drxcoder.github.io/turtle-flip-clock/"
if [ "$1" = "local" ]; then
  DIR="$(cd "$(dirname "$0")" && pwd)"
  URL="file://$DIR/index.html"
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
