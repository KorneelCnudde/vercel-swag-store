#!/bin/sh

# Redirect output to stderr.
exec 1>&2

# Original: consoleregexp='console.log'
# Modified to check for debug messages
debugregexp='^\+.*(console\.log|debugger|screen\.debug\()'

# Debug Message Check
if git diff --cached --name-only | grep -qE '^src/.*\.(js|jsx|ts|tsx)$' && git diff --cached -- src | egrep -q "$debugregexp"; then
  # Highlighted warning message
  echo -e "\033[1;31mWARNING: There are some debug messages (console.log, debugger, or screen.debug calls) in the code.\033[0m"
  git diff --cached --name-only | grep -E '^src/.*\.(js|jsx|ts|tsx)$' | while read -r filename; do
    echo -e "\033[0;34m$filename\033[0m"
    git diff --cached "$filename" | egrep -En "$debugregexp" | while read -r line; do
      if echo "$line" | grep -q "+++"; then
        # Extract filename and print in blue
        filename=$(echo "$line" | sed 's|^+++ b/||')
        echo -e "\033[0;34m$filename\033[0m"
      else
        echo "\033[0;32m$line\033[0m"
      fi
    done
  done
  exit 1
fi
