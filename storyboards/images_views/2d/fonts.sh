#!/bin/bash
# MiSans (Xiaomi, free to use in videos; its licence forbids re-sharing the font files, so they stay out of git). Run once per fresh clone.
set -e; cd "$(dirname "$0")"; mkdir -p fonts/misans; t=$(mktemp -d); (cd "$t" && npm pack misans --silent >/dev/null && tar xzf misans-*.tgz)
cp "$t"/package/lib/Latin/MiSansLatin-{Normal,Demibold}.woff2 fonts/misans/
