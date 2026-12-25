#!/usr/bin/env bash
# Compiles and runs every verification program in verify/q*/ and writes what Java printed
# to <dir>/expected.txt. If <dir>/input.txt exists it is fed to stdin (for Scanner programs).
# check-traces.js then compares those files with the answers shown on the site.
# One JVM compiles everything (CompileAll.java), then the programs run several at a time (JOBS=n).
cd "$(dirname "$0")" || exit 1
export here=$(pwd) out=$(mktemp -d)       # a fresh folder, so no old classes can be picked up
trap 'rm -rf "${out:?}"' EXIT
status=0
cores=$(nproc 2>/dev/null || echo 2)
jobs=${JOBS:-$(( cores > 4 ? cores - 2 : cores ))}
dirs=()
for d in q*/ p_*/ r*/ s_*/ demo_*/; do [ -d "$d" ] && dirs+=("${d%/}"); done
java -Djava.util.concurrent.ForkJoinPool.common.parallelism="$jobs" CompileAll.java "$out" "${dirs[@]}" || status=1
one() {
  local d=$1 main input=/dev/null
  main=$(grep -l "static void main" "$d"/*.java | head -1)
  main=$(basename "$main" .java)
  [ -f "$out/$d/$main.class" ] || return 0        # did not compile: already reported
  [ -f "$here/$d/input.txt" ] && input="$here/$d/input.txt"
  (cd "$out/$d" && timeout 20 java -XX:TieredStopAtLevel=1 "$main" < "$input") > "$d/expected.txt" 2>&1
  return 0
}
export -f one
printf '%s\0' "${dirs[@]}" | xargs -0 -P "$jobs" -I{} bash -c 'one "$1"' _ {}
echo done
exit $status
