# Emalj – designplan gjord med skillen frontend-design

Prov i Utvecklarläge (Inställningar → Utseende → Design → Emalj, `ht.emalj=1` ovanpå Skog). Henrik 9/12: "jag vill se hur appen skulle kunna se ut om det är en skill som gjort den". Planen följer skillens arbetsgång: ämne, tokens, granskning mot mallval, sedan bygge. CSS: blocket "Emalj" sist i `index.html`.

## Ämne
Hushållets gemensamma tavla i köket i Värnamo för två personer. Den ska gå att läsa på två meters håll på väggen och med en blick i telefonen: vad händer idag, vad blir middag, vad ska göras. Ur köket och Småland: svensk emaljerad köksvara och gamla emaljskyltar (vit emalj, koboltblå kant, tydliga breda bokstäver).

## Tokens
| Namn | Ljust | Mörkt | Roll |
|---|---|---|---|
| Kakel | `#E4E9EF` | `#0C1428` | sidan (väggen bakom) |
| Emaljvit | `#FBFCFE` | `#15213F` | plåtar (kort, listor) |
| Kobolt | `#1F3E94` | kant `#4F72CF`, text `#9DB4F2` | kanter, rubriker, länkar, vald flik |
| Bläck | `#16213B` | `#EEF2FA` | text |
| Grå | `#56627A` | `#A8B3CC` | sekundär text |
| Signalgul | `#F3C12E` | samma | bara "nu/idag" |

Typsnitt: en familj, Archivo (OFL, `fonts/archivo.woff2`, 73 kB, latin + svenska). Bredden är det aktiva greppet: klocka 125 % och vikt 800, rubriker och siffror 112–116 %, brödtext normal bredd.

Layout: samma som Skog (alla rutor, rutnummer och funktioner kvar). Det som byts är materialet:

```
┌═════════════════════════┐  koboltplåt med vit inre linje
║  12:10                  ║  (det enda djärva)
║  Lördag 28 nov          ║
└═════════════════════════┘
┌─────────────────────────┐  vit emalj, hel koboltkant 1,5 px,
│ Schema          ›       │  rak fals under (ingen suddig skugga)
│ (28) 29  30             │  idag = signalgul
└─────────────────────────┘
```
Vänsterställt som nu.

## Principer
1. Kanten betyder "en sak du kan ta i": plåtar har kant, brickor inuti har bara fyllnad.
2. Djärvt på ett ställe: klockan som emaljskylt. Allt annat är lugnt.
3. Gult är en signal, inte en dekor: bara idag och nu.
4. Rubriker i vanlig skrift och kobolt, inga versaletiketter.

## Granskning mot skillens mallval
- Varm grädde + terrakotta, svart + syragrönt, tidningslayout: undvikna.
- SaaS-kortkit (likadana rundade kort med grå mjukskugga): risk eftersom layouten är kortbaserad. Ändrat: hel kant i stället för skugga, rak fals, mindre hörn (14) på plåtar och 8 på brickor i stället för samma radie överallt.
- Versaletikett över varje rubrik: Skogs rutrubriker är versaler, i Emalj ersatta med vanlig skrift.
- Kvar med avsikt: "Lördag 28 nov · Vecka 48" (appens text, inte formen).
