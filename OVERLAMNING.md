# Aktuell överlämning — 2026-11-10

Claude och Codex: läs AGENTS.md och denna fil (rutinerna finns som skills i `.claude/skills/`). Detaljer om publicerat arbete finns i git-loggen och PR:erna; denna fil har bara aktuell status.


Hemmet i 3D: glödlampsknappar, klungor som öppnas eller löses upp vid zoom (ht-v523, rollback version-fore-hemmet-3d-klungor)
Hemmet i 3D: ikonknappar för högtalare, TV och apparater (ht-v524, rollback version-fore-hemmet-3d-ikoner)
Smart hem: växla kort/karta i Översikt och Enheter, scener på sidan, håll-in-feedback på kartan (ht-v527, rollback version-fore-hemmet-karta)
Kartan: rotera/zooma utan att dra i hela appen, dubbeltryck, vrid- och zoomknappar (ht-v528, rollback version-fore-hemmet-karta-navigering)
Kartan: fri rotation med 24 vinklar, mindre dubbelzoom, inga vrid-/zoomknappar (ht-v529, rollback version-fore-hemmet-karta-fri-rotation)
Kartan: ikoner med 3D-position, stabila klungor, ingen omritning mitt i dragning (ht-v530, rollback version-fore-hemmet-karta-pinnar)
Kartan: stabilare klungor och låst sidrullning (ht-v531, rollback version-fore-hemmet-karta-klungor)
Kartan: ikoner försvinner inte vid kanten (ht-v532, rollback version-fore-hemmet-karta-kant)
Kartan: kantfärg (ht-v533, rollback version-fore-hemmet-karta-bakgrund)
Kartan: ikoner blinkar inte (ht-v534, rollback version-fore-hemmet-karta-blink)
Kartan: ikoner försvinner inte vid vridning (ht-v541, rollback version-fore-hemmet-karta-lager)
Ekonomi: utgifter visas en gång (lekpengens fasta gråa under Fasta), utgiftsbladet frågar Dras från och Betalas med, röd varning öppnar månadspengen.
Ekonomi: lekpeng är det enda namnet (månadspeng borttaget ur texterna).
Ekonomi: varje utgift på ett ställe; under Fasta leder Betalas med lekpeng till lekpengen.
Ekonomi: lekpengen anges genom att trycka på beloppet eller hålla in personen under Lekpeng.
Ekonomi: posten Oförutsett (belopp per månad, saldo, köp).
Ekonomi: Överföringar är en utfällbar lista som sammanfattningen; Lekpeng-personerna fälls ut igen.
Ekonomi: Lägg till utgift finns under varje persons lekpeng och i lekpengens blad.
Ekonomi: posten Oförutsett heter Övrigt och räknar inget saldo.
Ekonomi: buffert och avrundning uppåt gäller även fasta utgifter i Gemensam (raden Avrundning, blad B34).
Ekonomi: spar dras från potten (inte lekpengen), lekpengen är lika för båda, Överföringar har en rad per bankkonto (presenter för sig).
Ekonomi: Överföringar och sammanfattningen har samma hierarki (post, person, konto; Gemensamt först), Spar per person, typernas ordning i raden Prioritet.
Ekonomi: presenter i Gemensam avrundas inte, bara fasta utgifter per konto.
Presentbladet räknar på månaden som visas i Ekonomi (test eko-presenter.js).
Presenter är alltid snittet över valt antal år från i år, samma belopp alla månader (Efter månad borttaget).
Överföringar: dra fördelningen av övrigt/spar/lekpeng (E15), överföringsdatum på raderna (tday/tdag), fasta utgifter låsta (pottRyms).
Fördelningen i Överföringar: tryck på en andel och skriv procenten (blad B35).
Undersidor som glider ut har samma bakgrund som sidan (CSS-variabeln --sida, test tillbaka-bakgrund.js).
Överföringar i Gemensam: fliken Flöde (E11, en rad per bankkonto), kortbunten (B37, bekräftas i ekonomi.ovK) och fliken Fördela.
Ekonomi (Gemensam) är en vy: Kvar i potten med Auto-reglage och fördelning, överföringskort och kontolista per ägare; sidan Överföringar finns bara i Procentuell
Ekonomi: överföringskorten har Från/Till-designen igen, fasta utgifter är två överföringar (ur potten, ur lekpengen), låst del längst till höger i Kvar i potten
Ekonomi: rader under Lekpeng hänvisar till rätt överföring; reglaget i Kvar i potten visar bara det som går att fördela, det låsta är en smal linje ovanför
Ekonomi: rutan Spar har ett fält per konto; den andras överföringskort har Skicka notis (ekonomi.ovN, skickas via väggens notisplan)
Ekonomi: månaden byter på lönedagen (27:e eller bankdagen före, lonDag), notis kl 8 och gemensam att göra-punkt (ekonomi.lonK), test eko-lonedag.js
## Inbränning på väggskärmen (ägare Claude, gren `claude/project-thread-sctcrx`, förslag)
- Henrik 26/12: menyraden och vädret syns kvar på väggskärmen (LCD, kvardröjande bild). Nattläget är redan svart (ht-v562).
- Byggt: skVila i app.js, efter 2 min utan beröring på Översikt tonas menyn bort (ön .sido-liv kvar) och sidans innehåll flyttar upp till 10 px var 10:e min; första trycket i menyn väcker bara. Brytare Inställningar → Nattläge → Vila på dagen (ht.skVila=0 av) + knappen Skärmtvätt (30 min färgfält).
- Henrik 26/12 kväll: vilan räcker inte (vädret står still när tavlan är tänd). Tillagt: Nattläge → Släck när ingen är i köket. Valfri rörelse-/närvarosensor i HA (binary_sensor motion/occupancy/presence, j.narvaro från ljussensor.py) ger nattlägets svarta skärm efter 5–60 min utan rörelse (ht.narvaro, ht.narvaroMin); tomtRum() i nightOn. Kräver ny ljussensor.py på väggdatorn (RC + Henriks "Kör") och en sensor (han köper, t.ex. IKEA MYGGSPRAY via Dirigera).
- Test: verktyg/emu/inbranning.js (vila, skärmtvätt, tomt kök), alla-flikar telefon + vägg. Nästa: Henriks ok, Pusha, installera tjänsten när sensorn finns.
Ekonomi: månadens räkningar per konto är ett överföringskort till Betalkontot (ovBet, ekonomi.ovK bet|konto); kort ur den andras lekpeng visas med Skicka notis
## Rumsordning efter tryck (publicerad ht-v583, ångra-gren `version-fore-rumsordning-tryck`)
- Henrik 31/12: moppningen följde inte ordningen han tryckte rummen i. Mopp och dammsug har nu var sin tryckordning; tjänsten skickar set_clean_sequence före varje körning.
- Tjänsten på Surfacen måste uppdateras (kiosk/ljussensor.py). Test: robot-tryckordning.js, alla-flikar telefon+vägg gröna. Nästa: Henriks provkörning.
## Dunkar i dockan (publicerad ht-v582, ångra-gren `version-fore-dunkar-byte`)
- Henrik 25/12: dunkarna för rent/smutsigt vatten var förväxlade i dockbilden; bytte plats.
- Test: röktest telefon + vägg. Nästa: Henriks intryck.
## Bilder i Recept och Inköp (publicerad ht-v581, ångra-gren `version-fore-bilder-mat`, PR #160)
- Henrik 24/12: rätter utan foto ritas av namnet (matBild), avdelningens bild efter namnet (katBild), filtren på en rad, ring för det som ligger i korgen.
- Test: verktyg/emu/bilder.js + alla-flikar telefon/vägg. Nästa: Henriks intryck.
## Modernare riktning (ägare Claude, gren `claude/project-thread-llosks`)
- Henrik 24/12: stödillustrationer (rum, tom lista, Ikväll) avvisade.
- Ikon på uppgifter gillar Henrik; koden (uppgBild) finns i commit f5dd191, väntar på besked om regeln "ingen träff = ingen ikon".
- Han tyckte helheten såg ut som dagens app: nästa förslag ska vara en ny, modernare riktning, inte dagens utseende förfinat. Test: verktyg/emu/bilder.js.
## Samma mått överallt (publicerad ht-v566, ångra-gren `version-fore-samma-matt`, PR #159)
- Henrik 23/12: designgranskning av luft, hörn och layout i hela appen. CSS-blocket "Samma mått överallt" sist i index.html (Skog/Glas/Aerial), regler i skill apple-design, mätverktyg verktyg/emu/designmatt.js. Väggens flikmarkering mäts om när profilknappen läggs till (navLins.stor).
- Kvar att föreslå: apparaternas mörka blad, "Ny syssla" som egen ruta per tomt rum, filtren i Recept.
- Test: CI grönt telefon/vägg × ljust/mörkt på f279ee2. fodelsedagar och glas-styrka är röda sedan tidigare. Nästa: Henriks intryck.
## Notiser: en sak i taget (publicerad ht-v563, ångra-gren `version-fore-notiser`, PR #158)
- Henrik 22/12: morgon = dagens första händelse i rubriken + väder (regn från kl.)/födelsedag/resten, emoji som ikoner, ingen mat alls i notiserna. kal 30 min före bara till den det gäller, kl 18 bara egna saker, söndag veckan dag för dag, tryck öppnar rätt sida (url). pushPlan() i app.js.
- Regn (typ regn): kvällen innan kl 19 och 3 h före (kl 6–22, aldrig 22–07); tjänsten hoppar över 3 h-varningen om morgonnotisen ligger <3 h ifrån (push_morgon_sa).
- Per person (vem) och regn kräver ny ljussensor.py på väggdatorn: bash kiosk/notiser.sh (RC + Henriks Kör). Gamla tjänsten: planen utan personliga punkter, som förut.
- Test: verktyg/emu/notiser.js (vägg), alla-flikar telefon + vägg, Python-test av push_plan_skicka. Nästa: installera tjänsten, Henriks intryck.
## Nattläge utan bakgrund (publicerad ht-v562, ångra-gren `version-fore-natt-utan-bakgrund`)
- Henrik 22/12: skärmsläckaren (nattläget) hade kvar Aerials landskap och kunde bränna in; nu svart helt igenom (regel sist i index.html).
- Test: natt-aerial.js (röd före, grön efter), alla-flikar vägg, CI grönt. Nästa: Henriks intryck.
## Aerial-kontrast i telefonen (publicerad ht-v557, ångra-gren `version-fore-aerial-kontrast`)
- Henrik 21/12: telefonens Aerial för genomskinlig, WCAG. Mätt mot pixlar bakom texten: dagtid 146/158 under AA → 3–6 efter (vitt på grön Idag-cirkel är Skog-gemensamt). Slöjan styrs av html[data-aer-fas].
- Test: aerial.js + alla-flikar telefon gröna.
## Ön: ingen kalender bredvid (publicerad ht-v555, ångra-gren `version-fore-o-ingen-kalender`)
- Henrik 21/12: kalenderbubblan till höger om ön borttagen (app.js navxO5, bubblan får aldrig peka på kalendern; hem-bubblan utanför Översikt kvar).
- Test: o-telefon, alla-flikar telefon+vägg. Nästa: Henriks intryck.
## Spar: prioritet per typ med draghandtag (publicerad ht-v552, ångra-gren `version-fore-spar-prioritet`)
- Henrik 21/12: prioritet per sparTYP (hans och Cornelias Avanza lika viktiga), direkt under Spar i sammanfattningen, dra i handtaget i stället för pilar. ekonomi.sparOrd = typernas ordning; förslaget fyller en typ i taget till målsummorna, delar efter målen om det inte räcker. Sidan Sparmål borttagen. Sparkontots blad kortare så att Ta bort kontot syns.
- Test: eko-sparmal (drag, ta bort), eko-budget, eko-pott, eko-spara, matbudget, eko-tillbaka, eko-meny, animationer, alla-flikar telefon+vägg gröna.
## Aerial i telefonen (publicerad ht-v551, ångra-gren `version-fore-aerial-telefon`)
- Henrik 21/12: Aerial finns nu även i telefonen (Inställningar → Utseende → Design), stående landskap, Skogs egen himmel dold, mörkt läge.
- Test: aerial.js telefon+vägg, alla-flikar gröna. Nästa: Henriks intryck.
## Ekonomi: sparmål, prioritet, ur potten (publicerad ht-v550, ångra-gren `version-fore-sparmal`)
- Henrik 20–21/12: budgetordning fasta → mat och husgeråd → pension (alltid låst) → spar + lekpeng. Konton har x.mal (målsumma/mån) och ekonomi.sparOrd (prioritet); förslaget fyller konton med mål i ordning, konton utan mål delar resten. Sidan Sparmål (S.ekoSida mal): ring i ägarens färg med nummer/lås, överföring till höger, målet under. Henrik vill minimal text, designen ska förklara.
- Lekpeng → person fälls ut (månadspeng − egna utgifter − spar). Bladet Ur potten (B31) väljer per egen utgift c.gem (dras från eget konto men betalas ur potten, t.ex. gym).
- Test: eko-sparmal (ljust/mörkt), eko-budget, eko-pott, eko-spara, matbudget, eko-tillbaka, eko-meny, alla-flikar gröna.
## Aerial på alla sidor (publicerad ht-v548, ångra-gren `version-fore-aerial-sidor`)
- Henrik 20–21/12: Aerial = Glas i mörkt läge med målat landskap bakom alla väggens sidor; Översikt har Glas-layouten med tunna genomskinliga rutor, tunn klocka och väder utan ruta; Väder har glasblad till höger. Gamla Aerial-översikten (aerBoard) finns bakom ls ht.aerOv=1.
- Test: aerial.js + alla-flikar vägg/telefon gröna. Nästa: Henriks intryck på väggen.
## Aerial på väggen (publicerad ht-v547, ångra-gren `version-fore-aerial`, PR #156)
- Henrik 20/12: förslag 5 som tredje design Aerial (Inställningar → Utseende → Design: Skog | Glas | Aerial, bara väggen, ls ht.aerial=1 på Skog). aerBoard() i app.js, CSS-blocket Aerial sist i index.html, test verktyg/emu/aerial.js.
- Nästa (pågår, Claude, gren claude/project-thread-57hklo): Aerial-versioner av alla sidor. Skisser /mnt/project-files/aerial/.
## Ekonomi: tillbaka med glidning (publicerad ht-v546, ångra-gren `version-fore-ekonomi-tillbaka`)
- Henrik 20/12: tillbaka från Ekonomis undersidor gick till Hemmet/Översikt. Orsak: hemTop:s tillbaka-knapp låg först och kantsvepet klickar första .back. Nu en knapp; sidnyckeln har ett fjärde fält (S.ekoSida) och u5Dj ger djup 2, sidorna under ligger i stapeln U5ST, så push/pop glider som i iOS.
- Test: eko-tillbaka (knapp + kantsvep), eko-budget, eko-pott, ui5-navigering gröna. ui5-gester var rött redan före ändringen.
## Ekonomi: utfällbara poster med ikoner (publicerad ht-v545, ångra-gren `version-fore-ekonomi-utfallt`)
- Henrik 20/12 kväll: A:s undersidor ersatte utfällningen, det ville han inte. De fem posterna (Fasta, Mat och husgeråd, Spar, Lekpeng, Kvar i potten) fälls ut och visar vad de består av, med ikonplattor. Stora talet och Förslag kvar. Fasta listorna med överföringsbekräftelser ligger under Överföringar (S.ekoSida over).
- Test: eko-budget (telefon ljust/mörkt, PROC=1, vägg), eko-pott, eko-spara, matbudget, eko-meny, animationer gröna.
## Ekonomi A (publicerad ht-v544, ångra-gren `version-fore-ekonomi-a`)
- Henrik 20/12: Ekonomi kändes spretig; valde förslag A (Monarch/Copilot-stil) med mindre text. Huvudsidan: månad, Inkomst (E2, tryck öppnar bladet), Kvar i potten (E13, stort tal + stapel), Förslag (B30), Låst och Rörligt som rader med ikonplattor, Överföringar och Inkomst per månad.
- Undersidor via S.ekoSida (fasta, spar, over, hist), nollställs i nav. Spar-sidan: segment per person, sektion per typ.
- Test: eko-budget (telefon ljust/mörkt, PROC=1, vägg), eko-pott, eko-spara, matbudget, eko-meny, animationer, alla-flikar telefon+vägg gröna. Nästa: Henriks intryck.
## Budgetförslagets fördelning med belopp (publicerad ht-v543, ångra-gren `version-fore-fordelning-belopp`)
- Henrik 20/12: rutan Så fördelas … visar kronor under Spar, Lekpeng (och per person) och Kvar i potten; räknas om vid varje −/+ (bladet `budf`, `steg` i app.js, CSS .bf-steg/.bf-kr).
- Test: eko-budget.js (kollar att beloppet räknas om), alla-flikar. Nästa: Henriks intryck.
## Ekonomi som adaptiv budget (publicerad ht-v542, ångra-gren `version-fore-ekonomi-budget`, PR #155)
- Henrik 20/12: Ekonomi = månad → Inkomst (E2) → Sammanfattning (E13) med Fasta utgifter, Mat och husgeråd, Spar, Lekpeng, Kvar i potten; pil till höger bara när en post har underposter (`khNod`, `S.ekoX`). Spar: person → Pension/Avanza/Lysa/Buffert → konton (`sparTyp`). Beloppen får storlek/vikt efter nivå (17 halvfet → 15 → 15 grå → 13). E14 borttagen, E10 bara procentuell.
- Budgetförslag (blad `budf`, B30, `budForslag`): låser fasta, Fast belopp (`x.fast`), mat+husgeråd (`hgM`); resten efter `ekonomi.bud`. Lekpeng-bladet anger lekpeng. Ingen Kod.gs-ändring.
- Test: eko-budget.js (PROC=1, dark, vägg), eko-pott, eko-spara, matbudget, alla-flikar. Nästa: Henriks intryck med riktiga siffror.
## Röda tester rättade (PR, bara testfiler, ingen appversion)
- Henrik 18/12 valde att rätta testerna efter analysen (doc https://claude.ai/artifact/2noHLuyrqcdvf349ogJ6GC). CI var rött sedan ht-v507: tester klickade på telefonens dolda tillbaka-knappar. `h.tryck(sel)` i run.js trycker dolda `.back` via JS; används i ui5-navigering, recept-ui/-reliability/-timeout, plus-alternativ, familj-dev. vader-dag letar efter `#main button[data-act="wxDay"]` (väggens vädersida är dashboarden).
- Borttagna tester för designer som inte går att välja: apple-forslag, aura, aura-val, ui4, ui4-installningar, jamfor-ui2, ui2-rymlig, tavla-designval.
- Kvar röda utanför ci.sh (ca 80, inaktuella): de flesta behöver LS/miljö från testets första rad (t.ex. haDemo); övriga letar efter borttagna element (dolda tillbaka-knappar i robot-/stad-tester, gamla Smart hem). Ägare Claude, gren claude/project-thread-jatcgd.
- Test: ci.sh telefon/vägg × ljust/mörkt gröna lokalt.

## Diskmaskinen: ikonen slår på (publicerad ht-v540, ångra-gren `version-fore-disk-pa`)
- Henrik 18/12: ikonen uppe till vänster i diskkortet ska bara slå på maskinen. ACT.haDiskPa skickar {gor:'pa'} (+vario så att gamla tjänsten också slår på via disk_satt_vario). Tjänsten: g=='pa' → disk_sla_pa + disk_frska, ha_disk ger 'pa' (Av/På-brytaren). Ikonen lyser när pa/aktiv. Test disk-start.js.
- Kvar: ny ljussensor.py på väggdatorn (alla diskändringar ht-v535–v539), kräver RC + Henriks Kör.
## Dubbletter av uppgifter (publicerad ht-v539, ångra-gren `version-fore-dubbletter-sand`)
- Henrik 2026-12-18: 'Skriv till Katarina!' blev dubbel. Orsak: tillägg som skickats när appen stängdes/pausades (iPhone) kontrollerades inte mot arket, bara vid fångat nätfel. Nu markeras tillägget som skickat före POST (`sand`).
- Test: uppgift-dubblett.js (även NOCACHE=1), alla-flikar telefon. Kod.gs oförändrad; gamla rader i arket kvar.
## Diskmaskinen: HA fastnar på Redo (publicerad ht-v538, ångra-gren `version-fore-disk-eco-tid`)
- Henrik 17/12: disken startade från tavlan (Home Connect-appen: Eco 50°, 5 h kvar) men HA visade Redo, öppen lucka och Auto 45–65°. Orsak: HA:s Home Connect slutade få uppdateringar, därför ingen ö/tid. Henrik ombedd ladda om Home Connect i HA. Eco standardtid 300/150 min.
- ljussensor.py (ej installerad, ändringar från ht-v535–v538): slår på maskinen före start, okänd fjärrstart spärrar inte, HA:s felorsak, disk_frska = update_entity 20 s + 90 s efter start/stopp. Kräver RC + Henriks Kör.
## Diskmaskinen: luckan spärrar inte (publicerad ht-v537, ångra-gren `version-fore-disk-lucka`)
- Henrik 17/12: Starta sa 'Stäng luckan först' fast luckan var stängd och maskinen av. HA behåller senaste luckvärdet när maskinen är av. Appen spärrar inte längre på luckan (maskinen nekar själv), Lucka visar – när maskinen är av. Spärr bara när fjarr===false (toast). Test verktyg/emu/disk-start.js.
- Kvar: ny ljussensor.py på väggdatorn (slår på maskinen före start, okänd fjärrstart spärrar inte, HA:s felorsak); kräver RC + Henriks Kör.
## Diskmaskinen: Starta säger varför (publicerad ht-v536, ångra-gren `version-fore-disk-start-orsak`)
- Henrik 17/12 efter ht-v535: inget hände vid Starta. Trolig orsak: knappen var spärrad (disabled) eftersom tjänsten rapporterar fjarr=false, och ett spärrat tryck ger ingen återkoppling. Nu är knappen dämpad (aria-disabled) men ett tryck visar 'Fjärrstart är av…' eller 'Stäng luckan först'. Test verktyg/emu/disk-start.js (haDemo, vägg).
- Kvar: ny ljussensor.py på väggdatorn (från ht-v535) så att okänd fjärrstart inte spärrar; kräver RC + Henriks Kör.
## Diskmaskinen startar från tavlan (publicerad ht-v535, ångra-gren `version-fore-disk-start`)
- Henrik 17/12: kunde inte starta disken från tavlan. Väggdatorn gick inte att läsa (RC-kortet gick inte att godkänna), så orsaken är inte bekräftad. Rättat: fjarr är None när fjärrstartsgivaren saknas/är unavailable och blockerar inte längre (app + ljussensor.py), Av/På slås på före start, start via select Aktivt program eller home_connect.set_program_and_options, HA:s felmeddelande visas i appen (haSend visar svarets fel).
- Kvar: ny ljussensor.py på väggdatorn (RC, kräver Henriks Kör). Appdelen fungerar med gamla tjänsten men då blockerar den fortfarande när fjarr är okänd. Test: alla-flikar telefon + vägg, disk-tid, disk-vario, Python-test med låtsas-HA.
## Högtalarstatus utan TV (publicerad ht-v526, ångra-gren `version-fore-hogtalare-utan-tv`)
- Henrik 13/12: Högtalare i Översikten visade Spelar när TV:n/Chromecasten spelade. `haHogM()` (media utan `haMedTv`) används nu i Högtalar-rutan, Smart hem-sammanfattningen, rumsrutor, antal aktiva och högtalarbladet. Ön visar fortfarande TV-ikon när TV spelar.
- Test: verktyg/emu/hogtalare-tv.js (haDemo), o-tv, hogtalare-o, alla-flikar telefon gröna. hogtalare-ruta var röd redan före ändringen. Nästa: Henriks intryck.
## Diskmaskinens programtider före start (publicerad ht-v525, ångra-gren `version-fore-disk-tid`, PR #153)
- Henrik 13/12 (sa dammsugaren, menade diskkortet): ringen visar längd + klar-tid före start, programlistan tid + VarioSpeed-tid, VarioSpeed-raden "A → B". Tider: maskinens egen beräkning lärs in per program×VarioSpeed (ls ht.diskTid per enhet), annars Bosch-standard DISK_TID med "ca".
- Test: disk-tid.js vägg ljust/mörkt, alla-flikar. Nästa: Henriks intryck när ett program gått en gång.
## Väggens scenrad och hela texter (publicerad ht-v521, ångra-gren `version-fore-vagg-scener-rad`)
- Henrik 13/12: scenraden hoppade tillbaka när den drogs (tavlan ritade om rutan och nollställde rullningen). Nu spärras omritning medan fingret ligger på raden (OTSC_T, touch/mus + 1 s efter sista rullning) och S.otScX återställs efter omritning. Tre scener i bredd med snäpp, rubriken Scener närmare raden, text i Enheter-rutorna får utrymme för g/p/å (padding-block i CSS-blocket sist i index.html). Bara väggen.
- Test: verktyg/emu/vagg-scener-rad.js (FONT=Ubuntu, ljust/mörkt), alla-flikar telefon + vägg gröna. Klippningen gick inte att återskapa i emulatorn: Henrik bekräftar på väggen.
## Fireplace via Cast + TV-ikon i ön (publicerad {V}, ångra-gren `{A}`)
- Henrik 13/12: Fireplace fungerar. `kiosk/ha/fireplace.yaml` går via Cast `media_player.chromecast_hd` (turn_on väcker TV:n via CEC, YouTube via app_name youtube). Android TV Remote `media_player.tv` är otillgänglig sedan 24/11 (behöver paras om), används inte. Appen: skript med fireplace/brasa/video i id = vanlig scen, adress i onskelista `{havid:1,u:{id:url}}`, scensymbol `eld`.
- Ön: `NX_TV` (TV med högtalare och vågor) när `haMedTv(m)` (tv/chromecast i id/namn), annars `NX_SPK`. Test `verktyg/emu/o-tv.js` vägg + telefon.
## Dammsugarens tider per läge (publicerad ht-v518, ångra-gren `version-fore-dammsugare-lagen`, PR #152)
- Henrik 13/12: Deep och Standard får aldrig blanda tider. Nycklar `rum|v|x|sug`, `rum|m|x|rutt`, `resa|t|läge`, `dock|t|läge` (haRumSek/haRobEst, ha_tid_* i ljussensor.py). Gamla `rum|v|x`/`resa|v` = Max; gamla `resa|m`/`dock|m` används inte. Tjänsten lär inte in omgångar med annat läge/sug/rutt/vatten än planen.
- Kvar: ny ljussensor.py på väggdatorn (RC, kräver Henriks Kör). Test: robot-tid.js, alla-flikar telefon + vägg.
## Enheter som inte svarar i HA döljs (publicerad ht-v516, ångra-gren `version-fore-ha-dolj-otillgangliga`)
- Henrik 13/12: lampor/uttag och högtalare med state unavailable filtreras bort i haLoop (app.js) och visas igen när de svarar. Apparater (robot, diskmaskin) rörs inte. Test: alla-flikar telefon. Nästa: Henriks intryck.

## Väggens vita rand överst borta (publicerad ht-v515, ångra-gren `version-fore-vagg-vit-rand`)
- Henrik 13/12: ljus rand ovanför bakgrundsscenen på väggen. Orsak: `.sat-kant` (statusradsskydd för telefon) fick 26 px höjd i Skog även på väggen; nu dold med `body.wall .sat-kant`. Telefonen orörd.
- Nedre croppen kunde inte återskapas i emulatorn (innehållet slutar 21 px före kanten i 1368x912): trolig orsak i fönster/skärmupplösning på väggdatorn, ej bekräftad. Test: alla-flikar vägg mörkt, skärmbild ljust. Nästa: Henriks intryck.
## Dammsugarkartan utjämnad (publicerad ht-v514, ångra-gren `version-fore-dammsugarkarta`)
- Henrik 12/12: kartan ska se professionell ut; utgå från originalet men mindre grynig, harmoniska färger, valde Skog och lite klarare. haKartaO/haKartaORit i app.js: fält per kartpunkt tröskelvärdade i full upplösning, mattans rutmönster jämn ton, svagt spår, no-go randigt, robot/docka-ikoner, palett HA_OPAL.
- Test: verktyg/emu/robot-karta.js (KARTA=/mnt/project-files/hem3d/robotkarta-original.png), apparater.js, alla-flikar telefon + vägg. Nästa: Henriks intryck med riktiga kartan.
## Dammsugarrutan i Städ fick tillbaka kanten (12/12)
- Henrik 12/12: S12 (`.stad-rob-g`) saknade kant/bakgrund i Skog. Lagd till i Skogs och Glas kortlistor i index.html. Test `verktyg/emu/stad-robot-kant.js` (ljust/mörkt gröna). `robot-ringar.js` är inaktuellt (letar efter `data-id="hus"`), faller även på main.
Hemmet i 3D: lampor som armaturer, diskmaskin och docka, rotera/zooma (ht-v512, rollback version-fore-hemmet-3d-lampor)
## Telefonens Väder som väggens dashboard (publicerad 12/12 bakom Utvecklarläge, ångra-gren `version-fore-vader-telefon`)
- Henrik 11/12: telefonvariant av väggens vädervy. `ndWx()` med `TEL=!S.wall`: ingen himmelpanel (Henrik 12/12: ta bort översta kortet), Kommande timmar (6 steg syns, rullar), 9 dagar som ljust kort, rutor 2×3. Bakom Utvecklarläge → Väder som väggen (`WXTEL()`, ls `ht.wxtel=1`), ruta W18. CSS "Telefonens Väder som väggens dashboard" före Schemadashboarden i index.html.
- Rättat även för väggen: `.nd-regn i` (regnstaplar) gjorde ikonerna i himmelpanelen till blå staplar när det regnar.
- Test `verktyg/emu/vader-telefon.js` (LS dev+wxtel, WXYR/WXMIX/WXPLUS) ljust/mörkt, alla-flikar telefon gröna på 3ae27ea. Timstegen smalare (ca 8 syns, Henrik 12/12). Nästa: Henriks intryck; standard utan Utvecklarläge om han vill.

## Telefonens ö: rullande text och dammsugaren (publicerad ht-v509 12/12, ångra-gren `version-fore-o-rull-robot`)
- Henrik 11/12: rullande text stannade efter ett varv i iPhone → `nxRull` använder Web Animations med fasta px och 1e6 varv (loopSync/vilaTick rör den inte). Dammsugarens knapprad krockade med ön (sticky-raden låg 33 px för lågt högst upp) → med ön är raden `position:fixed` med 14 px luft ovanför ön, #main får utrymme. CSS "Dammsugarens knapprad och telefonens ö" sist i index.html.
- Test `o-telefon.js`, `o-robot.js` ljust/mörkt. Nästa: Henriks intryck.
## Inga tillbaka-knappar på telefonen (publicerad ht-v507, ångra-gren `version-fore-utan-tillbaka`)
- Henrik 12/12: tillbaka-knapparna överst (t.ex. '< Att göra') dolda på telefonen, innehållet flyttat upp; väggen orörd. Tillbaka = svep från vänsterkanten (knappen finns kvar dold för svepet). CSS sist i index.html; alla-flikar klickar dolda knappar via JS.
- Test: alla-flikar telefon + vägg. Nästa: Henriks intryck.
## Väggens rubriker och Scener nere (publicerad ht-v505, ångra-gren `version-fore-vagg-rubriker`)
- Henrik 11/12: väggens rutor heter som menyn (Schema→Kalender, Smart hem→Enheter, Middag→Mat), telefonen oförändrad. Scener längst ner i Enheter-rutan (T19, margin-top:auto), rutans storlek oförändrad, Födelsedagar kvar under.
- Test: vagg-enheter-fod, röktest telefon + vägg. Nästa: Henriks intryck på väggen.
## Hemmet i 3D: tända lampor (publicerad ht-v504, ångra version-fore-hemmet-3d-ljuslager)
- Kvällsbild helt mörk (bilder/hem3d-natt.webp) + ett additivt ljuslager per modelllampa (hem3d-l0..11.webp). Appen kopplar varje placerad HA-lampa till närmaste modelllampa (H3LAMP i app.js) och sätter lagrets opacitet efter ljusstyrkan. Renderaren: /mnt/project-files/hem3d/verktyg/render, rendera.js med lamp=N.
## Hemmet i 3D: dölj enheter (publicerad ht-v503, ångra version-fore-hemmet-3d-dolj)
- Flytta enheter: Dölj från kartan på vald enhet, dolda visas som knappar att visa igen (onskelista {h3d,dolj}). Korten visar entity-id och Otillgänglig.
## Telefonens ö sitter fast (publicerad ht-v502 11/12, ångra-gren `version-fore-o-fast`)
- Henrik 11/12: ön bytte storlek och gick att dra i. Raden är skärmbred, ön fyller den minus bubblans plats (`.nx-wrap.mb`), samma bredd för alla saker; vänsterkanten står still och bredden fjädrar när bubblan kommer/går (`tx` = 0 i `navxO5`); svep känns igen men ön följer inte fingret (`navxDra`). CSS "Ön sitter fast" sist i index.html.
- Test `verktyg/emu/o-fast.js`, navx-o-bubbla, o-telefon. Nästa: Henriks intryck.
## Hemmet i 3D: ingen omladdningskänsla (publicerad ht-v501, ångra version-fore-hemmet-3d-ritas-inte-om)
- Bilden (img-noden) och svepmenyns scrollposition behålls när Home Assistant-data ritar om vyn. Appens egen auto-uppdatering vid ny version väntar redan 2 min efter senaste tryck.
## Hemmet i 3D (publicerad {V}, bakom Utvecklarläge)
- Flytta enheter: svepmeny med ett kort per enhet, tryck i bilden placerar, dra/ta bort. Tryck växlar, håll öppnar kortet. Ångra: {A}.
- Nästa: Henrik placerar ut enheterna, sedan renderas lamporna in i bilden; sovrummets östvägg/valv väntar på skiss med mått.

## Dammsugarens procent utan känt rum (publicerad ht-v498, ångra-gren version-fore-dammsugare-procent, PR #150)
- Ägare Claude. Henrik 11/12: procenten stod på 0 % under körning. Orsak: tjänstens rumsmatchning (rumNr) hittar inget rum, så plan.nu saknas. App: utan känt rum räknas förflutna minuter mot estimatet (tak 95 % per omgång, haRobEst). Kvar: rätta rumsmatchningen i ljussensor.py (kräver riktiga HA-värden, RC kunde inte startas). Test robot-tid, robot-ringar gröna; vader-dag faller även på main (ej vårt).
## Telefonens ö följer ljust/mörkt (publicerad ht-v497 11/12, ångra-gren `version-fore-o-ljus`)
- Henrik 11/12: ön ska byta utseende med ljust/mörkt. Ljust: vit ö, mörk text; mörkt: svart (som ht-v496). Färger som variabler `--o-*` på #navx, block "Ön följer ljust/mörkt läge" sist i index.html; gäller även bubblan och öppna menyn.
- Test `verktyg/emu/o-telefon.js` THEME=light/dark. Nästa: Henriks intryck.
## Telefonens ö som Dynamic Island (publicerad ht-v496 11/12, ångra-gren `version-fore-o-svart`)
- Henrik 11/12: ön för grå, text klipptes, orange 2:a + "+1" förvirrade. Ön och bubblan är svarta (#000), text som inte får plats rullar (`nxRull`, bara stängd ö, av vid reducerad rörelse), ingen orange siffra när rubriken redan har den, fler saker = prickar under texten (`nxMer`, Henrik valde A). Placering orörd. CSS "Telefonens ö som en äkta Dynamic Island" sist i index.html.
- Test `verktyg/emu/o-telefon.js` (NOW=2026-10-20T17:30), alla-flikar telefon + vägg. Nästa: Henriks intryck i telefonen.

## Rullande tavla: Att göra och städ
- ht-v494: scenen Hemma i Rullande tavla C (Utvecklarläge, ls ht.rull=c) = ndHem: nyckeltal (väder för sysslorna, veckan, städtid, robot), Att göra, Städ, Kommande. ls rullhem=0 ger de gamla ringarna. Ångra: version-fore-att-gora-stad.
## Rullande tavla: schemadashboarden
- ht-v493: scenen Idag i Rullande tavla C (Utvecklarläge, ls ht.rull=c) är Översiktens pärlband i stort format, 7 dagar. Ångra: version-fore-schema-parlband. Henrik har inte valt A/B/C.
## Hemmet i 3D (publicerad ht-v492, bakom Utvecklarläge)
- Vyn finns; bilden är inte inbyggd i appen än. Ångra: version-fore-hemmet-3d. Pausad: väntar på sovrumsskiss och enhetslista (se tråden).
## Hemmet i 3D (förslag, ej publicerat)
- Ägare Claude, gren `claude/project-thread-yfjs8a`. Mål: 3D-karta över hemmet med smarta enheter där de står. Bakom Utvecklarläge: Hemmet → Hemmet i 3D (rutor H4/H5, vy `hem3d`, kod `h3d*`/`V.hem3d` efter `V.robot`).
- Modellen byggs ur dammsugarens karta (`HA.km.kl`, rum per pixel): 10 cm-celler, golv per rum, väggar där golv saknas inom 20 cm, dörrar = där två rum möts. Skala ur rummens `m2`. Ortografisk canvas, enheter som knappar ovanpå.
- Enheternas platser för hushållet i onskelista `{h3d:1,p:{id:[x,y]}}` (kartbildens pixlar); utan plats: mitt i rummet med samma namn, roboten vid `dockPx`.
- Henriks rättade planritning (godkänd 13/11) läses från onskelista `{h3d:1,plan:[{id,n,p}],skala}` (kartbildens pixlar, 12,5 mm/px) → `h3dPlanModell` med raka väggar och öppningar; utan plan används robotkartan. Planen ligger INTE i repot (publikt); kopia i projektfilerna hem3d/verktyg/plan.json (celler à 10 cm, ×8 = px). Nästa: spara planen i arket (Henriks ok), placera enheter, fråga om den grå zonen mellan kök/sovrum.
- Test `verktyg/emu/hem3d.js` (LS haDemo+dev), telefon ljust/mörkt + vägg; alla-flikar telefon+vägg gröna.
- Pausad 29/11 (Henrik: "good enough for now"). Valt spår A: förrenderad bild + ljuslager. Renderaren (three.js offline, möbler ur Henriks foton, plan2.json med skrubb och sned badrumsdörr) ligger bara i projektfilerna hem3d/verktyg/render/, inte i repot. Senaste bilder hem3d/14-dag-v3.png, 15-kvall-v3.png. Öppet: garderober i sovrummet (vilken vägg), vilka lampor som är smarta (HA), väggskärmens plats; bilden är ännu inte inbyggd i appen.



## Pusha som ett skript (publicerad ht-v490, ångra-gren `version-fore-pusha-skript`, PR #149)
- Henrik 11/12: "Pusha" ska kosta minimalt med tokens. `bash verktyg/pusha.sh <namn> --msg ... --status ...` gör version, röktest, ångra-gren, push och Pages-kontroll; `--lista` visar innehållet, `--prova` pushar inget. Se skill hushallstavlan-publicera.
- Första riktiga körningen var denna. Nästa: följ nästa Pusha.
## Statusfältet på iPhone (publicerad ht-v489 11/12, ångra-gren `version-fore-statusfalt`)
- Henrik 11/12: hård kant under klockan/Dynamic Island i Skog/Glas mörkt. `.sat-kant` (platt --bg) har nu sidans toning (`--sk-h1`→`--sk-h2`, 340 px, samma som `body::before`), regel efter Skog-blocket i index.html. Remsan finns kvar för iOS 26. Test `verktyg/emu/statusfalt.js` (simulerad --sat), alla-flikar telefon + vägg utan fel. Nästa: Henriks intryck i telefonen.

## Väggens väderkort och kompakt topp (publicerad ht-v487 11/12, ångra-gren `version-fore-vagg-topp-b`)
- Henrik 11/12: väderkortet (T21) stack ut över rutnätet (`margin-left:-160px`). Nu i högerspalten, kompaktare (6 timmar, mindre siffror).
- Henrik valde B: kompakt topp på vägg Skog/Glas (`VTOM()`, ls `ht.vTom=0` = gamla), ingen rubrikrad, klocka + "datum · v. NN" + hälsning/namnsdag, raden lika hög som väderkortet, Schema visar 6 händelser. CSS "Väggens väderkort i högerspalten" sist i index.html.
- Test `verktyg/emu/vagg-vader-topp.js`, vagg-avstand, alla-flikar telefon + vägg gröna. `vader-vagg.js` faller redan på main (klick tar slut på tid), inte rättat här. Nästa: Henriks intryck på väggen.

## Ön växer ut ur kapseln (publicerad ht-v489 11/12, ångra-gren `version-fore-o-ihop`)
- Henrik 11/12: kortet kom bredvid kapseln och knappen blev grå, inte som en Dynamic Island. Nu ligger kortet över kapseln (nedre vänstra hörnet i kapselns, `sidoQ` sätter `--ct/--cr`) och formen öppnas med clip-path ur kapseln (`.sido-q.ihop`, CSS "Ön som en Dynamic Island" sist i index.html); stängs tillbaka in. Ingen grå `vald`.
- Test o-volym, hogtalare-o, sido-botten, vagg-o-spalt, alla-flikar vägg gröna. Nästa: Henriks intryck på väggen.

## Volym i väggens ö (publicerad ht-v484 11/12, ångra-gren `version-fore-o-volym`)
- Henrik 11/12: dra-reglage för volym i öns svarta kort (valde A: vågrät stapel längst ner, 48 px, rundning 24 som knapparna, 16 px kant runt om). Smart hem-rutan (T19) på väggen visar inga mediaknappar när ön är på (`otMed` hoppas över med `SIDO_O()`), Scener syns i stället.
- `sidoVol` i app.js (item `hm` = högtalarna i sessionen i `sidoLivL`), samma dragkod som `.hab-bar` (`data-hamvol="ruta"`). CSS "Volym i väggens ö" sist i index.html.
- Test `verktyg/emu/o-volym.js`, hogtalare-o, alla-flikar telefon + vägg gröna. Nästa: Henriks intryck på väggen.

## Scroll reveal (publicerad ht-v481 11/12, ångra-gren `version-fore-scroll-reveal`, PR #148)
- Henrik 11/12: kort och listor glider in när de rullas fram. Rent CSS (`animation-timeline:view(block auto 60px)`, `entry 0% → entry min(100%,180px)`, reserv `cover 0–120px`, fyller bara bakåt), block "Scroll reveal" sist i index.html; `html.rv` sätts i `doRender`: Animationer på, inte väggen, bara Mat (ej Inköp), receptsidan, Kalender, Att göra/Städ, Väder, Födelsedagar, Ekonomi. Översikt, Inköp, Hemmet och blad orörda. Reducerad rörelse och webbläsare utan stöd: inget händer.
- Mål: bara `.group/.wcard/.bcard/.wx-tile` direkt i sidans rullning; inte i rutor med overflow (då följer de fel rullning, testet larmar).
- Test: `verktyg/emu/scroll-reveal.js` (telefon, REDUCED=1, motion 0, vägg, Glas mörkt), alla-flikar telefon + vägg gröna. Nästa: Henriks intryck i telefonen.

## Väggens vädersida = väderdashboarden (ht-v480, uppdaterad ht-v482 11/12, ångra-grenar `version-fore-vader-dashboard`, `version-fore-vader-dashboard2`)
- ht-v486: Skogs gröna i stället för blått (himmelpanel, plattor, staplar), ångra `version-fore-vader-gron`.
- ht-v485: dagarna i prognosen är knappar (`wxDay`) som öppnar dagens väder, ångra `version-fore-vader-dagtryck`.
- ht-v483: lägre rutor (128 px), dagskurvan får resten av höjden (`wxHeroC` eh, ångra `version-fore-vader-rutor`).
- ht-v482: tolv tidssteg i kurvan (`wxHeroC` bw → cw=bw/12), rutorna fyller höjden, solsymbolerna (`SOL_IC`) uppe till höger, 9-dagarslista, egen intoning (`motionPage` hoppar över #main-glidningen när sidan har `.rl-ny`, klassen `nw-in`).
- Henrik 11/12: dashboarden efter hans två förebilder + Apple-skill, med nuvarande dagskurva. `V.vader` på vägg Skog/Glas returnerar `ndWx()` (ruta W17, `ls ht.wxvagg=0` = gamla sidan); telefonen oförändrad. Himmelpanel (temp, 7-dagarslista med temperaturstaplar), Kommande timmar = `wxHeroC(...,bw)` som bara ger grafen, sex rutor. CSS "Väderdashboarden (C)" sist i index.html. Test `verktyg/emu/vader-vagg.js`.
## Rullande tavla på väggen (förslag i PR #147, dolt bakom Utvecklarläge, Henrik har inte valt)
- ls `ht.rull` a = Spellista, b = Dagsdelar, c = Ny design (helskärmsscener `ndWx/ndDag/ndMat/ndHem/ndImo`). Kod: block "Rullande tavla" efter `wallT3`, CSS "Rullande tavla"/"Rullande tavla C". Ruta T26. Test `verktyg/emu/rullande.js`. Bilder /mnt/project-files/rullande-tavla/.
- Nästa: Henriks val A/B/C; ta bort de andra.
## Smart hem: sex rutor (publicerad ht-v476, kvadrater + högtalarikon ht-v477–478 10/12, ångra-grenar `version-fore-smart-hem-sex-rutor`, `version-fore-hogtalarikon`)
- Henrik 10/12: Kök, Vardagsrum, Sovrum överst; Dammsugare, Diskmaskin, Högtalare under, lika stora. Henrik valde A (centrerat, tunn förloppslinje). `otRuta6`/`otAppTxt`/`HUS6()` (T19), standard nu, `ht.hus6=0` = gamla rutan. CSS "Smart hem på telefonen, sex lika stora rutor" + "Väggen: samma sex rutor" sist i index.html.
- Maskinrutorna: status + förlopp, tryck öppnar kortet; maskinraderna ovanför tas bort. Maskinerna visar "46 % – 20 min": roboten planens estimat (`haRobKvar`), annars "ca" ur städtid (`a.min`) och procent.
- Väggen: samma rutnät, kvadratiska rutor (Henrik 10/12, `aspect-ratio:1`); `fitHus6` byter till mellan (76 px) och sist låga rader när något spelar/födelsedag inte får plats.
- Ön/sidomenyn: spelande högtalare = `NX_SPK` (högtalare + två koncentriska bågar runt konen, var och en i ett HTML-element som pulserar, CSS "Högtalaren som spelar"); förut `nx-eq` som saknade stil utanför #navx (tom cirkel). Knappen Lampor → Enheter. Test `hogtalare-o.js`.
- Namn som inte fick plats (väggen, 10/12 kväll): `fitHus6Text` krymper text ner till 10 px tills den ryms, rutan förblir kvadratisk (publicerad ht-v479, ångra-gren `version-fore-hela-namn`, PR #146). Test `hus6.js` kräver inga avkortade namn.
- Nästa: Henriks intryck på väggen. Test `verktyg/emu/hus6.js` telefon + vägg, alla-flikar telefon + vägg gröna.

## Att titta på: vad prickarna gäller (publicerad ht-v475 10/12, ångra-gren `version-fore-att-titta-pa`, PR #145)
- Henrik 10/12: valde B med C:s blad. Orsak: orange prick på H = utkorgen osänd >10 s (`utkTick`), på notisbrickorna = sent; samma prick, två betydelser.
- Byggt: molnmärke på profilknappen (`html.utk .me-av::after`) och då öppnar H bladet `titta` i stället för Inställningar (`meBtn`/`utkTick` byter data-act). Sena notisbrickor (T25) får klocka (`NT_KL`) och öppnar samma blad. `tittaHtml`: Sent (uppgifter efter förfallodag, städ ≥1,5× intervall, Klar + raden leder dit) och Inte sparat än (`utkTxt` beskriver utkorgen, Försök skicka nu). CSS "Att titta på" sist i index.html.
- Test: `verktyg/emu/titta.js` telefon ljust/mörkt + vägg, alla-flikar telefon (notis=a) + vägg gröna på 2ebfaff. Nästa: Henriks intryck; molnet syns bara när utkorgen väntat >10 s.

## Glasets styrka, reglage (publicerad ht-v474 10/12, ångra-gren `version-fore-glas-reglage`, PR #143)
- Henrik 10/12: reglage för hur mycket Liquid Glass. Inställningar → Utseende → Glasets styrka (bara när Glas är valt), ls `ht.glasS` 0–100, 60 = standard (dagens utseende, sparas inte). `glasStyrka()` i app.js sätter `--lga` (under 60: mot Skogs fasta kort, ingen oskärpa/glans vid 0) och `--lgx` (över 60: klarare fyllning, mer glans/kant/oskärpa). CSS "Glasets styrka" sist i Glas-blocket. Blad, menyer och korten med vit text orörda.
- Test: `verktyg/emu/glas-styrka.js` (drar reglaget 0/30/60/80/100, kontrast text ≥7, grå ≥4,5; uppstart med sparat värde) ljust/mörkt + vägg; alla-flikar telefon (100) + vägg (0) gröna. Bilder /mnt/project-files/liquid-glass/styrka/. Nästa: Henriks intryck; justera ändpunkterna i CSS-blocket vid behov.

## Diskmaskin- och lampkortet i Glas (publicerad ht-v473 9/12, ångra-gren `version-fore-disk-kontrast`)
- Henrik 9/12: texten syntes knappt i ljust läge. Orsak: Glas-regeln `.sheet-panel` (ljust glas) slog över korten `haApp`/`haLampa` som har vit text. Nu mörkt glas för dem i Glas (CSS sist i Glas-blocket). Skog oförändrad.
- Test: disk-vario.js Glas telefon ljust/mörkt + vägg, lampkortet i Glas, Skog telefon/vägg.

## Väggens sidomeny och ön (publicerad ht-v471, ångra-gren `version-fore-sidomeny-botten`, PR #141)
- Henrik 6/12: panelknappen och profilknappen alltid längst ner. Orsak: med tom ö (`.sido-a.tom`) tog `:has(.sido-a) .nav-tog{margin-top:12px}` bort `margin:auto`. Flikarna krymper (min 60 px) när ön har två saker.
- Ön: en sak med bara Öppna (diskmaskinen som diskar) öppnar kortet direkt i `sidoQ`, ingen kapsel. Smart hem-rutan (T19, vägg) visar inte maskinerna när ön är på (`otNotis(...,utanApp)` med `SIDO_O()`); scenväntan visas kvar.
- Lampor heter nu **Enheter** (Henrik valde D 6/12, ht-v472, ångra-gren `version-fore-enheter`): väggens sidomeny, rubriken, öns rutnät på telefonen. Glödlampan kvar som ikon. Smart hem avböjt (för likt Översikt).
- Test: `sido-botten.js`, `vagg-o-spalt.js` (utökad), navx-o, sidomeny, alla-flikar telefon + vägg (vaggmeny=o) gröna; CI grönt på 3ac931a.

## Dammsugaren (publicerad ht-v473 9/12, ångra-grenar `version-fore-tank-dra` och `version-fore-rumsordning` (ht-v470))
- Rumsordning via `set_clean_sequence` före varje `app_segment_clean` med flera rum (31/12: dedup via `SEKV` borttagen, roboten återställs efter varje jobb). Dammsug och mopp följer var sin tryckordning på kartan (`S.haRobO`, `haRobOrd`/`haRobSort`), moppomgångar slås bara ihop med föregående (app + tjänst). Test `robot-tryckordning.js`. Ej bekräftad i riktig körning: Henrik testar.
- Pling: roboten återgår till Roborock-appens standard efter varje jobb, så moppsteg = läge+vatten+rutt+start. 9/12: vattenflöde vid ren dammsugning fick roboten att byta till dammsug+mopp och tvätta moppen; nu sätter starten inget för en plan, `ha_plan_kor` läser om läget och sätter bara stegets inställningar. Test `robot-pling-test.py`.
- Tankar: håll in en tank i dockbilden och dra (5 %-steg), `{tank:'niva', ren|smuts}`, `spct` från `sm2` separat från rent vatten; smutsvatten full→ok = tömt. Ingen givare för lyft tank. Test `robot-vatten.js`.
- Roborock-appens körningar: HA:s nuvarande rum är alltid unknown → `ha_folj_pos` (position var 30:e s, bara när status är städning) mot kartans rum, ≥2 prov per läge; klar först efter 10 min i dockan (`SLUT_S`); moppyta en gång (`ytaLagd`). Ej provat mot riktig körning. HA har ingen rumshistorik. Test `robot-roborockapp-test.py`.

## Notisraden under klockan (publicerad ht-v468 i Utvecklarläge, ångra-gren `version-fore-notisrad`, PR #139)
- Henrik 5/12: knappraden under klockan (gamla navigeringen Kort) var bra som notiser, inte som navigering. Valde A att prova: Inställningar → Utvecklarläge → Notisrad (ls `ht.notis=a`, kräver DEV, Skog-telefonen). Brickor bara för det som behöver er; tryck fäller ut sakerna med Klar under raden, ersätter Just nu (T23). `ntLista`/`otNtRad` (T25), ACT `notis`/`ntOpp`, CSS "Notisraden" sist i index.html. B borttagen.
- Nästa: Henriks omdöme. Blir den standard: ta bort DEV-kravet och fundera på om Att göra/Städ-kortet (T20) ska ligga kvar. Väggen orörd.
- Test: `verktyg/emu/notisrad.js` (NOW=2026-12-05T13:28, LS notis=a dev=1, ljust+mörkt), alla-flikar telefon (notis på) + vägg gröna efter merge med ht-v467.

## Förbättringar efter genomgången 4/12 (publicerad ht-v466 5/12, ångra-gren `version-fore-forbattringar`, PR #138)
- Henrik 4/12: "påbörja implementering av samtliga förbättringar" (rapport https://claude.ai/artifact/RyYEaFZzqu63N7udRittr9). Publicerad efter "Pusha" 5/12.
- Gjort: `fitHus` (Smart hem-rutan på väggen överlappar inte), `veckaMatKr` (budget = max(köps, används)), Notiser-ikon, grå prisrad på receptlistor, väggens Schema 3 rader + avstavning, `utkTick` (orange prick på profilknappen efter 10 s osänt + "Sparat"), Inköp hämtar var 8:e s, `prefSpara` (Inställningar sparar städtid/budget/HA-adress direkt, namn/färg vid Klar, Avbryt borttagen).
- Rättade röda scenarier: stad-vyer (kör med NOW=dagens datum), matbudget, fod-familjer, installningar, installningar-delar, ui-versioner, robot-dockkort, robot-vatten, flytta-rutor. Nya: utkorg.js (SLOW=14000), installningar-direkt.js.
- Kvar röda (gammal Smart hem-struktur, behöver skrivas om): smart-hem, smart-hem-rorelse, smart-hem-test, hemmet-scener.
- Nya funktioner (samma PR): `slutPa` (Slut på… i Ny vara, väggen bara knappar, ht.slutHist), kvitto (`ekonomi.kvitto[vecka_start]`, Inköp visar Handlat för X), I frysen M30 (`frysL`/`frysSet`, onskelista {frys:1,l}), Söndagsplanering M31 (`sondHtml`, blad `sond`, fem steg, bara läsning + genvägar). Test: slut-pa.js, kvitto.js, frysen.js, sondag.js (telefon + vägg).
- 5/12 Henrik: Design bara Skog+Glas (Apple, Tavla 2 bort), Form på knappar bort (Mjuk), navigering Menyrad+Knapp (Rutor, Kort bort). ci.sh testar Skog+Glas. Väntar: smarta uppmaningar B (ej besvarat), väggens topp a/b/c (Henrik: vänta). Kvar: skriva om fyra Smart hem-scenarier.
- Test: ci.sh telefon/vägg × ljust/mörkt gröna i PR #138 på 9827b25.

## Sol upp/ner i timprognosen (publicerad ht-v457, ångra-gren `version-fore-sol-timprognos`, PR #135)
- Henrik 4/12: som iPhones Väder. `wxSol` lägger in soluppgång/solnedgång som egen kolumn (`solCol`, `SOL_IC`) i otWx (T21), väggens topp c, Apples `wxStrip` och W3; antalet kolumner oförändrat. Kurvan (W2): samma kolumn inskjuten mellan stegen (`SE`/`CX`/`WXC_X` i wxHeroC; `ht.wxsolk=0` ger de gamla strecken).
- Test: `sol-kolumn.js` (NOW=2026-10-18T15:30), alla-flikar telefon + vägg (Glas) gröna på 76d6a2c.

## Väggen: Uppgifter och Städ sida vid sida (publicerad ht-v460, ångra-gren `version-fore-gora-stad-sida`, PR #137)
- `gsSida()` = väggen; `gsSidaVy()` renderar Uppgifter | Städ lika breda (vyerna med `S.gsKropp` utan rubrik/växlare), egna + per kolumn, addContext tom där. CSS "Väggen: Uppgifter och Städ" sist i index.html.
- Test: `gs-sida.js` vägg ljust/mörkt, alla-flikar vägg (Glas, Apple) + telefon (Glas, Apple) gröna; alla-flikar, plus-alternativ och stad-plus kollar sidan/kolumnernas plus på väggen; ci.sh vägg ljust grönt. Städs glasrutor (sx-hero/ringar/mer) gäller även telefonen i Glas.

## Att göra och Städ turas om (publicerad ht-v456, ångra-gren `version-fore-gora-stad-turas`, PR #136)
- Henrik 4/12: visades Att göra senast ska Städ visas nästa gång, särskilt på väggen. `gsNasta(k)`/`gsVisad` i app.js: menyns Att göra (från annan vy) öppnar det man inte såg senast (`ht.gsSist`), utom när det är tomt idag och det andra inte. Skogs växlare på telefonens Översikt (T20) väljer likadant vid varje ny öppning (`ht.otSist`, ny efter >5 min i bakgrunden), byter aldrig under användning. Ön/rutnätets egna Att göra/Städ-knappar orörda.
- Test: `vaxla-gora-stad.js` (NOW=2026-10-20T09:00, telefon Skog + vägg), alla-flikar telefon (Skog, Apple) + vägg gröna; alla-flikar rad 25 följer nya regeln. CI grönt på 242fa96.

## Klickljud och vibration vid knapptryck (publicerad ht-v448–v455, ångra-gren `version-fore-knapptryck-etiketter`)
- Henrik 29/11. `fb(typ)` i app.js: en klicklyssnare ger kort klick + vibration (Android `navigator.vibrate`). Inställningar → Enheten → Knapptryck: Klickljud (`ht.klick=0`), Vibration (`ht.vib=0`, inte på väggen).
- iPhone (Henrik testade 30/11 på iOS 27.3, `verktyg/haptik-test.html`): haptik bara vid ett riktigt fingertryck på `<input switch>` eller på en `<label for>` som pekar på en sådan. Programmerade klick ger inget; en switch över listrader stjäl scroll, en label gör det inte.
- Därför: appens brytare har `switch` (`SWA()`), och `hapIn` (MutationObserver, bara iPhone) lägger en tom `label.hap for=hapsw` över varje button/[data-act] utan tryckbara barn (inte submit, länkar, summary, fält, inuti label, ön). Delade `#hapsw` stoppas i window-capture. `:where(.hap-on){position:relative}`; label utan z-index så syskon som låset `.bq-lk` ligger över.
- Test: `knapptryck.js` (låtsad iPhone), alla-flikar telefon/vägg + iPhone, matsedel-gester/kalender-svep/blad-svep/inkop-kollaps i låtsad iPhone gröna (flytta-rutor m.fl. faller lika på main).

## Inställningar hoppar inte upp vid brytare (publicerad ht-v446, ångra-gren `version-fore-installningar-scroll`, PR #132)
- Henrik 29/11. Orsak: omritningen skapar `.pref-section[open]` på nytt, det ger `toggle` och UI5-lyssnaren satte `scrollTop=0`. Nu nollställs bara när en annan del öppnas (`A.prefK`).
- Test: `verktyg/emu/installningar-scroll.js` (DELAR=1 alla delar) faller på gamla main, grönt nu; alla-flikar telefon + vägg gröna.
## Översikt: Schema som vågrät vecka + små rubriker (publicerad ht-v452, ångra-gren `version-fore-oversikt-forlopp`; tidigare ht-v442/443)
- Henrik 29/11 valde pärlband + små versaler. `otSchema` (T18) visar 3 dagar på telefonen och 7 på väggen (Henrik 29/11 kväll; mer via › till Kalender › Vecka, inget svep) som brickor på en linje, varje dag med lodrät pärllinje och Nu-markör (passerade idag döljs). Telefon: svep i sidled, 3½ dag syns. Väggen: 7 kolumner, Schema-raden `auto` så den aldrig klipps. Rubrikerna `.ot-h` som små grå versaler på alla Översikt-kort (Skog/Glas).
- Tryck: dagbricka/tom yta → `otDagVy` (Kalender › Dag), händelse → evEdit (håll evMenu), middag → recept, födelsedag → fod, › → `otVeckaVy`. Pågående händelse med sluttid: förloppsstapel + tid kvar (`.ov-pb`, ht-v452). `otDag` borttagen.
- Test: `verktyg/emu/ov-tidslinje.js` (NOW=2026-10-19T15:30 KLICK=1) telefon/vägg ljust/mörkt, alla-flikar telefon + vägg (Glas) gröna efter merge med main.
- ht-v458 (Henrik 4/12, ångra-gren `version-fore-dagcirklar`, PR #134): linjen ritas mellan dagcirklarna (`.ov-dh:before/:after`), Idags gröna linje `.ov-dagf` växer med dygnet (scaleX `--dag`, 15-min-steg, minutklocka sätter bara variabeln, inte inom 60 s efter tryck). Nu-markören är en grön pärla "Nu · hh.mm" (val B, ersätter röd). Testet kollar linjer och andel.
- Kalender › Vecka (telefon), ht-v467 (Henrik 5/12, ångra-gren `version-fore-cirkeltext`): veckodag och datum centrerade i dagcirklarna (`.cv-tn>span` flex-kolumn). `kal-vecka-cirkel.js` kollar nu även textens mitt.

## Levande knappen som Dynamic Island (publicerad ht-v432, ångra-gren `version-fore-dynamic-island`, PR #128)
- Henrik 29/11, navx=o. `navxLiv` samlar allt med prioritet (larm 100 … morgon 12), `navxO5` ritar ön (fjädrande storlek, bubbla för andra pågående sak), `navxGrid` alla delar i grupper (Ekonomi och Födelsedagar här, inte i Hemmet), `navxDra` tryck/håll/svep.
- Runda 3: håll in = snabbval (`NX.q`, `q:` per sak: timer ±, dammsugaren Pausa/Åk hem, maskin Klar, Bocka av uppgift/städ, Släck allt, matsteg). Tid på dygnet (morgon väder + första händelse, eftermiddag middag/inköp, efter 22 lampor) går efter allt viktigt. Matsteg efter stängt kokläge (`A.kok`, 3 h). Inställningar → Navigering → Vad knappen visar (`ht.nxAv`, `ht.nxLjud`). Klickljud `nxLjud` (iPhone kan inte vibrera).
- ht-v447: öns placering på väggen återställd till före 29/11 kväll (Henrik godkände aldrig rubrikraden eller den lägre reserven); ön visar inte "Ingen middag planerad". Ändra aldrig öns placering utan Henriks ok.
- Publicerad ht-v453 (ångra version-fore-bubbla-hem): ön, bubblan till höger leder alltid till Översikt utanför Översikt; på Översikt nästa relevanta sak (Henrik 30/11). Test `navx-o4.js`.
- Väggens Dynamic Island (Henrik 4/12 valde A, publicerad ht-v459, ångra-gren `version-fore-vagg-o-spalt`): `ht.vaggmeny=o` = menyspalten + ringar i svart kapsel längst ner (`SIDO_O`/`sidoLiv`). Tryck/håll = panel växer ut (`sidoQ`, `sidoQHtml`), ikonen blinkar grönt (klart) eller rött (åtgärda, panelen visar felet + Åtgärda). Panelen centrerad; silen kvitteras bara i dammsugarvyns dockkort, inte i ön (Henrik 4/12) (`haSilRen`, ls silKvitt_<id> + tjänsten `{sil:'rensad'}` sparar silKvitt och trycker HA:s återställningsknapp om den finns) — ljussensor.py måste installeras på väggdatorn ("Kör"). Test `vagg-o-spalt.js`. robot-dockkort.js/robot-vatten.js failar redan på main (ej mitt).
- Förslag 29/11 väggens topp (Henrik: klocka/datum uppe till vänster, mindre väder, platsen till annat): ls `ht.vTopp` a (topprad + väderpiller), b (vädret i Schemas dagar, liten väderbricka), c (spalt till vänster). Alla: ny ruta Middag + Inköp (T24, `otMat`), `wallT3v`, CSS "vt-*" sist. Ön ligger i `.vt-slot`. Bilder /mnt/project-files/vagg-topp/. Publicerat dolt i ht-v444, väntar på val; gör sedan valet till standard och ta bort de andra.
- ht-v436 runda 4 (ångra-gren `version-fore-o-runda4`): bubblan pekar aldrig dit du redan är, annars Översikt (`bub.hem`); sidan låst bakom öppen ö (`html.nx-ut` overflow + touchmove/wheel-vakt); Översikt sist och ljus i rutnätet; ingen avklippt text; Mat/Lampor; födelsedag idag i ön; väggen: Enheten → Menyn → Dynamic Island (`ht.vaggmeny=o`, `html.navx-wall`, fyra kolumner, Inställningar i ön). Test `navx-o4.js` telefon+vägg.
- ht-v435: under dimman stängs sidans backdrop-filter av (`html.nx-ut`), annars ritades Skogs glas om varje bildruta och ön hackade. Mätt med CPU-strypning: 17 ms/bildruta.
- ht-v434: ön växer åt sidan och uppåt i ett svep när en bubbla ligger bredvid (bubblan ur flödet under övergången, `.nx-ab`, öns mitt i samma fjäder). Test `navx-o-bubbla.js` mäter sena ryck i sidled. Ångra-gren `version-fore-o-bubbla`.
- Test: `navx-o.js` ljust/mörkt, `navx-o2.js` (NOW morgon/kväll), navx-overlapp, navigering, alla-flikar telefon (navx=o och standard) + vägg.

## Notiser via Web Push (publicerad ht-v435, ångra-gren `version-fore-webpush`)
- Väggdatorns tjänst (`kiosk/ljussensor.py`, avsnitt "Notiser") har VAPID-nyckel och prenumerationer i `~/.config/hushallstavlan-push.json`, `/ha/push` GET nyckel / POST {prenum, vill, timers, test, bort}. `push_bevakare` skickar: disken klar, dammsugaren klar/fel, telefonens timrar.
- Appen: Inställningar → Hemmet → Notiser (bara telefon med Smart hem-adress), `ht.push`, `pushSync` skickar timrar när de ändras. `sw.js` visar notisen. iPhone: appen måste vara på hemskärmen.
- ht-v440: notisplan från väggskärmen (`pushPlan`/`pushPlanTick`, bara S.wall → 127.0.0.1:8777/ha/push {plan}): dag och vecka har datum `d` och tjänsten sätter klockslaget per telefon (`p.tid`, standard 06:00 / sön 09:00), kal 30 min före, att 18, fod 08/19. Lampor (`push_slack`) vid telefonens klockslag (standard 22:00), bara om något lyser; notisen öppnar `?gor=slack` → Lampor med Släck allt (`SLACKF`). Middagen borttagen. Inställningar → Notiser (I13) samlar allt inkl. ntfy. Nya typer slås på för befintliga (`kand`). Tjänsten måste kopieras till väggdatorn efter varje ändring (backup `ljussensor.py.fore-notiser`).
- Tid kvar visas som `minTxt` (3 h 26 min).
- Test: `python3 verktyg/push-test.py` (kryptering, VAPID, händelser, http, timer), `verktyg/emu/push.js`. Riktig leverans till Apple ej testad från molnet.

## Ekonomi: Gemensam/Procentuell, sparande, Månaden i korthet (publicerad ht-v433, ångra-gren `version-fore-ekonomi-lagen`, PR #129)
- Henrik 29/11 (efter ht-v431): valet i Inställningar → Ekonomi som reglage Gemensam | Procentuell (`ekonomi.pott`). Lägena parallella: belopp delas, placering i Gemensam sparas separat (`c.gem` egen→potten, `c.pmp` gemensam→månadspeng), bekräftad överföring per läge (`c.ov` / `c.ovP`; i Gemensam gäller `ov` om utgiften ligger likadant).
- Nytt: E13 Månaden i korthet (fasta, mat, presenter, sparande, lekpeng, kvar; röd när det inte går ihop), E14 Sparande + blad B29 (`ekonomi.spar`, konto SEB/Lysa/Avanza/Annat, dolt syns bara på ägarens telefon), E11 = överföringar från potten.
- Test: `eko-pott.js` telefon ljust/mörkt, `eko-meny.js`, `eko-spara.js` (navigering via Hemmet lagad), alla-flikar telefon + vägg (f6fa0d9). CI-röktestet faller som på main. Nästa: Henriks intryck med riktiga belopp.
- 29/11 publicerat ht-v441 (PR #130, ångra-gren `version-fore-bokstaver`): egen utgift ur potten (`c.gem`) ligger kvar i personens lista (egna först) och dras från eget konto; E11 har raden "Till Henriks fasta utgifter". I Gemensam ersätter bokstavsmärket (`betLead`) överföringsikonen: G = gemensamma pengar (ring), H/C = personens månadspeng, orange prick = överföring saknas (tryck bekräftar). Kalender > Vecka: tidslinjen går mellan dagcirklarna, inte bakom dem.

## Översikt-knappen i dammsugarens knapprad (publicerad ht-v429, ångra-gren `version-fore-navx-knapprad`, PR #124)
- Henrik 28/11: Pausa hamnade bakom Översikt-knappen (navx=hem + Piller, scroll: `.ha-bar` följde menyradens krympning). Valde A: Översikt som rund knapp i raden (`NX_IRAD()`), den svävande döljs i dammsugarvyn (navx hem/kort). Med Levande knapp (navx=o) ligger raden ovanför den.
- Test: `verktyg/emu/navx-overlapp.js` (LS haDemo/ovny h/navx hem/krymp5 piller, SAB=34) ljust/mörkt, alla-flikar telefon (navx=hem) + vägg gröna. CI-röktestet faller även på andra grenar (vader-bildstilar, uiVersion 2).

## Liquid Glass som designval Glas (publicerad ht-v449, ångra-gren `version-fore-glas-blad`; tidigare ht-v430/437/439/445)
- Henrik 28/11. Inställningar → Utseende → Design → Glas = Skog (ht.ovny=h) + `ht.glas=1`, klass `html.skog.glas`; `skogVal()` gäller. CSS sist i index.html ("Glas"). Ingen SVG-brytning (Safari saknar backdrop-filter:url).
- Henrik 29/11: rutorna i Hemmet syntes inte och det såg inte ut som Liquid Glass; sedan "Liquid Glass genom hela appen". Bakgrunden är Skogs sand med grönt dis (Henrik 29/11: färgfälten drog blicken, valde B), klart glas med ljus kant/lins + mörk kontur på kort, Hemmets rutor, receptkort, filterknappar, väder, Ekonomi, blad och menyer. Inre rutor i kort/blad och på väggen utan egen oskärpa. Styrka (29/11 kväll, 30/11 mildare i mörkt): mörkt = nivå D− med genomskinliga rutor, ljust = tydlig kant/kontur mot sanden; justera tokens `--lg-*` sist i index.html. Rutor i blad får egen `--surface` (uppgiftsbladet 30/11).
- Ny yta? Kör `LS='{"ovny":"h","glas":"1"}' node verktyg/emu/run.js verktyg/emu/glas-granskning.js`: listar ytor utan glas i alla vyer (dimbakgrunden bakom blad och Spara-knappen är avsiktliga).
- Test: glas.js, glas-granskning, alla-flikar telefon ljust/mörkt + vägg + Skog gröna. Bilder /mnt/project-files/liquid-glass/.

## Kalender vecka som tidslinje + passerade dagar ihopfällda (publicerad ht-v426, ångra-gren `version-fore-kalender-tidslinje`)
- Ägare Claude, gren `claude/project-thread-j8f8i6`. Henrik 28/11: idag först, passerade dagar dolda ovanför; valde tidslinje A (B "inte anpassad för veckoschema").
- `calVecka` telefon: `.cv-tl` med dagbrickor på en linje (`.cv-tr/.cv-tn/.cv-th/.cv-te`), idag ifylld + rött `Nu hh.mm`, passerade dagar med bock. Raden `.cv-tidig` "Tidigare i veckan" fäller ut/ihop (`ACT.calTidig`, `S.calTidig`), bara veckan med idag. Väggens rutnät orört.
- Test: `kalender-tidigare.js` Skog ljust/mörkt + Apple, kalender-svep, alla-flikar telefon + vägg gröna.
## Städ: rumsringarna går att fylla (publicerad ht-v424, ångra-gren `version-fore-stad-ringar`, PR #123)
- Ägare Claude, gren `claude/project-thread-ix2850`. Henrik godkände 28/11. Henrik 27/11: ringarna ligger alltid lågt. Orsaker (riktiga arket): dagliga rutiner räknades inte, 16 sysslor har startdatum från innan appen och aldrig bockats (≥2× intervallet gav 0), och sysslorna behöver ca 39 min/dag mot passets ca 26 (20 vardag/40 helg).
- Förslag: `roomHealth` räknar alla sysslor vägda 1/√intervall, 1 inom intervallet → 0 vid 3×; ringen är knapp → blad `stadRum` (B27) med rummets sysslor och "Allt är redan fint här" (`cleanDone` på de som ligger efter, ingen Kod.gs); rad `stadLastRad` under ringarna med "Höj vardagar till N min".
- Test: `verktyg/emu/stad-ringar.js` (NOW=2026-11-27, arkets sysslor) ljust/mörkt, alla-flikar telefon + vägg gröna. Bilder /mnt/project-files/stad-ringar/. CI-röktestet faller på alla grenar efter vader-bildstilar.js (inte denna ändring).

## Scener: tidslinje, färg, tona, fler saker, automatisk start (publicerad ht-v423, ångra-gren `version-fore-scener`, PR #121)
- Ägare Claude, gren `claude/project-thread-bt9eog`. Henrik 27/11: fördröjningar "fungerade sådär" (varje lampa låg i exakt ett steg). Nu `habTidslinje` som dammsugarens flöde: `d.l/d.x/d.tn` (Direkt) + `d.sq=[{v:sek,l,x,tn}]`, samma lampa i flera steg, Vänta −/+ (`HAB_V`, högst 8 steg/4 tim). Henrik 27/11 kväll: "bygg allt" + byta färg i scener.
- Färg/ton per lampa (`habFargRad`: favorittoner + `HA_FARG`), Övergång per steg (`tn` → `t` = HA transition), saker i stegen (`x`: spela radio, stäng av högtalare, dammsugaren, HA-scen; `habXCmd`), nedräkning med Nu/Avbryt (`habVantarRad` i Hemmet och Smart hem-rutan; `D.senare` från tjänsten, annars lokalt `HA.senQ`), Starta av sig själv (`habAutoDel`, `s.auto`; tid/sol ± min/alla går/någon kommer hem, dagar, villkor mörkt/någon hemma) skickas som `{schema}` när scenerna sparas (`habSchemaSkicka`).
- Sparformat bakåtkompatibelt (`s.l`+`s.st` kumulativa minuter, nya fält `x`, `tn`, `auto`). Ingen Kod.gs-ändring.
- Tjänsten (`kiosk/ljussensor.py`): `transition` på lampor, `ha_senare` tar alla kommandotyper + `"nasta"`, `/ha` ger `senare` och `schema`, `schema_bevakare` (fil `~/.config/hushallstavlan-scenschema.json`, personer `person.*`). Gammal tjänst: lampor fungerar, saker i senare steg och schemat uteblir tyst (bladet säger att tjänsten behöver uppdateras).
- Tjänsten installerad på Surfacen 27/11 (6221e21, backup `~/.local/bin/ljussensor.py.fore-scener`); /ha ger `senare` och `schema`. Följ upp: Henrik provar tona, senare steg och självstart i verkligheten.
- Test: `python3 verktyg/scen-schema-test.py` (falsk-ha, nu med person.*), solljus/disk-vario/ljusvanor-test gröna; `scen-tidslinje.js` telefon ljust/mörkt + vägg, scen-ljusstyrka, scen-andra, alla-flikar telefon + vägg gröna. `hemmet-scener.js` och `smart-hem-scen-omritning.js` faller även på main. Jämförelse: https://claude.ai/artifact/SJ6bRcvuqFHeNSYKkH9yng, bilder /mnt/project-files/scen-tidslinje/.

## Förloppscirklar i dammsugarens tidslinje (publicerad ht-v427, ångra-gren `version-fore-forloppscirklar`, PR #125)
- Henrik 28/11: cirkel per rum och för hela städningen. `haFlode`: rad `.ha-ftot` överst (ring + %, `haRobPct`/`haRobKvar`), omgångens ring runt stegets ikon (`--p`), rummet som städas har ring runt numret (`--rp` från `haRobEst().steg[j].nuG`). Siffran i ringen optiskt centrerad (%-tecknet hänger utanför).
- Test: `robot-ringar.js` telefon ljust/mörkt + vägg, robot-tid, robot-skog, alla-flikar telefon/vägg gröna. Emu-CI faller på main sedan tidigare (Mat-scenario), inte denna ändring.

## Dammsugaren: förlopp på tid + inlärda tidsestimat (publicerad ht-v422, ångra-gren `version-fore-robot-tid`, PR #122)
- Ägare Claude, gren `claude/project-thread-915ipq`. Henrik 27/11: procenten ska följa tiden (stora rum väger mer), inte antal rum; appen ska lära sig tid per rum × läge × gånger (× moppläge), avbrutna städningar ska inte påverka.
- Tjänsten (`ha_tid_*` i ljussensor.py): mäter tid i rummet (in → ut, tvätt emellan räknas inte), lär bara när omgången gick klart, pausat rum räknas inte; sparar 5 senaste i `tider` i hushallstavlan-ha.json (`16|v|1`, `17|m|2|deep`, `resa|v`, `dock|v`); skickar `tider` (median, antal) och planens `start/tid/nuT/hemmaT/klarT/ru`.
- App: `haRumSek`/`haRobEst`/`haRobKvar`; utan inlärd tid: samma rum annat antal, lärd takt per m², förval `HA_SEK`. Visar "ca" tills tiden är inlärd. Fungerar med gamla tjänsten (gissade tider, halva rummet som pågår).
- Henrik sa "Pusha och kör" 27/11: tjänsten installeras på Surfacen via Remote Control (backup `~/.local/bin/ljussensor.py.fore-robot-tid`).
- Test: `python3 verktyg/robot-tid-test.py` (fejkad klocka), `robot-tid.js` telefon + vägg, robot-skog/-status/-hall-mopp, alla-flikar telefon/vägg gröna.

## Byt robotens vatten var 14:e dag (publicerad ht-v420, ångra-gren `version-fore-robot-vatten`)
- Ägare Claude, gren `claude/project-thread-3e0ovq`. Henrik 27/11: påminnelse var 14:e dag att byta robotens vatten. Räknas från `tank.fylld` (dockans givare tom→full eller knappen); `robVattenD`/`robVatten` i app.js. Syns som "Byt vattnet, N dagar gammalt" + knapp Vattnet bytt i dockans kort, och som uppgift "Byt robotens vatten" i Att göra (översikten + Uppgifter, grupp Robotdammsugaren). Bock/knapp = `haTankFylld(id)` (befintlig `{tank:'fylld'}`, ingen ny tjänst eller Kod.gs). Saknas `fylld` räknas det som dags.
- Test: `verktyg/emu/robot-vatten.js` (haDemo, telefon + vägg), alla-flikar telefon + vägg gröna. Bilder /mnt/project-files/apparater/vattenbyte/.

## Smarta uppmaningar på Översikt (publicerad ht-v421 i Utvecklarläge, ångra-gren `version-fore-smarta-uppmaningar`)
- Ägare Claude, gren `claude/project-thread-aai13j`. Henrik 27/11: städ som behöver göras ska synas tydligt på Översikt, man ska bli uppmanad; alla "smarta förslag" när de är relevanta. Han valde B (rekommendationen) för utvärdering.
- `otSmart(tel)` samlar: städpass (förfallet efter intervall, "Senast för N dagar sedan", Starta robot på dammsugning), dagliga rutiner, storstäd snart, försenade uppgifter, salt/spolglans, ingen middag ikväll, veckosedeln tar slut, inköpslista ≥ 8. Robotens vattenbyte ligger kvar i Att göra (`robVatten`).
- Inställningar → Utvecklarläge → Smarta uppmaningar (bara Skog + DEV, ls `ht.smartx` a/b/c, `SMX()`): A allt i Just nu, B Städ eget kort under Just nu och Att göra utan växlare, C svepbara förslagskort. Väggen: städ i Städkortet med "N dagar sedan", Just nu tar resten.
- Nästa: Henrik utvärderar; gör sedan valet till standard och ta bort övriga varianter. Test `verktyg/emu/smarta-uppmaningar.js` a/b/c + vägg, alla-flikar telefon + vägg (dev, smartx=b) gröna.
- Upptäckt: Smart hem-rutan på väggen överlappar (spelande högtalare + två apparater i demo), även på main.

## Lampor: stabil ordning + reglaget hoppar inte (publicerad ht-v416, ångra-gren `version-fore-lampor-stabil`)
- Henrik 20/11: ordningen ändrades när en lampa tändes, och ljusstyrkan hoppade tillbaka en stund efter släpp. Orsaker: `haAnvSort` sorterade om direkt efter `haAnv` (nu fryst ordning `haAnvO`, uppdateras 10 min efter senaste tryck); en omritning mitt i draget bytte ut reglaget/brickan (nu väntar `doRender` medan `haDragT` är satt, högst 15 s).
- Test: `verktyg/emu/lampa-slider.js` (ritar om mitt i draget), smart-hem-tonsteg, alla-flikar telefon + vägg Skog gröna. smart-hem-rorelse och hemmet-scener faller även på main.

## Navigering på telefonen: fyra val (Rutor ht-v425; Kort och Knapp publicerade ht-v428, ångra-gren `version-fore-navigering-kort`)
- Ägare Claude. Inställningar → Utseende → Navigering (`ht.navx`): '' Menyrad (standard) · hem Rutor (genvägsrutor, ht-v425) · kort Kort och knappar · o Levande knapp. Alla utom Menyrad döljer #nav (klass `navx-d`), "‹ Översikt" i rubriken, sticky undermeny.
- Henrik 28/11: Översikt ska vara dashboard + kontrollpanel och knuffa in i delarna när något väntar, utan att rutorna tar plats. Valde att prova C+A och D som inställningar (skisser /mnt/project-files/navigering/runda2/).
- Kort (`navxRita`, `navxStatus`): statusknappar under klockan (`.nx-chips`, hot = mörkgrön med siffra), fotrad "5 att göra · 3 städ kvar – Öppna" i Att göra-kortet, nytt Mat-kort (ikväll/imorgon/inköp, bara Skog), Att göra först när något väntar (CSS `order` på `.ot-t`). Knapp: `#navx .nx-o` visar det viktigaste (första hot utanför aktuell del), tryck = alla delar med läget (`ACT.navxO/navxGa`).
- Test: `verktyg/emu/navigering.js` (LS navx=hem/kort/o, T3DEMO=1 NOW=2026-10-18T17:10), alla-flikar telefon alla fyra + mörkt + Apple + vägg gröna, installningar-luft grön. Bilder /mnt/project-files/navigering/runda2-byggd/.
## Kort Skog-topp med vädret bredvid klockan (publicerad ht-v418, ångra-gren `version-fore-tom-himmel`)
- Henrik 20/11: tom himmel ovanför klockan på telefonens Skog-Översikt. Valde kombo av förslagen D+C: kortare topp, väderikon + temp + H/L till höger om klockan (`otTopp()`), väderkortet utan ikon/temp (`.ot-tpw`). Gren `claude/project-thread-dbf4h6`, scenario `verktyg/emu/tom-himmel.js`.

## Presentpengar 13, 15 och 18 (publicerad ht-v415, ångra-gren `version-fore-presentpengar`)
- Henrik 20/11: barn får 500 kr (beloppet "Stora år", `pb.tio`) när de fyller 13, 15 och 18, annars 250 kr (`pb.barn`) till och med 18; vuxna 500 kr vid x0/x5 som förut. Regeln i `presKr`. Test: fod-familjer.js (budgetkontrollerna gröna; faller senare på borttagen Ekonomi-flik, även på main), alla-flikar telefon grön.

## VarioSpeed på diskmaskinen (publicerad ht-v414, ångra-gren `version-fore-vario`, PR #120)
- Ägare Claude, gren `claude/project-thread-3jefts`. Henrik 19/11: kunde inte ändra VarioSpeed i appen (fanns inte) och maskinens egen På-knapp väcker den inte förrän den startats från en app.
- Tjänsten (`ha_disk`/`disk_satt_vario` i ljussensor.py): `vario` från `switch.diskmaskin_variospeed`; Home Connect tar bara emot optionen när maskinen är på, så `switch.diskmaskin_av_pa` slås på först. Valet följer med starten; 409 medan programmet går. Appen: brytare i diskkortet (`ACT.haDiskVario`), dold med gammal tjänst.
- Knapparna: HA-historiken 15–19/11 visar att varken tavlan eller HA stänger av maskinen (inga automationer, inget periodiskt). Troligen maskinen (hängd panel → bryt strömmen 2–3 min; annars knappfel/service).
- Tjänsten installerad på Surfacen 19/11 (2bf7230, backup `~/.local/bin/ljussensor.py.fore-vario`); /ha ger `vario`. Kvar: Henrik provar brytaren på riktiga maskinen. Test: `python3 verktyg/disk-vario-test.py`, `disk-vario.js`, apparater.js demo, alla-flikar telefon gröna.

## Väggen: födelsedagar, sidomeny och återgång till Översikt (publicerad ht-v413, ångra-gren `version-fore-vagg-meny`)
- Ägare Claude, gren `claude/project-thread-qh8vjb`. Henrik 17/11 valde A: Skog på väggen har en låg Födelsedagar-ruta (`otFodKort`, en rad per person, de tre närmaste inom 60 dagar) under Smart hem i `.ot-hk`; födelsedagar döljs i Just nu.
- Sidomenyn (bara väggen, `sidoNy()`=`sidoOn()`): Översikt (hemikon) först, Kalender, Att göra, Mat, Lampor (Hemmet-vyn, lampikon, `SIDO_NAMN`), Ekonomi, Födelsedagar, Väder (`SIDO_X`); inget streck. Sidor öppnade därifrån har ingen bakåtknapp (`S.hemFran='sido'`). Hemmet-vyn på väggen heter Lampor och visar inte korten Födelsedagar/Ekonomi.
- Återgång till Översikt fanns (2 min); nu valbar i Inställningar → Enheten (`ht.vaggTill` 1/2/5/10/0=aldrig) och fäller även ihop utfälld meny.
- Test: `vagg-forslag.js`, `vagg-tillbaka.js`, alla-flikar vägg Skog sidomeny + Apple vägg + telefon gröna.

## Kelvin syns i lampkortet igen (publicerad ht-v412, ångra-gren `version-fore-kelvin-rad`, PR #119)
- Ägare Claude, gren `claude/project-thread-6yv093`. Henrik 17/11: Kelvin syntes inte i lampkortet på väggen. Orsak: dockans vattentank fick klassen `.ha-tk` (34×52 px, overflow hidden), samma som kelvinraden, så "2 700 K Mys" klipptes (även på telefonen). Tanken heter nu `.ha-tnk`.
- Test: ljusvanor.js (ny kontroll att raden inte klipps) telefon+vägg, smart-hem-ton, robot-dockval gröna. robot-dockkort och smart-hem faller även på main (gamla scenarier). alla-flikar telefon+vägg gröna på ht-v412.

## Solljus (soluppgång/solnedgång) + brytare på automationer (publicerad ht-v411, ångra-gren `version-fore-solljus`, PR #118)
- Ägare Claude, gren `claude/project-thread-enbw55`, PR #118. Henrik 17/11: vägglampan tonas varm/svag → kall/full efter soluppgången och omvänt före solnedgången, tid ± sol ställs in i appen, av/på på alla schemalagda automationer. Han valde att schemat ska ligga i HA (inte i väggdatorns tjänst).
- HA-paket `kiosk/ha/solljus-paket.yaml` → `config/packages/solljus.yaml`: script.solljus (steg varje minut, slutar om lampan släcks/ändras), automation.solljus_soluppgang/_solnedgang (sun-trigger + fördröjning efter, template-trigger på next_rising/next_setting före), input_number.solljus_{upp,ned}_{off,min,slut,kelvin} (slutljus; 0 = förval: kallaste/varmaste tonen, 100/35 %), input_text.solljus_*_lampa. Provkört i riktig HA 2026.2 (före-utlösaren, toning, handändring stoppar).
- Tjänsten (`sol_*` i ljussensor.py) läser/ändrar bara HA: `/ha` ger `sol` + `auto` (övriga automation.*), POST `{sol,gor:nu|stopp}`, `{automation,pa}`, `/ha/val {sol,pa,off,min,slut,kelvin,lampa}`; fyller förval första gången (tom input_text). Vanorna står åt sidan medan skriptet går, pausas efteråt.
- App: Hemmet → Automationer (`husAuto`), blad `haSol`. Utan paketet syns bara HA:s automationer.
- Installerat på Surfacen 2026-11-17 (Henriks "Kör"): tjänsten 2ccbdf1 (backup `~/.local/bin/ljussensor.py.fore-solljus`), paketet i `config/packages/solljus.yaml`, `homeassistant: packages:` tillagt sist i configuration.yaml (backup `.fore-solljus`), HA omstartad. Lampa = Vägglampa `light.kajplats_e27_ws_globe_1521lm` (2202–6535 K); förvalet valde först Vitrinskåp, rättat i 23025d3 (HA-namnet). Båda automationerna på.
- 17/11 Henrik: slutfärg och slutljusstyrka ställs in i appen för båda (bladets "När det är klart").
- Slutljuset installerat på Surfacen 17/11 (tjänst b7483e6, backup `*.fore-slutljus`); /ha visar upp 6535 K/100 %, ned 2202 K/35 %. Test: `python3 verktyg/solljus-test.py`, `verktyg/emu/solljus.js`, alla-flikar telefon+vägg gröna på ht-v411.
- 2026-11-20: fördröjningen efter solen är nu `wait_template` (sol-tid + aktuell `_off`, läses om varje minut) i stället för fast `delay`, så en ändring i appen gäller även medan automationen redan väntar (Henrik ändrade 19/11 08:07 mitt i väntan och lampan kom ändå 08:55). Provkört i HA 2026.2. Installerat på Surfacen 2026-11-21 00:04 (backup `packages/solljus.yaml.fore-vanta`), check_config ok, HA omstartad.

## Googles modern-web-guidance + snabbare Recept-flik (publicerad ht-v407, ångra-gren `version-fore-recept-snabb`, PR #117)
- Ägare Claude, gren `claude/project-thread-dt5nhs`. Henrik 15/11: utvärdera pluginet och gå igenom appen mot det. Pluginet påslaget i `.claude/settings.json`, regel i AGENTS.md (bara vid ny webbfunktion/prestanda/tillgänglighet).
- Genomgång: blad (egna, inte `<dialog>`; byte ger ingen synlig vinst), tillgänglighet/formulär (inputmode, etiketter, alt bra), mörkt läge (`color-scheme` rätt) – inget att ändra. Recept-fliken var långsam: `inBank` tolkade hela receptbanken per kort (nu cache) och ~90 kort ritades direkt (nu `content-visibility:auto` från kort 7). Ca 600 → 400 ms vid 4× strypt CPU.
- Kvar som idé: `loopSync` kör `document.getAnimations()` vid varje omritning (~40 ms vid 4×).
- Test: alla-flikar telefon + vägg (Skog), recept-ui gröna på cac83f3; bankToggle som på main. CI: UI 2–5-jobben faller även på main (borttagna designval).

## Skog: jämn luft på väggskärmen + mindre rumsknappar (publicerad ht-v405, ångra-gren `version-fore-vagg-avstand`)
- Ägare Claude, gren `claude/project-thread-156e2m`, PR #115. Henrik 15/11: avstånden mellan rutor, skärmkanter och andra UI-element på väggen var olika (sidomeny: 25 px kanter, 17 mellan rutor, 55 mot nederkanten; menyrad nere: 44 kanter, 43 mot menyraden). Nu 21 px överallt på Översikt (rutor, kanter, sidomeny, menyraden och dess avstånd till nederkanten, väderkortets topp, Just nu-rutan). Rummen i Smart hem är kompakta rader (ikon + namn + status, 60 px) även när inget spelar. CSS sist i index.html (`html.ny.ui5.skog body.wall`).
- Förloppsstapel och moppspärr görs i dammsugartråden, inte här.
- Test: `verktyg/emu/vagg-avstand.js` (skriver ut måtten; PLAY=0 stänger av media), alla-flikar Skog vägg sidomeny/nere ljust/mörkt, telefon Skog, Apple vägg gröna. Bilder /mnt/project-files/vagg-avstand/.

## Skog: översikten förbättrad (publicerad ht-v403, ångra-gren `version-fore-skog-oversikt`)
- Ägare Claude, gren `claude/project-thread-93qvwv`, PR #111. Henrik 14/11: scener i Smart hem på telefonen, förloppsstapel + sluttid i Schema, mer luft i Att göra/Städ, bara pilen i Schemas länk, sträckanimation i väljarna (`segStretch` i `segSlide`, alla `.segc` i UI5 + `.ot-dseg`/`.ot-flik`).
- Födelsedagskortet tog för mycket plats; Henrik valde en samlad "Just nu"-ruta (`otJustNu`, T23): födelsedagar 14 dagar innan (köp present, `otFodNt`) + otNotis-raderna (maskin klar, robot, Släck allt) som flyttats ur Smart hem. Telefon: kort under toppen; vägg: glasruta i toppen. Vädervarningar stannar i väderkortet. Henrik 15/11: födelsedagen i Just nu bara dagen innan/på dagen (+ en gång dag 14 om present); presenten blir en egen uppgift "Köp present – Namn" överst i Att göra (Uppgifter-fliken + översikten) från 14 dagar innan, belopp via `presKr`, bockad sparas som `kp` i fod-objektet i onskelista (`presUpg`, `ACT.presKopt`). Test `presentuppgift.js`.
- Test: `skog-oversikt.js` (T3DEMO=1 NOW=…12:10; gas.js har sluttider och födelsedagar), alla-flikar Skog telefon/vägg + Apple. Bilder /mnt/project-files/skog-oversikt/.


## Väggens dammsugarvy i tre delar (publicerad ht-v410, ångra-gren `version-fore-vagg-dammsugare`)
- Ägare Claude, gren `claude/project-thread-j9rebe`. Henrik 16/11 valde 1: på väggen (`wallBoardOn()`, `.rob-vy.vagg3`) kartan överst och dockan underst till vänster (`.rob-km`/`.rob-kd`, fast höjd, sticky), val/rum/Starta till höger. Telefonen behåller Karta | Dockan. Kartan skalas via `--kar` på `.ha-kw`.
- Test `robot-vagg3.js` vägg ljust/mörkt + telefon, alla-flikar telefon/vägg gröna.

## Karta | Dockan i dammsugarvyn (publicerad ht-v409, ångra-gren `version-fore-karta-dockan`)
- Ägare Claude, gren `claude/project-thread-j9rebe`. Henrik 16/11 hittade inte dockkortet (andra svepsidan). `haSvep` har segmentet `.ha-kseg` i stället för prickar; `ACT.haSvepTill` bläddrar, scroll-lyssnaren markerar valt. Test `robot-dockval.js` telefon + vägg gröna. Henrik valde A.

## Fördröjd start av dammsugaren (publicerad ht-v408, ångra-gren `version-fore-fordrojd-start`)
- Ägare Claude, gren `claude/project-thread-j9rebe`. Henrik 16/11: timervredet från Egen timer med snabbval 3/5/10 min; klockknapp mellan Starta och Hem.
- Klient: `haRobOm` öppnar `tmrSheet` med `S.tmr.rob`, `haRobOmStart` → `haRob('start')` med `om` sekunder (`S.haOmSek`). Nedräkning `haOmRad` i bladet, rad i Smart hem (`otNotis` gar), `data-omt` uppdateras varje sekund. Avbryt `omstopp`, Starta nu `omnu`.
- Tjänsten (`kiosk/ljussensor.py`, `VANTA`): väntar med `threading.Timer`, rapporterar `vantar` (0 = stöd finns). Klockknappen syns bara när tjänsten rapporterar `vantar`. Tjänsten installerad på Surfacen 16/11 (~/.local/bin/ljussensor.py, kopia .fore-fordrojd).
- Test: `robot-fordrojd.js` telefon + vägg, alla-flikar telefon/vägg gröna; tjänsten provad mot falsk-ha (start om, omstopp, omnu).

## Förlopp i Smart hem-rutan och håll in för bara moppning (publicerad ht-v406, ångra-gren `version-fore-forlopp-mopp`, PR #114)
- Ägare Claude, gren `claude/project-thread-j9rebe`. Henrik 15/11: förloppsstapel när diskmaskinen och dammsugaren kör, i Smart hem-rutan (T19); moppning utan dammsugning före ska kräva håll in.
- `otNotis(H,max,lista,gar)`: `gar=1` ger bara det som kör (robot via `haRobPct`, hela planen; maskiner `a.pct`) och används i `otHus` (telefon och vägg); Just nu visar bara klart/fel/lampor efter 22. Väggen: text + stapel på en rad (`.ot-v .ot-hus .ot-ntr`).
- `haMoppUtanDamm(a,P)`: mopprum som inte dammsugs i samma körning eller dammsugits (`r.sv`) senaste 2 h → Starta byts mot `.ha-hold` (`data-hold="haRobMopp"`). `#toast` har `pointer-events:none`.
- Test: `robot-hall-mopp.js` (telefon + vägg) och alla-flikar telefon/vägg gröna på ht-v406.

## Dammsugarsidan: Skog, Max som förval, vattenflödet låst på Custom, moppläge per rum (publicerad ht-v402, ångra-gren `version-fore-dammsug-skog`, PR #113)
- Ägare Claude, gren `claude/project-thread-j9rebe`. Henrik 14/11: Skog-accent, Max sugkraft som standard, vattenflödet alltid Roborocks Custom (`custom_water_flow`, eget reglage under Low för trägolvet; nivån ställs i Roborock-appen), Route kvar, snyggare Standard/Deep/Deep+ per rum.
- `haStd(a,k)`: sug Max (snabbvalet gäller bara nästa start, `S.haRobVal`), vatten låst `custom_water_flow` (Water-valet dolt i snabbval och inställningar), rutt = robotens/valt. Start skickar sug/rutt/vatten först som egna anrop (gammal tjänst) och med starten (ny tjänst sätter dem i `ha_app_styr`; planen återställer till dem). Per rum: segment `.ha-rs` (`haRuttVal`, `ACT.haRobRm`, ls `haRumRutt`).
- Skog-CSS sist i index.html: dammsugning `--sk-damm` grön, moppning `--sk-mopp` sjöblå, tömning/docka bärnsten, klart grönt.
- Overifierat på riktig robot att `custom_water_flow` är Roborocks Custom-reglage. Tjänsten installerad på Surfacen 16/11.
- Test: robot-skog.js (ny), robot-mopp mot falsk HA, apparater demo, alla-flikar Skog telefon+vägg gröna. CI faller på `uiVersion` id 2 (Klassisk borttagen på main, inte denna PR). apparater.js mot falsk HA faller även på main.
## Menyknapp, kryssrutor och omritning i Inställningar (publicerad ht-v401, ångra-gren `version-fore-meny-kryss`)
- Ägare Claude, gren `claude/project-thread-qnvsb4`. Henrik 14/11: (1) vald flik i Skog: ljus salvia `#DCE8D2` med skogsgrön ikon `#2F5D3A` (telefon och väggens sidomeny). (2) Inställningar ritades om vid varje render (synk var 30:e s, Smart hem, väder, sparstatus): bladet byggdes om och den öppna delen gled in igen (`u5in`). Nu hoppas samma HTML över (`o.__sH`) och en ändrad omritning avslutar animationen direkt. (3) Kryssrutornas ram i Skog hade bara mörk variant för manuellt Mörkt, inte systemets; nu `var(--ink-3)`.
- Test: `installningar-omritning.js` (ny), alla-flikar Skog telefon ljust/mörkt + vägg, Apple telefon, tavla-designval, installningar-delar/-tillbaka/-luft, anvandarfarger gröna. Väggens ihopfällda sidomeny: knappen överst och profilknappen centrerade (alla UI 5.0).

## Skog: Högtalare som ruta bland rummen (publicerad ht-v404, ångra-gren `version-fore-hogtalare-rum`)
- Henrik 15/11: scenen Högtalare (HA-skript med fält, `husHogSc`) flyttad ur Scener till rummen i Skogs Smart hem, vägg och telefon (`otHogRuta`, `husScener(D,1)`). Tryck = starta/stäng av som scenen, håll in = ändra. Hemmet oförändrat. Test `verktyg/emu/hogtalare-rum.js`.

## Väggtavlan visar det aktuella (publicerad ht-v400, ångra-gren `version-fore-vagg-aktuellt`)
- Ägare Claude, gren `claude/project-thread-ckaljv`, PR #110. Bara Skog på väggen (`wallT3`). Henrik 14/11 valde 1, 2, 3 och 5 ur förslagen.
- Smart hem (T19): `otMed()` volym/Spotify när något spelar; `otNotis(H,max)` "Just nu": maskin klar (Klar-knapp, kvitto per enhet i ls `otKvitt`), robotdammsugaren städar/fel, efter 22 "N lampor tända · Släck allt". Högst 2 rader, 1 när något spelar (då döljs Scener). Rummen kompakta (`.ot-hus.spelar`).
- Väderkortet (T21): SMHI-varning > regn > `otWxExtra` (frost i natt efter 15 / minusgrader före 9, pollen, norrsken via `wxLarm`).
- Ej byggt: 4 (tina middagen). Test `verktyg/emu/tavla3-aktuellt.js` (NOW, WXT, WXPR, WXPLUS), alla-flikar Skog vägg/telefon + Apple vägg gröna. CI: ui4/ui5/installningar faller även på main (borttagna designval).

## Inställningar: Hemmet, Födelsedagar och Form i Skog (publicerad ht-v399, ångra-gren `version-fore-installningar-form`)
- Ägare Claude, gren `claude/project-thread-ueql78`, PR #109. Inställningarnas delar: Mat, Hemmet, Översikt, Kalender, Att göra, Ekonomi, Födelsedagar (I11, I12). Smart hem-adressen i Hemmet; Visas som + Presentbudget i Födelsedagar. Översikt har rutnätsikon.
- Skog: Utseende → Form på knappar och rutor = Mjuk (standard)/Rund/Stram, återanvänder ls `segstil` (standard/kapsel/klassisk) → `html.sk-rund`/`sk-stram`; CSS sist i index.html (`--r5`, `.bq`, segment, knappar, bockar).
- Test: installningar.js + installningar-delar.js, alla-flikar Skog mörkt Stram + telefon/vägg gröna. CI: UI2–5-jobben faller redan på main (borttagna designval).

## Ändra befintliga scener (publicerad ht-v397, ångra-gren `version-fore-scener-andra`)
- Ägare Claude. Henrik 14/11: "Jag vill kunna redigera redan gjorda scener". Egna scener gick redan att ändra med håll in; scener från Home Assistant och Släck allt i Hemmet öppnade bara namn/rum-bladet. Nu öppnar håll in samma scenblad för alla (`husScRed`, sparas på sin plats först vid Klar; Ta bort = ta bort från tavlan). Plusmenyn och rutans meny: "Ändra scener" (penna) i stället för "Ordna scener".
- Test: `verktyg/emu/scen-andra.js` telefon + vägg, smart-hem-ruta, scen-tidslinje, alla-flikar telefon + vägg. `hemmet-scener.js` fallerar redan på main ("fyra i rad", raden har nu fem). UI2–5-jobben i emu.yml fallerar redan på main (klickar borttagna Klassisk / dold Form-inställning), behöver uppdateras.

## Skog: frostad skogsbakgrund i telefonen (publicerad ht-v398, ångra-gren `version-fore-skog-frost`)
- Henrik 14/11: skogen överst på Översikt ska ligga i bakgrunden, klar upptill och frostas nerifrån och upp, rutorna ovanpå. `otHead(tel)` ger `otLand(1)` (xMaxYMid) + `.ot-frost` (fem lager: backdrop-filter 2/5/10/20 px med masker + sandslöja). CSS sist i index.html. Skogen står fast (position:fixed) när man scrollar; klocka/text vita. Bara telefonen i Skog, väggen orörd.
- Test: alla-flikar Skog telefon + vägg gröna, `verktyg/emu/skog-frost.js` (T3DEMO=1, ljust/mörkt). Bilder /mnt/project-files/skog-frost/.

## Skog: grönt tillbaka (publicerad ht-v396, ångra-gren `version-fore-skog-gront`)
- Henrik 14/11: "Jag vill ha grön som accentfärg men nu har jag ingen färg". Vald flik i menyn skogsgrön (telefon och vägg), valt läge i väljarna ljusgrönt, `.ot-lnk` grön. Neutralisera inte accenten i Skog vid granskningar. Test: alla-flikar Skog telefon + vägg vänstermeny.

## Skog: onödiga inställningar borttagna (publicerad ht-v395, ångra-gren `version-fore-skog-installningar`)
- Ägare Claude, gren `claude/project-thread-tpd0u6`. Henrik 14/11: ta bort inställningar som inte behövs med Skog. Varje val provades i Skog (DOM jämförd före/efter). Dolda när `skogVal()` (ls ui tom/5 och ovny=h): Färgval/accent (Skog låser accent till skog, Ljust/Mörkt direkt i Utseende), Flytta rutorna/Återställ (visade gamla Översikten), Rutor i tre storlekar, Natthimmel, Timmarna under bilden, Väderbildens stil/Hundarna när Vädersidan är Kurva på telefon, Ny översikt i utvecklarläget. För alla: Aura i mörkt läge borttagen, Design-texten omskriven.
- Behållna (påverkar Skog): Vädersidan, Plusknappen, Menyraden när du scrollar, Låsta rätter (Generera veckosedel), Planera veckan som, kalender/födelsedagar, väggens meny och inställningsknapp.
- Test: alla-flikar Skog telefon (med sparad vinröd), Skog vägg + vänstermeny, Apple; tavla-designval.js grön. Bilder /mnt/project-files/skog-installningar/.

## Skog: andra, hårdare UI-granskningen + Aura borttagen (publicerad ht-v394, ångra-gren `version-fore-skog-granskning2`)
- Ägare Claude, gren `claude/project-thread-tpd0u6`. Henrik 14/11: inställningsmenyn höll inte måttet. Rättat: varje rad i Inställningar var ett eget kort (`.pref-section` låg i Skogs kortregel), nu en grupp = ett kort. Segmentväljare i en stil (mörkare spår, vit tumme, mörkgrön text) för `.segc`, `.ot-dseg`, `.ot-flik`, `.wxC-k`; andra nivån (`.subseg`) lättare. Undersidornas rubriker 14 px dämpade, kort utan skugga. Personer: Gemensam skärm i linje. Kalenderveckan tätare. Hemmet: fem scener på en rad (alla UI 5.0). Robotkortet gråblått/bärnsten, dimrade lampor bärnsten, grå pilar på Översikt, väderrubriken som andra kortrubriker.
- Test: alla-flikar Skog telefon ljust/mörkt, vägg ljust, vägg mörkt + vänstermeny, Apple, Aura; tavla-designval.js och sidomeny.js gröna. Bilder /mnt/project-files/skog-hela-appen/granskning2/.
- Aura (`ht.ui=6`) borttagen som designval på Henriks begäran 14/11: sparat val flyttas till Apple, koden finns kvar. Test: tavla-designval.js med ui=6 och 4, alla-flikar med ui=6 och Skog vägg.

## Skog: granskning av väggskärmen (publicerad ht-v394)
- Ägare Claude, gren `claude/project-thread-tpd0u6`. Väggen i Skog: tom plats i veckan lika stor som en rätt (`.bt:has(.bq.e)`), scenraden på Översikt tonar ut i kanten (`.ot-sc` mask), tända lampor i mörkt läge dämpad bärnsten. Menyn till vänster (Skog, ihopfälld): `--sidew:112px` + 8 px höger så att luften är 25 px på båda sidor. Kanterna mätta i alla flikar: helbredd 44 px, listvyer centrerad spalt 834 px.
- Test: alla-flikar vägg ljust/mörkt Skog + Apple vägg + Skog telefon gröna. Bild /mnt/project-files/skog-hela-appen/granskning/vaggskarm-efter.png.

## Skog: rester och UI-granskning (publicerad ht-v393, ångra-gren `version-fore-skog-granskning`)
- Ägare Claude, gren `claude/project-thread-tpd0u6`. Skog: väljarna i Inställningar linjerar med korten, rubrikernas högerkant 36 px som texten i korten, kalenderns månadsrubrik in 20 px, rummen på Översikt delar bredden, diskmaskinens ring bärnsten, utvecklarlistan T2. Alla UI 5.0: matlagningsläget på smal telefon (titel egen rad, väljare under) och `ck5Mitt` visar ett långt steg från början.
- Test: alla-flikar Skog telefon ljust/mörkt + vägg, Apple, Aura, matlagning.js, tavla-designval.js gröna. Bild /mnt/project-files/skog-hela-appen/granskning/.

## Skog-stilen i hela appen (publicerad ht-v392, ångra-gren `version-fore-skog`)
- Ägare Claude, gren `claude/project-thread-tpd0u6`. Henrik 14/11: "Gå igenom alla menyer i HELA appen och applicera de nya design guidelines för tavla 3". Gäller bara när designvalet Skog är valt: `html.skog` (applyNy: U5, inte Aura/UI3, `ht.ovny=h`), CSS sist i index.html under `html.ny.ui5.skog`. Body får `t3` även utanför Översikt (grön sidomeny på väggen).
- Tokens ur `design/tavla3.md`: sand `--bg`, ljusa kort med ljus kant och mjuk skugga, kortrubriker (`.sh`) feta utan versaler, segment med sandband och salviagrön markör, gröna rundade bockar/brytare, idag grönt, grön flikrad (`--sk-meny`), inställningarnas ikoner gröna. Ljust och mörkt.
- Runda 2 (Henrik: huvudmenyerna klara, resten av vyerna): Hemmet med neutrala scener (vald ljusgrön), tänt/igång i bärnsten (lampor, apparater, brickor), valda filter/dagar mörkgröna. Recept, matlagning, väder, kalender, födelsedagar och blad genomgångna.
- Test: alla-flikar telefon ljust/mörkt + vägg med `ovny=h` (haDemo), Apple, Aura, `tavla-designval.js` gröna. Bilder /mnt/project-files/skog-hela-appen/ (+ vyer/). `fodelsedagar.js` hittar inte födelsedagsknappen i Tavla 3:s Översikt, och `kalender-tidsblock.js` faller även på main.

## Tavla 2 och Skog (Tavla 3) som designval (publicerad ht-v391; namnet Skog ht-v392, ångra-gren `version-fore-tavla-designval`)
- Ägare Claude, gren `claude/project-thread-tpd0u6`. Henrik 14/11: "Lägg tavla 1 och 2 som designval under design, ta bort klassisk och ateljé"; tolkat som Tavla 2 (`ovny=g`) och Tavla 3 (`ovny=h`).
- Design-segmentet: (Test i DEV) / Apple / Aura / Tavla 2 / Tavla 3. `ACT.uiVersion` g/h sätter `ht.ui` till Apple och `ht.ovny`; Apple/Aura rensar `ovny`. `ovNy()` släpper g/h utan utvecklarläge. `ht.ui=2/4` flyttas till Apple vid start; UI2/UI4-kod och CSS ligger kvar (kan städas bort).
- Test `verktyg/emu/tavla-designval.js` (LS ui=4/2, telefon+vägg), alla-flikar telefon (ovny=g) + vägg (ovny=h) utan PAGEERROR.

## Tavla 3 efter Henriks bild (publicerad ht-v389, ångra-gren `version-fore-tavla3`)
- Ägare Claude, gren `claude/project-thread-onlzlz`, PR #108 (ihopslagen). Bakom Utvecklarläge; nästa steg vid Henriks ord: stilen till resten av appen enligt `design/tavla3.md` avsnitt 7. Utvecklarläge → Ny översikt → Tavla 3 (ls `ovny=h`). Väggen `wallT3`, telefonen `telT3` (avatar i bannern). Delar: `otHead` T17 (låg banner, landskap `otLand` efter solhöjd), `otSchema` T18 (tre dagar som tidslinjer sida vid sida, telefonen sveper), `otHus` T19 (rum: `otRum`, bladet `otRumSheet`/S.sheet `otRum`), `otGora` T20 (växlare Att göra/Städ, `ACT.otFlik`). CSS `.ot*` sist i index.html.
- Runda 4 (Henriks nya bild 14/11): sjölandskap bakom tavlan, glaskort, skogsgrönt, Dagens middag (T22), väderkort (T21), Att göra & städa i en lista, rummens brytare (`ACT.otRumTog`), sidomenyn grön när `body.t3`. Riktlinjer och färger: `design/tavla3.md`. Bilddata: `T3DEMO=1` i emulatorn.
- Runda 5: Dagens middag, rummens brytare, Övrigt och Innetemp borttagna; Att göra + Städ (T22) som två kort på väggen, växlare `.ot-flik` på telefonen; rummet zoomar ut med `haZoom(inn,klar,tEl)`; scenerna neutrala. **Skog (`#4A7C46`) är standardaccent i hela appen** (`ACCENT` default `skog`, vinröd ett val).
- Skogsgrön accent är standard i UI 5.0 sedan ht-v389 (även utan Utvecklarläge); UI 2.0 behåller vinröd (ht-v390, `accDef()`). Test på 5e825b9: `tavla3.js` (zoom, växlare), `ny-oversikt.js`, alla-flikar vägg+telefon (med och utan `ovny=h`) gröna. CI: `matsedel-gester.js` faller som på main (känt).

## Väggen: menyn som sidofält till vänster (publicerad ht-v387, ångra-gren `version-fore-vagg-sidomeny`)
- Ägare Claude, gren `claude/project-thread-eeh8sq`. Bara UI 5.0 på väggen (`sidoOn()`: S.wall, U5, inte Aura). Inställningar → Menyn: Längst ner (standard)/Till vänster (ls `vaggmeny=vanster`), Henriks val 13/11: ett alternativ, inte standard. Knappen överst fäller ut namnen (`ACT.sidoFall`, `I_SIDO`).
- Utfällt: B `over` (standard) lägger sig över och fälls ihop vid flikval/tryck utanför; A `skjut` (Utfälld meny → Flyttar innehållet, ls `vaggsidolage=skjut`) flyttar innehållet och sparas (ls `vaggsido`).
- Sidofältet sätter `--tabbar:0`/`--tabgap:16px` på `body.wall.sido`, så rutnät som räknar höjd från flikraden (`.board`, `.ond` i Ny översikt D) får höjden automatiskt; `body` får `padding-left:var(--sidew)`.
- Test `verktyg/emu/sidomeny.js` (vägg, ljust/mörkt, båda lägena), alla-flikar telefon+vägg gröna.

## Ny översikt A–D, B2, C2, Tavla 2 bakom Utvecklarläge (publicerad ht-v388, ångra-gren `version-fore-tavla2`)
- Ägare Claude, gren `claude/project-thread-7ys0ku`. Inställningar → Utvecklarläge → Ny översikt (Av/A/B/C/D/B2/C2, ls `ht.ovny` a–f). `ovNy()` är tomt utanför DEV/UI5 (och i UI2/3/4/6, ordna-läget), då är allt som förut.
- Kod: avsnittet efter `boardDefault` i app.js (`on*`-hjälpare, `ovNyTel` telefon, `wallNyBoard` vägg (e→b, f→c), `wallVila` T14, `wallDagar` T15), krokar i `V.oversikt`/`wallBoard`; ACT `ovny`, `onWk`, `onPers`. CSS sist i index.html (`.onx`, `.on-*`, `.onv`, `.ond`).
- Henrik 13/11: C klart bäst på telefon men saknade vädret med timremsan/handtaget och Schema med veckoraden → C2 (`f`, Henrik valde den 13/11: brickor, `onWxK` (B2:s väder), Smart hem, calWidget). Gillar tidslinjen men Att göra saknar tid → B2 (`e`: `onWxK` kompakt väder med `ovWx`-remsa och grafhandtag, Nu-kort, `onSchemaB` = calWidget där idag blir `onTl({bare:1})` + Att göra-lista under). Bad om dem som nya alternativ, gamla B/C kvar.
- Väggtavlan D (`wallDagar`→`wallDagarSida`): tre dagar + sidokolumn som sorteras efter läget (Henrik 13/11): Smart hem alltid men bara det aktuella (`onHusAktuell`: scener, volym vid uppspelning, aktiva apparater, några lampor), vädret med timremsa bara vid rundorna 6–9.30, 11–13.30, 16.30–20.30 (`onRunda`), Att göra som lista när man är ledig (helg, kväll; `onLedig`) annars en rad (`onGoraLiten`). Publicerad ht-v388.
- Tavla 2 (ls `ovny=g`, ruta T16, `wallGlas` + `ogVader/ogNu/ogSchema/ogHus/ogGora`, CSS `.og*` sist): Henriks val av skiss 2 (glasrutor) ur omdesignen 13/11 (skisser i /mnt/project-files/oversikt-ny/vagg-ny/). Telefonen visar C2. ACT `ogFlik` (Idag/Städ). Publicerad ht-v388; testad 4354ca8 (alla-flikar vägg+telefon gröna).
- Nästa: Henrik väljer; valt spår kan bli standard. Ingen Kod.gs-ändring.
- Test: `verktyg/emu/ny-oversikt.js` (LS ovny, GRIP=1 fäller ut handtagen, KLASSISK=1, DBG=uttryck), alla-flikar telefon+vägg gröna med och utan utvecklarläge.

## Inställningar: luft mellan rutor och nya namn (publicerad ht-v383, ångra-gren `version-fore-installningar-namn`)
- Ägare Claude, gren `claude/project-thread-yqdfhp`. CSS i `index.html` efter `.pref-body>.person-list`: två rutor i följd (även med dold förklaring emellan) får 20 px. Översikt: brytaren för rutstorlek fick egen rubrik Storlek.
- Nya namn (rubriker, rader och svepmenyernas val) bara i inställningsbladet (`renderOverlay`, `k===settings`) och toasten för `ACT.exp`; lagrade värden (`ui`, `natthimmel`, `addPlace` …) oförändrade.
- Test `verktyg/emu/installningar-luft.js` (mäter glapp och klippta val, SHOT/HJ/LONG) grön; alla-flikar telefon+vägg gröna; i telefon/vägg/mörkt och UI 2/4/Aura; installningar-delar/-tillbaka gröna.

## Natthimmel i ljust läge (publicerad ht-v377, ångra-gren `version-fore-nattpol`)
- Gren `claude/project-thread-kfdn2j`. Översiktens hjälte i telefonen på natten i ljust läge: `NATTHIM` (ls `ht.natthimmel`, Inställningar → Översikt → Natthimmel i ljust läge: Vanlig/Pöl/Nattkort/Kvällston, Pöl standard). Hjälten får klasserna `natt nh-<val>`; CSS bara i ljust läge (efter UI5-skyfx-regeln i index.html).
- Pöl (`nPol`, `nBana`): SVG med goo-filter, kometsvans längs månens bana (bred vid månen), dold form bakom trädkronan så att natten drar sig mot trädet, mask runt texten, partiklar `.npk` (bara transform/opacity). Stjärnorna maskas till pölen (`--npm`). skyFit lägger stjärnbilden intill månen nära banan i pölläget. Stjärnbildens namn döljs i pölläget.
- Test `verktyg/emu/stjarnhimmel.js` (NOW mellan 18–26 okt, WXSYM=clearsky_night, LS natthimmel, INST=1 provar valet), alla-flikar telefon+vägg gröna.

## Receptsidan i Apple-stil (publicerad ht-v376, ångra-gren `version-fore-receptsida`)
- Ägare Claude, gren `claude/project-thread-o3zdk4`. Bara UI 5.0 (`rcpTop5` före `recipeDetail`; CSS sist i index.html under `html.ny.ui5 .rcp5`/`.rcp-meny`). UI 2.0 oförändrat.
- Version 2 efter Henriks svar: bildens knappar behålls (penna/foto, bokmärke, hjärta, betygsknapp med stjärnor). ⋯ har bara Redigera recept, Byt mot annan rätt, Recept hos källan, Föreslå aldrig igen. Under titeln bara Börja laga + Till veckan.
- Version 3: Tidigast igen ligger i ⋯ (värdet syns i menyn) och ställs med −/+ i bladet (`tidigastHtml`, `.ti-step`, `ACT.tidSteg`, steg `TIDV` 1–26 v + Aldrig; baslinjen `frekvens[id].w` räknas om så att valt intervall gäller med dagens stjärnor). Senast lagad bara i Tidigast igen-bladet; priset i faktarutan som ~27 kr (minst vid saknade priser), ingen prisnot/why-text (M24) i UI 5.0. Öppen ⋯ hålls öppen vid omritning (`doRender`, `rmo`). Ingen Kod.gs-ändring.
- Test: `receptsida.js` telefon/mörkt/vägg, alla-flikar telefon+vägg gröna efter merge av main. CI: `matsedel-gester.js` faller som på main (`.dm-g`).
## Matlagningsläget: delad vy (publicerad ht-v379, ångra-gren `version-fore-matlagning`)
- Gren `claude/project-thread-46nf66`. Bara UI 5.0: `cook5()`/`ck5Mitt()` i app.js före `tidsplan`, CSS `.ck5*` sist i index.html. Inspiration Deglaze/Mela (liggande: ingredienser vänster, steg höger).
- Ingredienser till vänster (bock `ACT.cookBock`, stegets i fetstil), stegen som lista till höger (tryck = hoppa), segment Steg/Tidsplan (`ACT.cookVy`) ger tidsplanen i full bredd; dess runda stegknappar är timrarna (Henriks krav). Stående telefon: stegen överst.
- Timern syns först när högst 5 min är kvar (Henrik): liten grå kapsel i rubriken (`ck5Syns`, `tick` ritar om vid gränsen via `A.ck5Vis`), vinröd sista minuten, fylld när den ringer.
- Test `matlagning.js` (SHOT, VP=844x390), timerring, alla-flikar telefon+vägg.

## Översikt: bocken, Schema, Middag ikväll, Rummen (publicerad ht-v374, ångra-gren `version-fore-oversikt-atgarder`)
- Gren `claude/project-thread-2tlos6` (PR #103). Bocken i Att göra-rutan (`.ur`) ritas och raden glider ihop (`checkAnim`/`A.before` tar `.cell,.ur`; FLIP överlever dubbel omritning via `A.flipT`). Schema döljer passerade händelser idag. Middag ikväll (UI 5.0, `wMeals`, `.wm5`): rad per rätt med bild och diskret grå ▶ (Henriks val). "Hemmet"-rutan med rummen heter Rummen. Väggen: ensam halv ruta (`.wpair.solo`) tar bredden.
- Kvar från genomgången: timremsan "Nu", gemensamma rörelsekurvor, delade element (View Transitions). Imorgon i Att göra behålls (Henriks val ht-v359).
- Test: `oversikt-bocka.js`, alla-flikar telefon+vägg gröna. CI: `matsedel-gester.js` faller på main också (letar `.dm-g` i rättens blad efter C3).
## Scenens tidslinje: steg med fördröjning (publicerad ht-v375, ångra-gren `version-fore-scen-tidslinje`)
- Gren `claude/project-thread-zk9a41`. Egen scen kan ha steg `s.st=[{m,l}]` utöver `s.l` (Direkt). Bladet: `habTidslinje` (Lägg till steg, −/+ minuter ur `HAB_MIN`, tryck på lampans namn = meny Flytta till). Körning `habSenare`: tjänsten tar `{nyckel:'scen',senare:[{om,steg}]}` (`ha_senare` i ljussensor.py, Timer per steg; ny scen/Ångra avbryter). Äldre tjänst svarar 403 → enheten kör stegen själv medan appen är öppen.
- Väggdatorns tjänst måste uppdateras ("Kör") för att stegen ska bli av när telefonen låses. Test `scen-tidslinje.js` telefon/vägg, alla-flikar telefon+vägg gröna.

## Hemmet fyller bredden (publicerad ht-v372, ångra-gren `version-fore-hemmet-bredd`)
- Gren `claude/project-thread-zk9a41`. Statusbrickorna (`.ha-chips-v`) delar raden lika, 1–3 scener fördelas jämnt (`hus-sc-N`), apparatens varning sitter på ikonen så namnet inte klipps. Test `hemmet-bredd.js` telefon/vägg/mörkt, hemmet-scener gröna.

## Scenbladet: ljusstyrka per lampa + mindre scener på väggen (publicerad ht-v370, ångra-gren `version-fore-scen-ljusstyrka`)
- Ägare Claude, gren `claude/project-thread-zk9a41`. `habScSheet` har "Läge i scenen": −/+ i steg om 10 % (`ACT.habScB`) och brytare På/Av (`ACT.habScPa`) per vald lampa. Väggen: mindre scenbrickor (ikon 24, höjd 58 i stället för 75, CSS `body.wall :is(.hab .hab-sc,.hus-sc)`). Test `scen-ljusstyrka.js` telefon/vägg/mörkt, alla-flikar telefon+vägg, smart-hem-ruta, hemmet-scener gröna.

## Hemmet: egna scener, Ordna, Ångra, apparater i halv bredd, mest ändrade först (publicerad ht-v368, ångra-gren `version-fore-hemmet-scener`)
- Ägare Claude, gren `claude/project-thread-zk9a41`. Plus i Hemmet/Smart hem är en meny (`husPlus`): Ny scen (`ACT.habScNy`, samma scenblad som rutan) eller Lägg till enhet. Egna scener = `habScAlla` (onskelista `{hab:1,sc}`; de fyra första är rutans platser, fler läggs efter). Hemmet visar scenerna fyra i rad (`husScener`, CSS `.hus-sc`).
- Mest ändrade först: `haAnv` räknar egna ändringar per enhet (haTog/haLampSkicka, max en per minut och lampa, halveras på 30 dagar) i `ht.haAnv` per enhet (telefon och vägg lär sig var för sig); rum och lampor sorteras efter det. Apparater: `.ha-g-v .ha-ap{grid-column:auto}`, förloppet som ring runt ikonen i Hemmet (förslag B, stapeln kapades); mörkt läge visade inte apparatens namn (rättat).
- Ångra: `haAngraSpara` sparar alla lampors läge innan en scen körs (`ACT.habScen`/`husScen`), knappen blir Ångra i 15 min (`haAngraPa`, `ACT.haAngra`, per enhet). Ordna scener (`habOrdSheet`, plus-menyn och rutans meny): alla scener, dra i ≡, de fyra första i Översikt; HA-scener och Släck allt sparas då in i `sc`.
- Test: ny `hemmet-scener.js` telefon/vägg/mörkt, hemmet, smart-hem-ruta, alla-flikar telefon+vägg gröna. Bilder /mnt/project-files/smart-hem/hemmet-scener/.

## Expertgranskning (docs/granskning-2026-11): publicerat C3 ht-v363, E+L ht-v367, B Idag-ruta ht-v380, väggen ht-v381
- B (ht-v380, ångra-gren `version-fore-idag-ruta`): i UI 5.0 visar Schema-rutan (Ö2/T3, `idagRows`) dagens händelser, raden Att göra · Alla N som rubrik (Henrik), uppgifterna att bocka och Imorgon. Egna Att göra-rutan (Ö3/T8) visas bara för ekonomiraden. Väggen: Städ idag krymper som sista ruta. Test `oversikt-idag.js`, `att-gora-idag.js`.
- Väggen (ht-v381, ångra-gren `version-fore-vagg-plats`): Henrik valde B. Engångsflytt `wallFlytt` (ls `wallFlytt`) flyttar Födelsedagar under Schema och Smart hem efter Städ, gömmer Middag och Inköp (`WALL_GOM`). `fitBoard5`: Schema behåller minst tre rader, "Visa N till ›" är en knapp, en ruta som ändå inte får plats kortas med Visa mer (`.fit-klipp`). Test `vagg-plats.js` (KRAV=1).
- E: röda dagar (lör/sön + `helgdag(k)`) i accent, ingen Lägg till-länk. L: `version.js` sätter app.js?v= = ht-v. Datumcirklar med proportionella siffror.
- Kvar: C1/C2/C4, D, H, I, J, K, L (OVERLAMNING-längd, AGENTS-storlekar), M. Alla-flikar telefon+vägg gröna.

## Städ: egna kort och Ring som standard (publicerad ht-v364, ångra-gren `version-fore-stad-ring`)
- Ägare Claude, gren `claude/project-thread-ys6yn3`. `stadRob()` stängde inte sin `<div class="stad-rob-g">`, så hela Städ hamnade i ett kort. Rättat; `stad-dammsugare.js` larmar om städinnehåll hamnar i brickan.
- Henrik godkände Ring-vyn men inte Lista: `stadVy()` ger nu `ring` som standard, `lista`/`rutnat` sparas uttryckligen (`ht.stadVy`). Test stad-vyer, stad-dammsugare, alla-flikar telefon+vägg gröna.

## Dockans bild framifrån (publicerad ht-v382, ångra-gren `version-fore-dockbild`)
- `haDockSvg` ritad framifrån som den äldsta bilden (ht-v361, Henrik gillar den och vill se den i varje jämförelse): färgade tankhandtag (`.dkh.rv` blått/`.sv` grått), dockningsfack `.dk-sl`, rund robot i samma proportion mot dockan som äldsta (170×38 mot dockans 152), statuslist `.dkl-f` = batteri (grön, blå `bus` vid tvätt/tork/tömning, orange lågt), blixt vid laddning, streckad kontur `.dkr-borta` när roboten är ute. 3D-perspektivroboten förkastad (för tunn/tjock). Test robot-dockkort/apparater/robot-status/robot-rum-docka/stad-dammsugare, alla-flikar telefon+vägg gröna.

## Dammsugarbrickan i Städ: symboler och laddning (publicerad ht-v371, ångra-gren `version-fore-dammsug-laddning`)
- `stadRob`/`stadRobIll`: en rad med ringprickar "Batteri n %"/"Vatten n %" (prick = ringens färg), "Laddar" döljs vid charging/docked/charging_complete; tom/låg tank = orange kapsel "Tanken tom"/"Lite vatten" (egen orange `--sr-or/--sr-ort`, ej röd). Vid laddning (`haLaddar`): grön blixt i textraden som andas (`.sr-bz`) och partiklar som dras in mot batteriringen (`.sr-pk`, 9 st, bara transform/opacity, fas via negativ delay). Ringarna fylls vid första visning (`.sr-ill.in`). Allt av med Rörelse av/reducerad rörelse.
- Henrik valde "reserv" (större, lugnare partiklar); snabbare variant finns i commit på grenen före ht-v371. Test stad-dammsugare/robot-status/apparater, alla-flikar telefon+vägg+mörkt gröna.

## Dammsugarsidans Starta/Hem (publicerad ht-v365, ångra-gren `version-fore-starta-glas`)
- `.rob-vy .ha-bar` (UI5, CSS sist i index.html): glas i `::before` (mask + blur, knapparna påverkas inte) ända ner till skärmkanten; vid krympt pillermeny (`html.nav-piller:has(#nav.mini)`) glider raden ner med bara `transform` (0 layout i animationen, mätt). Test apparater/robot-status/robot-rum-docka, alla-flikar telefon+vägg gröna.

## Dammsugaren: rumsintervall och dockans kort (publicerad ht-v361, ångra-gren `version-fore-dammsug-docka`)
- Ägare Claude, gren `claude/project-thread-ys6yn3`. Håll in ett rum (Rummen på dammsugarsidan, alla rum visas nu, eller rumsbrickan i Städ S12) → blad `robRum` (ACT `robRum`/`robRumValj`): −/+ dammsuga/moppa var n dagar (`haRumIv`), Stort rum, Städa rummet.
- HA-genomgång 2026-11-12 (läst på Surfacen): dockan ger bara binära tankgivare (rent/smutsigt vatten), dockningsfel, tömningsläge, mopptorkning + tid kvar, silens tid kvar; ingen nivå för dammpåse eller robotens dammbehållare → Empty bin borttaget, procent för rent vatten är tjänstens uppskattning. Mopptorkningens tid kvar visas inte än (kräver tjänständring).
- Dockan har eget kort på dammsugarsidan (`haDockHd` bild med tankar + roboten när den är hemma, status från `a.st`, rent vatten/smutsvatten, Empty bin/Wash mop/Auto-empty). Flyttat från Inställningar; `haTank` används inte längre där.
- Rummen: rader med kapslar (Henrik valde A + gamla kapslarna), kapseln visar nästa gång (Idag/I morgon/n d). Tjänsten (ljussensor.py) ger `dockTork`, `dockTorkH` och `dockSil`; installerad på väggdatorn efter "Kör".
- Test: `robot-rum-docka.js`, `robot-status.js`, `apparater.js`, `stad-dammsugare.js` (demo) och alla-flikar telefon+vägg gröna. Bilder /mnt/project-files/apparater/rum-och-docka/.

## Att göra-rutan: idag + imorgon (publicerad, ångra-gren `version-fore-att-gora-idag`)
- Ö3/T8 och widgetläget: bara dagens och sena uppgifter (bockbara, kompakta rader) och Imorgon som en grå rad. Odaterade/senare bara under Alla N. Henrik: Översikt ska vara kompakt, inget vitt tomrum på väggen (T8 krymper till innehållet). Kod `upgDag`/`upgDagHtml`, CSS `.upg-*`.
- Test `att-gora-idag.js` telefon/vägg, alla-flikar telefon+vägg gröna.
## Röktestet: 4 jobb, bara Apple + Skog (2026-11-29, bara testfiler)
- Henrik fick mängder av mejl: alla 16 jobb föll på varje PR-push. Orsak: UI 2/3/4-jobben testade borttagna designval (`uiVersion` 2, jamfor-ui2) och tre tester var inaktuella (ui5.js valde Klassisk, matsedel-gester letade `.dm-g`/`.dm-t` som UI 5.0 inte har, vader-bildstilar mätte mitt i sidbytets glidning).
- Nu: `bash verktyg/emu/ci.sh` (SCREEN/THEME/REDUCED) är hela röktestet, CI kör samma skript i telefon/vägg × ljust/mörkt (alla-flikar i Apple och Skog). Körs bara när app-/testfiler ändras. Håll det grönt: ett test som blir inaktuellt rättas i samma PR, inte "faller som på main".

## Smart hem: scen ritar om rutan en gång (publicerad ht-v358, ångra-gren `version-fore-scen-omritning`)
- Orsak: väggdatorns tjänst läser HA varje sekund och lamporna i en scen rapporterar en i taget, så rutan ritades om per lampa (1 → 2 → 3 → 4 tända). Nu samlar `haRitaSnart` svaren (ritar efter 1,3 s tystnad, senast 3,5 s). Egna scener och Släck allt visas direkt och hålls via `HA.mal` (`haMalSatt`, släpps när lampan rapporterat). `haSend` ritar bara när sista anropet är klart. Ingen ändring i tjänsten eller Kod.gs.
- Gren `claude/project-thread-vbhjv9`. Test: ny `smart-hem-scen-omritning.js` (faller på main), smart-hem-tonsteg/-fel/-ruta/-ton/-rorelse, alla-flikar telefon+vägg gröna; smart-hem-volym faller likadant på main.

## Dammsugarens statusbricka i Städ (publicerad ht-v356, ångra-gren `version-fore-dammsug-stad`)
- `stadRob()` (ruta S12): samlad statusbricka (Henrik ville kombinera A+B): illustration med ringar batteri (yttre, grön) och rent vatten (inre, `a.tank`), "Rum att städa" ("Dags nu"/"Om n dagar", ikon till höger i brickan; väggen: status vänster halva, 4 rum höger) = rum med `haRumSt` dags/snart som brickor med åtgärd: "Dammsug" eller "Dammsug + mopp" (mopp innebär alltid dammsugning direkt före, Henriks regel). Tryck → `V.robot` med Tillbaka "Att göra" (`S.robFran`).
- Test `stad-dammsugare.js` (haDemo) telefon/vägg/mörkt, alla-flikar telefon+vägg gröna. Bilder /mnt/project-files/apparater/stad-genvag/samlad/.
## Inställningar: rund tillbakaknapp i bladets rubrik (publicerad ht-v355)

- Henrik valde A: på en undersida byts Avbryt mot en rund ‹-knapp (`.pref-bk`, `ACT.prefBack`) och delens namn står i bladets rubrik (20 pt fet, `prefHead`). Den gamla länken "‹ Inställningar" och stora rubriken borta. Bara UI 5.0. Gren `claude/project-thread-x44h4s`, ångra-gren `version-fore-tillbakaknapp`.
- Testskript som stängde bladet från en öppen undersida anropar nu `ACT.prefBack()` först. Test: ny `installningar-tillbaka.js` (telefon/vägg), installningar-delar, alla-flikar gröna; animationer, inkop-kollaps, ui-versioner, stad-vyer, ui5 faller likadant på main.

## Matbilder i Ny veckosedel (publicerad ht-v353, Vardagar/Helg ht-v357)

- Ny veckosedel (`portViewU5`) visar rätterna som bildkort, två i bredd (fyra på väggen), eller som lista med stora bilder. Enhetsval Inställningar → Mat → Ny veckosedel (`MATBILD`, `ht.mbild`=c för lista, förval rutnät). ⇄ visar Andra förslag som bildkarusell. CSS `.g5-k*`/`.g5-big`. Middagarna delade i Vardagar (mån–tor) och Helg (fre–sön); ensamt kort i full bredd på telefon (`:nth-child(odd of .g5-k)`). Ångra-grenar `version-fore-matbilder`, `version-fore-vardag-helg`.
- Foton: `img` i inspiration.json (100/101, länkade från receptsidorna; ICA hämtat med WebFetch eftersom ICA spärrar GitHub). `inspoImg` matchar id eller namn. Nya recept: `node verktyg/matbilder-hamta.js [--kolla]` där nätet når sajterna (inte molnet).
- Test: `verktyg/emu/matbilder.js` (LS mbild=c för lista; BILDER=1 släpper igenom riktiga foton, fungerar bara där nätet når dem), generera-vecka, installningar-delar, alla-flikar telefon+vägg.

## Hemmet = Smart hem + kort (publicerad ht-v360, Smart hem överst ht-v362)

- Fliken Hemmet (sedan ht-v352) visar hela Smart hem överst (`husAlla(D)`, utbrutet ur `V.hus`; H3), sedan "Hushållet" med två lika stora halvkort (H1): Födelsedagar (`hemFod`: små datumbrickor, 3 veckor, 2 om fler än `hemFodMax()` = 3 telefon/6 i två spalter från 700 px) och Ekonomi (`hemEko`: stapel + andel med en decimal, inga belopp, syns även på väggen; saknade överföringar). Inställningar H2. nav('hus') går till Hemmet; rum öppnas i Hemmet (`S.haRum`).
- Ångra-grenar `version-fore-hemmet-smart`, `version-fore-hemmet-smart-overst`. Version med belopp och större kort: gren `hemmet-backup-halva`. Väggdatorn uppdateras först när Henrik skriver "Kör".
- Test: `verktyg/emu/hemmet.js` (FODMANGA=1, vägg, mörkt), alla-flikar telefon+vägg gröna efter merge med main.
## Smarta förslag borttagna från Översikt (publicerad ht-v351)

- Henrik tyckte förslagen (Ö14) var irriterande. Hela funktionen borttagen: `forslag`/`forslagHtml`/`fsDone`, ACT `fsKlart/fsSen/fsGo`, CSS `.fsl/.fs-*`; Ö14 till borttagna. Väderlarmet (Ö13) och Vädra/Ute finns kvar. Ångra-gren `version-fore-smarta-forslag`.
- Test: mer-vader.js (WXPLUS=1, kontrollerar att inga förslag finns), alla-flikar telefon+vägg gröna.

## Volymreglage i Smart hem-rutan (publicerad ht-v345)

- Mål: rutan är adaptiv. När högtalare spelar (eller är pausade) ersätter ett gemensamt volymreglage fyra favoritplatser; annars vanlig layout. Gren `claude/project-thread-xrxlqt` (PR #98), ångra-gren `version-fore-smart-hem-volym`. Kortet: tunt reglage med −/+, paus/spela till höger, volym i statusraden.
- Kod: `habSpelar`, `habMedKort`, `habFvKort` (apparater som kör > tända lampor > resten, ordningen behålls), `ACT.habVol/habMedTog/habMedOpen`; reglaget delar draghanteraren med Musik-bladet (`data-hamvol="ruta"`). CSS `.hab-med`. Ingen ändring i tjänsten eller Kod.gs (`gor:'vol'` fanns).
- Test: `verktyg/emu/smart-hem-volym.js` (telefon/vägg/mörkt), smart-hem-ruta (uppdaterad), hogtalare, alla-flikar telefon+vägg gröna.

## Smart hem: felprick i stället för streck (publicerad ht-v344)

- Henrik såg ett ljusrött streck efter "N tända". Orsak: `.ha-live` (felmarkering när väggdatorns tjänst inte svarar) var inline utan `display:inline-block`, så den blev 0×radhöjd med bara skuggan. Nu en prick; ett enstaka avbrott i `haLoop` (iPhone i bakgrunden) ger nytt försök efter 2 s i stället för fel (`HA.nf`). Ångra-gren `version-fore-smart-hem-streck`.
- Test: `verktyg/emu/smart-hem-fel.js` (LS haUrl=http://ha.test, faller på main), smart-hem-ruta, alla-flikar telefon+vägg gröna.

## Favorittoner: −/+ hoppar inte tillbaka, kall → varm, byt namn i ⋯ (publicerad ht-v347, ångra-gren `version-fore-favoritton-steg`)

- Orsak −/+: anrop gick parallellt (kunde komma fram i fel ordning) och väggdatorns äldre läge skrev över det valda innan lampan rapporterat. Nu `haKo` (ett anrop i taget per lampa, däremellan bara det senaste) och `HA.mal`/`haMalLagg` (valt läge visas i `HA_MAL` 8 s). Gäller även ljusstyrkereglaget.
- `haFavs()` sorterar kall→varm; Ändra-bladet (⋯) har Favorittoner, tryck öppnar `haFav` (namn bara i telefonen). Gren `claude/project-thread-9qfmlm`, ingen Kod.gs/tjänst.
- Test: ny `smart-hem-tonsteg.js` (telefon, falsk tjänst; faller på main), smart-hem-ton telefon+vägg, ljusvanor, smart-hem-ruta, -rorelse gröna. `smart-hem.js` faller redan på main (light.hall).

## En högtalare åt gången, mediarad utan text (publicerad ht-v354)

- Henrik valde 2026-11-11: högtalarbrickor (Stor/Liten/Alla, en åt gången, `hamHogVal`, `hamEnHog`) och mediarad B1 = Kontrollcenter-stapel utan text, Spotify med ⏮ ⏯ ⏭ ovanpå och större play (`habMedKort`, `habPlatser`). Ångra-gren `version-fore-hogtalarval`. Ingen ändring i mellanledet. Kvar: Henrik provar på väggen.
- Test: hogtalare.js telefon/vägg och alla-flikar gröna; smart-hem.js faller som förut (även på main).

## Högtalare-knappen och mediakontroller (publicerad ht-v349)

- Skript med kanalfält visas som knappen Högtalare (högtalarikon); när något spelar/är pausat blir samma knapp Stäng av (stoppar alla). Gäller scenplatser i rutan (`habScT`) och Smart hem (`haScT`). Gren `claude/project-thread-h4no38`.
- Spotify startas från mobilen (Henriks eller Cornelias konto) och castas till Stor/Liten/Alla högtalare; tavlan visar låt/artist och styr ⏮ ⏯ ⏭ och volym via Cast-högtalaren. Olika spelningar = egna låga rader i rutan (2 platser var, dra i sidled = volym via lamporna dragkod; `habSessioner`, `habKortP`). Spotify som källa i Lägg till borttagen. Spotcast borttagen ur HA igen (var aldrig aktiv). Henriks skript heter `script.ensam_hemma_2`. smart-hem.js faller även på main (favoriterna trängs undan av volymkortet).
- Ångra-gren `version-fore-mediakontroller`. Väggdatorn kör ljussensor.py från b300555 (installerad 2026-11-11 19:54; äldre kopior i ~/.local/bin, `.fore-v349` är redan ny). Kvar: Henrik provar casta från mobilen och styra från tavlan. Test: hogtalare.js, hogtalare-ruta.js (telefon/vägg), falsk-ha.

## Högtalare och radio, Ensam hemma (publicerad ht-v342)

- Mål: styra Google-högtalarna (Stor, Liten) från Smart hem: välja mediatyp, kanal/Spotify-lista, volym, högtalare; HA-skriptet Ensam hemma (volym 35 %, radio) startas med valen. Gren `claude/project-thread-h4no38`.
- App: brickor under Högtalare i V.hus, bladet `haMedia` (`haMedSheet`, egna kanaler `hamNySheet`), data i onskelista `{ham:1,egna,k,vol,hog,sk}`. Skript vars fält finns i HA (`falt` från /api/services) öppnar bladet i stället för att köras direkt.
- Tjänsten: `media` och `kanaler` i GET /ha; POST `{media,gor,kanal,vol}` och `{scen,var}`. Kanal = inbyggt id eller egen `{n,rb|url|sp}`; SR/radio-browser slås upp på väggdatorn. Spotify via Spotcast (HACS) om den finns.
- Ångra-gren `version-fore-hogtalare`. Väntar på Henrik: klistra in `kiosk/ha/ensam-hemma.yaml` och `kom-hem.yaml` i HA, Spotcast för Spotify. Väggdatorns tjänst installerad 2026-11-11 (6c9c559, backup `~/.local/bin/ljussensor.py.fore-v342`); högtalare i HA: media_player.stor, .liten, .alla_hogtalare (+ Chromecast/TV, otillgängliga). SR- och Mix Megapol-adresserna i skriptet verifierade på väggdatorn. Standardadressen för Mix Megapol i skriptet är overifierad (används bara utanför appen).
- Test: `verktyg/emu/hogtalare.js` (telefon/vägg/mörkt), alla-flikar telefon+vägg, smart-hem, smart-hem-ruta gröna; tjänsten mot `falsk-ha.py` (media, skriptvariabler, Spotify utan Spotcast).

## Inställningar per huvudflik (publicerad ht-v341)

- Ordning: Personer · Mat, Ekonomi, Översikt, Kalender, Att göra · Utseende, Enheten, Utvecklarläge (Avancerat bytte namn). Grupper med `'|'` i `settingsGroups` → `.pref-gap`. Rutnummer I7–I10 nya, I3 borttagen.
- Ångra-gren `version-fore-installningar-delar`. Test: `verktyg/emu/installningar-delar.js`, installningar.js (LS ui=2), alla-flikar telefon+vägg gröna. stad-vyer/animationer/smart-hem-test föll redan på main.

## Smart hem-rutan: scener och favoriter (publicerad ht-v339)

- Publicerad 2026-11-11 som ht-v339 (ångra-gren `version-fore-smart-hem-ruta`), sedan ht-v340: 8 favoritplatser, låga brickor med läget bredvid namnet på väggen (Henrik valde B; ångra-gren `version-fore-smart-hem-8`). ht-v344: scenbladet har färgval (`HAB_FARGER`, scenens `f`) i stället för namnförslag (ångra-gren `version-fore-scenfarg`). Fyra scenplatser (egen/HA/Släck allt, färg per symbol `HAB_FARG`); data i onskelista `{hab:1,sc,fv}`. Kod `hab*` i app.js, CSS `.hab-*`.
- Ny skill `.claude/skills/hushallstavlan-apple-design/` med fasta mått och granskningslista; använd den för all design.
- Test: alla-flikar telefon/vägg (med och utan haDemo), smart-hem-ruta.js gröna. CI-röktestet faller bara i oversikt-manad.js (finns på main sedan tidigare).

## Släktträd v3 (ht-v335, utvecklarläge)

- Ett visuellt, sammanhängande släktträd med panorerbar SVG-canvas, pinch-zoom, centrering och gemensamma familjekopplingar i stället för listbaserad generationsmeny. Personkort och detaljpanel med UI 5.0-anpassning.
- Relationslagringen (Födelsedagar/onskelista) är oförändrad. Endast DEV; användaren vill granska i telefon innan ytterligare designarbete.
- Tester: `verktyg/emu/familj-dev.js` och `verktyg/emu/familj-stor.js` i GitHub CI. Ångra-gren `version-fore-slakttrad-v3`.


## Förbättrat släktträd för telefon (ht-v331, utvecklarläge)

- Hybrid är numera fokusbaserad: bara föräldrar, partner och tre barn i kartan; syskon och fler barn i kompakta knappar. Hela trädet visar en förenklad generationsöversikt utan spaghettilinjer. Zoom, drag/lås per person och relationsredigering bevaras; nya låspositioner har separat `ht.slaktHybridPins2` eftersom koordinatsystemet ändrats.
- Traditionellt: i Hela trädet finns svepbara generationskolumner med max fem personer per kolumn innan Visa fler. I fokus visas föräldrar, person, partner, syskon och barn i kompakta sektioner. Inget stort SVG-nät på mobil.
- Tester: `verktyg/emu/familj-dev.js`, CI via PR. Ångra-gren `version-fore-familj-lattlast`. Inga Apps Script-ändringar. Enbart utvecklarläge.

## Expertgranskning + färgroller (Claude, ht-v332)

- `docs/granskning-2026-11/README.md` + skisser: arbetspaket A–M. Henrik valde meny A (Översikt först + flik Hemmet), ännu inte byggd. Övriga frågor i avsnitt 8 öppna.
- Paket G publicerat ht-v332 (ångra-gren `version-fore-fargroller`): UI 5.0-tokens `--obs/--obs-bg/--obs-ring` (bärnsten) för obs-text (priser, stående överföring, Maten räcker inte), framsteg `.bt-m.bad`/`.wm-port.bad` neutrala, Städs `.dr-slide .pill` gråa. Bara CSS i index.html sist i UI 5.0-blocket.
- Paket B (del 1) publicerat ht-v333 (ångra-gren `version-fore-oversikt-brus`): i UI 5.0 blir flera saknade stående överföringar en rad till Ekonomi (`ovEn`), Hemmet visar bara rum under 0,85 (resten som "N fint"), tomma Att göra/Hemmet/Imorgon göms utom i Ändra ordning. Kvar i B: slå ihop Schema + Att göra till "Idag", samma logik på väggen. Nästa paket: C (recept/rättens blad).
- Gröna lokalt: alla-flikar telefon+vägg, ui5, ui5-navigering. CI-fel i `oversikt-manad.js`, `vader-dag.js`, `animationer.js` finns redan på main.

## Familj Hybrid + syskon (ht-v330, utvecklarläge)

- Ny inställning direkt i Släktträd: Traditionellt / Hybrid (per enhet `ht.slaktLayout`). Hybrid bygger på samma födelsedagspersoner, panorerbar/zoomningsbar dynamisk karta och flyttbara noder; dragning låser automatiskt position per enhet (`ht.slaktHybridPins`).
- Relationsbladet låter dig välja båda föräldrarna i samma flervalslista (max två). Nya fristående syskonrelationer `sr.siblings` sparas i befintlig `onskelista` utan att kräva kända föräldrar. Namnbyte och borttagning följer med. Partner-/barnrelationer och traditionell vy finns kvar.
- Test `verktyg/emu/familj-dev.js`, CI `.github/workflows/emu.yml` via PR. Rollback `version-fore-familj-hybrid`. Ingen Apps Script-ändring.

## Pågår: Riktiga släktrelationer i utvecklarläge (ht-v326)

- Gren `feature/slakttrad-riktiga-relationer-dev`. Utvecklarförhandsvisningen använder nu `bdays()` och listan Personer och relationer i stället för demodata. Vid tryck på en person öppnas ett blad där partner, 1–2 föräldrar och valfria barn kan tilldelas.
- Relationer sparas som `sr:{par:{barn:[föräldrar]},partners:[[person,person]]}` i befintliga födelsedagsobjektet i `onskelista`; Apps Script behöver ingen ändring. Cykler och fler än två föräldrar blockeras; födelsedagsändringar uppdaterar nycklar, borttagning rensar relationer.
- Hela trädet visar endast personer med sparade relationer; övriga finns under Ännu inte placerade. UI använder befintliga `head`, `sh`, `group`, `cell`, `segc`, `sheetHtml` med enhetlig 20px-inset.
- `verktyg/emu/familj-dev.js` testar relationer, sparning, cykelskydd, zoom, fokusering, utvecklarläge och oförändrade födelsedagar. Endast DEV tills användaren godkänner designen.
- Rollback: `version-fore-slakttrad-riktiga-data`. Separat gammal PR #84 används inte vid publicering.

## Förfining Familj/släktträd (ht-v324, endast utvecklarläge)

- Förfinade sammanhängande partner- och syskonlinjer, mer konsekventa generationsrader, zoom 75/100/125 % i Hela trädet samt tryck på person → I fokus.
- Startfokus Maja så flera generationer syns direkt. Familj-menyn har nu rättvisande, ännu ej aktiverat Personer-val i stället för dubbla födelsedagslänkar.
- Fortsatt enbart utvecklarläge med fiktiva testpersoner; ingen skrivning till kalkylarket. Födelsedagarnas svepmeny bibehållen.
- Förhandsvisningens tester finns i `verktyg/emu/familj-dev.js`; återställning `version-fore-slakttrad-forfining`.

## Pågående förhandsvisning: Familj (ht-v323, utvecklarläge)

- Endast utvecklarläge på UI 5.0: Inställningar → Avancerat → Utvecklarläge → Förhandsvisning → Testa Familj och släktträd.
- Familj visar I fokus och Hela trädet med tio påhittade personer. Ingen data skrivs till kalkylarket; den verkliga relationsredigeringen i PR #84 är fortfarande opublicerad.
- Födelsedagarnas ordinarie årshjul, månader, tidslinje och svep är kvar. Släktträdets två lägen väljs med tryck, utan extra swipe-meny.
- Test: `verktyg/emu/familj-dev.js` (UI5 telefon), inklusive kontroll att `onskelista` är oförändrad. Ångra-gren: `version-fore-familj-utvecklarlage`.
- Följ upp med användarens designfeedback innan riktig funktion öppnas för alla.

## Börja här

- Aktuell release: **ht-v302**: väggtavlans rutnät (bara UI 5.0): rutorna är så höga som innehållet, sista rutan i varje spalt fyller till botten; räcker inte spalten döljer `fitBoard5` hela rader (passerade händelser först, sedan högsta rutan, middagen sist) med "+N till" (MutationObserver på spalterna + omtag efter 0,7 s). Innehållet centreras i höga rutor, Inköps siffra växer (`--z`). Gruset i Geometrisk klipps inte längre nertill. Ångra-gren `version-fore-rutnat`. Gröna: alla-flikar telefon+vägg (även UI2, haDemo), flytta-rutor. Följ upp: ser det bra ut på riktiga väggen med riktiga data?
- Förra: **ht-v290**: vädrets moln på fler höjder (`skyFx` band hi 0–30/mid 10–50/lo 26–58 %, blandad ordning; mulet/nederbörd tätare 1–22/9–38/22–46), torra moln ljusare på dagen (`skyTon` cloudy `#DCE3ED`, `ljus` i `iconCloud`/`geoCloudSvg`), natt och regn som förut; väggens `.skyfx` top −100px/260px. Ångra-gren `version-fore-molnhojd`. Gröna: alla-flikar telefon+vägg, `moln-hojd.js`.
- Förra: **ht-v288**: Ny veckosedel i Apple-stil (`portViewU5`, bara UI 5.0; UI 2.0 har kvar `portView`): stor rubrik, sammanfattning (kassa/budget, dagcirklar, svinn, Budget-rad), Generera igen-kapsel, inset-listor Lunchlådor/Middagar med en rad per rätt (⇄ fäller ut portioner, andra förslag, Ta bort), Att köpa utfällbar, Spara veckosedeln. CSS `.g5-*` sist i index.html. Ångra-gren `version-fore-veckosedel-apple`. Gröna: generera-vecka (UI5+UI2), alla-flikar telefon+vägg.
- Förra: **ht-v287**: Generera veckosedel (förr Föreslå en ny vecka, ingen ikon) öppnar Planera med portioner för veckan som visas (`planState` port = `weekTarget().vs`), ifylld av `portAuto` (bästa poäng plats för plats inom budget, ordning `PORT_ORD`; låsta rätter/mackor kvar), Generera igen = nya frön. Experimentet från ht-v283 (`expVecka`, `wk*`) är borttaget. Borta-kvällar blir macka vid portSend (gammalt). Ångra-gren `version-fore-generera-veckosedel`. Gröna: generera-vecka (även NOW mitt i veckan, mörkt), macka-portioner, alla-flikar telefon+vägg. Följ upp: blir veckan bra i verkligheten?
- Förra: **ht-v286**: telefonens Födelsedagar-ruta i Översikt är som väggskärmens (`wallBd()`: litet årshjul + månadens namn; `bdWidget` borttagen). Ångra-gren `version-fore-fod-oversikt`, PR #78. Gröna: alla-flikar telefon+vägg, fodelsedagar.js.
- Förra: **ht-v285**: cirkeln uppe till vänster i rättens blad (Mat → Vecka) visar låset och låser/låser upp (`.dm-lk`, `dishGo` swLock). Ångra-gren `version-fore-las-cirkel`. Gröna: las-cirkel, ta-bort-hall-in, matsedel-gester, alla-flikar telefon+vägg.
- Förra: **ht-v280**: macka på veckosedeln visar sina portioner och kan låsas som en rätt (låsnyckel `macka:<datum>`, `lasId` i app.js; Föreslå en ny vecka behåller låst mackkväll). Ångra-gren `version-fore-macka-las`. Gröna: macka-portioner, matsedel-gester, ta-bort-hall-in, alla-flikar telefon+vägg. CI-felet i `oversikt-manad.js` finns redan på main.
- Förra: **ht-v279**: samma hörnrundning överallt (bara CSS). Inköp, månadsväljaren i Ekonomi, veckans knapp, rätternas rutor, bladen, widgets och receptkort följer Kantiga/Runda/Raka (UI 2/4) och `--r5` (UI 5). Ångra-gren `version-fore-hornrundning`, PR #75. Hitta fler avvikare: `verktyg/emu/radie-koll.js`. Gröna: alla-flikar telefon (UI5, UI2 Runda) + vägg; CI faller bara på gamla `oversikt-manad.js` (handtagets min-height, fel även på main).
- Förra: **ht-v278**: Ta bort i rättens blad (Mat → Vecka) kräver alltid håll in (`dishDelHold`, även efterrätt), tom platshållare i bladhuvuden dold i UI5 (`span.tb`). Ångra-gren `version-fore-ta-bort-hall-in`. Gröna: ta-bort-hall-in, matsedel-gester, alla-flikar telefon+vägg.
- Förra: **ht-v276**: flikradens lins i UI 5.0 lyfts bara vid tryck och glider till ny flik som förberäknad fjäder (R .65, ≈0,4 s, Web Animation; `glid`/`fang` i `navLins`). Ångra-gren `version-fore-lins-tryck`. Gröna: flikrad-lins, alla-flikar telefon+vägg. Följ upp: lagom takt i iPhone?
- ht-v277: hundbilden och sol/månbanan står mitt i kortet i telefonens Översikt oavsett bredd (`--gx` i `placeSky`, Geometrisk). Ångra-gren `version-fore-hundbild-mitten`. Henriks iPhone är 402 px: mät på den bredden.
- Förra: **ht-v273**: Schema i Översikt, dra ned i veckoraden fungerar i iPhone (`.ovcal:not(.expanded) .ovcal-week .wk-sw{touch-action:pan-x}`, drag uppåt scrollar sidan via scrollBy). Ångra-gren `version-fore-schema-iphone`. Gröna: alla-flikar telefon+vägg, kalender-dra-ned (UI5+UI2). Följ upp med Henrik i iPhone.
- Förra: **ht-v272**: flikraden i UI 5.0 har en lins som drivs av fjädrar (`navLins` före drag-IIFE:n i app.js, CSS `.nav.fj`/`.lyft`, `--lins`): tryck lyfter, följer fingret, sträcks efter farten, knack (`u5Tick`) vid flikbyte, fjädrar in vid släpp. Ångra-gren `version-fore-flikrad-lins`, PR #73. Test `verktyg/emu/flikrad-lins.js`, alla-flikar telefon/vägg/UI2 gröna. Följ upp: känns linsen rätt i iPhone? Justera sträckning (/2600, max .28) och lyft (.18/.26).
- Förra: **ht-v271**: Schema i Översikt får 12 px luft ovanför handtaget, och dra ned i veckoraden fäller ut månaden (touch-lyssnare efter motion-grip-hanterarna i app.js; test `verktyg/emu/kalender-dra-ned.js`). Ångra-gren `version-fore-schema-dra-ned`. Gröna: alla-flikar telefon+vägg, kalender-dra-ned (UI5+UI2). Följ upp: känns draget rätt i iPhone?
- Förra: **ht-v270**: Kalender utan den röda datumraden under Dag/Vecka/Månad (`.motion-date-label` borttagen, var dubblett). Ångra-gren `version-fore-kalenderdatum`. Gröna: alla-flikar telefon+vägg, kalender-svep. Förra: **ht-v269** tidsblock i kalendern (se Pågår nu). Förra: **ht-v268**: svep i Kalender-fliken byter månad/vecka/dag (`calSwipe` före `subSwipe`; test `verktyg/emu/kalender-svep.js`). Ångra-gren `version-fore-kalendersvep`. Gröna: alla-flikar telefon+vägg, ui5-gester, kalender-svep (UI5+UI2).
- Förra: **ht-v266**: plusknappen syns på Kalender-fliken (`addContext`), och emu-scenarierna går till Städ via Att göra (`#nav uppgifter` + `taskTab stad`). Ångra-gren `version-fore-kalender-plus`. Gröna: alla-flikar telefon+vägg, plus-alternativ, ui-versioner (`LS={"ui":"2"}`), stad-vyer, stad-plus, hall-in-blad.
- Förra: **ht-v265**: jämn luft (≈12 px) runt draghandtagen i väder (Översikt), Schema och matbudget (`.ovx`/`.ovcal`/`.wcard>.motion-grip` i index.html). Ångra-gren `version-fore-handtag-luft` (= ht-v264). Röktest telefon+vägg grönt.
- Förra: **ht-v264**: UI 5.0 (Apple) är standard. ht-v263: kalendern har egen flik; Uppgifter och Städ delar Att göra (`attSeg`, `S.taskTab` = lista|stad), ångra-gren `version-fore-kalenderflik`.
- ht-v261: inga dubbletter av uppgifter/varor när svaret från arket tappas (`redanSparad`/`osaker`/`n0` i flush/apiPost, `rid` till Kod.gs; test `verktyg/emu/uppgift-dubblett.js`, även `NOCACHE=1`). Ångra-gren `version-fore-dubbletter`.
- Inga pågående uppgifter utöver punkterna nedan. Gör inte om godkända ändringar.
- Strömningen i ChatGPT har avbrutits flera gånger: kontrollera gren/PR/main och Pages innan en avbruten publicering återupptas.

## Pågår nu

- **Välj hur menyraden krymper i UI 5.0** publicerat ht-v327 (Claude, ångra-gren `version-fore-menyrad-piller`): Inställningar → Utseende → Menyraden när du scrollar: Rund knapp (standard) / Piller / Ligger kvar (`KRYMP5`, `ht.krymp5`, ACT `krymp5`; piller återanvänder `nav-piller`-CSS). Bara telefon. Test `flikrad-krymp.js` (`LS={"krymp5":"piller"|"av"}`), gröna: alla-flikar telefon+vägg, flikrad-lins.
- **Dammsugare: svepkort och docka** publicerat ht-v378 (Claude, ångra-gren `version-fore-dammsug-dockkort`): kartan och dockan som svepbara kort (`haSvep`, `.ha-kort*`; `.ha-sw` var redan en brytare), dockans kort = stor genomskuren docka (Henrik valde A: `haDockLage/haDockSvg/haDockKort`, tankar med %, smutsvatten uppskattat som 100−rent, animering vid tömning/tvätt/torkning, text bara när något ska göras), knappar Töm/Tvätta/Torka (tjänsten: `tork` = `app_set_dryer_status`, overifierat). Gamla dockkortet och Historik borta; Auto-empty under Inställningar. Färdig städning = hopfälld `.ha-fk` som fälls ut (`ACT.haFlUt`, `S.haFlFran` för animationen). Test `robot-dockkort.js` (tidsmätningen kan fladdra).
- **Dammsugare: antal gånger och moppläge per rum** publicerat ht-v369 (Claude, ångra-gren `version-fore-dammsug-mopp`): diskret ×1/×2/×3-reglage per rum i tidslinjen för både dammsugning och moppning, moppläge per rum (`ht.haRumRutt`, per enhet; skickas som `rm`, antal som `xm`), tjänsten gör en moppomgång per (antal, läge), sätter rutten före omgången och återställer den efteråt (`ha_plan_rutt_tillbaka`). Rummets blad: namn skrivs in (väggen: förslag). Test: `robot-mopp.js` (demo + falsk HA), `robot-status.js`, `apparater.js`.
- **Dammsugare: effektiv rumsordning** publicerat ht-v366 (Claude, ångra-gren `version-fore-dammsug-ordning`; "Stort rum" heter nu "Töm efter rummet"): "Välj dem" ordnar rummen närmast-först från dockan (`haRumRutt`, `dockPx` från `roborock.get_vacuum_current_position` när roboten står i dockan, en gång per dygn; overifierat att koordinaterna stämmer med kartans rum). Tömning först när omgången har ett stort rum eller ≥20 m² (`TOM_M2`), en liten sista omgång slås ihop med den förra. Test: `robot-rutt.js` (falsk HA).
- **Dammsugare: avbruten körning, rumsstatus, vattentank, ×2 per rum** publicerat ht-v348/ht-v350 (Claude, ångra-grenar `version-fore-dammsug-status`, `version-fore-dammsug-x2`). Vattentanken följer dockans `binary_sensor.*rentvatten*` (tom→inte tom = påfylld). ×2/×3 per rum = egen omgång med `repeat` (Roborocks `set_customize_clean_mode` via HA avvisas med Param error och svaret går inte att läsa). Tidslinjen: Tömning mellan omgångar, Dockan sist, inga förklaringstexter före start: tjänsten märker inte längre alla rum klara när roboten dockar; avbruten (paus/idle före hemfärd, förlopp <90 %, eller rum i steget aldrig besökta) → `ha_plan_avbruten`, `plan.avbr`, tidslinjen visar "Avbruten · x av n" och "Inte städat", moppning startar inte. `ha_folj` (var 10:e s) sparar `stadat` per rum (även körningar från Roborock-appen, om `nuvarande_rum` ger rum) och moppad yta → `tank` (lär sig `hist` när `binary_sensor.*water_shortage/vattenbrist` slår om, annars 150 m²/tank). Appen: `haRumStatus` (Rummen, Välj dem), `haTank` (Påfylld → `/ha/val {tank:'fylld'}`), intervall per rum i Rooms (`/ha/val {rumnr,intervall}`). Test: `robot-avbryt.js` (falsk HA), `robot-status.js` (demo). Overifierat på riktigt: om tömningen efter vardagsrummet saknades för att rummet inte var markerat stort (rummen saknar namn i Roborock).
- **Dammsugaren som egen sida** publicerat ht-v337 (Claude, ångra-gren `version-fore-dammsugarsida`): `V.robot` (vy `robot`, `haAppKropp(a,true)`, karta vänster/resten höger på väggen, följer temat via `--ri/--rl/--rb` med mörka förval för diskkortet), städordning = tryckordning (små rum i följd i ett svep, stort rum eget steg; tjänst + `haRobPlan`), tidslinjen visas före start (rutten borttagen), jämnstora snabbval. Kvar efter "Kör": installera tjänsten, slå på no_go_zones/virtual_walls i Roborock-integrationens kartinställningar och kontrollera att kartbehandlingen behåller dem, verifiera rumsordning med riktig robot. Test: apparater.js demo + falsk HA, alla-flikar telefon+vägg gröna. Bilder /mnt/project-files/apparater/13, 14.
- **Nytt dammsugarkort** publicerat ht-v336 (Claude, ångra-gren `version-fore-dammsugarkort`; tjänsten på Surfacen ännu inte uppdaterad, kräver Henriks "Kör"): rum väljs i kartan per lager (`S.haLager`, `haLagerRum`, växel `.ha-lag` Vacuum/Mop), märken i kartan (nummer + droppe), rutt på en rad före start (`haRutt`), fast knapprad nederst (`.ha-bar`), inställningar/docka/underhåll på egen sida (`S.haAppSida='inst'`). Snabbval under växeln (`.ha-sv`): Suction, och för Mop Route (`rutt`, select mopplage: fast/standard/deep/deep_plus) + Water. Tjänsten: `rutt` i ha_robot/ha_app_styr, planen sparar sug/vatten/rutt vid start och sätter dem igen efter varje lägesbyte. Roborock ger ingen dammsugningsrutt i HA. Test `apparater.js` demo + falsk HA, alla-flikar telefon+vägg gröna. Bilder /mnt/project-files/apparater/11, 12.
- **Dammsugare (Roborock) och diskmaskin i Smart hem** publicerat ht-v322 (Claude, ångra-gren `version-fore-apparater`): `kiosk/ljussensor.py` hittar Roborock (`ha_robot`, rum+kalibrering från RoborockCustomMap 0.1.6, installerad på Surfacen och tillagd i HA) och Home Connect-diskmaskinen (`ha_disk`) på options/enheter (svenska entity_id), `/ha/karta`, styrning `{app,…}` i `ha_app_styr`, rumsnamn `/ha/val {rumnr,rumnamn}` (HA ger "Unknown"). Appen: `haKartaLas/haKartaTolka/haKartaUrl` (canvas, rum känns igen på färg, ej valda tonas), `haAppSheet` (Apple-stil: runda knappar, lista `.ha-gl` som fälls ut via `S.haAppDel`), ACT `haKartaTryck/haRob*/haDisk*`. Bilder /mnt/project-files/apparater/3-4. Test: `apparater.js` (haDemo) och mot `falsk-ha.py`+tjänsten (`FALSK_KARTA=<1648px png>`; Henriks riktiga karta ska inte in i repot). Tjänsten installerad på Surfacen 2026-11-09 (backup `~/.local/bin/ljussensor.py.fore-v322`), /ha ger robot med 6 rum och diskmaskin. Följ upp: namnge rummen, fungerar Städa per rum och diskstart i verkligheten (telefon via Tailscale)? Publicerat ht-v334 (Claude, ångra-gren `version-fore-dammsug-plan`, Henrik valde Apple-version): zonstädning (`haZon`, `app_zoned_clean`), rotation, docka (töm/tvätta, tömningsläge, varningar), "Sug och mopp" borttaget, inställningar/docka på engelska, och **alla rum dammsugs först, sedan moppas mopprummen**: per valt rum Vacuum/Mop (`S.haRobV`, `haRobPlan`), tjänsten kör stegen (`PLAN`/`ha_plan` i ljussensor.py: nästa steg när roboten stått i dockan 20 s, rum bockas av när `nuvarande_rum` byts (oklart om sensorn ger segmentnummer eller namn i verkligheten), läget tillbaka till vacuum; planen finns bara i minnet, visas 3 h efter klart). Stora rum (`stor` per rum, `/ha/val {rumnr,stor}`, förval Vardagsrum/Sovrum) dammsugs ensamma efter de små; tjänsten skickar `app_start_collect_dust` mellan dammsugningsomgångarna och väntar 30 s. Flödet `haFlode`: tidslinje (Henrik valde A) med rummen numrerade i ordning (`haRumLage`), nummer i kartan (`haKartaNr`). Ordningen = trycken; okänt om Roborock följer ordningen i `app_segment_clean`. Förbjudna zoner ges inte av HA. Test: `apparater.js` demo + falsk HA (hela planflödet), alla-flikar telefon+vägg gröna. Bild /mnt/project-files/apparater/10. Tjänsten på Surfacen är INTE uppdaterad än (kräver Henriks "Kör"; utan den saknas plan/zon/docka/stora rum). Ej verifierat med riktig robot: rumsordning, `nuvarande_rum`, `app_zoned_clean`, tömning.
- **Menyraden krymper vid scroll i UI 5.0** publicerat ht-v321 (Claude, ångra-gren `version-fore-menyrad-krymp`): Henrik saknade att flikraden krymper till en rund knapp vid scroll nedåt. Den var avstängd i UI 5.0 sedan 2026-11-05 (7182697, menyn försvann på väggen). Nu på igen i UI 5.0 men bara telefon (`!S.wall`, <900 px), runda knappen är en cirkel. Test `flikrad-krymp.js` (UI5, UI2 Svävande, vägg), gröna: alla-flikar telefon+vägg, flikrad-lins, ui5-gester.
- **Flikraden täcktes av sidan vid scroll i iPhone** publicerat ht-v320 (Claude, ångra-gren `version-fore-scrollist-ios`): innehåll nedanför första skärmhöjden ritades över flikraden. Antagen orsak (ej verifierbar i Chromium): ht-v312:s dolda scrollist (`::-webkit-scrollbar` på html/body). Nu bara utanför iOS (`@supports not (-webkit-touch-callout:none)`). Om felet finns kvar: prova `.sat-kant` (ht-v317) härnäst. Gröna: topp-skarp, alla-flikar, flikrad-lins (telefon). Följ upp: är flikraden hel i iPhone?
- **Ingen scrollist, skarp rubrik högst upp** (Claude, gren `claude/project-thread-3whoc7`): ht-v312 dolde scrollisten (`html,body{scrollbar-width:none}`) och `.navbar` (`visibility:hidden` utan `.on`); oskärpan över Hej Henrik var kvar i iPhone (iOS 26:s egen tonade kant under statusfältet, inte appens). Försök 2 publicerat ht-v317 ( ångra-gren `version-fore-sat-kant`): fast ogenomskinlig remsa `.sat-kant` (höjd `--sat`, `var(--bg)`) + `.wrap` `clamp(0px,var(--sat),8px)` extra luft (Henrik valde 8 px) upptill (Henrik ok med att texten flyttas ner). Ej verifierbart i Chromium. Test `topp-skarp.js`, alla-flikar telefon+vägg gröna. Följ upp i iPhone.
- **Sidan ritas inte om när blad stängs** publicerat ht-v314 (Claude, ångra-gren `version-fore-blad-morf`): `bladUt` låter bladet glida ner. När ett blad är/var öppet: samma HTML (`m.__src`) = `#main` rörs inte; annars `morf(m,m.__fresh,ny)` ändrar på plats bara noder som skiljer (inget lyfts ur, annars blinkade hundbilden i iPhone). `keepNorm` jämför bara `id=`. Test `meny-stang.js` (MutationObserver: inga bilder lyfts ur; telefon, UI2, geo, vägg). Följ upp: blinkar något fortfarande i iPhone?
- **Lås bakgrunden i blad + svep ned för att stänga** publicerat ht-v306 (Claude, PR #83, ångra-gren `version-fore-blad-svep`): `html:has(#overlay .sheet|.cook)` overflow hidden + touchmove-spärr (hinna/huvud/listor som inte kan scrolla åt det hållet). Svep var som helst i bladet (lista överst) drar det; `bladStang`: fart >0,5 px/ms eller sträcka+projektion ≥ min(halva, 240 px), annars fjäder tillbaka, uppåt gummiband. Alla UI; handtaget samma gräns. Test `blad-svep.js` (UI5+UI2), gröna: alla-flikar telefon+vägg (efter merge med ht-v305). Följ upp: känns gränsen rätt i iPhone?
- **Väderbilden ritas inte om i onödan** publicerat ht-v307 (Claude, ångra-gren `version-fore-vader-behall`): `doRender` byter hela sidan; `keepFxFore/keepFxEfter` behåller `svg.bd`, `.fig-box`, `.skyfx`, `.sb-cl` (med gpuLagers `.gl`-syskon) när HTML:en är lika utom id-löpnummer. Test `verktyg/emu/vader-behall.js` (telefon+vägg), alla-flikar grönt. Följ upp: blinkar bilden fortfarande ibland?
- **Aura + smarta förslag och mer väder** publicerat ht-v301 (Claude, PR #80, ångra-gren `version-fore-aura`): designvalet Aura (`ht.ui=6`, `U6`, UI 5.0 + CSS under `html.ny.ui5.aura`, mörkt Marin/Noir `ht.auraM`, Manrope bara i Aura). Förslagskort i Översikt (`forslag()`, Ö14, Klart/Inte nu i `ht.fDone`). Mer väder: `loadWxPlus` (SMHI-varningar, Open-Meteo UV/pollen, NOAA Kp; källor som inte svarar döljs), rutor W11–W16, varningsrad `wxLarmHtml` (Ö13 i telefonens väderkort, T13 under paraplyraden på väggen; hundbilden krymper då). Emulatorn `WXPLUS=1`, tester `mer-vader.js`, `aura.js`, `aura-val.js`. Ej verifierat: CORS från SMHI/NOAA i riktig webbläsare. Följ upp: syns varningar/norrsken i iPhone?
- **Smart hem: lampkortet + ljusvanor** publicerat ht-v325, kortet alternativ C ht-v328 (ångra-gren `version-fore-lampkort-c`), sol-inlärning ht-v329 (ångra-gren `version-fore-ljusvanor-sol`) (Claude, gren `claude/project-thread-0naejv`, ångra-gren `version-fore-ljusvanor`; i6xqe9 ingår): tonen i kelvin (`haTonK`/`haTonCmd`, färglampor under kmin som hs), favoriter `{haf:1,l:[{n,K,b}]}` i onskelista, huvudsida = reglage, kelvin + favoritnamn (`haTonRad`), favoritprickar, Justera sist bland favoriterna (`haJustera` → undersida `S.haSub='ton'`, där Spara som favorit finns), uppe bredvid krysset Auto [tryck på/av, håll in = undersida 'vanor'] och ⋯ (`haTopKn`, haEdit); Brukar-förslaget borttaget. Ljusvanor i `kiosk/ljussensor.py` (`vanor_*`, GET/POST `/ha/vanor`, logg `~/.config/hushallstavlan-ljusvanor.jsonl`, val `…-ljusvanor.json`): läser /api/states var 5 s, lär sig ton per kvart (vardag/helg, 28 dagar, halveringstid 7 d), styr själv när 5 av 7 dagar lika, paus vid egen ändring (tills släckt/1 h/3 h). Tester `python3 verktyg/ljusvanor-test.py`, `verktyg/emu/ljusvanor.js`; gröna även alla-flikar telefon+vägg. Sol: `sol_tider` (Värnamo, offline), `sol_nyckel` = kvart före/efter sol upp/ned; `vanor_kurva` lär både klock- och solmodell och väljer per kvart den med flest träffar senaste 7 dagarna (`kalla` k/s), `/ha/vanor` ger `sol` till dygnsremsan. Tjänsten installerad på Surfacen 2026-11-10 (d460981, backup `~/.local/bin/ljussensor.py.fore-ljusvanor` = före ljusvanor), hämtade 77 rader HA-historik (HA sparar 10 dagar). Följ upp: blir vanorna säkra efter ~en vecka, och styr Auto rätt? `smart-hem.js` faller på "Släck allt" även på main (apparater-demon).
- **Smart hem: enhetlig färg på brickor** publicerat ht-v318 (Claude, ångra-gren `version-fore-smart-hem-farg`): stearin/mys skickas som hs (nyans 18–50) till färglampor; `haRiktigFarg` visar dem som vanligt gult på brickan (ikon och fyllning), bara riktiga färger syns.
- **Smart hem: brytare i ljusgult** publicerat ht-v319 (Claude, ångra-gren `version-fore-smart-hem-brytare`): `.ha-sw` och kortets `.ha-vs.tog` på = `var(--f,#FFE28A)` (samma ljusgula som brickorna), ingen `.ha-sw` i Översikt (`.ha-g:not(.ha-g-v)`); där växlar bara den runda ikonen. Gröna: alla-flikar telefon+vägg, smart-hem-rorelse.
- **Smart hem: dra ljusstyrka på brickan** publicerat ht-v315 (Claude, ångra-gren `version-fore-smart-hem-dra`): Henrik valde A (förslag /mnt/project-files/smart-hem/dra-ljus/). Dimbara brickor `.ha-dim` fylls i lampans färg (`--p`, `--hf`, `haFyll`), dra i sidled = relativ ljusstyrka (IIFE efter reglaget, touch-action pan-y, 0 % släcker), undantagen från svep tillbaka/flikbyte. Gröna: smart-hem-rorelse, smart-hem telefon+vägg, alla-flikar telefon+vägg.
- **Smart hem: mjukare öppning och stängning av lampkortet** publicerat ht-v313 (Claude, ångra-gren `version-fore-smart-hem-mjuk`): `haZoom` delar rörelsen (bara transform, grafikkretsen) från hörn+färg (egen animation), 17 nyckelbilder räknar om hörnen mot skalningen, kortet tonar från brickans färg, mörkläggningen ligger på `.sheet.ha-hel::before` och tonas med opacity, kortet har ingen egen backdrop-filter. Vid stängning tonar brickan fram och kortet bort (30–70 % av tiden) så omritningen efteråt inte syns. Video /mnt/project-files/smart-hem/kort/3-oppna-mjukare.mp4. Gröna: smart-hem-rorelse, smart-hem telefon/vägg/REDUCED, alla-flikar telefon.
- **Smart hem: lampkort i stället för helskärm** publicerat ht-v310 (Claude, ångra-gren `version-fore-smart-hem-kort`): `haLampa` är ett flytande kort (max 400 px, rundat 38 px) över suddad sida; alla brickor öppnar vyn vid tryck, ikonen och brytaren `.ha-sw` växlar. Bilder /mnt/project-files/smart-hem/kort/. Gröna: smart-hem-rorelse, smart-hem telefon+vägg, alla-flikar telefon.
- **Smart hem: eget namn, brytare, ljusare stearin** publicerat ht-v309 (Claude, ångra-gren `version-fore-smart-hem-namn`): namnfält i `haEditSheet` (inte på väggen, `haNamnSatt`, Spara/Enter → `/ha/val` namn, tomt = HA-namnet), enheter utan dimmer har brytare på brickan (`.ha-swt`/`.ha-sw`, hela brickan växlar; klassen `.sw` krockade med diagramrutor) och knopp i bladet (`.ha-knopp`), Stearin ljust orangegult (`haVarmCmd` hs 44→26, s0 40). Bilder /mnt/project-files/smart-hem/namn-brytare/. Gröna: smart-hem-rorelse/smart-hem/smart-hem-test, alla-flikar telefon+vägg.
- **Smart hem så likt Hem-appen som möjligt** publicerat ht-v308 (Claude, ångra-gren `version-fore-smart-hem-hemappen`; förra steget sparat som `backup-smart-hem-rorelser`): ikonen tänder/släcker och brickan öppnar reglagen (som Hem-appen), reglagen i helskärm över suddig bakgrund (`.ha-top`, `.ha-gear` → haEdit), rumssidor (`S.haRum`, `haRumVy`). Utvecklarläge → Testa Smart hem (`S.haTest`, låtsasdata, inget till HA, slutar när man lämnar vyn; test `smart-hem-test.js`). Rörelser: fjäder vid tryck/släpp (`--ha-fj` linear()), ändrat läge tonar + ikonen studsar i en våg (`haNy`, `.ha-ny`, `--ha-d` negativ fördröjning så omritning fortsätter), håll in 0,5 s (`data-hold-t`), bladet växer ur brickan och krymper tillbaka (`haZoom`, `fjader`), reglaget gummiband + fyllning glider (`data-mal`). Reducerad rörelse/Rörelse av = inget. Test `smart-hem-rorelse.js`; gröna även smart-hem.js (telefon, vägg, REDUCED) och alla-flikar telefon+vägg.
- **Smart hem som Apple Hem** publicerat ht-v305 (Claude, PR #82, ångra-gren `version-fore-smart-hem-apple`): Henrik valde riktning A (förslag i /mnt/project-files/smart-hem/riktning/). Hela brickan tänder/släcker (`haTile`, data-act haTog), håll in = blad `haLampa` med lodrätt reglage `.ha-vs` (relativt drag, 0 % släcker, tryck växlar; `haAv`), Värme-reglage vitt→orange (`haVarm*`, snabbval Vitt/Mys/Stearin; färglampor går över i hs för stearin/orange), färger under Färger, länk till `haEdit`. Vyn: statusknappar Ljus/Klimat/Uttag, scenbrickor `haScT` med ikon (rutan: 4 i rad `.ha-sg-k`), stora rumsrubriker `.ha-rh`. Gäller alla UI. Gröna: smart-hem.js (haDemo telefon/vägg/mörkt/UI2), alla-flikar telefon+vägg. Ej kört mot falsk-ha.py. Följ upp: känns reglagen och Stearin rätt med riktiga lampor?
- **Smart hem / Home Assistant** (Claude): ht-v298 ruta `hus` (Ö12/T12, bara vägg), ht-v300 vyn `V.hus` (rum, scener, givare; plus = blad `haAdd` via tjänstens `/ha/alla`; håll in = lyft + blad `haEdit` med namn/rum-förslag utan tangentbord, ta bort med håll in; tjänstens `/ha/val` sparar `namn`/`rum`/listor i `~/.config/hushallstavlan-ha.json`). Ångra-grenar `version-fore-smart-hem`, `version-fore-smart-hem-vy`. Tjänsten `kiosk/ljussensor.py` måste kopieras till Surfacens `~/.local/bin` efter ändring (gammal kopia `.fore-smart-hem`; Claude Code på Surfacen nekar nedladdad kod tills Henrik godkänner). HA-användare Tavlan (ej admin, endast lokal). Test: `falsk-ha.py` + ljussensor + `PORT=8099 HA=1 … smart-hem.js` (se filhuvudet), gröna i ljust/mörkt + alla-flikar. Telefon (publicerat ht-v303, ångra-gren `version-fore-smart-hem-telefon`): `haUrl()` = vägg 127.0.0.1, annars `ht.haUrl` (Inställningar → Enheten → Väggdatorns adress, https), via Tailscale-container på Surfacen (`kiosk/tailscale.sh`, `tailscale serve` bara /ha). Installerat 2026-11-09: tjänsten 8658031 på Surfacen (backup `.fore-v303`), Tailscale-container (bara `tailscaled`, annars ny inloggningslänk varje minut) med `serve` /ha på https://hushallstavlan.tail7e7073.ts.net (bara tailnet). Följ upp: syns rutan i Henriks iPhone? Token klistrades i chatten en gång: erbjud byte.
- **Förfina Geometrisk** publicerat ht-v299 (ångra-gren `version-fore-geo-forfina`); molnklippning rättad ht-v304 (`overflow="visible"` på molnens svg, ångra-gren `version-fore-moln-klipp`): moln 1,3× (`geoCloudSvg`), öronskak (`GEO_ORON` = skåran mellan öra och panna, örat klipps snett ut längs basen så pannan står still, `.geo-ora`, helt täckande ark `mascots-v5` från `verktyg/hundalfa.py`, annars syns skarvar), mjukare huvudvagg (`geoHuvA/B`), ZZZ från sovande hundar (`GEO_ZZ`), bildstilen Förfinad borttagen (sparat `soft` → Original). Bilder i /mnt/project-files/geo-forfina/. Gröna: alla-flikar telefon+vägg (även med geo). `vader-bildstilar.js` faller även på main (gammalt). Följ upp: känns öronskaket lagom i telefonen och på väggen?
- **Familjer och present i Födelsedagar** (Claude, PR #79): publicerad ht-v295: snitt över `pb.ar` kalenderår (`presSnitt`, byts vid årsskiftet); presentfilter visar centrerad rad "kr/mån – N av M personer" (F9); gloria bakom presentprickar i årshjulet; flera familjer i filtret (`fodSel`, S.fodFilt="f1,f3"), presentgrafen jan–dec; menyn ligger still vid flerval (ritas om när den stängs), tidslinjen jan–dec; ht-v297, ångra-gren `version-fore-tidslinje-jan-dec`. Data i `onskelista`-objektet `{fod:1,…,fam:[{id,n,c}],fm:{nyckel:id},pr:{nyckel:1|0}}`, ingen Kod.gs. Present automatiskt = jämnt (0/5) eller ≤18 (`bdGiftAuto`), ändras per person (Alltid/Aldrig). Filter `S.fodFilt` (F7: knapprad i UI2, i UI5 rund filterknapp med meny i `.rcp-top` via `u5Fod`), ingen egen Familjer-visning (F8 borttagen, Henrik vill bara ha de tre svepvisningarna), blad `fodFam` (B25, som Påminnelsers Ny lista). Färg: egen > familjens > orange barn utan familj. Märkning vald (C): beloppet till höger på presentrader, etiketten Barn, rubriken "Elsa 10 år" (`bdRubrik`), ingen färg på ålder eller belopp, underrad bara "född ÅÅÅÅ · Familj". Henrik valde: förval Jämnt, 500 kr för vuxna som fyller på 0 och 5 (`presKr`), 250 kr för barn och övriga. Presentbudget `pb` {barn,tio,fem,satt} i födelsedagsobjektet, blad `presBud` (B26), syns som rad Presenter i Gemensamma fasta (`presRow`, `ekoCalc` lägger till `presPerMan`). Bilder i /mnt/project-files/fodelsedagar/familjer/ och /presenter/. Gröna: fod-familjer.js, fodelsedagar.js (NOW=2026-10-20, UI5+UI2), alla-flikar telefon+vägg. Nästa: Henriks val, sedan version.js och publicera.
- **Tidsblock i kalendern** publicerat ht-v269 (ångra-gren `version-fore-tidsblock`, PR #72): Kalenderns plus och Lägg till öppnar Ny händelse (Händelse|Uppgift, Datum, Heldag, Börjar, Slutar, Vem; `evNyOpen`, `evNew`, `evNewTyp`). Dag- och breda veckovyn: tryck på tom tid = block vid halvtimmen, håll in 0,4 s och dra = start/slut i kvartar (`calNyAttr`, `.cv-ny`). Kod.gs `eventAdd` lägger i Familj-kalendern med "Vem: X" i beskrivningen (läses i `calRows_`). Test `node verktyg/emu/run.js verktyg/emu/kalender-tidsblock.js` (med eller utan NOW) (gas.js har låtsaskalendrar). Nästa: Henrik provar dra i iPhone efter Kod.gs-inklistring.
- **Flytta rutor + widgets** publicerat ht-v267 (ångra-gren `version-fore-widgets`, main före: 6423eb1). Widgets i S/M/L bakom Inställningar → Avancerat → Experimentellt (utvecklarläge, `ht.exp=1`, `expOn()`, `XW`/`layoutX`/`ovX`/`wallX`). Ändra-läget är ett utkast (`ARR0`): Klar sparar och minns förra i `<nyckel>Prev` (Ångra, Föregående, Inställningar → Gå tillbaka). Tester `flytta-rutor.js`, `widgets.js`. Nästa: Henrik provar dragning på iPhone; CI-felen i `oversikt-manad.js`/`ui-versioner.js` fanns redan på main.
- **Översikt-rutor** (Claude): vanliga rutor är standard (ht-v275), widgets ett val (`ht.exp=1`, Inställningar → Översikten). Dra i hörnknappen ändrar storlek. Henrik har inte valt utseende per storlek än (förslag A/B/C i /mnt/project-files/widgets/utseende/). Ring i Städ-rutan och årshjul i Födelsedagar på telefonen prövades och skippades (Henrik: bara om ett bättre upplägg hittas).
- Inget pågående. Senast publicerat (ht-v261): borttagen öppen uppgift ger Ångra i 5 s och hamnar i "Nyligen borttagna" (ruta U12) under Klara i 30 dagar, synkat mellan enheter via `onskelista` `{bort:1,l:[{k,title,due,who,repeat,at,by}]}` (ingen Kod.gs; `wishes()`/`recipeWishes` hoppar över den). Återställ = `taskAdd`. Klara uppgifter sparas inte. Test `verktyg/emu/uppgift-aterstall.js`.

- Inget pågående. **UI 5.0 (Apple) är standard** sedan ht-v264 (Henriks beslut 2026-11-06; ångra-gren `version-fore-ui5-standard`). `U5` = `ht.ui` saknas eller `5`; UI 2.0 sparas som `ht.ui=2`. CI: matris UI 2 kör med `{ui:"2"}`, UI 5 utan `ui`. Kända fel från ht-v263 (kalenderfliken): `ui-versioner.js` och `plus-alternativ.js` klickar på `taskTab` lista som inte längre finns där; behöver anpassas.
- Inget. Senast publicerat: Städvyn kan väljas som Lista (standard), Rutnät eller Ring under Inställningar → Mat och städ (`ht.stadVy`, `stadRutnat`/`stadRing` i app.js, CSS `.sx-*`). Test: `NOW=<idag> node verktyg/emu/run.js verktyg/emu/stad-vyer.js` (emulerade servern sätter lastDone med riktigt datum).

- **Tillförlitliga priser** publicerat ht-v282 (PR #32, ångra-gren `version-fore-priser`): Inköp = hela Willysförpackningar, pris/portion = använd mängd inkl. skafferi. `MV.rimligFor` (¼–3× standard), `portTxt` "minst X kr" (<90 % känt), `prisAlder`/`prisVarning` (>7 dagar; Kod.gs `senastOk`, `d`, omförsök vid 503). Fast lista `verktyg/priskopplingar.json` + `node verktyg/priskoll.js` (CI); ny ingrediens: granska, kör `--skriv`. Test `priser-tillit.js`.
- **Varuregister** publicerat ht-v284 (PR #77, ångra-gren `version-fore-varuregister`): Inställningar → Mat och städ → Varor och priser (`V.varor`, ark `vara`, `varaOpen`/`varaAlla`). Register i `onskelista` `{vreg:1,v:{vara:{c,n}},ing:{ingrediens:vara}}`; `MV.setRegister` går före mönstren, `prisLadda` lägger valt förslag över priser. Kod.gs: `willysPris_` → `{pris,forslag}`, vald produkt per varunummer, skriver `prisforslag`. Test `varuregister.js`, `priser-tillit.js`, `priskoll.js`. Nästa: Henrik klistrar in Kod.gs + `startaPrisSynk`, går igenom listan. Senare kanske: Willys nätordermejl som verkliga priser.

## Följ upp med Henrik

- Kalenderflik (ht-v263): hittar ni kalendern nu, och saknas Städ som egen flik? Gamla `ht.taskTab=kalender` öppnar Kalender-fliken vid start.
- Svepgester i UI 5.0 (ht-v258, PR #69): känns svep tillbaka rätt i iPhone? Justera i så fall `u5Fart.proj` (r=0,997), gränsen W/2 eller fjäderns 0,42 s. Test `LS='{"ui":"5"}' node verktyg/emu/run.js verktyg/emu/ui5-gester.js`.

- Städvyn (ht-v256): vilken av Rutnät/Ring vill han ha kvar? Förslag C (lugn lista) byggdes inte. Rutnätets rutor bockas av med tryck, håll in ger bladet.

- Hundbilden (ht-v249–v254): känns animationerna mjuka på iPhone? Huvudvickningen minskades till ≈2° (`.geo-huvud`/`GEO_NACKE`); ta bort eller ändra om han fortfarande ogillar den. Undvik nya rörliga delar i de stilla SVG:erna (`svg.fig-lag`/`svg.bd-lag` är de rörliga) och nya SVG-filter i Geometrisk.
- Inköpssynk mellan telefoner (ht-v252, test `verktyg/emu/inkop-synk.js`): följ upp om fler synkfel syns.
- GPU-lager (`gpuLager`, bara gemensam skärm tills iPhone prövats; `ht.gpu=1/0` tvingar): rör sig Surfacen mjukt?
- Grå väggskärm: kiosken kör Chromium med GPU + vakthund i `kiosk/ljussensor.py`. Följ upp med `journalctl --user -u ljussensor | grep vakt` på Surfacen. Datorn kör XFCE, inte Cinnamon.

## Kräver verklig hårdvara

- UI 3.0 med iPhone-tangentbord och på Surface.
- Adaptiv ljusstyrka på Surface (ht-v163–v169).

## Väntar på Henrik (Kod.gs)

- Henrik klistrade in Kod.gs från main 2026-11-06 20:06 (med `eventAdd` och `rid`-skyddet). Prisdelen (PR #32, ht-v282) är publicerad men inte inklistrad: klistra in [Kod.gs](https://github.com/HenrikLH/hushallstavlan/blob/main/apps-script/Kod.gs) och kör `startaPrisSynk`.
- Namn/rum på sysslor kan inte ändras utan ny Kod.gs (`cleanSet` tillåter bara freq/min/who/plannedFor/snoozeUntil).

## Beslut som ska bevaras (inte självklara i koden)

- UI 2.0 är standard och ska bevaras; Ateljé är frivilligt UI 4.0, UI 3.0 finns kvar i utvecklarläget.
- Veckosedel: ingen automatisk Ätit-status eller datumspärr; låst borttagning kräver håll in.
- Håll in = lyft (`hlOn/hlOff`); `data-hold`-bekräftelseknappar behåller fyllningen med flit.
- Väderhimlen: vita stjärnor i mörkt läge (gula i ljust), inga stjärnor vid dimma, molnform B+C (Henrik avvisade bubblig och trappstegsformad underkant), molnmängd efter `cloud_area_fraction`.
- Trädet i Geometrisk: tydliga cirklar och starka färger.
- Timerpillret: ingen tid i staplarna (Henriks val).
- Födelsedagar: egna tillägg/färger i `onskelista` (`{fod:1,add,del}`, `col`) läggs ovanpå kalendersynken.
- `installningar.js` faller även på main (gammalt fel, inte orsakat av senare ändringar).
