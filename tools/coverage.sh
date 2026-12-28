#!/usr/bin/env bash
# Runs the tests with coverage and prints how much of the library they
# reach. The command-line tools under cmd/ are left out: they are run by
# the comparison and round-trip steps, not by `moon test`. Paths are
# printed with backslashes on Windows.
#
# usage: tools/coverage.sh [minimum percent]
set -euo pipefail

minimum="${1:-0}"
# Counts left by an earlier run of other code would not match.
moon coverage clean > /dev/null
moon test --enable-coverage > /dev/null
moon coverage report -f summary | awk -v minimum="$minimum" '
  {
    split($NF, counts, "/")
    if ($1 == "Total:") { covered += counts[1]; total += counts[2] }
    else if ($1 ~ /^cmd[\/\\]/) { covered -= counts[1]; total -= counts[2] }
    else if (counts[1] != counts[2]) { print }
  }
  END {
    percent = covered * 100 / total
    printf "library: %d of %d lines reached by the tests (%.1f%%)\n", covered, total, percent
    if (percent < minimum) {
      printf "below the minimum of %s%%\n", minimum
      exit 1
    }
  }'
