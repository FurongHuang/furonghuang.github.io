#!/usr/bin/env bash
# Install verification tools outside the website in the GitHub Actions runner.
set -euo pipefail
test -n "$RUNNER_TEMP"
deps="$(mktemp -d "$RUNNER_TEMP/cv-check.XXXXXX")"
python3 -m pip install --disable-pip-version-check --target "$deps/python" pypdf==6.21.4
npm install --prefix "$deps" --ignore-scripts --no-audit --no-fund playwright@1.62.1 yaml@2.9.0
export PLAYWRIGHT_MODULE="$deps/node_modules/playwright"
export YAML_MODULE="$deps/node_modules/yaml"
export PYTHONPATH="$deps/python"
export CHROME_PATH="${CHROME_PATH:-$(command -v google-chrome)}"
if [[ -z "$CHROME_PATH" ]]; then
  "$deps/node_modules/.bin/playwright" install chromium
fi

case "$1" in
  preview) python3 -B scripts/check_release.py preview ;;
  live)
    # Allow the Pages CDN to converge, but never accept a stale or partial release.
    for attempt in 1 2 3 4 5; do
      if python3 -B scripts/check_release.py live --evidence "$RUNNER_TEMP/cv-evidence"; then
        exit 0
      fi
      if [[ "$attempt" == 5 ]]; then exit 1; fi
      sleep 20
    done ;;
  *) exit 2 ;;
esac
