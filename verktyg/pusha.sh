#!/usr/bin/env bash
# "Pusha" i ett skript (AGENTS.md avsnitt 4/7, skill hushallstavlan-publicera).
#   bash verktyg/pusha.sh <kort-namn> [--msg "Commit-text"] [--status "## Rubrik ...\n- rad"] [--lista] [--utan-test] [--agent Codex]
# Gör: kontroll av grenen -> version.js (merge + höjning) -> röktest (bara om appkod ändrats) -> commit ->
#      ångra-gren version-fore-<namn> från main -> push till main (vid krock med annan publicering: om igen, max 3 gånger) ->
#      väntar på "pages build and deployment". Skriver sist EN rad: OK ... eller FEL ...
#   --lista    bara visa vad som ligger på grenen mot main (inget ändras)
#   --prova    kör allt lokalt (version, test, commit) men pushar ingenting
#   --status   text som läggs först i OVERLAMNING.md (före första "## "); {V} = version, {A} = ångra-gren
#   Hoppar du över röktestet (--utan-test) skriv varför i svaret till Henrik.
set -uo pipefail
cd "$(dirname "$0")/.."
REPO=HenrikLH/hushallstavlan
NAMN=""; MSG=""; STATUS=""; LISTA=0; PROVA=0; TEST=1; AGENT=Claude
while [[ $# -gt 0 ]]; do case "$1" in
  --msg) MSG="$2"; shift 2;; --status) STATUS="$2"; shift 2;; --lista) LISTA=1; shift;; --prova) PROVA=1; shift;;
  --utan-test) TEST=0; shift;; --agent) AGENT="$2"; shift 2;; -*) echo "FEL okänd flagga $1"; exit 2;;
  *) NAMN="$1"; shift;; esac; done
fel(){ echo "FEL $*"; exit 1; }
git fetch -q origin main || fel "kunde inte hämta origin/main"
BR=$(git rev-parse --abbrev-ref HEAD)
[[ "$BR" == "main" || "$BR" == "HEAD" ]] && fel "stå på en arbetsgren, inte $BR"
[[ -n "$(git status --porcelain)" ]] && fel "ocommittade ändringar finns: committa först"
echo "På grenen $BR mot main:"; git log --format='  %h %s' origin/main..HEAD | head -15; git diff --stat origin/main...HEAD | tail -1
[[ $LISTA == 1 ]] && { git diff --name-only origin/main...HEAD | sed 's/^/  /'; exit 0; }
[[ -z "$NAMN" ]] && fel "ange kort namn för ångra-grenen (version-fore-<namn>)"
[[ -z "$(git log origin/main..HEAD --oneline)" ]] && fel "inget att publicera: grenen har inga nya commits"
[[ -z "$MSG" ]] && MSG=$(git log -1 --format=%s)
MSG=$(echo "$MSG" | sed -E 's/ \(ht-v[0-9]+\)$//')

# Ångra-grenens namn: unikt (ändras bara första gången)
A="version-fore-$NAMN"; n=2
while git ls-remote --exit-code --heads origin "$A" >/dev/null 2>&1; do A="version-fore-$NAMN-$n"; n=$((n+1)); done

TESTAD=0
for f in 1 2 3; do
  git fetch -q origin main
  node verktyg/version.js >/tmp/version.out 2>&1 || { cat /tmp/version.out; fel "version.js stannade (krock som måste lösas för hand, kör sedan om skriptet)"; }
  V=$(grep -oE '^ht-v[0-9]+' /tmp/version.out | head -1)
  # Röktest en gång, bara om appkod ändrats mot main
  if [[ $TEST == 1 && $TESTAD == 0 ]] && git diff --name-only origin/main | grep -qE '^(app\.js|index\.html|sw\.js|matvaror\.js|matpoang\.js|restpoang\.js|kottveg\.js|willys-sok\.js|inspiration\.json|apps-script/Kod\.gs)$'; then
    command -v node >/dev/null && node -e "require('playwright')" 2>/dev/null || fel "Playwright saknas: npm install --no-save playwright && npx playwright install --with-deps chromium (eller --utan-test)"
    node verktyg/emu/run.js verktyg/emu/alla-flikar.js >/tmp/t1.out 2>&1; e1=$?
    LS='{"wall":"1","me":""}' VP=1368x912 node verktyg/emu/run.js verktyg/emu/alla-flikar.js >/tmp/t2.out 2>&1; e2=$?
    if [[ $e1 -ne 0 || $e2 -ne 0 ]] || grep -qE 'PAGEERROR|SCENARIO FAIL' /tmp/t1.out /tmp/t2.out; then
      grep -hE 'PAGEERROR|SCENARIO FAIL|Error' /tmp/t1.out /tmp/t2.out | head -5; fel "röktestet föll (telefon exit $e1, vägg exit $e2), inget publicerat"
    fi
    TESTAD=1
  fi
  if [[ -n "$STATUS" && ! -f /tmp/pusha-status-klar ]]; then
    S="${STATUS//\{V\}/$V}"; S="${S//\{A\}/$A}"
    node -e '
      const fs=require("fs"),t=fs.readFileSync("OVERLAMNING.md","utf8"),s=process.argv[1].replace(/\\n/g,"\n").trimEnd()+"\n";
      const i=t.search(/^## /m);fs.writeFileSync("OVERLAMNING.md",i<0?t+"\n"+s:t.slice(0,i)+s+t.slice(i))' "$S"
    touch /tmp/pusha-status-klar
  elif [[ -n "$STATUS" ]]; then
    # nytt versionsnummer vid ny runda: byt i vår statusrad
    sed -i -E "0,/ht-v[0-9]+/s//$V/" OVERLAMNING.md
  fi
  git add -A
  git commit -q -m "$MSG ($V)

Agent: $AGENT
Co-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_01Cu2PzmHCt63WeLkMcnM1vW" || true
  [[ $PROVA == 1 ]] && { echo "PROVA ok $V (inget pushat, ångra-gren skulle bli $A, test: $([[ $TESTAD == 1 ]] && echo körda || echo ej körda))"; exit 0; }
  git push -q origin "origin/main:refs/heads/$A" 2>/dev/null || git push -q -f origin "origin/main:refs/heads/$A" || fel "kunde inte skapa ångra-grenen $A"
  git push -q origin "$BR" 2>/dev/null
  if git push -q origin HEAD:main 2>/tmp/push.err; then SHA=$(git rev-parse HEAD); break; fi
  [[ $f == 3 ]] && { cat /tmp/push.err | tail -3; fel "main ändrades hela tiden eller push nekades (ångra-gren $A finns)"; }
  echo "main hann ändras (annan publicering), försöker igen ($f/3)"
done
rm -f /tmp/pusha-status-klar

# Pages: vänta på "pages build and deployment" för merge-commiten
RES="väntar fortfarande"
for i in $(seq 1 30); do
  J=$(gh api "repos/$REPO/actions/runs?head_sha=$SHA&per_page=20" --jq '[.workflow_runs[]|select(.name=="pages build and deployment")][0]|"\(.status) \(.conclusion)"' 2>/dev/null)
  case "$J" in "completed success") RES="grön"; break;; completed*) RES="röd ($J)"; break;; esac
  sleep 10
done
[[ "$RES" == "väntar fortfarande" ]] && RES="ej klar/ej startad efter 5 min, kolla Actions"
echo "OK $V publicerad ($SHA | ångra: $A | Pages: $RES | test: $([[ $TESTAD == 1 ]] && echo 'telefon+vägg gröna' || echo 'ej körd'))"
[[ "$RES" == grön ]] || exit 1
