#!/bin/sh
# Baut dist/malibu-plan-card.js aus src/ (Reihenfolge: Grafiken, Geometrie, Truma, Karte).
set -e
cd "$(dirname "$0")"
mkdir -p dist
{
  echo "/* malibu-plan-card – Gesamtdatei (gebaut aus src/: Teile A, Teile B, Geometrie, Truma, Karte). SPDX-License-Identifier: MIT */"
  for f in malibu-plan-teile-a malibu-plan-teile-b malibu-plan-geometrie malibu-truma malibu-plan-card; do
    echo
    echo "/* ===== src/$f.js ===== */"
    cat "src/$f.js"
  done
} > dist/malibu-plan-card.js
echo "dist/malibu-plan-card.js gebaut"
