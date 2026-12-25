#!/usr/bin/env bash
# Röktestet som GitHub kör (.github/workflows/emu.yml). Kör lokalt likadant:
#   SCREEN=telefon THEME=light bash verktyg/emu/ci.sh      (SCREEN=vagg för väggskärmen, THEME=dark för mörkt)
# Stannar vid första fel. Testar designerna som går att välja: Skog (standard) och Glas.
# Apple och Tavla 2 togs bort som val 5/12; deras tester (oversikt-manad, vader-bildstilar m.fl.) körs inte längre här.
set -euo pipefail
cd "$(dirname "$0")/../.."
export SCREEN="${SCREEN:-telefon}" THEME="${THEME:-light}" REDUCED="${REDUCED:-1}"
j(){ node -e 'const a=JSON.parse(process.argv[1]),b=JSON.parse(process.argv[2]||"{}");console.log(JSON.stringify({...a,...b}))' "$@"; }
BAS='{}'; if [[ "$SCREEN" == "vagg" ]]; then BAS='{"wall":"1","me":""}'; export VP=1368x912; fi
k(){ echo "▶ $*"; "$@"; }
export LS="$BAS"
k node verktyg/emu/run.js verktyg/emu/alla-flikar.js
LS="$(j "$BAS" '{"glas":"1"}')" k node verktyg/emu/run.js verktyg/emu/alla-flikar.js
WXYR=1 WXMIX=1 NOW=2026-10-18T09:20:00+02:00 k node verktyg/emu/run.js verktyg/emu/vader-dag.js
k node verktyg/emu/run.js verktyg/emu/inkop-kollaps.js
k node verktyg/emu/run.js verktyg/emu/priser-tillit.js
k node verktyg/emu/run.js verktyg/emu/varuregister.js
k node verktyg/emu/run.js verktyg/emu/animationer.js
LS='{}' k node verktyg/emu/run.js verktyg/emu/ui5.js
if [[ "$SCREEN" == "telefon" ]]; then k node verktyg/emu/run.js verktyg/emu/ui5-navigering.js; fi
k node verktyg/emu/run.js verktyg/emu/anvandarfarger.js
k node verktyg/emu/recept-rpc.js
k node verktyg/emu/recept-server.js
k node verktyg/emu/run.js verktyg/emu/recept-ui.js
k node verktyg/emu/run.js verktyg/emu/recept-reliability.js
k node verktyg/emu/run.js verktyg/emu/recept-timeout.js
k node verktyg/emu/run.js verktyg/emu/plus-alternativ.js
k node verktyg/emu/run.js verktyg/emu/stad-plus.js
NOW=2026-10-19T17:10:00+02:00 LS="$(j "$BAS" '{"haDemo":"1"}')" k node verktyg/emu/run.js verktyg/emu/bilder.js
LS="$(j "$BAS" '{"haDemo":"1","ovny":"h","ren":"1"}')" REDUCED=1 k node verktyg/emu/run.js verktyg/emu/ren.js
NOW=2026-10-24T08:58:00+02:00 k node verktyg/emu/run.js verktyg/emu/matsedel-gester.js
if [[ "$SCREEN" == "telefon" && "$THEME" == "light" ]]; then
  k node verktyg/priskoll.js
  LS='{}' k node verktyg/emu/run.js verktyg/emu/familj-dev.js
  LS='{}' k node verktyg/emu/run.js verktyg/emu/familj-stor.js
fi
echo "✓ Röktestet klart ($SCREEN, $THEME)"
