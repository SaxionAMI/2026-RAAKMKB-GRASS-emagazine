# Content description · Positieve Veiligheid (project GRASS)

> **Bron van waarheid** voor de inhoud van dit magazine. Aanwijzingen, conventies en CriticMarkup: zie de skill pptx-interactive-magazine, sectie «content_description.md».
> Wijzig eerst dit bestand. Het magazine wordt alleen op aanwijzing opnieuw gegenereerd. Bij verschillen met de HTML: navragen.

**Versie:** v33 · 07-12-2026 · bestand `grass-e-magazine-v33.zip` (pakt uit als map `docs/`, start met `index.html`)

## Mappenstructuur en tools (v27)
Het magazine volgt de Engelse webconventie (skills *structuring-html* en *building-interactive-magazines*). De uitgepakte map `docs/` (ook geschikt voor GitHub Pages):

```
docs/
  index.html              start (menu en navigatie)
  README.md               bediening, bewerken (gegenereerd)
  content_description.md  dit bestand (op verzoek meegeleverd)
  .nojekyll
  pages/page-01 … page-33.html
  style.css  controls.js  fonts/  photos/
  tools/<slug>/           zelfstandige onderdelen, elk met index.html en README.md, zonder ../-verwijzingen
```

| Tool | Gebruikt op | Hash-modi | Bron |
|---|---|---|---|
| `causal-network` | p09, popup «Verken het netwerk» en pins | `#magazine`, `#locatie=<plek>` | explorer v8, data v5 |
| `wp1-networks` | p09, «Over het onderzoek» | `#roken`, `#ongewenst-gedrag/positief`, `#ongewenst-gedrag/negatief` | `data/*.json` + `*.js` |
| `demo-dashboard` | p13 en p14, popup «Demo dashboard →» | `#magazine` | gegenereerd uit `tool-src/demo-dashboard.html` (voorheen p15) |
| `evaluation-canvas` | p29, link «Los openen ↗» | `#magazine` | gegenereerd uit `pages/29-canvas-invullen.html` |
| `campaign-journey` | p10, popup «Eén boodschap, de hele reis» | – | Three.js, alles in één bestand |
| `reporting-concepts` | p20, concepten in het telefoonscherm | `#heracles-almelo`, `#go-ahead-eagles`, `#fc-twente`, `#fans` | vier losse prototypes |

- Elke tool werkt los (dubbelklik), via een link en als één bestand: `grass-tools-vNN.zip` bevat per tool een zelfstandig HTML-bestand (per meldconcept één).
- **Eén bron:** demo-dashboard en evaluation-canvas worden bij elke bouw opnieuw gegenereerd (`scripts/make_tools.py`) uit de pagina-bron en `custom.js`; niet in `tools/` zelf bewerken.
- Bouwen: `bash b.sh` (tools genereren → build.py → `docs/` → losse toolbestanden → zips). Scripts staan in `project/scripts/` (`onderzoek.py`, `make_tools.py`, `single_tools.py`).
- Let op: de skill *structuring-html* adviseert interne bestanden (content_description.md) niet in `docs/` te publiceren; op verzoek wordt het toch meegeleverd. Bij publicatie via GitHub Pages wordt het dus openbaar, inclusief open vragen en opmerkingen.

## Telefoonweergave (proef, v30)
- In staande stand op een telefoon (smaller dan 700 px) tonen alle pagina's (`FLOW_PAGES = 'all'` in custom.js) geen verkleinde plaat maar een scrollende kolom op ware grootte; uitgezonderd in `FLOW_SKIP`: p01 (stadion-hub) en p05 (rivier). *(v31)*
- Volgorde: blokken uit de linkerhelft van boven naar beneden, dan de rechterhelft; «Over het onderzoek» als knop onderaan.
- Diagrammen en afbeeldingen met vaste maat (spiraal, cyclus, stadionkaart met pins) blijven heel en worden geschaald tot schermbreedte; brede rasters krijgen minder kolommen.
- Popups vullen het scherm. Draaien naar liggend zet de pagina terug naar de plaat.
- Lege decoratie (stippen, lijnen) wordt weggelaten; titels en brede rasters passen zich aan de schermbreedte aan.

## Versies
Elke opgeleverde zip krijgt een volgnummer; de interne back-ups (backup-vNN) volgen dezelfde nummering.

| Versie | Datum | Belangrijkste wijzigingen |
|---|---|---|
| v33 | 07-12-2026 | p12: spel «Stadion Gastvrijheid Tycoon» (tool `stadion-tycoon`) vervangt de mindmap; de mindmap Inviting, Care & Comfort staat als diagram in «Over het onderzoek» van p12; 🎮 bij versterkers en killers die in het spel zitten. p09 (ook desktop): noot «Hulpmiddel, geen bewezen model» en legenda «Hoe lees je het?» weg; «Les uit de praktijk» als zwart blok. p11 (ook desktop): nummers bij de fasen weg. Telefoon: paginakicker boven het submenu; menu's en tegels tot vier naast elkaar; geen afgebroken woorden in titels; quotes en kopjes consequenter; p03 schets-noot weg, accordeontekst meer links; p07 «Twee routes» boven het voorbeeld; p08 kwadrantblokken uitgelijnd; p09 volgorde netwerk; p11 fasen op één rij als tabs die aansluiten op de inhoud; p17 detail als accordeon onder de gekozen balk; p27 verticaal tabmenu met pijl naar de inhoud; p16 zonder poster, video's naast elkaar, dan «Wat werkt volgens supporters», links onderaan; «Over het onderzoek» wit. «Over het onderzoek» guest journey: opbrengst noemt het spel en de mindmap; bronnen Pijls (2023) en De la Mar (2019) toegevoegd |
| v32 | 07-12-2026 | p26 en p27 samengevoegd tot één pagina fan-interactie (links titel, lead, quote en knoppen «Probeer: houd vast & juich», «Speel Banner Battle», «Waarom het werkt», «Demo's»; rechts de vier conceptkaarten 2x2; vinkjes in plaats van rondjes bij «Meer sfeer» enz.); 32 pagina's. Telefoon (staand): popups schermvullend; knoppen De reis · Stadionbeleving en vergelijkbare boven de titel; p03 bouwstenen met toelichting onder de naam; p04 uitkomsten onder elkaar; p05 rivier/dam smaller, blokken onder elkaar; p08 kwadrant als 2x2-knoppen, uitleg als scherm; p11 fasen als tabrij; p12 versterkers/killers naast elkaar; p14 stappen als tabmenu; p27 (Zo begin je) stappen als verticaal tabmenu; Banner Battle-veld schaalt mee; p21 volgorde, concepten openen schermvullend met «← Terug»; p22 volgorde, «Het ontwerp moet … vink af ✓» als knop met de checklist in een schermvullend venster; p06 zonder knop «Toon iedereen»; p26 zonder juich-knop en demo's; p28 quote loopt terug; p31 onderzoekers vier naast elkaar (foto, naam, rol, mail); alle menu's (subpagina's, tabs, keuzes) in één herkenbare stijl. Causaal netwerk: zijpanelen in- en uitklapbaar (telefoon: dicht bij start) |
| v31 | 07-12-2026 | Telefoonweergave (staand) op alle pagina's behalve p01 (stadion-hub) en p05 (rivier), die als verkleinde plaat blijven; lege decoratie weggelaten, brede rasters en titels passend gemaakt |
| v30 | 07-12-2026 | Proef telefoonweergave (staand): p02, p09 en p13 als scrollende kolom op ware grootte (blokken links en daarna rechts gestapeld; diagrammen en de stadionkaart met pins geschaald tot schermbreedte; popups schermvullend). Overige pagina's ongewijzigd. Lijst in `FLOW_PAGES` (custom.js) |
| v29 | 07-12-2026 | p09 explorer: knop «⛶ Volledig scherm» (netwerk over het hele venster) en link «Openen in nieuw tabblad ↗»; smartphone-snelle fixes: titel in bovenbalk kort af, geen sneltoets-tip op touch, smallere balken in liggende stand, tip «Draai je telefoon» in staande stand, grotere popups en tooltips op een telefoon |
| v28 | 07-12-2026 | Fix p09: «Verken het netwerk →» en de pins openden de explorer niet meer na de verhuizing naar `pages/` (pad nu afgeleid van het iframe) |
| v27 | 07-12-2026 | p15 (live dashboard) als pagina vervallen en nu de tool `demo-dashboard`; pagina's vanaf p16 één nummer omlaag (33 pagina's); nieuwe mappenstructuur (Engelse namen, `pages/`, `tools/`); zes zelfstandige tools, ook als losse bestanden; evaluatiecanvas los te openen vanaf p30 |
| v26 | 04-12-2026 | p09 explorer: hub-knopen geel met pulserende ring en beter zichtbaar als ze niet geselecteerd zijn |
| v25 | 04-12-2026 | p09 explorer in de popup: standaard donkere modus, «Hubs: Locatie», alle locaties aangevinkt; een pin markeert de gekozen plek |
| v24 | 03-12-2026 | p09 opnieuw ingericht: stadionkaart met twaalf pins en het uitgebreide causale netwerk (los pakket `causaal-netwerk/`, offline, magazinestijl) in een popup; de twee WP1-netwerken als knoppen in «Over het onderzoek» |
| v23 | 03-12-2026 | p01 knop «ⓘ Over dit e-magazine» naast de kicker; p09 nieuwe lead; p13/p14 «Demo dashboard →»; p30 als praatplaat: quote boven «Uitkomst», Fan Cam-voorbeeld weg, knop «Vul het canvas zelf in» onder het canvas, nieuwe noot; p31 (i) per canvasonderdeel en per supporterstype; p34 ECA (2020); Over het onderzoek: monitoring (opzet, status) en canvas (doel) |
| v22 | 03-12-2026 | p01 link en popup «Over dit e-magazine»; p03 bouwstenen als accordeon met iconen, «Waarom een schets?» als één zin; p05 knoppen dam/rivier weg, doorlink naar fan-interactie (p27); p12 kicker en menutitel «Gastvrijheidsbeleving in stadions»; p10 popup «Eén boodschap, de hele reis» (losse asset reis-campagne.html) |
| v21 | 03-12-2026 | p13: knop «Wat heeft de veiligheidsorganisatie eraan?» weg, «stewards» linkt naar p21; p13/p14: live demo als popup, meer ruimte tussen de blokken |
| v20 | 02-12-2026 | Home-knop (stadionicoon + titel) in de bovenbalk, ronde stadionknop per pagina verwijderd; «Over het onderzoek» als tab aan de rechterzijkant; «Les uit de praktijk» als zichtbaar blok waar ruimte is (p11, p22), anders als label in de bestaande tekst (p09, p13, p20, p27) |
| v19 | 02-12-2026 | p16 handhaving en rookfaciliteiten in de bouwstenen (vervangt het oude citaat van p09); p10 inleiding met proactieve communicatie; p22 kicker «Wat · Melden»; «Over het onderzoek» met studenten en begeleiders; p12 Care-zin zonder bron verwijderd, bronnen Pijls e.a. (2019, 2023); p34 De Boer e.a. (2013), Pijls e.a. (2019, 2023) |
| v18 | 02-12-2026 | Wolsink e.a. (2023) op p05, p06, p21, p34; doel p02 herschreven; foto Peter Dubois; p01 tooltip campagne; p13 (i) bij «Open ML-pipeline»; p30 «beoordeeld» i.p.v. «getoetst» en uitleg Nieuw/Kansrijk; p14 knop «Open repository ↗» |
| v17 | 01-12-2026 | Uitvoer als map `docs/` met startbestand `index.html` (geschikt voor GitHub Pages); pagina's verwijzen naar `index.html` |
| v16 | 01-12-2026 | Vaste knop «Over het onderzoek» linksonder met één popup per hoofdstuk (vaste kopjes); oude losse onderzoekspopups (p17, p18, p20, p30) opgenomen; p34 «Bronnen» als verzamelpagina; ethische verfijningen (E1–E12, behalve E9 en E11); onderzoekers met rollen en e-mail; p09 causaal netwerk met viewer; p22 vier meldconcepten |
| v15 en eerder | t/m 01-12-2026 | Opbouw en eerdere iteraties (zie wijzigingslogs per pagina) |

## 1. Magazine

| Veld | Inhoud |
|---|---|
| Titel | «Positieve Veiligheid» |
| Onderkop | «Hoe nodig je mensen uit tot gewenst gedrag?» |
| Taal | Nederlands |
| Doelgroep | Veiligheidscoördinatoren van stadions, KNVB Expertise; symposiumbezoekers en partijen die niet aanwezig waren |
| Doelen | Informeren · inspireren · activeren · borgen & verspreiden |
| Kernboodschap | Veiligheid aan de voorkant: wanneer gastvrijheid vanzelfsprekend is en de norm verschuift, zijn minder generieke, beperkende maatregelen nodig. Het magazine geeft praktische invulling aan gastvrij en veilig voetbal; geen directe vergelijking met KNVB-beleid (zie `claude/KNVB-beleid-en-GRASS.md` in het project). |
| Opbouwprincipe | Why → how → what, met thema's als hoofdstukken; afsluitend «Aan de slag» en «Wie». Het verhaal volgt vier vragen van de lezer: 1) Waarom anders? (Waarom) · 2) Hoe ontstaat en verandert gedrag? (Hoe) · 3) Wat werkt al? (Wat, conceptvoorbeelden, geen empirisch bewijs) · 4) Hoe begin ik? (Aan de slag) |
| Toon & stijl | Toegankelijk, beschrijvend, compact; analytisch en objectief |
| Huisstijl | Geel #FFCA08, inkt #1E1A17, papier #F5F0E8, positief #2E9C74, negatief #E64823; Montserrat (koppen), Inter (tekst); miniatuurstadion als beeldtaal |
| Video's | YouTube-video's openen in een popup. Online (via een website) speelt de video in de popup (youtube-nocookie, geen cookies); als los bestand weigert YouTube in te sluiten en toont de popup de knop «Bekijk de video op YouTube ↗». Sluiten stopt de video. Eigen animaties staan als MP4 in de map met foto's en werken offline. |
| Vaste elementen | Stadion-thuisknop rechtsboven (behalve p01) |
| Kicker (bovenkop) | Vast format: geel label = hoofdstuk («Waarom», «Hoe», «Wat · {thema}», «Aan de slag», «Wie»), grijze tekst = onderwerp van de pagina. Uitzondering: p01 (omslag). |
| Interactie-uitleg | Geen uitleg in de tekst over hoe interactie werkt («klik…», «beweeg…», «sleep…», «Draai ↻»); de vormgeving en de cues maken interactie duidelijk. |
| Cijfers | Geen exacte percentages als boodschap (bv. «het overgrote deel» i.p.v. 10% of 99%). |
| Theorie | Theorie staat bij de pagina waar ze gebruikt wordt: in een verdiepingspopup of een (i)-tooltip, met bronvermelding. Geen losse theorielijst. |
| Toon: kansen | Het magazine laat kansen zien, voor clubs én voor wie de veiligheid verzorgt (veiligheidsbedrijven, stewards, politie). Positieve veiligheid **vult handhaving en vakmanschap aan, vervangt ze niet**. Vermijd formuleringen die lezen als kritiek op beveiligers of stewards. |
| Doorkijkjes naar interesse | Geen aparte routes per rol. Elke pagina nodigt uit om door te klikken naar interesse, met 1–3 doorkijkjes als vraag («Benieuwd hoe je sfeer meet? →», «Past dit in beleid? →», «Het onderzoek erachter →»). Zo vindt de coördinator de praktijk, de beleidsmaker de context, de onderzoeker de bronnen en de techpartner de techniek. |
| Lessen uit de praktijk | Knop «Les uit de praktijk» (lampje-icoon, rechtsonder; de les verschijnt als tooltip) op een beperkt aantal pagina's, niet overal. Respectvol: geen clubnamen, wij-vorm, geformuleerd als les met wat helpt (niet als schuld), algemeen («bij meerdere clubs»), en vóór publicatie voorleggen aan de betrokken clubs. Bron: tabel «Barrières / Advies» uit het projectoverzicht. |
| Over het onderzoek | Tab «Over het onderzoek» aan de **rechterzijkant** (verticaal, boekje-icoon; v20; eerder een knop linksonder) op elke pagina met eigen GRASS-onderzoek. Eén popup per hoofdstuk met vaste kopjes: Doel · Opzet · Wat het opleverde · Status · Wie · Bronnen, en de links «Onderzoekers →» (p32) en «Alle bronnen →» (p33). Lege kopjes vallen weg. Bron van de inhoud: `tools/onderzoek.py` (CHAPTERS); opnieuw draaien vervangt de blokken. |
| Les uit de praktijk | v20: zichtbaar donker blok met lampje en kop «Les uit de praktijk» waar ruimte is (p11, p21); anders een klein label «Les uit de praktijk» met tooltip direct achter de bijbehorende tekst (p09 kanttekening, p13 inleiding, p19 kop «Conclusies», p26 hoofdtekst). |
| Home-knop | v20: stadionicoon (`icoon-stadion-2.svg`, ovaal) + titel samen als knop in de bovenbalk naast «Menu»; klik = startscherm. Vervangt de ronde stadionknop rechtsboven op elke pagina. |
| Drie lagen verdieping | (i)-tooltip = één begrip of bron in de tekst · «Achtergrond»-popup = theorie van anderen (bv. p05 reactantie, p06 Stott) · «Over het onderzoek» = wat GRASS zelf deed. |
| Bronnen | Onderaan elke popup in dezelfde stijl; p33 verzamelt alles («Uit GRASS» en «Literatuur en beleid»), met per bron een link naar de pagina waar die gebruikt wordt. |
| Build-keuzes | canvas · folder · menu · flip · auto · pulse · lively · refresh · both |

## Werkpunten voor de volgende bouw

### Data-integriteit enquête (p17–19) · prioriteit
De cijfers moeten kloppen voordat het magazine breder wordt gedeeld; vooral onderzoekers en beleidsmakers letten hierop.
- [x] n bij «Hoe reageert de supporter op roken?» (p18) gelijkgetrokken naar 2.149 (216 eerste ronde + 1.933 tweede ronde); door de gebruiker bevestigd.
- [ ] «onbekend» tegenover «bekend» bij de bekendheid met het verbod: labels controleren.
- [ ] Excel-labels «negatief» bij positieve items: controleren tegen de ruwe data.
- [ ] Per grafiek de n tonen en dezelfde basis gebruiken.

### Toon: kansen, aanvullend op vakmanschap *(doorgevoerd in de HTML, 30-11)*
- p02: {~~«Handhaving blijft nodig. Maar ligt de nadruk alleen daarop, dan roept dat bij supporters soms extra weerstand op.»~>«Handhaving blijft nodig. Maar ligt de nadruk alleen daarop, dan roept dat bij supporters soms extra weerstand op.»~~} en kop {~~«De uitdaging»~>«De uitdaging»~~}
- p05: onder de schuif {++«Geen rivier zonder oevers: handhaving blijft nodig. Positieve veiligheid zorgt dat je haar minder vaak nodig hebt.»++}; in de popup bij «De dam» {++«Dat ligt niet aan wie handhaaft: het is een mechanisme.»++}
- p06: {~~«Direct ingrijpen in een volle tribune is lastig: ook omstanders voelen zich geraakt en scharen zich dan tegen het gezag.»~>«Direct ingrijpen in een volle tribune is lastig: ook omstanders voelen zich geraakt en scharen zich dan tegen het gezag.»~~}
- p19: {~~«Handhaving alleen is niet genoeg»~>«Handhaving alleen is niet genoeg»~~}
- p20: {~~«Gastvrij aanspreken en uitleggen wat wél kan, voorkomt weerstand. Dat vraagt andere vaardigheden dan corrigeren, en die zijn te trainen.»~>«Gastvrij aanspreken en uitleggen wat wél kan, voorkomt weerstand. Dat vraagt andere vaardigheden dan corrigeren, en die zijn te trainen.»~~}
- p20: kader {++«Kansen voor wie de veiligheid verzorgt» · «Vroeg risico's inschatten met sfeermeting (p13) · meldingen mogelijk maken (p21) · stewards trainen als gastheer. Positieve veiligheid maakt het vakmanschap van stewards en beveiligers zichtbaarder, niet overbodig.»++}

### Doorkijkjes naar interesse *(deels doorgevoerd: p02, p03, p05, p20; overige nog open)*
| Pagina | Doorkijkje(s) |
|---|---|
| p02 | Bestaand blok «Meer weten» + {++«Past dit in beleid? →» (popup p03)++} |
| p03 | {++«Past dit in beleid? →» (popup Saint-Denis) · «Het onderzoek erachter →» (popup p29)++} |
| p05 | {++«Wat betekent dit voor stewards en beveiliging? →» (p20)++} |
| p13 | {++«Hoe werkt de techniek? →» (p14) · «Wat heeft de veiligheidsorganisatie eraan? →» (p21)++} |
| p15 | {++«Wat zeggen supporters zelf? →» (p17)++} |
| p22 | {++«Waarom werkt inrichting? →» (p08)++} |
| p26 | {++«Waarom een spel? →» (p07, automatische route)++} |

### Kernformuleringen en waar ze staan *(doorgevoerd in de HTML, 30-11)*
| Formulering | Pagina |
|---|---|
| «GRASS geeft gastvrijheid handen en voeten: een praktische invulling op de wedstrijddag.» + «Veiligheid aan de voorkant» | p03, popup «Positieve veiligheid en beleid» (met Saint-Denis) |
| «Geen rivier zonder oevers: handhaving blijft nodig. Maar verschuift de norm, dan zijn minder generieke, beperkende maatregelen nodig.» | p05, onder de schuif |
| «Handhaving blijft nodig; de manier waarop bepaalt of de groep meewerkt. Denk daarom niet alleen na over wát je doet, maar ook over hoe het optreden wordt ervaren.» | p06, popup Euro 2004 |
| «Een campagne maakt de norm zichtbaar … seizoen na seizoen.» | p10, lead |
| «…op groepsniveau, niet herleidbaar tot personen … een signaal om vroeg en gastvrij bij te sturen» | p13, lead |
| «Roken is kleine, alledaagse overlast, maar bepaalt mee wat op de tribune normaal voelt.» | p15, lead |
| «Positieve veiligheid maakt het vakmanschap van stewards en beveiligers zichtbaarder, niet overbodig.» | p20, kader «Kansen voor wie de veiligheid verzorgt» |
| «Technologie verschuift van detectie en controle naar het meten van beleving en fan-interactie. Weet vooraf wat binnen het voetbal mag: regelgeving, statuten …» | p26, Les uit de praktijk |
| «Zo werk je aan veiligheid aan de voorkant.» · vooroverleg en evaluatie | p28, Zo begin je |

### Goede praktijken en overige doorvoeringen *(doorgevoerd in de HTML, 1-12)*
| Pagina | Wijziging |
|---|---|
| p02 | Doel: «Bijdragen aan een positieve voetbalcultuur, gastvrij en veilig: … naast handhaving.» |
| p03 | Popup beleid: citaat «minder generieke beperkende maatregelen nodig» + kop «Goede praktijken» (verdrag: evalueren en uitwisselen; Nederland: succesvolle voorbeelden breder uitrollen) |
| p06 | Popup Euro 2004: «Ook het Verdrag van Saint-Denis noemt proportioneel optreden en dialoog met supporters.» |
| p12 | Inviting, Care & Comfort «bruikbaar in belevingsonderzoek onder stadionbezoekers» |
| p13 | Waarde «KNVB & beleid» → «Goede praktijken delen» (tooltip: sfeerdata laten zien wat werkt; verdrag vraagt evaluatie in het licht van goede praktijken) · knop «Wat heeft de veiligheidsorganisatie eraan? →» (p20) |
| p22 | «Waarom werkt inrichting? De automatische route naar gedrag →» (p07) |
| p26 | «Waarom een spel? Twee routes naar gedrag →» (p07) |
| p28 | Stap 5 «Meet, leer en deel» |
| p15 | Geen extra doorkijkje (link «→ Enquête» bestaat al) |

Nuance (bronnen): in de toelichtende nota volgen «minder generieke beperkende maatregelen» uit het weren van relschoppers (security); in GRASS uit een verschuiving van de norm. Zelfde uitkomst, andere route; dat is de aanvulling van GRASS.

### Wijzigingen 1-12 (middag) *(doorgevoerd in de HTML)*
- Pagina «Go Ahead Eagles in beeld» (oude p25) verwijderd: gelijk aan de video bij fan-interactie. Pagina's daarna één plek opgeschoven (fan-interactie nu p26–27, Zo begin je p28, canvas p29–30, Wie p31–33).
- Alle YouTube-video's (p01, p02, p16, p26, p27) openen nu in een popup met hybride afspelen (zie §1, Video's).

### Ethische verfijning *(doorgevoerd in de HTML, 01-12; per punt besproken)*
Bron: kritische ethische reflectie op GRASS (document onderzoeksteam; auteur bevestigen) en de bespreking daarvan. Verfijning van bestaande pagina's, geen nieuwe pagina; toon positief over technologie. Kern: monitoring meet op groepsniveau, niet herleidbaar (privacy by design); het dashboard signaleert, mensen beslissen.

| # | Pagina | Besluit en tekst |
|---|---|---|
| E1 | p13, lead | {~~«Naast de evaluatie achteraf geeft dat signalen tijdens de wedstrijd: vroeg en gastvrij bijsturen, en leren van wat goed gaat.»~>«…: op groepsniveau, niet herleidbaar tot personen. Zo zie je of gastvrije interventies werken, en krijgen [stewards](→ p20) tijdens de wedstrijd een signaal om vroeg en gastvrij bij te sturen.»~~} |
| E2 | p13, blok «Proactief handelen» | {~~«Bijvoorbeeld via een steward, de omroep of een LED-boodschap.»~>«Het dashboard signaleert, mensen beslissen: een steward, de omroep of een LED-boodschap.»~~} |
| E3 | p13, slogan | {--«Het publiek is een sensor.»--} verwijderd |
| E4 | p14, (i) Privacy by design | {++«Meet de groep, niet het individu. … geen spraakherkenning en geen koppeling met camera- of ticketgegevens. Er hoeft geen opname bewaard te worden: een sentimentscore per seconde volstaat. De data is bedoeld voor sfeer en evaluatie, niet voor opsporing.»++} *(«hoeft»: bewaren kan technisch wel; ontwerpkeuze)* |
| E5 | demo-dashboard (popup p13/p14), voetregel | «Het dashboard toont de stemming per vak, geen oordeel over de mensen in dat vak.» |
| E6 | p03, (i) bij de definitie | {++«Je kunt veiligheid op twee manieren zien: veiligheid ván risico's, door beheersing, en veiligheid óm samen een goede wedstrijd te maken, door er zelf vorm aan te geven. Positieve veiligheid hoort bij de tweede.»++} |
| E7 | p05, popup «Gastvrijheid als instrument» | {++Kop «De prijs van veiligheid» · «Collectieve maatregelen leggen de last van een kleine groep bij iedereen; gerichte maatregelen vragen dat je personen herkent. Positieve veiligheid richt zich vooral op wat je aan de voorkant kunt bereiken: de meerderheid draagt de norm die de minderheid corrigeert, en meten op groepsniveau laat zien of dat werkt. Het neemt de noodzaak van repressieve maatregelen niet weg, maar kan de omvang ervan wel beperken.»++} |
| E8 | p05, popup, deel «De dam» | {++«Weerstand groeit vooral waar inspraak ontbreekt. Wie supporters zeggenschap geeft, neemt een deel van die weerstand weg.»++} |
| E9 | p22, ontwerpprincipe hekken/signaalrood | Weggelaten (besluit gebruiker) |
| E10 | p22, lead | {~~«onbewust stuurt naar»~>«uitnodigt tot»~~} |
| E11 | p08, (i) publiciteitstoets | Weggelaten (besluit gebruiker) |
| E12 | p20, kader «Kansen» | {++«Training en bewustwording passen er het best bij: ze versterken de eigen verantwoordelijkheid.»++} |

**Niet meegenomen:** historische voorbeelden (Vriezenveen, Houten, Pont-de-l'Arche), strategie-indeling (eventueel later in het canvas), het 10%/90%-cijfer (geen bron).
**Besluit monitoring:** het dashboard signaleert, mensen beslissen (geen automatische real-time sturing).
**Conflict in de bronnen:** Project description.md noemt sentimentmonitoring en persuasieve technologie kernmethoden; de reflectie stelt dat techniek de eigen verantwoordelijkheid omzeilt. E1, E2 en E4 positioneren monitoring als meet- en signaleringsinstrument.

### Over het onderzoek: inhoud per hoofdstuk *(doorgevoerd in de HTML, v16)*
- Monitoring · Opzet: «Verkend met audio van veiligheidscamera's, met dank aan Go Ahead Eagles en Beekman Elektro.» · Status: «Technische haalbaarheid getoetst.» *(03-12)*
- «Een praatplaat ontwikkelen waarmee club, KNVB en partners interventies samen bespreken, en achterhalen waar de barrières en de kansen liggen.» *(voorstel 03-12)*
| Hoofdstuk | Pagina's | Status (zoals in de popup) | Wie (zoals in de popup) |
|---|---|---|---|
| Causale netwerken | p09 | Diagnose WP1; hulpmiddel; focusgroep stewards opgezet | Michael de Louwere, Danny Plass-Oude Bos, Brenda Groen |
| Guest journey | p11–12 | Uitgewerkt; enquête in plan van aanpak | Tessa Maassen, Brenda Groen |
| Monitoring | p13–14 | Technische haalbaarheid getoetst | Evander van Wolfswinkel, Dongying Wang, Wouter Teeuw |
| Rookvrij stadion | p15–19 | Enquête afgerond; video's gemaakt, effect niet gemeten | Studenten Smart Solutions; begeleiding Justin Meerenburgh, Danny Plass-Oude Bos; namen studenten |
| Stewards en melden | p20–21 | Focusgroep opgezet; meldconcepten nog niet in gebruik | Michael de Louwere |
| Interieur | p22–25 | Ontwerpconcepten | Brenda Groen, Justin Meerenburgh |
| Fan-interactie | p26–27 | Concepten, getoond in demo's; KNVB-regels nog niet helder | Alejandro Moreno Celleri, met Sorama |
| Interventiecanvas | p29–30 | Afgerond (2026) | C. Kaptein |

Opgeruimd: tekstlink «Over het onderzoek» (p17), knop en popup «Over het onderzoek» (p19), knop en popup «Zo zijn de video's gemaakt» (p16, inhoud nu onder Rookvrij), knop en popup «Over het onderzoek» (p29, inhoud nu onder Interventiecanvas). Verschoven om ruimte te maken: doorlinks p09 en p22 naast de knop; p15 slogan op één regel; p20 kader iets hoger, notitie naast de knop.

**Te controleren / aan te vullen**
- [ ] Monitoring: «getraind op bestaande, open crowd-audio; leert bij op eigen stadiondata» klopt nog? (eerder open punt: getraind op eigen stadionaudio?)
- [ ] Guest journey: is Tessa Maassen student of onderzoeker? Is de enquête uitgevoerd?
- [ ] Stewards: makers van de drie club-meldconcepten; is de focusgroep gehouden?
- [ ] Interieur: ontwerpers van de drie clubconcepten; bronvermelding posters (jaar).
- [ ] Fan-interactie: bron (rapport/demo) en jaar; «getest binnen het Sorama-ecosysteem» akkoord voor publicatie?
- [ ] Causale netwerken en stewards: jaartal WP1-documenten (nu 2025).
- [x] p33: De Boer e.a. (2013) en Pijls e.a. (2019, 2023) toegevoegd (v19).

### Bron Wolsink e.a. (2023) · *(doorgevoerd in de HTML, v18; p06 in de popup)*
Wolsink, J., Torre, E. van der, Esseveldt, J. van, & Ferwerda, H. (2023). *Van voetbalrellen leren: Een onderzoek naar modern voetbalgeweld en de tekortkomingen van en kansen voor de aanpak*. Bureau Beke, in opdracht van de Nationale Politie.

**Waarom wel.** Onderzoekers en politiemensen kennen het rapport; wie het weglaat, lijkt het niet te kennen of te ontwijken. Het rapport steunt drie onderdelen van het magazine met een bron die niet uit de hoek van gastvrijheid komt; dat maakt het overtuigender.
**Waarom voorzichtig.** Het citaat over gastvrijheid ondergraaft zonder context p05. Het rapport geeft alleen het perspectief van de politie. Het magazine is gericht op kansen.

| Pagina | Plek | Gebruik |
|---|---|---|
| p05 | popup «Gastvrijheid als instrument», onder «De prijs van veiligheid» | {++«Gastvrijheid als minder doen werkt niet: onderzoek naar het voetbalgeweld na corona laat zien dat met minder maatregelen ook de alertheid verdween (Wolsink e.a., 2023). Positieve veiligheid vraagt juist structurele inspanning: gastvrijheid als actief ontwerp.»++} |
| p06 | popup «Zelfde fans, ander optreden» (Euro 2004), of (i) | {++Een aanpak die op personen is gericht, is nooit genoeg, omdat groepsprocessen een belangrijke rol spelen (Wolsink e.a., 2023, p. 63).++} |
| p20 | (i) bij «Weerstand voorkomen» | {++Ongetrainde stewards ervaren moeite om adequaat op te treden (Wolsink e.a., 2023, p. 29).++} |
| p33 | Literatuur en beleid | {++Volledige verwijzing (zie boven)++} |
| p03 | — | Bewust **niet** gebruikt: botst direct met «minder generieke beperkende maatregelen»; het verschil in route (weren van relschoppers tegenover een verschuivende norm) staat al in de nuance-notitie bij §1 Kernformuleringen. |

- [x] Paginanummers en bewering gecontroleerd (gebruiker, 02-12).
- [x] p06: in de popup (aanname; geen antwoord).

## Inhoudsopgave

- p01 · Positieve Veiligheid — *Start*
- p02 · Waar staat GRASS voor? — *Waarom*
- p03 · Wat is positieve veiligheid? — *Waarom*
- p04 · Waarom voetbal zo heftig is — *Waarom*
- p05 · Gastvrijheid als instrument voor veiligheid — *Waarom*
- p06 · De kracht van de groep — *Waarom*
- p07 · Hoe ontstaat en verandert gedrag? — *Hoe*
- p08 · Ontwerpen voor gewenst gedrag — *Hoe*
- p09 · Causaal netwerk — *Hoe*
- p10 · Campagne — *Hoe*
- p11 · De reis van de supporter — *Hoe*
- p12 · Wat maakt of breekt de beleving? — *Hoe*
- p13 · Monitoring: sfeer meetbaar maken — *Wat · Monitoring*
- p14 · Audio monitoring: hoe werkt het? — *Wat · Monitoring*
-
- p15 · Samen naar een rookvrij stadion — *Wat · Rookvrij*
- p16 · Bewustzijnsvideo: roken — *Wat · Rookvrij*
- p17 · Hoe denken supporters over roken en het rookverbod? — *Wat · Rookvrij*
- p18 · Stille ergernis op de tribune — *Wat · Rookvrij*
- p19 · Bekend met het verbod betekent niet mee eens — *Wat · Rookvrij*
- p20 · Stewards als gastheer — *Wat · Stewards*
- p21 · Meld wat er gebeurt tijdens de wedstrijd — *Wat · Stewards*
- p22 · Interieur — *Wat · Interieur*
- p23 · De Rode Draad (FC Twente) — *Wat · Clubconcepten*
- p24 · De Adelaarsroute (Go Ahead Eagles) — *Wat · Clubconcepten*
- p25 · Verbinding (Heracles Almelo) — *Wat · Clubconcepten*
- p26 · Geef positief gedrag een podium — *Wat · Fan-interactie*
- p27 · Vier interventieconcepten — *Wat · Fan-interactie*
- p28 · Zo begin je — *Aan de slag*
- p29 · Canvas positieve veiligheid — *Aan de slag*
- p30 · Evaluatiecanvas invullen — *Aan de slag*
- p31 · Samen voor een gastvrij en veilig stadion — *Wie*
- p32 · De onderzoekers — *Wie*
- p33 · Projecten, publicaties en auteurs — *Wie*

---

## Start

Het miniatuurstadion als interactieve inhoudsopgave.

### p01 · Positieve Veiligheid

`pages/01-stadion.html` · Menutitel: «Het stadion (start)» · Status: review

**Kernboodschap:** Positieve veiligheid nodigt mensen uit tot gewenst gedrag; het stadion is de ingang tot alle onderdelen.

**Verhaal:** De startpagina is een interactieve inhoudsopgave: het miniatuurstadion toont alle onderdelen van positieve veiligheid op hun plek (monitoring, communicatie, stewards, interieur, supporters). Elke pin opent het bijbehorende hoofdstuk; «Start het magazine» leidt naar «Waar staat GRASS voor?» (p02).

#### Inhoud (letterlijk)
- «E-magazine · Project GRASS»
- «Positieve Veiligheid»
- «Hoe nodig je mensen uit tot gewenst gedrag?»
- Knop «ⓘ Over dit e-magazine» linksboven, direct naast de kicker «E-magazine · Project GRASS» (kleine ghost-knop, zelfde stijl als de kicker) → popup «Over dit e-magazine»: «Voor iedereen die werkt aan een veilige en gastvrije wedstrijddag: van veiligheidscoördinator tot clubmedewerker en beleidsmaker. Dit magazine laat zien wat Positieve Veiligheid betekent en hoe je supporters uitnodigt tot gewenst gedrag, met concrete voorbeelden van drie clubs.» *(v22, voorstel 2)*
- «Start het magazine →» · «Fan-interactie» · «Communicatie» · «Rookvrij» · «Interieur» · «Guest journey» · «Interventiecanvas» · «Stewardtraining» · «Audio» · «Monitoring» · «Rivier & dam» · «Melden» · «Gewenst gedrag» · «Rookenquête»

#### Interactie en verborgen inhoud
**Pins (hotspots) met labels** op het stadion; elke pin heeft een tooltip en springt naar een pagina. **Rookvrij-sticker** op de muur onder «Vanzelfsprekend» → rookenquête. De stadionfoto zoomt langzaam (30 s).
- **Tooltips:**
  - «Interventiecanvas»: «Interventiecanvas → pagina 27»
  - «Stewardtraining»: «Stewardtraining: stewards als gastheren → pagina 18»
  - «Fan-interactie»: «Scorebord: audio-gamificatie → pagina 25»
  - «Communicatie»: «Campagne maakt de norm zichtbaar → pagina 10» *(v18)*
  - «Audio opnemen»: «Microfoons per tribune: hoe werkt het? → pagina 12»
  - «Monitoring»: «Monitoring: sfeer meetbaar maken → pagina 11»
  - «Rookvrij stadion»: «Tribune: samen naar een rookvrij stadion → pagina 14»
  - «Interieur»: «Vak 317-318: interieurontwerp → pagina 20»
  - «Rivier en dam»: «Gewenst gedrag vanzelfsprekend: de rivier en de dam → pagina 4»
  - «Guest journey»: «Supporters: de guest journey → pagina 9»
  - «Meldinstrument»: «Steward: meld wat er gebeurt → pagina 19»
  - «Gewenst gedrag»: «Gewenst gedrag: positieve veiligheid → pagina 3»
  - «Rookenquête»: «Rookvrij stadion: de rookenquête onder supporters → pagina 15»

#### Links (uit)
- «Start het magazine →» → p02
- Overige links: zie de tooltips hierboven.

#### Media
- `stadion-miniatuur-v2.jpg` · alt: «Miniatuurstadion met de onderdelen van positieve veiligheid: monitoring, interventiecanvas, stewardtraining, supporters en gewenst gedrag»
- `icoon-rookvrij.png`

#### Theorie & bronnen
- Magazine_V1.pptx, dia 6 (titel en onderkop)
- Beeld: miniatuurstadion (stadion-miniatuur-v2.jpg, aangeleverd 2026-11)
- Sticker: campagnebeeld «Rookvrij · Op weg naar een rookvrije generatie» (aangeleverd 2026-11-27)

#### Open punten
- [ ] Herkomst en rechten van het stadionbeeld en het campagnebeeld «Rookvrije Generatie» vermelden?

---

## Waarom

Het probleem, de visie en het kernidee: gastvrijheid als instrument voor veiligheid.

#### Wijzigingslog
- 2026-12-01: knop «▶ Bekijk de GRASS-video ↗» naast «Start het magazine» (YouTube https://youtu.be/zJYcu2_8h5o, opent in nieuw tabblad). *(doorgevoerd in de HTML)*

### p02 · Waar staat GRASS voor?

`pages/02-over-grass.html` · Menutitel: «Over GRASS: waarom dit project» · Status: review

**Kernboodschap:** GRASS ontwikkelt met de clubs interventies die uitnodigen tot gewenst gedrag, naast handhaving, omdat alleen handhaving weerstand kan oproepen.

**Verhaal:** Opent het «Waarom»: de afkorting, het probleem (harde handhaving → weerstand → minder beleving en bezoekers) en het doel. De spiraal laat zien hoe een negatieve spiraal van controle kan omslaan in een positieve spiraal. Het blok «Meer weten?» nodigt uit verder te lezen en verwijst naar de visie (p03), de aanpak (p08), het canvas (p29) en naar de mensen achter het project (p31–p33). Leidt naar de definitie (p03).

#### Inhoud (letterlijk)
- «Waarom» · «Over het project» · «Waar staat GRASS voor?» · «G Gastvrij» · «R Respectvol» · «A gedrAg» · «S Supporters» · «S Stadions» · «De uitdaging»
- «Voetbalclubs willen een levendige, gastvrije sfeer én een veilig stadion. Handhaving blijft nodig. Maar ligt de nadruk alleen daarop, dan roept dat bij supporters soms extra weerstand op. Dat gaat ten koste van de veiligheidsbeleving en het plezier van andere bezoekers, en leidt tot dalende toeschouwersaantallen.»
- «Het doel»
- «Bijdragen aan een positieve voetbalcultuur, gastvrij en veilig: samen met de clubs interventies ontwikkelen die supporters uitnodigen tot gewenst gedrag, naast handhaving, en die klaarmaken voor de praktijk.» *(v18)*
- «Looptijd» · «1 september 2024 – 31 december 2026»
- «Nu vaak Negatieve spiraal»
- «Beperkende maatregelen» · «Vrijheid voelt beperkt» · «Weerstand bij supporters» · «Spanning en incidenten»
- «Gastvrijheid en vertrouwen»
- «Veilig gevoel»
- «Betrokkenheid en verantwoordelijkheid»
- «Beter gedrag, betere sfeer»
- «Draai de spiraal om ↻» · 
- «Meer weten over positieve veiligheid?»
- «Wat is positieve veiligheid? →» (p03) · «Ontwerpen voor gewenst gedrag →» (p08) · «Aan de slag met het evaluatiecanvas →» (p29)
- «Wie zitten erachter?» · «De partners →» (p31) · «De onderzoekers →» (p32) · «Projecten en publicaties →» (p33)
- Logostrook (klein, grijswaarden, klikbaar → p31): Saxion · Windesheim · Heracles Almelo · FC Twente · Go Ahead Eagles
- «Mogelijk gemaakt door Regieorgaan SIA (RAAK-mkb), met hogescholen, clubs en partners»

#### Interactie en verborgen inhoud
**Spiraal** (eigen widget): start als «Negatieve spiraal» (4 rode stappen); knop «Draai de spiraal om ↻» toont de «Positieve spiraal» (4 groene stappen) en terug. Bij binnenkomst altijd negatief. 

#### Links (uit)
- «Monitoren Sentiment en groepsgedrag op de tribune meten met technologi» → p13
- «Betrekken Fans interactief betrekken om de fanbeleving te verhogen» → p26
- «Nudgen Gedrag positief en niet-dwingend sturen» → p10
- «Mogelijk gemaakt door SIA (RAAK-mkb), met hogescholen, clubs en partne» → p31

#### Media
- Geen.

#### Theorie & bronnen
- Project description.md (aanleiding, doelstelling, methode)
- Positive Safety.md, §1.5 «De versterkende spiraal»
- Partners.md (financier SIA, RAAK-mkb)

#### Open punten
- [x] Punt 1: blok «Meer weten?» en logostrook doorgevoerd. Nog open: (a) blok «Meer weten?» met links naar p03/p08/p29 en p31–p33; (b) kleine logostrook van hogescholen en clubs → p31; (c) contactpersoon/projectleider met e-mail (aanleveren); (d) projectwebsite of Publinova-pagina (aanleveren).
- [ ] «Aanpak»-kaarten (monitoren, betrekken, nudgen) vervallen; dit staat nu uitgewerkt op p08.
- [ ] Stappen van de negatieve spiraal zijn een samenvatting van Project description.md en de rivier/dam-tekst: ter review.

#### Wijzigingslog
- 2026-12-01: link «▶ De GRASS-video ↗» in het blok «Meer weten» (https://youtu.be/zJYcu2_8h5o). *(doorgevoerd in de HTML)*
- 2026-11-30 · Aanpak-blok verwijderd; looptijd en uitnodiging «Meer weten?» toegevoegd *(doorgevoerd in de HTML)*


### p03 · Wat is positieve veiligheid?

`pages/03-visie.html` · Menutitel: «Positieve veiligheid» · Status: review

**Kernboodschap:** Positieve veiligheid benadert supporters als partners, niet als risico, en rust op vijf samenhangende bouwstenen.

**Verhaal:** Geeft de definitie, de kernboodschap en de vijf bouwstenen van positieve veiligheid. De bouwstenen vormen de kapstok voor de rest van «Waarom»: zorg en rechtvaardigheid wijzen vooruit naar de rivier en de dam (p05), verbondenheid en zelfregulering naar de kracht van de groep (p06), en gewenst gedrag naar de vier wegen (p08). De voor/na-schuif nodigt uit het stadion als geheel te bekijken.

#### Inhoud (letterlijk)
- «Waarom» · «Visie»
- «Wat is positieve veiligheid?»
- «Positieve veiligheid is het actief creëren van een gastvrije stadionervaring waarbij supporters niet worden benaderd als een risico dat beheerst moet worden, maar als actieve partners in het realiseren van daadwerkelijke veiligheid en sfeer.»
- «De 5 bouwstenen»
- Icoon + titel per bouwsteen, zonder nummer: [schakels] «Verbondenheid» · [hart] «Zorg & omgeving» · [handen samen] «Zelfregulering» · [weegschaal] «Rechtvaardigheid» · [duim omhoog] «Gewenst gedrag» *(v22)*
- «⇆» · «De schets» · «Het beeld»
- «Waarom een schets? Ontwerp eerst de gewenste situatie, en zie hoe alles samenhangt.» *(v22)*

- Zichtbaar op elke bouwsteen-kaart (groter, 5 naast elkaar of 2 rijen):
  - «01 Verbondenheid» · «Gedeelde clubidentiteit als kracht»
  - «02 Zorg & omgeving» · «Een schone, overzichtelijke omgeving en benaderbare stewards»
  - «03 Zelfregulering» · «Supporters als mede-eigenaar van afspraken»
  - «04 Rechtvaardigheid» · «Proportioneel, transparant en respectvol optreden»
  - «05 Gewenst gedrag» · «Stimuleren en belonen, met oog voor herstel»

#### Interactie en verborgen inhoud
**Vijf bouwstenen als accordeon**: klik op een bouwsteen en de uitleg en de link klappen open onder de titel (één tegelijk open). De teksten hieronder blijven gelijk; «Popup» wordt «Accordeon-inhoud». *(v22)* **Voor/na-schuif** «De schets» ↔ «Het beeld» (sleep of ←/→). 
- **Popup** «Bouwsteen 01 · Verbondenheid & gemeenschapszin» (via «01 Verbondenheid»):
  - «Positieve veiligheid vertrekt vanuit geborgenheid en betrokkenheid binnen een gemeenschap. In het stadion is de gedeelde clubidentiteit een grote kracht: behandel supporters niet als anonieme risicogroep, maar versterk het gezamenlijke wij-gevoel.»
  - «→ De kracht van de groep»
- **Popup** «Bouwsteen 02 · Zorg & een gastvrije omgeving» (via «02 Zorg & omgeving»):
  - «Veiligheid gaat ook over actieve zorg voor mens en ruimte. Een schone, goed verlichte en overzichtelijke stadionomgeving met aanspreekbare stewards verlaagt stress en de agressiedrempel.»
  - «→ De rivier en de dam»
- **Popup** «Bouwsteen 03 · Participatie & zelfregulering» (via «03 Zelfregulering»):
  - «Supporters en supportersverenigingen vroegtijdig betrekken bij sfeeracties en afspraken versterkt het zelfoplossend vermogen. Als supporters mede-eigenaar zijn, spreken ze elkaar op de tribune eerder aan op wangedrag.»
  - «→ De kracht van de groep»
- **Popup** «Bouwsteen 04 · Vertrouwen & procedurele rechtvaardigheid» (via «04 Rechtvaardigheid»):
  - «Proportioneel, transparant en respectvol optreden door stewards en politie is cruciaal. Door uit te leggen waarom een maatregel nodig is en wat wél kan, accepteren supporters gezag sneller en voorkom je weerstand.»
  - «→ De rivier en de dam»
- **Popup** «Bouwsteen 05 · Focus op gewenst gedrag & herstel» (via «05 Gewenst gedrag»):
  - «Verschuif de aandacht van alleen verbieden en straffen naar het zichtbaar stimuleren en belonen van gewenst gedrag, met oog voor herstelgesprekken of positieve alternatieven als het toch misgaat.»
  - «→ Ontwerpen voor gewenst gedrag»
  - «Positieve veiligheid begint niet bij één maatregel, maar bij overzicht. Een schets dwingt je een stap terug te zetten: hoe hangen gastvrijheid, communicatie, monitoring en gedrag in het stadion met elkaar samen?»
  - «Het uitgewerkte beeld is één invulling van dat geheel. De schets is een uitnodiging: pak pen en papier en schets je eigen stadion . Waar stroomt gewenst gedrag vanzelf, als een rivier? En waar ontstaat een dam?»
  - «Naar de rivier en de dam →»

- **Popup** via knop «Past dit in beleid? Gastvrijheid als pijler →» (linksonder), titel «Positieve veiligheid en beleid»:
  - «Positieve veiligheid is in beleid geen onbekende. Het Verdrag van de Raad van Europa inzake een integrale benadering van **veiligheid, beveiliging en gastvrijheid** bij voetbalwedstrijden (Saint-Denis, 2016) wil af van een aanpak die alleen om geweld draait: de drie horen bij elkaar. Nederland ziet het verdrag als bevestiging van het beleid voor toegankelijk, gastvrij en veilig voetbal, en wil een meer op service en gastvrijheid gericht supportersbeleid. Dan zijn «minder generieke beperkende maatregelen nodig».»
  - «Goede praktijken» · «Het verdrag vraagt om strategieën te evalueren in het licht van goede praktijken, en die uit te wisselen. Nederland wil succesvolle voorbeelden breder uitrollen. Daar draagt GRASS aan bij: met praktijkvoorbeelden van drie clubs en met data over wat werkt.»
  - «Wat GRASS toevoegt» · «GRASS geeft gastvrijheid handen en voeten: een praktische invulling op de wedstrijddag. Door de norm zichtbaar te maken en gastvrijheid vanzelfsprekend, verschuift het gedrag. Dan zijn er minder generieke, beperkende maatregelen nodig. Veiligheid aan de voorkant.»
  - Bronnen: Raad van Europa (2016), CETS nr. 218 (Trb. 2016, 111; Trb. 2017, 43) · Kamerstukken II 2019–2020, 35 342, nr. 1 (toelichtende nota; Raad van State W16.19.0239: art. 2 onderdeel c en art. 4 lid 4 over goede praktijken, art. 3 onderdeel f over evenwicht in maatregelen, art. 9 over proportionele interventie en dialoog).

#### Links (uit)
- «→ De kracht van de groep» → p06
- «→ De rivier en de dam» → p05
- «→ Ontwerpen voor gewenst gedrag» → p08
- «Naar de rivier en de dam →» → p05

#### Media
- `stadion-schets.jpg` · alt: «Handgetekende schets van het stadion met monitoring, supporters en gewenst gedrag»
- `stadion-miniatuur-v2.jpg` · alt: «Gevisualiseerd miniatuurstadion»

#### Theorie & bronnen
- Magazine_V1.pptx, dia 3–5 (schets, definitie, kernboodschap)
- Vijf bouwstenen: naar Schuilenburg & Van Steden (literatuur over positieve veiligheid), via voorstel 2026-11-30
- Uitleg «Waarom een schets?»: nieuw geschreven op 2026-11-30

#### Open punten
- [x] Ratificatiedatum niet nodig: de popup claimt alleen dat Nederland het verdrag ziet als bevestiging van het beleid (toelichtende nota, Kamerstukken II 2019–2020, 35 342). De Nederlandse titel noemt «service» letterlijk «gastvrijheid», een sterke brug naar GRASS.
- [ ] «Wat is nieuw»: stelling «in beleid bekend, in de praktijk van Nederlandse clubs nog niet ingevoerd» onderbouwen met de interviews.
- [ ] Punt 6: bouwstenen groter op de pagina (ruimte van het vervallen kernboodschap-blok); korte omschrijving zichtbaar op de kaart, uitleg in de popup.
- [ ] Punt 5: de definitie staat alleen op p03; de inhoudelijke herhaling zat in de kernboodschap (vervalt).
- [ ] Volledige literatuurverwijzing Schuilenburg & Van Steden aanleveren en op p33 opnemen; tot dan geen auteursnamen op de pagina.
- [ ] Menutitel «Positieve veiligheid» wijkt af van de paginatitel «Wat is positieve veiligheid?»: welke geldt?

#### Wijzigingslog
- 2026-11-30 · Kernboodschap-blok verwijderd; bouwstenen groter met korte omschrijving *(doorgevoerd in de HTML)*
- 2026-11-30 · Vijf bouwstenen toegevoegd (klikbare kaarten met popups); kernboodschap compacter.

### p04 · Waarom voetbal zo heftig is

`pages/04-voetbal-heftig.html` · Menutitel: «Waarom voetbal zo heftig is» · Status: concept

**Kernboodschap:** Voor veel supporters is de club een deel van hun identiteit. Dat maakt emoties groot, maar verlies leidt niet vanzelf tot tumult: verwachting en context bepalen het risico.

**Verhaal:** Volgt op de definitie (p03) en verklaart waarom het in het stadion zo snel kan oplopen: identiteit, wij-zij en gedeelde emotie. De uitslag-schakelaar nuanceert het beeld dat verlies altijd tot problemen leidt. Sluit af met de kans: dezelfde binding is de kracht van de groep (p06). Daarna volgt de rivier en de dam (p05).

#### Inhoud (letterlijk)
- «Waarom» · «Clubidentiteit» · «Waarom voetbal zo heftig is» (accent: «heftig»)
- «Voor veel supporters is de club een deel van wie ze zijn. Wat de club overkomt, voelt alsof het hén overkomt.»
- Drie regels met icoon:
  - «De club is wie ik ben» · «Winst voelt als persoonlijke winst: ‘wíj hebben gewonnen’.»
  - «Wij tegen zij» · «Rivaliteit maakt de groep hechter. De ander, of het nu de tegenstander, de scheidsrechter of het gezag is, wordt al snel ‘zij’.»
  - «Samen voelen» · «In een volle tribune versterken emoties elkaar: vreugde én frustratie.»
- Paneel «Na het laatste fluitsignaal» · knoppen «Gewonnen» / «Verloren, zoals verwacht» / «Onverwacht verloren»; balk van «Weinig extra risico» tot «Meer risico op agressie»:
  - Gewonnen: «Trots en vreugde. Supporters laten zich graag zien met hun club.»
  - Verloren, zoals verwacht: «Teleurstelling, maar weinig extra risico.»
  - Onverwacht verloren: «Frustratie piekt. Het risico op agressie neemt toe, zeker als er al spanning, rivaliteit of drank in het spel is.»
- «Verlies leidt dus niet vanzelf tot tumult. Het verschil zit in de verwachting, en in de context.»
- Link: «Die sterke binding is ook een kans: De kracht van de groep →»

#### Interactie en verborgen inhoud
- **Uitslag-schakelaar** (eigen widget): drie standen, balk en tekst wisselen.
- **(i) bij «De club is wie ik ben»:** «Supporters ontlenen eigenwaarde aan het succes van hun club en laten zich daar graag mee zien (‘basking in reflected glory’; Cialdini et al., 1976). Hoe sterker de identificatie, hoe heftiger de reactie (Wann, 2006).»
- **(i) bij de nuance:** «Card & Dahl (2011) vonden meer geweld na een onverwacht verlies; een verlies dat werd verwacht of een nipte wedstrijd had weinig effect, en een onverwachte winst ook. Let op: het gaat om Amerikaans onderzoek naar huiselijk geweld rond NFL-wedstrijden, een indicatie en geen direct bewijs voor gedrag in het stadion.»

#### Links (uit)
- «De kracht van de groep →» → p06

#### Media
- Drie inline SVG-iconen (schild, twee personen, golflijn).

#### Theorie & bronnen
- BIRGing · Cialdini, R. B., Borden, R. J., Thorne, A., Walker, M. R., Freeman, S., & Sloan, L. R. (1976). Basking in reflected glory: Three (football) field studies. *Journal of Personality and Social Psychology, 34*(3), 366–375.
- Teamidentificatie en agressie · Wann, D. L. (2006). The causes and consequences of sport team identification. In A. A. Raney & J. Bryant (Eds.), *Handbook of Sports and Media* (pp. 331–352). Erlbaum.
- Onverwacht verlies · Card, D., & Dahl, G. B. (2011). Family violence and football: The effect of unexpected emotional cues on violent behavior. *Quarterly Journal of Economics, 126*(1), 103–143.
- Aanvullend (in de projectbronnen): Campbell, Aiken & Kent (2004) over BIRFing/CORFing; sociale identiteitstheorie (Tajfel & Turner, 1979).

#### Open punten
- [ ] Bronvermelding Cialdini (1976) en Wann (2006) controleren (titel, pagina's); de laatste komt uit mijn eigen kennis.
- [ ] Is «Samen voelen» (emotiebesmetting in de menigte) voldoende onderbouwd, of een bron toevoegen?

#### Wijzigingslog
- 2026-11-30: nieuwe pagina op verzoek (clubidentiteit, genuanceerde verliesclaim). *(doorgevoerd in de HTML)*

### p05 · Gastvrijheid als instrument voor veiligheid

`pages/05-rivier-dam.html` · Menutitel: «De rivier en de dam» · Status: review

**Kernboodschap:** Gastvrijheid is geen tegenhanger van veiligheid, maar een instrument om veiligheid te borgen.

**Verhaal:** Gedrag in een stadion stroomt als een rivier. Een dam (restrictieve maatregelen) houdt het tegen, maar bouwt druk op tot een doorbraak. Positieve veiligheid geeft gedrag een bedding: vroeg kleine signalen zien, leren van wat goed gaat en gewenst gedrag vanzelfsprekend maken. Volgt op de definitie (p03) en legt de basis voor «De kracht van de groep» (p06) en Monitoring (p13).

#### Inhoud (letterlijk)
- Kicker: «Waarom» · «Gastvrijheid als instrument»
- Titel: «Gastvrijheid als instrument voor veiligheid» (accent: «instrument voor veiligheid»)
- Rivier: «Proactief · Positieve veiligheid» · «De rivier»
  - «Subtiele signalen, vroeg» · «Leren van elke verandering» · «Goed gedrag vanzelfsprekend maken»
- Dam: «Reactief · Restrictieve veiligheid» · «De dam»
  - «Beperkingen wekken weerstand» · «Incidenten, laat» · «Alleen leren van escalaties»
- Hint: 

#### Interactie en verborgen inhoud
- **Schuif rivier ↔ dam**: start op de dam en beweegt bij binnenkomst naar de rivier (zoals de morph in de pitch). Slepen of ←/→; niet voorbij de dam. 
- **Tooltips (ⓘ) per bullet:**
  - «Subtiele signalen, vroeg»: «Veranderingen in sfeer en gedrag gaan vaak vooraf aan escalaties. Wie subtiele signalen monitort, kan vroeg en licht bijsturen.»
  - «Leren van elke verandering»: «Monitor positieve én negatieve veranderingen. Alleen zo leer je wat werkt, en wat escalaties voorkomt.»
  - «Goed gedrag vanzelfsprekend maken»: «Heldere communicatie maakt gewenst gedrag de norm. Dat verkleint de kans op strenge, restrictieve maatregelen achteraf.»
  - «Beperkingen wekken weerstand»: «Maatregelen die de ervaren vrijheid beperken, roepen weerstand op. Zo ontstaat een negatieve spiraal.»
  - «Incidenten, laat»: «Escalaties worden doorgaans goed gemonitord, maar dan grijp je altijd laat in.»
  - «Alleen leren van escalaties»: «Wie alleen escalaties registreert, leert niet wat ze had kunnen voorkomen.»
- **Popup** via knop «Achtergrond: gastvrijheid als instrument →», titel «Gastvrijheid als instrument voor veiligheid»:
  - «Gastvrijheid wordt vaak gezien als tegenhanger van veiligheid. Het kan juist een instrument zijn om veiligheid te borgen.»
  - «De dam: reactief en restrictief» · «Maatregelen die de ervaren vrijheid beperken, roepen weerstand op; in de psychologie heet dit *reactantie* (Brehm, 1966). Dat ligt niet aan wie handhaaft: het is een mechanisme. Zo ontstaat een negatieve spiraal: meer weerstand vraagt om strengere maatregelen. Escalaties worden doorgaans goed gemonitord, maar dan grijp je altijd laat in. En wie alleen escalaties registreert, leert niet wat ze had kunnen voorkomen.»
  - «De rivier: proactief en positief» · «Veranderingen in sfeer en gedrag gaan vaak vooraf aan escalaties. Door die subtiele signalen te monitoren, kun je vroeg en licht bijsturen. Monitor daarbij positieve én negatieve veranderingen: alleen zo leer je wat werkt. Heldere communicatie maakt gewenst gedrag vanzelfsprekend en verkleint de kans op strenge, restrictieve maatregelen achteraf.»
  - «De prijs van veiligheid» · «Collectieve maatregelen leggen de last van een kleine groep bij iedereen; gerichte maatregelen vragen dat je personen herkent. Positieve veiligheid richt zich vooral op wat je aan de voorkant kunt bereiken: de meerderheid draagt de norm die de minderheid corrigeert, en meten op groepsniveau laat zien of dat werkt. Het neemt de noodzaak van repressieve maatregelen niet weg, maar kan de omvang ervan wel beperken.» *(E7, al in de HTML)*
  - Onder «De prijs van veiligheid»: «Gastvrijheid als minder doen werkt niet: onderzoek naar het voetbalgeweld na corona laat zien dat met minder maatregelen ook de alertheid verdween (Wolsink e.a., 2023). Positieve veiligheid vraagt juist structurele inspanning: gastvrijheid als actief ontwerp.» *(v18)*
#### Links (uit)
- «Positief gedrag bekrachtigen met fan-interactie →» → p26 (onderaan, als doorlink) *(v22)*

#### Media
- `rivier.jpg`, `dam.jpg` · CVD_GRASS-pitch.pptx, dia 2–3 · alt: «Getekende rivier die vrij door het landschap stroomt» / «Getekende stuwdam waartegen het water opbeukt»

#### Theorie & bronnen
- Reactantie · Brehm, J. W. (1966). *A theory of psychological reactance*. Academic Press.
- Leren van wat goed gaat (Safety-II) · uitgewerkt op p13.
- Nudging, «goed gedrag vanzelfsprekend maken» · Positive Safety.md, pijler 1.
- Gastvrijheid is niet «minder doen» (popup) · Wolsink, J., Torre, E. van der, Esseveldt, J. van, & Ferwerda, H. (2023). *Van voetbalrellen leren: Een onderzoek naar modern voetbalgeweld en de tekortkomingen van en kansen voor de aanpak*. Bureau Beke, in opdracht van de Nationale Politie. *(v18)*

#### Open punten
- [ ] Punt 1: Brehm (1966) staat al in de popup «Achtergrond»; volledige bronvermelding onderaan die popup toevoegen.
- [ ] Bron voor «Veranderingen in sfeer en gedrag gaan vaak vooraf aan escalaties».
- [ ] Herkomst van de rivier/dam-metafoor (pitch CVD Nederland) vermelden?
- [ ] ESIM-popup: «Zichtbaar en zwaar optreden, dat al snel de hele groep raakt» is de interpretatie van Stott e.a.; de GNR-commandant claimde zelf een zachte aanpak (Portugal Resident, juni 2004). Formulering akkoord?
- [ ] Stott et al. (2007) eventueel opvragen voor paginanummers en details Albufeira.
- [ ] Link naar p13 Monitoring toevoegen vanuit «Subtiele signalen, vroeg»?

#### Bouwnotities
Slider `#p03-rd` (custom.js «p03: river & dam», A = 576, B = 1152, clamp = B) · popup `#p05-theorie` · popup `#p05-esim` (custom.js «p05: verdieping ESIM», stijl `.es-*`, schakelaar via `data-es`) · stijl `.rd*`.

#### Wijzigingslog
- 2026-11-30 · «middel» → «instrument»; symposium- en contactblok verwijderd; theorie als tooltips en popup; schuif begrensd.
- 2026-11-30 · Verdieping ESIM/Euro 2004 toegevoegd als popup (extern onderzoek, geen eigen pagina); bronnen geverifieerd in Stott et al. (2008) en (2012). *(doorgevoerd in de HTML)*

### p06 · De kracht van de groep

`pages/06-gastvrijheid.html` · Menutitel: «De kracht van de groep» · Status: review

**Kernboodschap:** Een kleine groep is lastig direct te controleren; positieve veiligheid benut het overgrote deel van de supporters, hun clubidentiteit en zelfregulering om de norm van binnenuit te dragen.

**Verhaal:** Sluit «Waarom» af met de vraag hoe je de kleine groep bereikt die problemen veroorzaakt. Hard ingrijpen in een volle tribune raakt omstanders en voedt wij-zij-denken. Door juist de grote meerderheid als partner te benaderen, ontstaan informele controle (het «buurman-effect») en een wij-gevoel dat gedrag positief meetrekt. Bewust zonder percentage: het gaat om de gedachte. Leidt naar «Hoe» (p08).

#### Inhoud (letterlijk)
- «Waarom» · «Groepsdynamiek» · «De kracht van de groep»
- «In een vol stadion schuilt een kleine groep relschoppers vaak midden in de massa. Direct ingrijpen in een volle tribune is lastig: ook omstanders voelen zich geraakt en scharen zich dan tegen het gezag.»
- «Positieve veiligheid draait die dynamiek om. Door de grote meerderheid serieus te nemen, wordt de groep zelf de sterkste kracht voor veiligheid.»
- «Kerngedachte»
- «Supporters zijn geen probleem dat beheerst moet worden, maar medescheppers van een fijne, veilige en gastvrije stadionervaring.»
- «Het overgrote deel»
- «van de supporters komt voor de sfeer en veroorzaakt geen problemen. Zij vormen de kritieke massa die de norm draagt.»
- «Toon iedereen»
- «Waarom de groep werkt»
- «01» · «Kritieke massa» ·  · «02» · «Het buurman-effect» · «03» · «Wij-gevoel benutten»
- «Hoe ontstaat gedrag eigenlijk? Twee routes naar gedrag →»

#### Interactie en verborgen inhoud
**Puntenwolk** (eigen widget): start met alleen de kleine groep (8 rode stippen van 160); knop «Toon iedereen» toont de hele tribune, daarna «Toon de kleine groep». Tooltip op de knop. **Drie flipkaarten** over groepsmechanismen.
- **Achterkant flipkaart:**
  - «Gedrag in een menigte verspreidt zich via imitatie. Zodra een zichtbare meerderheid gewenst gedrag laat zien, wordt dat vanzelf de norm op de tribune.»
  - «Boetes en verboden roepen weerstand op. Supporters die elkaar aanspreken, bijvoorbeeld op roken, hebben meer effect, zeker als de regels gedragen worden.»
  - «Een sterke clubidentiteit is nu vaak een barrière tegen gezag (wij-zij). Door supporters als mede-eigenaar te betrekken, zet je diezelfde trots in vóór een veilig en gastvrij stadion.»
- **Tooltips:**
  - «Toon iedereen»: «Richt je maatregelen op de grote meerderheid, zodat zij de sfeer en de norm dragen.»

- **Popup (verdieping, extern onderzoek)** via inline link «Zo bleek op Euro 2004 →» achter de eerste alinea; titel «Zelfde fans, ander optreden», grootte m:
  - «Verdieping · extern onderzoek»
  - «Op Euro 2004 in Portugal kregen dezelfde Engelse supporters met twee politieaanpakken te maken. Het verschil zat niet in de fans, maar in het optreden.»
  - Schakelaar «Laag profiel» (Lissabon · PSP) / «Hoog profiel» (Albufeira · GNR); vier regels (laag | hoog):
    - Optreden: «Op de achtergrond en aanspreekbaar; alleen gericht ingrijpen bij wie de fout ingaat.» | «Zichtbare ME die optreedt tegen de groep als geheel.»
    - Ervaring: «Fans voelen zich gefaciliteerd en vinden het optreden terecht.» | «Fans vinden het optreden onterecht en ongericht.»
    - De groep: «Fans spreken elkaar aan; relschoppers raken geïsoleerd.» | «Fans die eerst niets deden, raken betrokken bij het conflict.»
    - Uitkomst: «Geen grote rellen, terwijl er wél hooligans waren.» | «Twee nachten rellen.»
  - «Hoe supporters zich als groep gedragen, hangt dus af van hoe ze behandeld worden. In de wetenschap heet dit het *Elaborated Social Identity Model* (ESIM).»
  - «Ook Nederlands onderzoek in opdracht van de politie concludeert dat een aanpak die op personen is gericht nooit genoeg is, omdat groepsprocessen een belangrijke rol spelen (Wolsink e.a., 2023, p. 63).» *(v18)*
  - Bronnen onderaan (zie Theorie & bronnen).

#### Links (uit)
- «Hoe ontstaat gedrag eigenlijk? Twee routes naar gedrag →» → p07

#### Media
- Geen.

#### Theorie & bronnen
- ESIM / Euro 2004 (popup) · Stott, C., Adang, O., Livingstone, A., & Schreiber, M. (2007). Variability in the collective behaviour of England fans at Euro2004. *European Journal of Social Psychology, 37*(1), 75–100. https://doi.org/10.1002/ejsp.338 (PSP: laag profiel, informatiegestuurd, proportioneel en gericht vs. GNR: hoog profiel, reactief, algemeen gericht, ca. p. 78–79; zelfcorrectie in Lissabon en escalatie in Albufeira, ca. p. 83–84; fans ervaren PSP als faciliterend, ca. p. 86; GNR-optreden ervaren als onterecht en ongericht, ca. p. 88). Aanvullend: Stott et al. (2008), *Psychology, Public Policy, and Law, 14*(2), 115–141, https://doi.org/10.1037/a0013419. Clubvoetbal: Stott, Hoggett & Pearson (2012), *British Journal of Criminology, 52*(2), 381–399, https://doi.org/10.1093/bjc/azr076.
- Groepsprocessen in Nederland (popup) · Wolsink, J., Torre, E. van der, Esseveldt, J. van, & Ferwerda, H. (2023). *Van voetbalrellen leren: Een onderzoek naar modern voetbalgeweld en de tekortkomingen van en kansen voor de aanpak*. Bureau Beke, in opdracht van de Nationale Politie. p. 63. *(v18)*
- Magazine_V1.pptx, dia 7 (oorspronkelijke pagina «Gastvrijheid als veiligheid»)
- Positive Safety.md (kerngedachte; «het overgrote deel»; buurman-effect; wij-fenomeen)
- Voorstel «De kracht van de groep» (2026-11-30)

#### Open punten
- [ ] Punt 4: «Het overgrote deel» niet in groen maar in de huisstijl: inkt met gele markering, net als de accentwoorden in de titels.
- [ ] Bronnen voor kritieke massa/imitatie, informele controle en wij-gevoel: de voorgestelde bronnen (Veerasawmy & McCarthy, 2014; Kirsch, 2004; Sloterdijk, 2008) zijn inhoudelijk zwak of onvolledig. Betere bronnen aanleveren?

#### Wijzigingslog
- 2026-11-30 · Tekst buurman-effect ingekort; kleur «Het overgrote deel» naar huisstijl *(doorgevoerd in de HTML)*
- 2026-11-30 · Titel «Gastvrijheid als veiligheid» → «De kracht van de groep»; percentage vervangen door «het overgrote deel»; 8 rode stippen in plaats van 16; de 3 pijlers vervangen door groepsmechanismen (de pijlers komen terug in p08).

---

## Hoe

Van visie naar aanpak: hoe gedrag ontstaat en verandert (twee routes), vier wegen naar gewenst gedrag, het causale netwerk, de campagne, de guest journey en beleving.

### p07 · Hoe ontstaat en verandert gedrag?

`pages/07-gedrag-hub.html` · Menutitel: «Hoe ontstaat en verandert gedrag?» · Status: concept

**Kernboodschap:** Gedrag ontstaat langs twee routes: bewust (openstaan → begrijpen, willen, kunnen → doen → volhouden) en automatisch (gewoonte en omgeving → doen). Wie volhoudt, maakt van nieuw gedrag een gewoonte.

**Verhaal:** Hubpagina aan het begin van «Hoe». Eigen vorm van het gedragsmodel van Balm, aangevuld met een automatische route voor routines en onbewust gedrag. Elke stap verwijst naar de pagina's waar je die stap beïnvloedt. Rookvrij (p15) is het voorbeeld dat alle fasen doorloopt. Leidt naar Ontwerpen voor gewenst gedrag (p08).

#### Inhoud (letterlijk)
- «Hoe» · «Gedrag» · «Hoe ontstaat en verandert gedrag?» (accent: «verandert»)
- «Gedrag ontstaat langs twee routes. Soms denkt een supporter bewust na. Vaker doet hij wat de omgeving en de groep vanzelfsprekend maken.»
- Schema binnen een kader «Fysieke omgeving» / «Sociale omgeving»:
  - «Bewuste route»: «Openstaan» → «Begrijpen» · «Willen» · «Kunnen» → «Doen» → «Volhouden»
  - «Automatische route»: «Gewoonte en omgeving» («inrichting · routine · voorbeeld van anderen») → «Doen»
  - Lus van «Volhouden» terug naar «Gewoonte en omgeving»: «Volhouden maakt van nieuw gedrag een gewoonte»
- Paneel (standaard): «Twee routes» · «Bewust en automatisch» · «De bewuste route loopt via openstaan, begrijpen, willen en kunnen naar doen en volhouden. De automatische route gaat direct van omgeving en gewoonte naar doen. Wie gedrag volhoudt, maakt er een nieuwe gewoonte van.»
- Links: «Voorbeeld door alle fasen heen: Samen naar een rookvrij stadion →» · «Verder: Ontwerpen voor gewenst gedrag →»

#### Interactie en verborgen inhoud
Klik op een stap; het paneel toont:
- Openstaan («Bewuste route · 1»): «Supporters moeten eerst zien dat er iets speelt, en dat het hen aangaat.» → Bewustzijnsvideo (p16), Campagne (p10)
- Begrijpen («Bewuste route · 2»): «Ze weten wat er van hen verwacht wordt, en waarom.» → Campagne (p10), Guest journey (p11)
- Willen («Bewuste route · 2»): «Ze willen het zelf: omdat de groep het doet en de club het waard is.» → De rivier en de dam (p05), De kracht van de groep (p06), Beleving (p12)
- Kunnen («Bewuste route · 2»): «De omgeving maakt het gewenste gedrag makkelijk.» → Ontwerpen (p08), Interieur (p22)
- Doen («Beide routes»): «Het gedrag zelf, op het moment in het stadion. Steun het daar: met een steward, een seintje of een spel.» → Stewards (p20), Fan-interactie (p26)
- Volhouden («Bewuste route · 4»): «Gedrag beklijft pas als de boodschap elke wedstrijd terugkomt. Dan wordt het een nieuwe gewoonte.» → Campagne: continuïteit (p10), Monitoring (p13)
- Gewoonte en omgeving («Automatische route»): «Veel gedrag gaat vanzelf: uit gewoonte, door de inrichting of omdat anderen het ook doen. Wie de omgeving ontwerpt, stuurt zonder dat iemand hoeft na te denken.» → Ontwerpen (p08), Guest journey (p11), Interieur (p22)
- (i): «Naar het gedragsmodel van Marcel Balm (2021): openstaan, begrijpen, willen en kunnen, doen en volhouden, binnen de fysieke en sociale omgeving. In eigen vorm, aangevuld met een automatische route voor gewoontegedrag.»

#### Links (uit)
- p05, p06, p08, p10, p11, p12, p13, p15, p16, p20, p22, p26 (zie hierboven)

#### Media
- Schema in HTML/SVG (eigen vorm; de afbeelding van Balm is niet overgenomen vanwege auteursrecht).

#### Theorie & bronnen
- Gedragsmodel · Balm, M. (2021). Gedragsmodel Balm (afbeelding, © Marcel Balm 2021).
- Automatische route · dual-process-gedachte (bewust vs. automatisch gedrag); eigen aanvulling, nog zonder bron in het magazine.

#### Open punten
- [ ] Volledige bron van het Balm-model (boek/website, jaartal) en eventueel toestemming van Balm.
- [ ] Bron voor de automatische route (bv. dual-process / gewoontevorming) toevoegen in de (i)?
- [ ] Stelling «Vaker doet hij wat de omgeving en de groep vanzelfsprekend maken» is de kernaanname van de gebruiker; onderbouwen of zachter formuleren.

#### Wijzigingslog
- 2026-11-30: nieuwe hubpagina (Balm in eigen vorm + automatische route). *(doorgevoerd in de HTML)*


### p08 · Ontwerpen voor gewenst gedrag

`pages/08-gedragsbeinvloeding.html` · Menutitel: «Ontwerpen voor gewenst gedrag» · Status: review

**Kernboodschap:** Gedrag in het stadion is langs vier wegen te beïnvloeden, van fysieke inrichting en zintuigen tot technologie en psychologie; de context bepaalt de mix.

**Verhaal:** Opent «Hoe» als brug tussen de visie en alle concrete interventies. Het 2×2-raamwerk (omgevings- of persoonsgericht × taak- of houdinggericht) laat per weg zien hoe veiligheid en gastvrijheid elkaar versterken en welke GRASS-interventies erbij horen, met links naar de hoofdstukken in «Wat». De verdieping over Fogg's Behavior Grid en zes leerpunten zit in een popup. Daarna volgt het causale netwerk (p09).

#### Inhoud (letterlijk)
- «Hoe» · «Raamwerk gedragsbeïnvloeding»
- «Ontwerpen voor gewenst gedrag»
- «Bijna alle veiligheidsincidenten hangen samen met menselijk gedrag en met hoe mensen op hun omgeving reageren. Door fysieke ruimte, zintuigen, technologie en psychologie slim te combineren, wordt veilig en gastvrij gedrag een vanzelfsprekende gewoonte.»
- «Taakgericht direct · concrete handeling»
- «Houdinggericht indirect · stemming en norm»
- «Omgevingsgericht» · «Persoonsgericht»
- «01 Productontwerp CPTED & Safety by Design»
- «02 Zintuiglijke input Licht, geluid, kleur & geur»
- «03 Overtuigende technologie Monitoring, apps & coaching»
- «04 Psychologie van overtuiging Sociale normen & gastheerschap»
- «Verdieping: Fogg's Behavior Grid & 6 leerpunten →»
- «Naar het raamwerk van De Boer, Teeuw & Heylen (2013, 2014)»

#### Interactie en verborgen inhoud
**2×2-matrix** (engine-tabs als raster): klik op een kwadrant toont rechts het mechanisme, de impact op veiligheid en gastvrijheid, voorbeelden en links. Start op kwadrant 01. **Popup** «Verdieping: Fogg's Behavior Grid & 6 leerpunten».
- **Tabblad:**
  - «Omgevingsgericht × taakgericht (direct)»
  - «01 · Productontwerp»
  - «De fysieke inrichting van het stadion maakt veilig en gastvrij gedrag de makkelijkste, meest vanzelfsprekende keuze, zonder dat bezoekers het als controle ervaren.»
  - «Veiligheid Voorkomt opstoppingen, duwen bij poorten en spanningsplekken door intuïtieve looproutes en heldere zichtlijnen.»
  - «Gastvrijheid Een open, logische en in clubkleuren ingerichte omgeving voelt direct welkom.»
  - «Intuïtieve looplijnen, zoals De Rode Draad en De Adelaarsroute»
  - «Transparante scheidingen in plaats van hoge hekken»
  - «Slim geplaatste horeca en toiletten buiten de hoofdlooplijn»
  - «Interieur → Clubconcepten →»
  - «Omgevingsgericht × houdinggericht (indirect)»
  - «02 · Zintuiglijke input»
  - «Licht, kleur, geur en geluid beïnvloeden stemming en alertheid onbewust. Kies prikkels die op die plek ook echt waarneembaar zijn: licht op een luidruchtige tribune, rustige muziek in een tunnel.»
  - «Veiligheid Verlaagt spanning op kritieke momenten en doorbreekt vaste loopgewoontes bij de uitgangen.»
  - «Gastvrijheid Zet bij aankomst direct een warme, trotse clubbeleving neer.»
  - «Helder licht bij de gewenste uitgangen om de uitstroom te spreiden»
  - «Warm welkomstlicht en clubkleuren op promenade en tribunes»
  - «Rustige muziek bij de uitstroom na het laatste fluitsignaal»
  - «Stadionbeleving → Interieur →»
  - «Persoonsgericht × taakgericht (direct)»
  - «03 · Overtuigende technologie»
  - «Technologie ondersteunt supporters en veiligheidsteams in drie rollen: als hulpmiddel (direct advies), als spiegel (zichtbaar resultaat) of als sociale actor (een digitale gastheer).»
  - «Veiligheid Maakt oplopende spanning per tribune vroeg zichtbaar en helpt bezoekersstromen te spreiden.»
  - «Gastvrijheid Verkort wachttijden, geeft informatie op maat en zet supportersenergie positief in.»
  - «Live audio-sfeermonitoring per tribune»
  - «Een laagdrempelig meldinstrument voor positieve én negatieve meldingen»
  - «Audio-gamificatie op het scorebord, zoals Banner Battle en Bottle Shaker»
  - «Monitoring → Meldinstrument → Fan-interactie →»
  - «Persoonsgericht × houdinggericht (indirect)»
  - «04 · Psychologie van overtuiging»
  - «Mensen gebruiken mentale shortcuts, zoals sociale bewijskracht, wederkerigheid, commitment en autoriteit. Positief ingezet ontstaat duurzame motivatie en zelfregulering vanuit de supporters zelf.»
  - «Veiligheid Vergroot de sociale controle op de tribune, zonder harde confrontatie.»
  - «Gastvrijheid Supporters voelen zich gezien en aangesproken als deel van de clubfamilie.»
  - «Stewards als gastheer: vriendelijk ontvangen loont»
  - «Positieve normcommunicatie: laten zien wat het overgrote deel goed doet»
  - «Een verbindende rookvrij-campagne: "Het stadion is van ons allemaal"»
  - «Communicatie → Rookvrij → Stewards →»
- **Popup** «Fogg's Behavior Grid & 6 leerpunten» (via «Verdieping: Fogg's Behavior Grid & 6 leerpunten →»):
  - «Bepaal vooraf het gedragsdoel»
  - «De vier wegen bepalen hoe je beïnvloedt. Vooraf kies je wat je wilt veranderen en voor hoe lang (Fogg's Behavior Grid):»
  - «Eenmalig of tijdelijk (wedstrijddag): directe sturing op één moment, zoals een rustigere uitgang kiezen via helder licht en duidelijke borden.»
  - «Blijvend (gewoontevorming): duurzaam gedrag gedurende het seizoen, zoals een rookvrij stadion, via sociale normen en commitment.»
  - «6 leerpunten, vertaald naar het stadion»
  - «Menselijke factor: campagnes alleen zijn onvoldoende; richt looproutes, poortjes en voorzieningen zo in dat veilig gedrag een automatische gewoonte wordt.»
  - «Duur en type verandering: nieuw gedrag aanleren, bestaand gedrag versterken of stoppen vraagt elk een andere weg.»
  - «3 rollen van technologie: hulpmiddel (live wachttijden), spiegel (sfeerscore op het scherm) of sociale actor (digitale gastheer).»
  - «CPTED en Safety by Design: transparante scheidingen en slim geplaatste horeca voorkomen opstoppingen zonder het gevoel van opgesloten zitten.»
  - «Bereikbaarheid van zintuigen: op een luidruchtige tribune gaan omroepberichten verloren en werken lichtsignalen beter; in een rustige tunnel werkt muziek juist sterk.»
  - «Context bepaalt de mix: stem de interventies af op het type wedstrijd, van familiewedstrijd tot risicowedstrijd.»

#### Links (uit)
- «Interieur →» → p22
- «Clubconcepten →» → p23
- «Stadionbeleving →» → p12
- «Monitoring →» → p13
- «Meldinstrument →» → p21
- «Fan-interactie →» → p26
- «Communicatie →» → p10
- «Rookvrij →» → p15
- «Stewards →» → p20

#### Media
- Geen.

#### Theorie & bronnen
- De Boer, J., Teeuw, W., & Heylen, D. (2013). Applying the Behavior Grid for improving safety in industrial environments. (gegevens controleren)
- De Boer, J., Heylen, D. K. J., & Teeuw, W. B. (2014). Persuasive ways to change entrance use of buildings. *PsychNology Journal, 12*(3), 71–86.
- Fogg, B. J. (Behavior Grid) en Cialdini, R. (beïnvloedingsprincipes), via het GRASS-projectvoorstel §6.1.9
- Interactief raamwerk gedragsbe_nvloeding_in_voetbalstadions.html en voorstel (2026-11-30)

#### Open punten
- [ ] Punt 9, layout: (a) assen zichtbaar als twee pijlen: horizontaal «direct (taakgericht) ⟷ indirect (houdinggericht)», verticaal «omgeving ⟷ persoon»; (b) het detailpaneel begint bovenaan op dezelfde hoogte als de matrix en is zo hoog als de inhoud (geen wit gat); (c) kleuren in huisstijl: papier/wit, inkt en geel accent voor het actieve kwadrant; geen pastelgroen en -geel.
- [ ] Titel gewijzigd in «Ontwerpen voor gewenst gedrag» (keuze 2026-11-30); ook de linklabels op p03 en p06 aangepast.
- [ ] Het cijfer «97% menselijke factor» uit het voorstel is weggelaten (net als bij p06: geen exacte cijfers). Akkoord?
- [ ] Volledige versie van het interactieve raamwerk als bijlage bereikbaar maken?
- [ ] Literatuurgegevens De Boer e.a. (2013) controleren en op p33 opnemen.

#### Wijzigingslog
- 2026-11-30 · Titel «Ontwerpen voor gewenst gedrag»; layoutvoorstel assen, paneel en kleuren *(doorgevoerd in de HTML)*


### p09 · Causaal netwerk

`pages/09-causaal.html` · Menutitel: «Causaal netwerk» · Status: concept (heringericht 01-12-2026)

**Kernboodschap:** Een causaal netwerk is gereedschap: het helpt aangrijpingspunten te vinden, een gedeeld beeld te maken en aannames bespreekbaar te maken. Het is een hulpmiddel, geen bewezen model.

**Verhaal:** Tweede pagina van «Hoe». Links: wat een causaal netwerk is en waarvoor je het gebruikt (drie functies), met de kanttekening «hulpmiddel, geen bewezen model». Rechts (v24): de stadionkaart met het uitgebreide netwerk; de twee WP1-netwerken staan onder «Over het onderzoek». Voorheen: de twee GRASS-netwerken als kaarten met doorkijkjes. Elke kaart opent het interactieve netwerk in een grote popup. Onderaan de volgende stap: de pijlen rond stewards toetsen (→ p20).

#### Inhoud (letterlijk)
- «Hoe» · «Causaal netwerk»
- «Causaal netwerk»
- «Een causaal netwerk laat zien welke factoren elkaar beïnvloeden en via welke route een uitkomst ontstaat. Door een causaal netwerk te maken, wordt inzichtelijk wat de effecten van specifieke interventies (kunnen) zijn, en waar interventies nodig zijn. Met een causaal netwerk leg je ervaringen vast en maak je ze bespreekbaar.»
- 01 «Aangrijpingspunten vinden» · «Zie waar je kunt ingrijpen en wat dat verderop oplevert.»
- 02 «Een gedeeld beeld maken» · «Club, stewards, KNVB en supporters praten over dezelfde plaat.»
- 03 «Aannames bespreekbaar maken» · «Elke pijl is een bewering om te bespreken of te toetsen.»
- «Hulpmiddel, geen bewezen model. De netwerken wijzen aan waar je kunt ingrijpen, niet wat het meeste oplevert.»
- Rechts: stadionkaart (`media/stadion-locaties.jpg`) met twaalf pins, één per plek: 1 Online / social media / ticketing · 2 Openbaar vervoer · 3 Pendelbus & opstapplek · 4 Parkeerterrein & aanlooproute · 5 Stadionomgeving / foodtrucks · 6 Ingang / poort / fouillering · 7 Stadionomloop / catering / rookzone · 8 Tribune / zitplaatsen · 9 Speelveld / arbitrage · 10 Uitgang & looproutes · 11 Fanshop · 12 Stadionbreed / cluborganisatie *(v24)*
- «Het netwerk · plek en moment» · «Alles hangt samen, van reis tot nazorg» *(v24)*
- «Het netwerk verbindt wat er gebeurt met wat je kunt doen, per plek in en rond het stadion en per fase van het wedstrijdbezoek. Zo zie je welke oorzaken achter een incident zitten en welke interventies daar aangrijpen.» *(v24)*
- «Hoe lees je het?» · «Interventie» · «Positief effect» · «Incident of oorzaak» · «Neutraal» · «Oorzaak → gevolg» · «Hypothese» · «Onbedoeld neveneffect» *(v24)*
- Knop «Verken het netwerk →» *(v24)*
- «Volgende stap: de pijlen rond stewards toetsen in een focusgroep. Stewards →»

#### Interactie en verborgen inhoud
- **(i) bij 02:** «Het netwerk over roken is in toegankelijke taal opgesteld en gebruikt als praatplaat in focusgroepen en interviews (WP1-diagnose, rookvrij stadion).»
- **(i) bij de kanttekening:** «De onderzoekers noemen de indeling zelf rudimentair. De meeste pijlen werken twee kanten op en hebben geen gewicht of bron; een deel berust op aannames, zoals de groei van evenementen naar Amerikaans voorbeeld. De positieve en negatieve versie zijn spiegelbeelden: één model met een plus- en minkant per knooppunt werd te groot om mee te werken.»
- **Pins op de stadionkaart** (tooltip «nr · plek») en de knop «Verken het netwerk →» openen popup `p09-kg` (xl) met de volledige explorer `causaal-netwerk/index.html` (zoeken, filters, layouts, kaarten, relaties, kaarten toevoegen, Excel in- en uitlezen). Standaard bij openen in de popup *(v25)*: donkere modus, layout «Hubs: Locatie» (stadionkaart als achtergrond), alle locaties aangevinkt in het filter. Een pin selecteert en markeert de hub van die plek (`#locatie=…`, banner «Geselecteerd: …», de rest gedimd); de knop opent zonder selectie (`#magazine`). Los geopend (zonder #) gelden de standaardinstellingen van v8. Hub-knopen (plekken) zijn geel met het aantal kaarten en een pulserende ring, zodat zichtbaar is waar je kunt klikken; bij een selectie blijven de andere hubs goed zichtbaar (licht gedimd), de geselecteerde hub krijgt een witte rand. *(v26)*
- Boven de explorer in de popup: knop «⛶ Volledig scherm» (toont het netwerk over het hele venster, met «✕ Sluiten» en «Nieuw tabblad ↗») en link «Openen in nieuw tabblad ↗»; beide nemen de met een pin gekozen plek mee. *(v29)*
- **Over het onderzoek:** kopje «De netwerken uit werkpakket 1» met knoppen «Roken in het stadion →», «Ongewenst gedrag · positief →» en «Ongewenst gedrag · negatief →» (popups hieronder). *(v24)*
- **Popups (formaat xl)** `p09-roken`, `p09-pos`, `p09-neg`: interactieve netwerkviewer (`netwerken/index.html#roken`, `#ongewenst-gedrag/positief`, `#ongewenst-gedrag/negatief`). De viewer laadt pas bij openen en stopt bij sluiten. In de viewer: tabbladen per netwerk, wissel positief/negatief, zoeken, zoomen, klik op een knooppunt voor «wordt beïnvloed door» en «beïnvloedt». In het zijpaneel: «Hulpmiddel, geen bewezen model. Elke pijl is een bewering om te bespreken, te toetsen of te weerleggen.»

#### Links (uit)
- «Stewards →» → p20

#### Media
- `netwerken/index.html` (viewer), `netwerken/data/roken.json|.js`, `netwerken/data/ongewenst-gedrag.json|.js`. De `.js`-varianten laden de data ook bij openen via dubbelklik (file://); de `.json` blijven de bron. b.sh kopieert de map naar de dist.
- Netwerk «ongewenst gedrag» vertaald naar het Nederlands (alle zones, groepen, knooppunten en het pijllabel «De club beïnvloedt alles»). «Liaison officer» is vertaald als «supporterscoördinator».

- `causaal-netwerk/` (v24): explorer op basis van `causaal_netwerk-v8.html` met ingebouwde data v5 (`causaal_netwerk_input_v5.xlsx`). Offline gemaakt: D3, SheetJS, gecompileerde Tailwind en de lettertypen staan in `causaal-netwerk/lib` en `fonts`. Magazinestijl: Montserrat-koppen, warme grijstinten, accent en knoopkleuren van het magazine (interventie blauw, positief groen, negatief rood). Titel «GRASS Causaal netwerk». Automatisch inlezen van een .xlsx werkt alleen via een webserver (bijv. GitHub Pages); bij dubbelklik laadt de ingebouwde data. Achtergrond voor de layout «Hubs: Locatie»: `causaal-netwerk/stadion-locaties-grijs.jpg`.

#### Theorie & bronnen
- WP1-diagnose ongewenst gedrag (versie voor de clubs en extern rapport): causaal netwerk positief/negatief, «rudimentair», «gereedschap om tot ideeën te komen voor interventies», deels gebaseerd op interviews met (oud-)veiligheidscoördinatoren, deels aannames. Causaal netwerk 12-07-2025.
- WP1-diagnose rookvrij stadion: oorzaak-gevolgnetwerk roken, gebruikt als praatplaat. Causaal netwerk 05-03-2025.
- Onderzoek naar ongewenst gedrag – stewards (opzet focusgroep): thema's oorzaken, «wat versterkt en wat vermindert dit gedrag», voorkomen, handelingsverlegenheid.
- Telling pijlen (gecontroleerd in de JSON): positief 21 pijlen, waarvan 18 tweerichting; negatief 28, waarvan 19 tweerichting. Meeste verbindingen: tribunebeleving (6 in beide versies), club (5). Stewards: 4 directe verbindingen (positief).

#### Les uit de praktijk
«Les uit de praktijk» · «Met het netwerk wordt de lijst van wie echt kan ingrijpen een stuk kleiner, en dus overzichtelijker. Clubs kennen hun eigen situatie het best: zij kunnen in het netwerk grasduinen en inschatten waar ingrijpen haalbaar is. Welke maatregelen al bestaan of zijn geprobeerd, is nog niet in kaart gebracht.» *(bron: WP1-diagnose voor de clubs, «Oorzaak & gevolg in kaart gebracht» en «Conclusie causale netwerken»)* *(doorgevoerd in de HTML als tooltip)*

#### Verwijderd bij herinrichting
- Tabs «Positief netwerk» / «Negatief netwerk» met de bijbehorende teksten, het decoratieve bolletjesnetwerk en de oude les («Veiligheid is in een club over veel afdelingen…»).
- Accordeon «De 3 pijlers» (aanpak vanuit het hele netwerk, fan-participatie, proactieve communicatie). {>>Voorstel: de pijler «proactieve communicatie» als opstap in de lead van p10 noemen, zodat de brug naar Campagne blijft.<<}
- Popup «Kerngedachte». Dit citaat is de conclusie van de WP1-diagnose rookvrij stadion. {++Voorstel: opnemen op p15 (Rookvrij), als popup of slotzin.++}

#### Open punten
- [ ] Wie hebben het uitgebreide netwerk (explorer v8) gemaakt? Nodig voor «Wie» in «Over het onderzoek».
- [ ] Tabblad «Volledigheidscontrole» in de Excel noemt lege fasen (aankondiging, ticketverkoop, nazorg) en alle interventies staan op «Nog te beoordelen»; op verzoek staat er geen statusvermelding op de pagina.
- [ ] De twee WP1-netwerken zitten ook in het nieuwe netwerk (bron «WP1 Diagnose»); bewust dubbel.
- [ ] Is de focusgroep met stewards al gehouden? Zo ja: uitkomsten gebruiken om de pijlen rond stewards te toetsen en de «volgende stap» bij te werken.
- [ ] Negatief netwerk, groep Pers: knooppunt «Steeds hameren op het imago van de club (boeren / joden / arbeiders)» letterlijk vertaald uit de bron. Gevoelige formulering in een publiek magazine: zo houden, of neutraler maken («stereotypen over de club»)?
- [ ] Doorkijkjes «verslaving nauwelijks te beïnvloeden» en «toon van aanspreken» zijn een interpretatie van het netwerk, geen uitkomst van het onderzoek: akkoord?

#### Wijzigingslog
- 2026-12-03 · v24 · Rechterkant opnieuw: twee netwerkkaarten vervangen door de stadionkaart met twaalf pins en de explorer «Van reis tot nazorg» in een popup; de twee WP1-netwerken verhuisd naar «Over het onderzoek».
- 2026-12-01 · Pagina heringericht: kernboodschap «gereedschap», drie functies, kanttekening met (i), twee netwerkkaarten met doorkijkjes, interactieve viewer in popup (Nederlands), nieuwe les uit de WP1-diagnose, volgende stap naar p21 *(doorgevoerd in de HTML)*

### p10 · Campagne

`pages/10-communicatie.html` · Menutitel: «Campagne» · Status: concept

**Kernboodschap:** Een campagne werkt pas als supporters overal hetzelfde verhaal tegenkomen. Elke C beantwoordt een eigen vraag: de boodschap (consistentie), de herkenbaarheid (coherentie), de tijd (continuïteit) en de taakverdeling (complementariteit).

**Verhaal:** Werkt de pijler «proactieve communicatie» uit. De pagina gaat niet over tijd als geheel, maar continuïteit voegt die dimensie toe: gedrag verandert niet in één wedstrijd (zie Volhouden op p07). Complementariteit koppelt elk middel aan een fase uit p07 (video → openstaan, borden → kunnen, stewards → doen). Voorbeelden uit de rookvrij-campagne (p15). Leidt naar de guest journey (p11).

#### Inhoud (letterlijk)
- «Hoe» · «Het 4C-model» · «Campagne»
- «Een campagne maakt de norm zichtbaar. Dat werkt pas als supporters overal hetzelfde verhaal tegenkomen, van ticket tot tribune, seizoen na seizoen.»
- «Vraag jezelf af» · «Ervaart een supporter vanaf het bestellen van een ticket tot op de tribune werkelijk één heldere boodschap?»
- «Naar Pickton & Broderick (2001).»
- Vier kaarten met icoon:
  - «Consistentie» · «de boodschap» · «Zeggen al je uitingen hetzelfde?» · «Club, KNVB, gemeente, politie en reclame-uitingen geven dezelfde boodschap over roken. Geen tegenstrijdige regels.»
  - «Coherentie» · «de herkenbaarheid» · «Zie je meteen dat het bij elkaar hoort?» · «Poster, scherm en social media delen beeld, kleur en slogan. Supporters herkennen in één oogopslag dezelfde campagne.»
  - «Continuïteit» · «de tijd» · «Bouwt het voort op wat er al was?» · «Het thema keert elk seizoen terug, met nieuwe uitingen. Gedrag verandert niet in één wedstrijd.»
  - «Complementariteit» · «de taakverdeling» · «Heeft elk middel een eigen rol, en versterken ze elkaar?» · «Een video maakt bewust, borden wijzen de weg, stewards bevestigen het gedrag op de tribune.»
- Link: «Welke fase spreekt elk middel aan? Twee routes naar gedrag →»

#### Interactie en verborgen inhoud
- **Knop** «▶ Eén boodschap, de hele reis» → popup (xl) «Eén boodschap, samen · de reis van de supporter en de campagne»: interactieve 3D-animatie die de guest journey en de campagne samenbrengt (losse asset `media/reis-campagne.html`, aangeleverd als positieve-veiligheid-reis-v7.html; laadt bij openen, stopt bij sluiten; werkt offline). *(v22)*
- (i) bij de bron: «Het 4C-model voor geïntegreerde marketingcommunicatie: consistentie, coherentie, continuïteit en complementariteit. Bron: Pickton, D., & Broderick, A. (2001). Integrated Marketing Communications. Financial Times Prentice Hall.»
- Geen klik-widget meer (het oude 4C-cirkeldiagram is vervangen door kaarten).

#### Links (uit)
- «Twee routes naar gedrag →» → p07

#### Media
- Vier inline SVG-iconen (is-gelijk, schakel, klok, lagen).

#### Theorie & bronnen
- Pickton, D., & Broderick, A. (2001). *Integrated Marketing Communications*. Financial Times Prentice Hall. Uitleg via Oxford College of Marketing, «The 4Cs of Integrated Marketing Communications» (bijlage van de gebruiker).

#### Open punten
- [ ] De voorbeelden zijn illustratief (rookvrij); passen ze bij wat de clubs echt doen?
- [ ] «politiek» gelezen als gemeente én politie; klopt dat?

#### Wijzigingslog
- 2026-11-30: bij Consistentie ook KNVB, gemeente/politie en reclame-uitingen genoemd. *(doorgevoerd in de HTML)*
- 2026-11-30: titel «Communicatie» → «Campagne»; 4C als kaarten met eigen vraag, focus en voorbeeld; bron toegevoegd. *(doorgevoerd in de HTML)*

### p11 · De reis van de supporter

`pages/11-guest-journey.html` · Menutitel: «Guest journey: de reis van de supporter» · Status: concept

**Kernboodschap:** De guest journey is een route om gastvrijheid te versterken én om veiligheid langs te leggen, fase voor fase.

**Verhaal:** Volgt de supporter in vijf fasen, van voorbeleving tot nabeleving, met interventies die sfeer en gastvrijheid versterken. Per fase staat waar veiligheid aanknoopt (bijvoorbeeld via de rookenquête of monitoring). Leidt naar de stadionbeleving (p12).

#### Inhoud (letterlijk)
- «Hoe» · «Guest journey»
- «De reis van de supporter»
- «Van het eerste digitale contact tot de nabeleving thuis: per fase interventies die sfeer en gastvrijheid versterken. Dezelfde reis is ook een route om veiligheid langs te leggen.»
- «1. Voorbeleving» · «Voor de wedstrijd» · «14» · «2. Aankomst» · «15» · «3. Verblijf» · «Tijdens de wedstrijd» · «4» · «4. Afscheid» · «Na de wedstrijd» · «5. Nabeleving»
- «Fase 1 · Voor de wedstrijd»
- «Voorbeleving»
- «Digitale voorbereiding & emotionele betrokkenheid»
- «Nog geen veiligheidsscenario’s uitgewerkt. Kans uit de rookenquête: regels al bij de kaartverkoop helder communiceren. → Enquête»
- «Het gebruik van een clubapp»
- «Het delen van praktische informatie via de app. Denk aan wachttijden, routes en faciliteiten.»
- «Creëren van een digitale beleving vooraf»
- «Het delen van clubverhalen, video’s & teasers. Dit verhoogt de emotionele betrokkenheid.»
- «Fase 2 · Voor de wedstrijd»
- «Aankomst»
- «Eerste indruk, wayfinding & warm welkom»
- «Geluidsbeleving»
- «Bij aankomst gelijk de sfeer laten voelen door muziek af te spelen.»
- «Duidelijke wayfinding»
- «Goed zichtbare borden en/of personeel dat de weg wijst waar je heen moet.»
- «Getraind gastvrijheidspersoneel»
- «Personeel dat zichtbaar aanwezig is en makkelijk benaderbaar bij vragen.»
- «Entertainment en communicatie tijdens het wachten»
- «Interactieve schermen met verhalen van de club en bijpassende muziek. Communicatie over verwachte wachttijden.»
- «Hulp voor mindervaliden»
- «Speciale ingang en begeleiding vanuit de club.»
- «Fase 3 · Tijdens de wedstrijd»
- «Verblijf»
- «Sfeer, faciliteiten & proactieve aandacht»
- «Gebruik van geur»
- «Een aangename geur die niet te overheersend is, bijvoorbeeld vers gemaaid gras, om de beleving te versterken.»
- «Voldoende en schone faciliteiten»
- «Voldoende toiletten en horecapunten, zodat wachttijden beperkt blijven.»
- «Gezellige ambiance»
- «Muziek, sfeeracties of mascottes; interactie vergroten via de schermen.»
- «‘Fan Care Crew’»
- «Getraind personeel dat altijd toegankelijk en zichtbaar is, ook tijdens de wedstrijd, en proactief bezig is met de wensen en behoeftes van bezoekers.»
- «Fase 4 · Na de wedstrijd» · «Afscheid»
- «Persoonlijke touch & vlotte uitstroom»
- «Bedankboodschappen op het scherm»
- «Laat zien dat je blij was dat mensen er waren en wens ze een fijne reis naar huis.»
- «Gebruik van muziek»
- «Speel gezellige en vrolijke muziek af na de wedstrijd.»
- «Vlotte doorstroom bij vertrek»
- «Voldoende personeel om de weg naar de uitgang te wijzen en mensen een fijne avond te wensen: de persoonlijke touch bij vertrek.»
- «Fase 5 · Na de wedstrijd» · «Nabeleving»
- «Community-building & mooie momenten delen»
- «Nog geen veiligheidsscenario’s uitgewerkt. Monitoring helpt hier: leren van wat goed ging →»
- «Follow-up in de app»
- «Samenvatting van de wedstrijd en foto’s/sfeerbeelden. Bouw een community in de app waarin bezoekers hun mooie momenten delen.»

#### Interactie en verborgen inhoud
**Route** (eigen widget) met 5 stations; klik op een station toont de fasekaart met interventies. Tooltips op de stations. Paginanavigatie «De reis» / «Stadionbeleving».
- **Tooltips:**
  - «14»: «14 veiligheidsscenario’s»
  - «15»: «15 veiligheidsscenario’s»
  - «4»: «4 veiligheidsscenario’s»

#### Links (uit)
- «→ Enquête» → p17
- «leren van wat goed ging →» → p13
- Paginanavigatie: «De reis» → p11 · «Stadionbeleving» → p12

#### Media
- Geen.

#### Theorie & bronnen
- guest_journey_stadionbeleving.html (aangeleverd 2026-11)
- Uitwerking guest journey (Maassen, 2026; uitwerking_quest_journey.docx)

#### Les uit de praktijk
«Les uit de praktijk» · «Het is verleidelijk om alleen naar het moment in het stadion te kijken. De kansen liggen over de hele reis, van ticket tot thuiskomst.» *(bron: tabel, guest journey: «organisatie denkt mogelijk in stadionmoment»; advies: journey leidend maken, elke interventie koppelen aan fase + gedragsdoel)*  *(doorgevoerd in de HTML als tooltip)*

#### Open punten
- [ ] ⚠ Guest journey in 5 tegenover 3 fasen in de bronnen.
- [ ] Afwijking: de stations tonen nog de aantallen «14», «15» en «4» (veiligheidsscenario's van de verwijderde pagina). Weghalen?

### p12 · Wat maakt of breekt de beleving?

`pages/12-gj-beleving.html` · Menutitel: «Gastvrijheidsbeleving in stadions: killers, versterkers & Inviting, Care, Comfort» *(v22)* · Status: review

**Kernboodschap:** Belevingsversterkers en het vermijden van belevingskillers bepalen of supporters zich welkom (Inviting), verzorgd (Care) en op hun gemak (Comfort) voelen.

**Verhaal:** Sluit «Hoe» af met de bouwstenen van gastvrijheid: eerst de versterkers, dan de killers. De mindmap ordent concrete elementen van het stadion naar Inviting, Care en Comfort. Daarmee is de brug gelegd naar de concrete interventies in «Wat», te beginnen met Monitoring (p13).

#### Inhoud (letterlijk)
- «Hoe» · «Gastvrijheidsbeleving in stadions» *(v22)*
- «Wat maakt of breekt de beleving?»
- «Gastvrijheid is wat de bezoeker ervaart. Onderzoek van Ruth Pijls (Saxion) laat zien dat die ervaring uit drie pijlers bestaat: Inviting, Care en Comfort. Daarmee wordt gastvrijheid ook meetbaar. Versterkers voeden de pijlers, killers breken ze af.»
- Korte uitleg op de kaarten — versterkers: «Een klein, wisselend gebaar» · «Noem de gast bij naam» · «Inrichting die prikkelt of ontspant» · «Zeg wat wél kan» · «Geur, geluid, licht en smaak» · «Het verhaal van de club» · «Een glimlach werkt» · «Maak van wachten beleving» · «Iets om over te vertellen» · «Even weg van de dagelijkse zorgen»; killers: «Negeren, geen oogcontact» · «Het signaal dat niemand oplet» · «Sfeerloos, tl-licht» · «Zeker als het onnodig voelt» · «Zoeken naar route en informatie» · «Verboden vóór het welkom»
- Uitleg per pijler (tekstvak mindmap, na klik):
  - «Inviting · je welkom voelen. Openheid, vrijheid en uitgenodigd worden: hoe uitnodigend komt de club over? Een transparante, open entree verhoogt de ervaren gastvrijheid.»
  - «Care · je verzorgd voelen. Ontzorgd, begrepen en erkend: merken dat er moeite voor je wordt gedaan. Ook veiligheid hoort erbij.» *(v19: zin zonder bron verwijderd)*
  - «Comfort · je op je gemak voelen. Ontspannen en comfortabel. Comfortabel zitten verhoogt het gevoel van comfort, en daarmee de ervaren gastvrijheid.»
- «✦ Belevingsversterkers» · «⚡ Belevingskillers»
- «Gastvrijheids­beleving 20 elementen» *(v22)* {>>ook de tab «2 Stadionbeleving» op p11 en p12 → «2 Gastvrijheidsbeleving»?<<}
- «Inviting 8» · «Care 4» · «Comfort 8» · «Sfeervolle entree» · «Gezellige muziek»
- «Aankleding (in de clubkleuren)»
- «Duidelijke wegwijzering»
- «Vriendelijke & zichtbare stewards»
- «Aangename geur (van eten)»
- «Visuals van de club (clubgevoel)»
- «Ontvangst door gastvrouw/gastheer»
- «Aandacht voor hulpbehoevende bezoekers»
- «Stewards die proactief hulp bieden»
- «Duidelijke communicatie over onveilige situaties»
- «Personeel is makkelijk benaderbaar»
- «Goede bereikbaarheid»
- «Duidelijke route-aanwijzingen»
- «Snel scannen van tickets»
- «Voldoende en schone toiletten»
- «Comfortabele zitplekken»
- «Goed zicht op de wedstrijd»
- «Voldoende cateringplekken»
- «Geen lange wachtrijen»
- Standaardtekst mindmap: «Inviting, Care en Comfort: de drie pijlers van gastvrijheid (Pijls e.a., 2017). Ze maken gastvrijheid meetbaar, bijvoorbeeld in belevingsonderzoek onder stadionbezoekers.»

#### Interactie en verborgen inhoud
**Tabs** «Belevingsversterkers» (eerst) / «Belevingskillers»; elke kaart opent een popup. **Mindmap** (eigen widget): voorbeelden verschijnen pas na klik op Inviting, Care of Comfort; klik op het midden toont alles.
- **Tabblad:**
  - «Krachtige boosters voor emotionele binding en gastvrijheid.»
  - «01 Dynamisch verrassen» · «02 Persoonlijk zijn» · «03 Ambiance»
  - «04 Positieve communicatie»
  - «05 Zintuigen prikkelen» · «06 Storytelling» · «07 Humor» · «08 Entertainment» · «09 Leereffect» · «10 Ontsnapping»
  - «Factoren die direct frustratie en een ongastvrij gevoel veroorzaken.»
  - «01 Nonchalante medewerkers»
  - «02 Viezigheid en rommel»
  - «03 Oncomfortabele omgeving»
  - «04 Wachten» · «05 Moeite moeten doen»
  - «06 Regels eerst & negatieve communicatie»
  - «Ook veelvoorkomend Slechte bereikbaarheid Gebrek aan kennis bij medewerkers Niet krijgen wat beloofd is Onduidelijke informatie Agressieve verkooptechnieken Slechte kwaliteit van product of dienst Slechte prijs-kwaliteitverhouding Niet voorradig zijn van producten Geluidsoverlast»
- **Popup** «Belevingskiller: Nonchalante medewerkers» (via «01 Nonchalante medewerkers»):
  - «Onvriendelijke medewerkers die uitstralen dat ze geen zin hebben. Mensen haken vooral af wanneer je ze negeert of oogcontact vermijdt. Ook uiterlijke verzorging is belangrijk: een onverzorgd uiterlijk en passieve lichaamstaal geven het gevoel dat je geen moeite wilt doen voor de bezoeker.»
- **Popup** «Belevingskiller: Viezigheid en rommel» (via «02 Viezigheid en rommel»):
  - «Viezigheid en veel rommel geven het gevoel dat het personeel zich niet interesseert in de hygiëne, veiligheid of beleving van de bezoeker.»
- **Popup** «Belevingskiller: Oncomfortabele omgeving» (via «03 Oncomfortabele omgeving»):
  - «Niemand vindt het prettig om in een sfeerloze en oncomfortabele omgeving te zijn. Tl-verlichting kan zelden een goede sfeer creëren. Kleur, geur, geluid en kunst/decoratie hebben veel invloed.»
- **Popup** «Belevingskiller: Wachten» (via «04 Wachten»):
  - «Wachten is vaak frustrerend, vooral wanneer het onnodig voelt of lang gaat duren. Door te communiceren over de wachttijden neem je een stukje onrust weg.»
- **Popup** «Belevingskiller: Moeite moeten doen» (via «05 Moeite moeten doen»):
  - «Maak het proces zo makkelijk mogelijk met duidelijke bewegwijzering en toegankelijke informatie. Hoe meer moeite en frustratie, hoe meer inspanning het kost om dat om te zetten in een gastvrije ervaring.»
- **Popup** «Belevingskiller: Regels eerst & negatieve communicatie» (via «06 Regels eerst & negatieve communicatie»):
  - «Door niet, te veel of negatief te communiceren haken bezoekers af. Vermijd jargon. Gasten worden vaak eerst bedolven onder verboden en huisregels, zeker in het voetbal. Geen rokende gasten voor de deur? Bied een comfortabele plek aan waar zij liever gaan staan. Gebiedende briefjes werken vaak niet en voelen ongastvrij.»
- **Popup** «Belevingsversterker: Dynamisch verrassen» (via «01 Dynamisch verrassen»):
  - «Verras gasten met een klein cadeautje (goodiebag, poncho, pepermuntje). Wissel af, zodat terugkerende gasten elke keer met een ander gebaar worden verrast.»
- **Popup** «Belevingsversterker: Persoonlijk zijn» (via «02 Persoonlijk zijn»):
  - «Draai een anonieme gast om: de naam uitspreken is het begin van een persoonlijke band. Een (liefst handgeschreven) briefje met naam en boodschap doet wonderen.»
- **Popup** «Belevingsversterker: Ambiance» (via «03 Ambiance»):
  - «Inrichting kan een enorme booster zijn: de omgeving prikkelt bewust en onbewust, of laat juist ontspannen.»
- **Popup** «Belevingsversterker: Positieve communicatie» (via «04 Positieve communicatie»):
  - «Volgens psycholoog Albert Mehrabian bestaat slechts 7% van communicatie uit de letterlijke inhoud, 38% uit stemgebruik en 55% uit lichaamstaal. Woorden als ‘welkom’, ‘dank je wel’ en ‘van harte’ roepen positieve emoties op. Omschrijf wat er wél kan in plaats van wat niet mag.»
  - «55% lichaamstaal»
  - «38% stemgebruik (intonatie, toon, volume)»
  - «7% letterlijke inhoud»
- **Popup** «Belevingsversterker: Zintuigen prikkelen» (via «05 Zintuigen prikkelen»):
  - «Ruiken, horen, zien, proeven en voelen: comfortabele stoelen, passende muziek, iets lekkers en een aangename geur. Reuk is direct gelinkt aan emoties.»
- **Popup** «Belevingsversterker: Storytelling» (via «06 Storytelling»):
  - «Het verhaal van de club voegt waarde toe aan het product of de dienst.»
- **Popup** «Belevingsversterker: Humor» (via «07 Humor»):
  - «Na een glimlach maak je endorfine aan en voel je je gelukkiger. Goede en passende humor is een krachtige versterker.»
- **Popup** «Belevingsversterker: Entertainment» (via «08 Entertainment»):
  - «Wachten is een van de grootste belevingskillers. Draai dit om door gasten te vermaken, bijvoorbeeld met muziek of filmpjes.»
- **Popup** «Belevingsversterker: Leereffect» (via «09 Leereffect»):
  - «Verras gasten met leuke weetjes of nieuwe technologie: iets om trots over te vertellen aan vrienden en familie.»
- **Popup** «Belevingsversterker: Ontsnapping» (via «10 Ontsnapping»):
  - «Geef gasten het gevoel even te ontsnappen aan dagelijkse stress en zorgen: het ultieme geluksmomentje.»

#### Links (uit)
- Paginanavigatie: «De reis» → p11 · «Stadionbeleving» → p12

#### Media
- Geen.

#### Theorie & bronnen
- Uitwerking guest journey (Maassen, 2026; uitwerking_quest_journey.docx): belevingskillers en -versterkers; vermoedelijk naar De la Mar, L. (2019). *Het geheim van gastvrijheid*. Gastvrijheid in Bedrijf.
- Plan van aanpak Maassen: enquêtevragen per pijler (Inviting, Care, Comfort) en per fase van de guest journey; definitie Care «ontzorgd en begrepen».
- Vervolgonderzoek Pijls-Hoekstra e.a.: transparante entree verhoogt alle drie de factoren; comfortabel zitten verhoogt comfort; te weinig beveiliging lijkt uitnodigend maar verlaagt care en comfort (*Buildings, 11*(3), 113, 2021).
- Pijls, R., Groen, B. H., Galetzka, M., & Pruyn, A. T. H. (2017). Measuring the experience of hospitality: Scale development and validation. *International Journal of Hospitality Management, 67*, 125–133.
- Mehrabian, A. (1971). *Silent messages*. Wadsworth.
- Mindmap Inviting/Care/Comfort (mindmap-inviting-care-comfort.jpg)

#### Open punten
- [ ] ⚠ Bron killers/versterkers: plan van aanpak noemt «Het geheim van gastvrijheid» van Laura de la Mar, maar verwijst naar «Alflen, Hokkeling & Pijls (z.d.)». Exacte bron navragen bij Tessa Maassen.
- [ ] Bibliografische gegevens vervolgonderzoek Pijls-Hoekstra e.a. (entree, zitcomfort, Buildings 2021) controleren.
- [ ] Punt 1: bronvermelding Mehrabian (1971) onderaan de popup «Positieve communicatie»; (i)-tooltip bij Inviting/Care/Comfort met bron Pijls e.a. (2017).
- [ ] ⚠ Mehrabian (7/38/55%) wordt als algemene regel gebruikt; het onderzoek gaat alleen over gevoelens bij tegenstrijdige signalen. Nuanceren of schrappen?
- [ ] Literatuurgegevens Pijls et al. en Mehrabian controleren.

---

## Wat · Monitoring

Sfeer meetbaar maken om vroeg bij te sturen en te leren van wat werkt.

### p13 · Monitoring: sfeer meetbaar maken

`pages/13-monitoring.html` · Menutitel: «Monitoring: sfeer meetbaar maken» · Status: review

**Kernboodschap:** Audio laat op groepsniveau per seconde zien hoe het publiek zich voelt, zodat je vroeg en gastvrij kunt bijsturen en kunt leren van wat goed gaat.

**Verhaal:** Opent «Wat» met het instrument dat de rivier (p05) mogelijk maakt: subtiele signalen vroeg zien. De Safety-II-cyclus (signaleren, proactief handelen, leren van succes) koppelt monitoring aan leren van positieve veranderingen. De waarde-kaarten tonen wat het oplevert voor veiligheid, clubs, KNVB en onderzoek. Leidt naar «hoe werkt het?» (p14).

#### Inhoud (letterlijk)
- «Wat · Monitoring» · «Publiekssentiment uit audio»
- «Monitoring: sfeer meetbaar maken»
- «Audio uit het stadion laat per seconde zien hoe het publiek zich voelt: op groepsniveau, niet herleidbaar tot personen. Zo zie je of gastvrije interventies werken, en krijgen stewards tijdens de wedstrijd een signaal om vroeg en gastvrij bij te sturen.»
- «1» · «Signaleren & begrijpen»
- «Sentiment per tribune, gekoppeld aan wedstrijd-events en meldingen van stewards of bezoekers.»
- «Events als goal, kaart of VAR geven context bij een kantelende sfeer.»
- «2» · «Proactief handelen»
- «Bij oplopende spanning direct en gastvrij bijsturen, vóórdat harde handhaving nodig is.»
- «Het dashboard signaleert, mensen beslissen: een steward, de omroep of een LED-boodschap.»
- «3» · «Leren van succes»
- «Het effect van elke interventie terugzien in de audiodata: welke gastvrije acties werken echt?»
- «Safety-II: veiligheid gaat ook over begrijpen en versterken wat góéd gaat.»
- «Waarde voor»
- «Veiligheid Spanning vroeg zien»
- «Clubs & fans Fanbeleving meten»
- «KNVB & beleid Onderbouwd beleid»
- «Onderzoek & onderwijs Open ML-pipeline»
- ~~«Het publiek is een sensor.»~~ *(verwijderd 01-12)*

#### Interactie en verborgen inhoud
**Safety-II-cyclus** (eigen widget): drie klikbare segmenten, gekoppeld aan de stappenlijst. **Tooltips** op de vier waarde-kaarten.
- **Tooltips:**
  - «Veiligheid Spanning vroeg zien»: «Stewards en coördinator zien spanning vroeg»
  - «Clubs & fans Fanbeleving meten»: «Fanbeleving meten, gastvrijheid verbeteren (en marketing)»
  - «KNVB & beleid Onderbouwd beleid»: «Onderbouwd en gastvrij handhavingsbeleid»
  - «Onderzoek & onderwijs Open ML-pipeline»: tooltip vervangen door (i) achter «Open ML-pipeline»: «ML staat voor machine learning: een model leert van gelabelde voorbeelden. Een pipeline is een vaste reeks stappen, van audio-opname tot label. Open betekent dat de code openbaar is, zodat anderen hem kunnen gebruiken en verbeteren (github.com/SaxionAMI/2025-RAAKMKB-GRASS).» *(v18)*

#### Links (uit)
- «Hoe werkt het? →» → p14
- «Demo dashboard →» → popup met de live demo (tool `tools/demo-dashboard/`, geschaald; laadt bij openen, stopt bij sluiten) *(v21)*
- woord «stewards» in de inleiding → p20 *(v21; vervangt de knop «Wat heeft de veiligheidsorganisatie eraan? →», die is verwijderd)*

#### Media
- Geen.

#### Theorie & bronnen
- Magazine_V1.pptx, dia 17 (+ sprekersnotitie)
- Hollnagel, E. (2014). *Safety-I and Safety-II: The past and future of safety management*. Ashgate.

#### Les uit de praktijk
«Les uit de praktijk» · «Niet elk stadion heeft al de microfoons, schermen en netwerkverbindingen voor directe inzet. Begin met wat er is, en leg ook vast wanneer de sfeer goed is.» *(bron: tabel, ML-pipeline/dashboard: technische implementatie + acceptatie; advies: vroegtijdige waarschuwing én positieve sfeer vastleggen; gebruiker: niet alle LED-boards, microfoons en infrastructuur aanwezig)*  *(doorgevoerd in de HTML als tooltip)*

#### Open punten
- [ ] Punt 1: (i)-tooltip bij «Safety-II» met bron: Hollnagel, E. (2014). Safety-I and Safety-II. Ashgate.
- [ ] Literatuurgegevens Hollnagel controleren.

#### Wijzigingslog
- 2026-12-01: inleiding over de drie pijlers, korte uitleg op alle kaarten, definities per pijler in de mindmap. *(doorgevoerd in de HTML)*
- 2026-12-03 · Knop «Wat heeft de veiligheidsorganisatie eraan? →» verwijderd; «stewards» in de inleiding linkt naar p21; «Live dashboard →» opent de demo als popup; meer ruimte tussen inleiding, cyclus/stappen en «Waarde voor» (cyclus kleiner, blokken lager) *(v21)*
- 2026-11-30 · Links naar p14 en p15 toegevoegd *(doorgevoerd in de HTML)*


### p14 · Audio monitoring: hoe werkt het?

`pages/14-hoe-werkt-het.html` · Menutitel: «Audio monitoring: hoe werkt het?» · Status: review

**Kernboodschap:** Van geluid naar inzicht in vier stappen; het systeem analyseert het geluid van de massa, niet wat mensen zeggen.

**Verhaal:** Legt de techniek uit: opnemen per tribune, spectrogram, classificatie met een neuraal netwerk en weergave op een dashboard. «Privacy by design» maakt duidelijk dat er geen spraakherkenning is. Leidt naar de {~~live demo (p15)~>demo in de popup «Demo dashboard →»~~}{++ en sluit het hoofdstuk Monitoring af; daarna volgt Rookvrij++}.

#### Inhoud (letterlijk)
- «Wat · Monitoring» · «Van geluid naar inzicht»
- «Audio monitoring: hoe werkt het?»
- «Demo dashboard →» · «1 Audio opnemen»
- «Microfoons per tribune streamen het omgevingsgeluid live naar een centrale GPU-server.»
- «2 Spectrogram»
- «Elke seconde audio wordt een log-mel spectrogram: een ‘foto’ van het geluid.»
- «Positief» · «82%» · «Neutraal» · «13%» · «Negatief» · «5%» · «3 Classificeren»
- «Een neuraal netwerk (EfficientNet) labelt elke seconde als positief, neutraal of negatief.»
- «NOORD · positief» · «W» · «O» · «ZUID · negatief» · «4 Dashboard»
- «Live stadionweergave per tribune voor de veiligheidscoördinator, gekoppeld aan events.»
- «Kenmerken»
- «Via bestaande camera’s of Sorama-apparatuur»
- «Elke seconde een update, meerdere streams»
- «Labelfunctie: het model leert bij met eigen stadiondata»
- «Privacy by design: geluid, geen gesprekken ⓘ»
- «Onder de motorkap»
- «microfoons → RTSP (MediaMTX) → GPU-inferentie (PyTorch) → InfluxDB → dashboard»
- «Training & open framework»
- «Live microfoons → RTSP (MediaMTX) → GPU-inferentie (PyTorch) → InfluxDB → dashboard»
- «Training gelabelde crowd-audio → Dagster-pipeline → EfficientNet-B0, gevolgd in MLflow»
- «Open Gebouwd op het Audio Ops Framework, herbruikbaar voor andere audiotoepassingen.»

#### Interactie en verborgen inhoud
**Vier stappen** met afbeeldingen en tooltips; popup met de spectrogram-uitleg; knop «Live demo →».
- **Tooltips:**
  - «1 Audio opnemen Microfoons per tribune streamen het omgeving…»: «Bestaande veiligheidscamera’s met audio, of akoestische camera’s van Sorama»
  - «2 Spectrogram Elke seconde audio wordt een log-mel spectrogr…»: «Een soort foto van het geluid»
  - «Positief 82% Neutraal 13% Negatief 5% 3 Classificeren Een ne…»: «EfficientNet-B0: beeldherkenning toegepast op geluid»
  - «NOORD · positief W O ZUID · negatief 4 Dashboard Live stadio…»: «Grafana geeft de technische details»
  - «Privacy by design: geluid, geen gesprekken ⓘ»: «Meet de groep, niet het individu. Het systeem analyseert het geluid van de massa, niet wat mensen zeggen: geen spraakherkenning en geen koppeling met camera- of ticketgegevens. Er hoeft geen opname bewaard te worden: een sentimentscore per seconde volstaat. De data is bedoeld voor sfeer en evaluatie, niet voor opsporing.»

#### Links (uit)
- «Demo dashboard →» → popup met de live demo (tool `tools/demo-dashboard/`) *(v21)*

#### Media
- `stadion-microfoons.png` · alt: «Stadion met microfoons per tribune»
- `spectrogram.png` · alt: «Voorbeeld log-mel spectrogram»

#### Theorie & bronnen
- Magazine_V1.pptx, dia 18 (+ sprekersnotitie)
- Tan, M., & Le, Q. V. (2019). EfficientNet: Rethinking model scaling for convolutional neural networks. *Proceedings of ICML*. (voorgesteld, nog niet in het magazine)
- Akoestische camera's: Sorama (Partners.md)

#### Open punten
- [ ] Bronvermelding EfficientNet toevoegen aan het magazine?

### Tool · Demo-dashboard (voorheen p15) · `tools/demo-dashboard/`

`tool-src/demo-dashboard.html` · geen menu-item · Status: tool (v27)



**Kernboodschap:** Een gesimuleerd dashboard laat zien hoe sentiment per vak en events (goal, spanning) live zichtbaar worden.

**Verhaal:** Maakt monitoring tastbaar: bezoekers spelen zelf met vakken, events en de tijdlijn. De melding bij oplopende spanning («steward, omroep of LED-boodschap») laat zien hoe gastvrij bijsturen werkt. {--Sluit het hoofdstuk Monitoring af; daarna volgt Rookvrij (p15).--}

#### Inhoud (letterlijk)
- «Wat · Monitoring · Interactieve demo Live sentimentdashboard»
- «❚❚ Pauze» · «Snelheid 4×» · «⚽ Simuleer goal» · «⚠ Simuleer spanning» · «0:00» · «NW» · «N» · «NE» · «W» · «GOAL» · «E» · «SW» · «S» · «SE»
- «Spanning loopt op in vak S . Gastvrij bijsturen vóórdat harde handhaving nodig is: steward, omroep of LED-boodschap.»
- «Positief» · «66%»
- «Heel stadion»
- «0%» · «Neutraal» · «Negatief» · «Events 0 gedetecteerd» · «0:00 2:30 5:00»
- «Gesimuleerde data · interactieve nabootsing van het GRASS-dashboard. Het dashboard toont de stemming per vak, geen oordeel over de mensen in dat vak.»

#### Interactie en verborgen inhoud
**Dashboard-simulatie** (eigen widget, gesimuleerde data): knoppen Pauze, Snelheid, «Simuleer goal», «Simuleer spanning»; klikbare vakken, events en tijdlijn. Teksten en percentages worden door custom.js gegenereerd.

#### Links (uit)
- Geen.

#### Media
- Geen.

#### Theorie & bronnen
- Magazine_V1.pptx, dia 19
- Dashboard-GIF (image.gif, aangeleverd 2026-11) als voorbeeld van het echte GRASS-dashboard

#### Open punten
- [ ] Vermelden dat de data gesimuleerd zijn staat op de pagina; akkoord?

---

## Wat · Rookvrij

Samen naar een rookvrij stadion: aanpak, bewustzijn en wat supporters vinden.

### p15 · Samen naar een rookvrij stadion

`pages/15-rookvrij.html` · Menutitel: «Samen naar een rookvrij stadion» · Status: concept

**Kernboodschap:** Minder roken vraagt een mentaliteitsverandering met een geïntegreerde campagne; alleen repressie is niet voldoende.

**Verhaal:** Opent het hoofdstuk Rookvrij als voorbeeld van positieve veiligheid in de praktijk. De bouwstenen van de campagne (landelijke consistentie, publieksinzicht, verbindende communicatie, signalering, draagvlak) sluiten aan op het 4C-model (p10). Leidt naar de bewustzijnsvideo (p16) en de enquête (p17).

#### Inhoud (letterlijk)
- «Wat · Rookvrij» · «Campagne»
- «Samen naar een rookvrij stadion»
- «Roken is kleine, alledaagse overlast, maar bepaalt mee wat op de tribune normaal voelt. Niet-rokers ervaren roken als ongastvrij, ongezond en kind-onvriendelijk. Rokers vinden het juist ongastvrij dát het verboden is.»
- «Rokers zijn bovendien onvoldoende op de hoogte van de consequenties voor hun club. Vermindering van rookgedrag vraagt om een mentaliteitsverandering, ondersteund door een geïntegreerde campagne gericht op gedragsbeïnvloeding, gastvrijheid en draagvlak. Alleen repressie is niet voldoende.»
- «Door alle communicatie naadloos af te stemmen op zowel rokers als niet-rokers, verdwijnt de ruis en wordt een veranderingsproces naar het echt rookvrije stadion in gang gezet en versterkt.»
- «“Het stadion is van ons allemaal ”»
- «De bouwstenen van de campagne»
- «1» · «Landelijke consistentie»
- «Afstemming op landelijke regels garandeert één eenduidige boodschap voor thuis- en uitsupporters en voorkomt vooraf al verwarring.»
- «2» · «Publieksinzicht»
- «Breng het sentiment en de behoeften van fans in kaart. Dit vormt het fundament van de lokale, gastvrije aanpak. → Enquête»
- «3» · «Verbindende communicatie»
- «Video’s op online kanalen en stadionschermen benadrukken de gedeelde verantwoordelijkheid met de boodschap: “Het stadion is van ons allemaal”.»
- «4» · «Eenduidige signalering»
- «Heldere bebording op strategische plekken in het stadion ondersteunt en versterkt deze gezamenlijke boodschap visueel.»
- «5»
- «Draagvlak en vroegtijdig bijsturen»
- «Met een applicatie kunnen bezoekers en stewards laagdrempelig meldingen maken van de sfeer. Dit is van belang voor het vroegtijdig ingrijpen en om draagvlak te creëren.»

#### Interactie en verborgen inhoud
**Bouwstenen** als lijst met link «→ Enquête».

#### Links (uit)
- «→ Enquête» → p17

#### Media
- Geen.

#### Theorie & bronnen
- Magazine_V1.pptx, dia 10

#### Open punten
- [ ] Link naar de bewustzijnsvideo (p16) toevoegen?

### p16 · Bewustzijnsvideo: roken

`pages/16-rookvrij-video.html` · Menutitel: «Bewustzijnsvideo: roken» · Status: placeholder

**Kernboodschap:** PLACEHOLDER (afhankelijk van de video).

**Verhaal:** Toont de bewustzijnsvideo met de boodschap over roken in het stadion, als onderdeel van de bouwsteen «verbindende communicatie» (p15).

#### Inhoud (letterlijk)
- «Wat · Rookvrij» · «Bewustzijnsvideo» · «Bewustzijnsvideo: roken»
- «Een korte video met een bewustzijnsboodschap over roken in het stadion. De video wordt hier toegevoegd.»
- «← Samen naar een rookvrij stadion Wat vinden supporters? De enquête →»
- «Video volgt Bewustzijnsvideo roken · bestand: bewustzijnsvideo-roken.mp4»

#### Interactie en verborgen inhoud
**Videoplaats** (placeholder). Links terug naar p15 en door naar p17.

#### Links (uit)
- «← Samen naar een rookvrij stadion» → p15
- «Wat vinden supporters? De enquête →» → p17

#### Media
- `poster-rookvrije-generatie.jpg` · alt: «Poster 'Rookvrij: op weg naar een rookvrije generatie'»

#### Theorie & bronnen
- Campagnebeeld «Rookvrij · Op weg naar een rookvrije generatie» (aangeleverd 2026-11-27)

#### Open punten
- [x] Juiste link «90 minuten» (in de rust): https://youtu.be/BJqIE4cXjxw.
- [ ] PLACEHOLDER: bewustzijnsvideo roken (MP4) aanleveren.
- [ ] Korte beschrijving van de boodschap van de video aanleveren.

#### Wijzigingslog
- 2026-12-01: tekst «Bewustzijnsvideo’s van de anti-rookcampagne: hoe de boodschap op de tribune is gerealiseerd, en de campagne in 90 minuten.»; plaatshouder vervangen door twee videokaarten «Realisatie op de tribune» en «90 minuten» (beide https://youtu.be/cMYfBvofXT8). *(doorgevoerd in de HTML)*
- 2026-12-03 · «Live demo →» opent de demo als popup; meer ruimte tussen de pijplijnstappen en de blokken «Kenmerken» / «Onder de motorkap» *(v21)*
- 2026-12-01 · Knop «Open repository ↗» naast «Training & open framework», link naar https://github.com/SaxionAMI/2025-RAAKMKB-GRASS (nieuw venster) *(doorgevoerd in de HTML)*

#### Rookvrij Juichen: video's en take-aways (1-12, doorgevoerd in de HTML)
- Tekst: «Twee korte, gastvrije video’s voor Heracles Almelo: één vóór de aftrap, één in de rust. Supporters zelf brengen de boodschap.»
- Videokaarten: «Realisatie op de tribune» · «Vóór de aftrap · YouTube ↗» (https://youtu.be/cMYfBvofXT8) en «90 minuten» · «In de rust · YouTube ↗» (https://youtu.be/BJqIE4cXjxw)
- Kader «Wat werkt volgens supporters»:
  1. «Positief, niet belerend. «Hou rekening met anderen» werkt; scheldwoorden en een opgeheven vingertje niet.»
  2. «De supporter als rolmodel. Geloofwaardiger dan een trainer, bestuurder of steward.»
  3. «Een gedeelde waarde. Rookvrij juichen als deel van «Wij zijn Heracles»: trots en saamhorigheid, geen opgelegde regel.»
  4. «Kort en op het juiste moment. Zo'n 15 seconden, vóór de aftrap en in de rust: dan is er aandacht, en wordt er gerookt.»
  5. «Een video alleen is niet genoeg. Stewards die dezelfde regels uitleggen en zelf het voorbeeld geven, maken de boodschap sterk.»
  - «Effect op rookgedrag nog niet gemeten.»
- Popup «Rookvrij Juichen · zo zijn de video's gemaakt»: opdracht en hoofdvraag; aanpak (design thinking, voxpops en diepte-interviews, observatie, ASE-model, storyboards, geteste AI-conceptvideo's; grootste invloeden: sociale druk, verslaving, gewenning, bereikbaarheid rookzone); wat opviel (weinig roken op de tribune, vooral in de omloop; aanspreken lastig; niet iedere steward gaf dezelfde uitleg → korte briefing); beperkingen (kleine testgroep, effect niet gemeten).
- Bron: Overeem, D., Koerts, F., Koster, F., Graafmans, J., Mars, S., & Kromhof, D. (2026). *Rookvrij Juichen*: verantwoordingsdossier (21 januari 2026), handleiding en eindpresentatie. Saxion, Smart Solutions 25/26, in opdracht van GRASS (opdrachtgever Danny Plas).
- ⚠ Tegenstrijdigheid in de bronnen: de handleiding noemt 20 seconden én «ongeveer 15 seconden»; het dossier besluit tot 15 seconden. Magazine volgt 15 seconden.
- Aansluiting: take-away 5 sluit aan op de les uit de praktijk (p19) en het kader «Kansen voor wie de veiligheid verzorgt» (p20).

### p17 · Hoe denken supporters over roken en het rookverbod?

`pages/17-enquete-deelname.html` · Menutitel: «Enquête roken 1/3: deelname & mening» · Status: concept

**Kernboodschap:** Een op de zes respondenten rookt in het stadion; het verbod is bekend, maar draagvlak ontbreekt bij rokers.

**Verhaal:** Eerste van drie enquêtepagina's, samengenomen over drie clubs: wie rookt, waar en wat men van het verbod vindt. Levert het publieksinzicht dat de campagne (p15) als fundament noemt. Leidt naar beleving en reactie (p18).

#### Inhoud (letterlijk)
- «Wat · Rookvrij» · «Enquête 1/3»
- «Hoe denken supporters over roken en het rookverbod?»
- «Enquête onder supporters van FC Twente, Go Ahead Eagles en Heracles Almelo. Alle cijfers zijn samengenomen over de drie clubs. Over het onderzoek»
- «2.149 respondenten» · «95% trouwe supporters» · «92% seizoenskaarthouder»
- «Alle leeftijden vertegenwoordigd»
- «Rookt in het stadion» · «Totaal» · «1e ronde» · «2e ronde» · «16%»
- «344 van de 2.149 respondenten»
- «1e ronde: eigen netwerk van de studenten (n = 216) · 2e ronde: via de clubs aangeschreven (n = 1.933)»
- «Mening over het rookverbod»
- «Positief Neutraal Negatief»
- «Niet-rokers · regulier & kidsvak 72% 10% 18%»
- «Niet-rokers · harde kern & sfeerteam 43% 21% 36%»
- «Rokers 7% 31% 62%» · «72%»
- «Ruime meerderheid staat achter het verbod»
- «Op reguliere tribunes en kidsvakken is bijna driekwart van de niet-rokers positief over het rookverbod. Gezondheid en kindvriendelijkheid spelen hier een grote rol.»
- «Verder: beleving & reactie →»

#### Interactie en verborgen inhoud
**Grafieken** (eigen widget) per ronde; popup «Over het onderzoek»; tooltips bij de cijfers. Paginanavigatie 1–3.
- **Tooltips:**
  - «2.149 respondenten»: «216 (1e ronde) + 1.933 (2e ronde)»
  - «95% trouwe supporters»: «Minstens 10× per jaar een thuiswedstrijd»
- **Popup** «Over het onderzoek» (via «Over het onderzoek»):
  - «Doel: peilen of en waar supporters roken in het stadion, hun mening over het rookverbod, en over een mogelijk meldpunt voor o.a. roken.»
  - «Opzet: 1e ronde: eigen netwerk van de studenten aangeschreven (n = 216). 2e ronde: via de clubs aangeschreven (n = 1.933).»
  - «Uitvoering: studenten van het Saxion Smart Solutions Semester, begeleiding Justin Meerenburgh.»

#### Links (uit)
- «Verder: beleving & reactie →» → p18
- Paginanavigatie: «Deelname & mening» → p17 · «Beleving & reactie» → p18 · «Stemmen & conclusie» → p19

#### Media
- Geen.

#### Theorie & bronnen
- grass-enquete-roken-infographic.html (aangeleverd 2026-11)
- Magazine_V1.pptx, dia 12
- Uitvoering: studenten Saxion Smart Solutions Semester, begeleiding Justin Meerenburgh

#### Open punten
- [ ] ⚠ Enquête: «onbekend» tegenover «bekend»; n = 1.739 tegenover 2.149; Excel-labels «negatief» bij positieve items.

### p18 · Stille ergernis op de tribune

`pages/18-enquete-beleving.html` · Menutitel: «Enquête roken 2/3: beleving & reactie» · Status: concept

**Kernboodschap:** Niet-rokers ergeren zich, maar de meesten ondernemen geen actie; een laagdrempelig meldinstrument kan helpen.

**Verhaal:** Laat de beleving van niet-rokers en hun (gebrek aan) reactie zien, met een citaat uit de enquête. Verbindt de enquête met het meldinstrument (p21). Leidt naar de conclusie (p19).

#### Inhoud (letterlijk)
- «Wat · Rookvrij» · «Enquête 2/3»
- «Stille ergernis op de tribune»
- «Hoe ervaren niet-rokers roken in het stadion?»
- «Meerdere antwoorden mogelijk.»
- «Bezwaren & overlast» · «Storend» · «51%» · «Ongezond» · «45%» · «Kind-onvriendelijk» · «34%» · «Asociaal» · «5%» · «Positief of geen bezwaar» · «Gezellig» · «11%» · «Geen last van» · «7%» · «Ontspannend» · «6%» · «Citaat uit de enquête»
- «Jammer genoeg wordt er bij ons in de rij nog gerookt, afgelopen weekend heb ik een discussie gehad met iemand die naast mijn zoontje zat en zat te roken. Mijn zoon kreeg last van zijn keel, toen ik meneer vroeg of hij zich wilde verplaatsen gaf hij aan dat het om open lucht gaat.»
- «Hoe reageert de supporter op roken? n = 2.149»
- «81% doet niets»
- «45% (781 supporters) stoort zich aan de rook (33%) of zwijgt uit angst voor de reactie (12%), maar onderneemt geen actie. Slechts 2% meldt het bij een steward. Meldinstrument →»

#### Interactie en verborgen inhoud
**Grafieken** (eigen widget); citaat; link «Meldinstrument →».

#### Links (uit)
- «Meldinstrument →» → p21
- Paginanavigatie: «Deelname & mening» → p17 · «Beleving & reactie» → p18 · «Stemmen & conclusie» → p19

#### Media
- Geen.

#### Theorie & bronnen
- grass-enquete-roken-infographic.html (aangeleverd 2026-11)

#### Open punten
- [x] n gelijkgetrokken naar 2.149 (zie Werkpunten, data-integriteit).

### p19 · Bekend met het verbod betekent niet mee eens

`pages/19-enquete-conclusie.html` · Menutitel: «Enquête roken 3/3: stemmen & conclusie» · Status: concept

**Kernboodschap:** Rokers zien roken als deel van de stadioncultuur; de oplossing ligt in draagvlak en alternatieven, niet alleen in handhaving.

**Verhaal:** Sluit de enquête af met de open antwoorden en de conclusie, en koppelt terug naar de campagne (p15) en de beleving (p18).

#### Inhoud (letterlijk)
- «Wat · Rookvrij» · «Enquête 3/3»
- «Bekend met het verbod betekent niet mee eens»
- «Meest genoemde commentaren»
- «Ruim de helft draait om het gevoel dat roken buiten gewoon moet kunnen.»
- «26%»
- «“Roken moet kunnen, niet zeuren, hoort erbij”»
- «86 opmerkingen · Roken wordt gezien als onderdeel van de stadioncultuur.»
- «25%»
- «“Het is toch in de buitenlucht, waarom mag ik niet roken?”»
- «84 opmerkingen · Onbegrip over het verbod in de open lucht.»
- «8%»
- «Rookplekken instellen of handhaven binnen het stadion»
- «28 opmerkingen · Vraag om duidelijke zones of strakkere afspraken.»
- «7%»
- «Handhaving alleen is niet genoeg»
- «24 opmerkingen · Twijfel over uitvoerbaarheid in de praktijk.»
- «Conclusies»
- «01»
- «Gastvrij & kindvriendelijk»
-  · «02» · «Buitenlucht-misverstand» · «03» · «NVWA-boetes onbekend» · «04» · «Landelijke campagne»
- «Kansen Regels helder communiceren Bottom-up aanspreken Wederzijds begrip»
- «Over het onderzoek» · «Naar de campagne →»

#### Interactie en verborgen inhoud
**Commentaren** met aantallen; popup «Over het onderzoek»; tooltips; links terug naar p15 en p18.
- **Achterkant flipkaart:**
  - «Voor niet-rokers verhoogt een rookvrij stadion de gastvrijheid, vooral rondom gezondheid (45%) en kinderen (34%).»
  - «Zie beleving →»
  - «Het verbod is algemeen bekend, maar er wordt nog volop gerookt: veel rokers snappen niet waarom het buiten niet mag.»
  - «Lang niet alle supporters weten dat hun eigen club bestraft wordt wanneer de NVWA controleert tijdens wedstrijden.»
  - «Een landelijke campagne zou clubs helpen om supporters te overtuigen en samen het stadion rookvrij te houden.»
  - «Naar de campagne →»
- **Tooltips:**
  - «Regels helder communiceren»: «Het rookverbod staat niet alleen in de kleine lettertjes, maar wordt in woord en beeld gecommuniceerd, zowel tijdens kaartverkoop als in het stadion zelf.»
  - «Bottom-up aanspreken»: «Supporters die hinder ondervinden van rookgedrag durven hun medesupporters aan te spreken.»
  - «Wederzijds begrip»: «Wederzijds begrip van standpunten verhoogt de kans van acceptatie van het rookverbod.»
- **Popup** «Over het onderzoek» (via «Over het onderzoek»):
  - «Doel: peilen of en waar supporters roken in het stadion, hun mening over het rookverbod, en over een mogelijk meldpunt voor o.a. roken.»
  - «Opzet: enquête onder supporters van FC Twente, Go Ahead Eagles en Heracles Almelo. 1e ronde: eigen netwerk aangeschreven (n = 216). 2e ronde: via de clubs aangeschreven (n = 1.933).»
  - «Uitvoering: Saxion Smart Solutions Semester, begeleiding Justin Meerenburgh. Groep 1: Luka Evelo, Indy de Groot, Nina ter Harmsel, Romée Jacobs, Tim Kuik, Luuk Meijer, Senna Noordman. Groep 2: Jill van Dijk, Liz Koeleman, Rico Kroef, Nomi Kruiper, Charlotte Legters, Finn Lesscher, Isa Notkamp.»

#### Links (uit)
- «Zie beleving →» → p18
- «Naar de campagne →» → p15
- Paginanavigatie: «Deelname & mening» → p17 · «Beleving & reactie» → p18 · «Stemmen & conclusie» → p19

#### Media
- Geen.

#### Theorie & bronnen
- grass-enquete-roken-infographic.html (aangeleverd 2026-11)

#### Les uit de praktijk
«Les uit de praktijk» · «Het verbod is bekend, maar niet altijd begrepen: waarom mag het buiten niet, en wat zijn de gevolgen? En iemand aanspreken voelt lastig: wie ben ik om er iets van te zeggen, en wat als hij een grote mond geeft? Heldere regels en steun voor wie aanspreekt helpen.» (verwijzing in de .md: enquête p17–19, aanspreken p18) *(bron: enquête p19 «buitenlucht-misverstand», «NVWA-boetes onbekend»; reacties op roken p18; gebruiker: handelingsverlegenheid, angst voor een grote mond)*  *(doorgevoerd in de HTML als tooltip)*

#### Open punten
- Geen.

---

## Wat · Stewards

Stewards als gastheer en als ogen en oren in het stadion.

### p20 · Stewards als gastheer

`pages/20-stewardtraining.html` · Menutitel: «Stewardtraining: stewards als gastheer» · Status: placeholder

**Kernboodschap:** Stewards bepalen mede of het stadion gastvrij of gecontroleerd aanvoelt; training helpt hen gastheer te zijn en vroeg te signaleren.

**Verhaal:** Opent het hoofdstuk Stewards: waarom training belangrijk is (gezicht van de club, weerstand voorkomen, vroeg signaleren). Het derde punt leidt naar het meldinstrument (p21).

#### Inhoud (letterlijk)
- «Wat · Stewards» · «Training»
- «Stewards als gastheer»
- «Stewards zijn voor supporters vaak het eerste en meest directe contact met de club. Hoe zij optreden, bepaalt mede of het stadion gastvrij of gecontroleerd aanvoelt.»
- «01» · «Het gezicht van de club»
- «Vriendelijke, zichtbare en benaderbare stewards laten supporters zich welkom voelen en geven het gevoel dat er voor hen gezorgd wordt.»
- «02» · «Weerstand voorkomen»
- «Gastvrij aanspreken en uitleggen wat wél kan, voorkomt weerstand. Dat vraagt andere vaardigheden dan corrigeren, en die zijn te trainen.»
- «03» · «Vroeg signaleren»
- «Stewards zien veranderingen in de sfeer vaak als eerste. Wie die signalen herkent en meldt, maakt vroeg en licht bijsturen mogelijk.»
- «Meld wat er gebeurt →»
- «Opzet en resultaten van de stewardtraining worden hier aangevuld.»

#### Interactie en verborgen inhoud
Geen interactie behalve de link «Meld wat er gebeurt →».
- (i) bij «Weerstand voorkomen»: «Ook politieonderzoek ziet dat ongetrainde stewards moeite hebben om adequaat op te treden (Wolsink e.a., 2023, p. 29). Training maakt het verschil.» *(v18)*

#### Links (uit)
- «Meld wat er gebeurt →» → p21

#### Media
- `stewardtraining-miniatuur.jpg` · alt: «Miniatuur: stewardtraining bij het stadion»

#### Theorie & bronnen
- Positive Safety.md (traditioneel tegenover positief: «politieagentje spelen», gastheren)
- Pijls et al. (2017) via de mindmap op p12 (vriendelijke, benaderbare stewards)
- Ongetrainde stewards · Wolsink, J., Torre, E. van der, Esseveldt, J. van, & Ferwerda, H. (2023). *Van voetbalrellen leren: Een onderzoek naar modern voetbalgeweld en de tekortkomingen van en kansen voor de aanpak*. Bureau Beke, in opdracht van de Nationale Politie. p. 29. *(v18)*

#### Open punten
- [ ] PLACEHOLDER: opzet en resultaten van de stewardtraining.

### p21 · Meld wat er gebeurt tijdens de wedstrijd

`pages/21-melden.html` · Menutitel: «Meld wat er gebeurt» · Status: concept

**Kernboodschap:** Melden van zowel positieve als negatieve ervaringen stimuleert eigenaarschap en maakt vroeg bijsturen mogelijk.

**Verhaal:** Toont vier conceptontwerpen: drie stewardmeldingen (Heracles, GA Eagles, FC Twente) en een fanmelding (ClubAssist), en de bouwstenen van een goed meldinstrument. Sluit aan op «leren van elke verandering» (p05) en de enquête (p18). Na de stewards volgt het interieur (p22).

#### Inhoud (letterlijk)
- «Wat · Stewards» · «Meldinstrument»
- «Meld wat er gebeurt tijdens de wedstrijd»
- «Om positieve veiligheid te stimuleren is het belangrijk om melden van zowel positieve als negatieve ervaringen mogelijk te maken. Voor supporters, stewards, beveiligers: in feite voor iedereen die bij de wedstrijden betrokken is.»
- Tabs boven de telefoon: «Heracles» · «GA Eagles» · «FC Twente» · «Fans»
- «De bouwstenen»
- «Zowel positieve als negatieve beleving»
- «Kies doel en doelgroep»
- «Hou het simpel en anoniem»
- «Communicatie en training» · «Waarom»
- «Een meldingsinstrument kan bijdragen aan psychologisch eigenaarschap bij supporters en stewards, en stimuleert verantwoordelijkheid nemen in plaats van wegkijken. Belangrijk: toegankelijk en clubspecifiek.»

#### Interactie en verborgen inhoud
**Telefoon met vier conceptontwerpen** (iframes), te wisselen via de tabs. Geen popups of knoppen «Groot openen» / «Nieuw venster» meer. Blok «Waarom» staat links onder de inleiding. **Accordeon** met 5 bouwstenen.
- **Uitklapbaar:**
  - «Maak meldingen mogelijk op meerdere onderwerpen. De club bepaalt zelf wat voor zaken gemeld kunnen worden en door wie.»
  - «Wie kunnen er melden? Supporters? Stewards? Tijdens en/of na de wedstrijd? Bedoeld voor sfeermeting ter plekke? Voor ingrijpen ter plekke? Voor melding van mankementen aan faciliteiten? Voor nazorg?»
  - «Maak er geen klik-app van, en maak de app zo toegankelijk mogelijk.»
  - 
  - «Instrueer supporters en stewards over het gebruik van het meldingsinstrument, en monitor in hoeverre en waarvoor het gebruikt wordt.»

#### Links (uit)
- Geen.

#### Media
- `concept-heracles-almelo.html` · alt: «Conceptontwerp stewardmelding Heracles Almelo»
- `concept-go-ahead-eagles.html` · alt: «Conceptontwerp stewardmelding Go Ahead Eagles»
- `concept-fc-twente.html` · alt: «Conceptontwerp stewardmelding FC Twente»
- `concept-fans.html` · alt: «Conceptontwerp fanmelding ClubAssist». Bron: clubassist-prototype.html. Toegevoegd: CSS die in de smalle telefoon-iframe de eigen toestelrand en de prototypebalk verbergt.

#### Theorie & bronnen
- Magazine_V1.pptx, dia 11
- Conceptontwerpen: heracles_almelo_steward_incident_rapportage.html, eagles_steward_melding.html, fc_twente_team_veiligheid_steward_incidenten_portaal.html (aangeleverd 2026-11); clubassist-prototype.html (aangeleverd 2026-12-01)

#### Les uit de praktijk
«Les uit de praktijk» · «De juiste woorden kiezen bleek cruciaal. Een melding mag geen weerstand oproepen, moet voor iedereen begrijpelijk zijn, en snel en anoniem in te voeren.» *(bron: gebruiker, bij de clubconcepten)*  *(doorgevoerd in de HTML als tooltip)*

#### Open punten
- [ ] Ontwerpers/makers van de vier concepten vermelden?
- [ ] Kicker «Wat · Stewards»: de pagina gaat nu ook over fans. {~~Wat · Stewards~>Wat · Melden~~}?
- [ ] Fanconcept: niet clubgebonden («alle clubs») of hoort het bij een club?

#### Wijzigingslog
- 2026-11-30 · Bouwsteen «Geen overlap met andere systemen» verwijderd *(doorgevoerd in de HTML)*
- 2026-12-01 · Conceptkaart (beschrijving per concept, «Groot openen», «Nieuw venster», popups) verwijderd; blok «Waarom» naar de plek van de kaart *(doorgevoerd in de HTML)*
- 2026-12-01 · Vierde concept «Fans» (ClubAssist) toegevoegd; tabtitels ingekort (Heracles, GA Eagles, FC Twente, Fans) *(doorgevoerd in de HTML)*


---

## Wat · Interieur

De omgeving als stille gastheer.

### p22 · Interieur

`pages/22-interieur.html` · Menutitel: «Interieur» · Status: concept

**Kernboodschap:** Een doordacht interieur stuurt gedrag zonder controlerend over te komen.

**Verhaal:** Introduceert ruimtelijk ontwerp als stille gastheer, met een afvinklijst van ontwerpdoelen (o.a. sociale controle, doorstroming, minder spanningsplekken). Leidt naar de drie clubconcepten (p23, p24, p25).

#### Inhoud (letterlijk)
- «Wat · Interieur» · «Ruimtelijk ontwerp»
- «Interieur»
- «Een doordacht stadioninterieur bevordert gewenst gedrag en sociale interactie, doordat de fysieke omgeving bezoekers uitnodigt tot een veilige en gastvrije beleving.»
- «Het ontwerp moet · vink af ✓»
- «Gedrag sturen zonder controlerend en dwingend over te komen»
- «Sociale controle versterken»
- «Overzicht en doorstroming verbeteren»
- «Huisstijl van de club behouden»
- «Spanningsplekken verminderen»
- «Gastvrijheid zichtbaar maken in de ruimte»
- «Voetbalsfeer behouden en daarbinnen een balans vinden»
- «Ongewenst gedrag beïnvloeden naar gewenst gedrag»
- «Kerngedachte»
- «Ontwerp de omgeving niet alleen om ongewenst gedrag te beheersen, maar juist om gewenst gedrag vanzelfsprekender te maken.»
- «Ontwerpprincipes»
- «Maak routing en bewegwijzering eenvoudig en intuïtief, zodat bezoekers snel weten waar ze moeten zijn en onnodige drukte wordt voorkomen.»
- «Gebruik licht, kleur en materiaal om zones herkenbaar te maken en een open, gastvrije sfeer te creëren die past bij de cultuur van de club.»
- «Hou rekening met de wensen en de beleving van alle supporters .»
- «Kijk naar de binnen- én buitenruimte , zowel overdag als ’s avonds.»
- «In de praktijk Drie clubontwerpen»
- «FC Twente De Rode Draad →»
- «Go Ahead Eagles De Adelaarsroute →»
- «Heracles Almelo Verbinding →»

#### Interactie en verborgen inhoud
**Checklist** (eigen widget, «vink af ✓»); tooltips; drie kaarten naar de clubconcepten.

#### Links (uit)
- «FC Twente De Rode Draad →» → p23
- «Go Ahead Eagles De Adelaarsroute →» → p24
- «Heracles Almelo Verbinding →» → p25

#### Media
- `twente-f3-b.jpg`
- `gae-f4-a.jpg`
- `heracles-f3-a.jpg`

#### Theorie & bronnen
- Magazine_V1.pptx, dia 13

#### Open punten
- [ ] Is dit het vak 317-318 uit het stadionbeeld? Dan vermelden.

---

## Wat · Clubconcepten

Ontwerpconcepten per club.

### p23 · De Rode Draad (FC Twente)

`pages/23-fc-twente.html` · Menutitel: «FC Twente · De Rode Draad» · Status: concept

**Kernboodschap:** Een rode draad door het stadion leidt supporters intuïtief en versterkt clubgevoel: nudging via ruimtelijk ontwerp.

**Verhaal:** Ontwerpconcept in drie fasen (signing, clubcultuur, verlichting). De popup «Waarom nudging?» legt uit waarom begeleiden beter werkt dan corrigeren (vgl. p05).

#### Inhoud (letterlijk)
- «Wat · Clubconcepten» · «FC Twente» · «De Rode Draad»
- «“Samen bewegen, samen Twente”»
- «De ruimtelijke beleving wordt gestuurd door een rode draad: een ruimtelijk ontwerp dat gebruikers door de ruimte begeleidt, geïnspireerd op de clubkleur van FC Twente. Lees meer»
- «Fase 1 · Signing» · «Fase 2 · Clubcultuur» · «Fase 3 · Verlichting» · «Buiten»
- «De ruimtelijke beleving in het stadion wordt gestuurd door een rode draad: een ruimtelijk ontwerp wat door de ruimte de gebruikers begeleidt. Deze lijn is geïnspireerd op de clubkleur van FC Twente. De rode draad zorgt voor duidelijke looproutes en communicatie, waarbij het veiligheid ondersteunt zonder dat het als controle wordt aangevoeld door de gebruikers.»
- «De rode flow wordt versterkt door abstracte patronen geïnspireerd op de clubliefde van FC Twente: bewegingen zoals sjaals, stadionenergie, huidig tekenwerk op het stadion en positieve kreten. In doorgangen zijn patronen rustig en overzichtelijk, maar in grotere ruimtes worden deze patronen expressiever.»
- «Met dit conceptbeeld komen veiligheid, gastvrijheid en supportersenergie samen, waarbij de ruimte subtiel gedrag stuurt, terwijl de identiteit van FC Twente zichtbaar en voelbaar blijft.»
- «Ons antwoord is» · «NUDGING»
- «De bezoekers worden niet gecorrigeerd, maar begeleid. Dit gebeurt onbewust door:»
- «Vorm bepaalt de stroom»
- «Kleur reguleert de emotie»
- «Materiaal geeft de grens aan»
- «Geur verzacht de sfeer» · «Waarom nudging?» · «Kleurenpalet» · «Lichtvisie»
- «Verbinder Gids voor de bezoeker Storyteller Sfeermaker»
- «← Interieur»

#### Interactie en verborgen inhoud
**Fasetabs** met beeldgalerij (lightbox) en tooltips; popup «Ons antwoord is nudging»; link terug naar p22.
- **Tabblad:**
  - «Duidelijke signing zorgt voor snelle oriëntatie en een prettige gebruikerservaring. Bezoekers vinden intuïtief hun weg.»
  - «Toegepast: de visualiteit van tekst en vaknummers vergroten, in combinatie met de rode draad die supporters van aankomst tot hun vak naar binnen leidt.»
  - «De zichtbare clubcultuur versterkt de identiteit, trots en betrokkenheid. Dit creëert een sterkere emotionele verbinding met de omgeving en ongewenst gedrag wordt omgezet naar gewenst gedrag.»
  - «Toegepast: afbeeldingen van spelers en supporters tijdens belangrijke hoogtepunten met emotie en trots, in combinatie met het logo en pakkende clubquotes.»
  - «Verlichting bepaalt de sfeer, stuurt onbewust de routing, verhoogt comfort en maakt de juiste beleving. Daarnaast beïnvloedt verlichting het welzijn en gedrag van de gebruikers positief.»
  - «Toegepast: de routing benadrukken, wanden accentueren en de verlichting verbinden met de rode draad.»
  - «De rode draad vloeit niet alleen binnen De Grolsch Veste, maar ook rondom de Grolsch Veste.»
  - «Toegepast: een organisch lopende lijn die positief gedrag van de gebruikers ondersteunt en invloed heeft op veiligheid en gastvrijheid.»
- **Tooltips:**
  - «Vorm bepaalt de stroom»: «Vorm, bepaalt de stroom»
  - «Kleur reguleert de emotie»: «Kleur, reguleert de emotie»
  - «Materiaal geeft de grens aan»: «Materiaal, geeft de grens aan»
  - «Geur verzacht de sfeer»: «Geur, verzacht de sfeer»
  - (icoon): «#E01A2D»
  - (icoon): «#060504»
  - (icoon): «#929496»
  - (icoon): «#FFFFFF»
  - (icoon): «#6F0C14»
  - «Verbinder Gids voor de bezoeker Storyteller Sfeermaker»: «Licht wordt strategisch toegepast om verschillende functies te versterken. Hierdoor draagt licht niet alleen bij aan functionaliteit, maar versterkt het ook de identiteit, beleving en routing binnen het stadion.»
- **Popup** «Ons antwoord is nudging» (via «Waarom nudging?»):
  - «Het doelgericht inrichten van een fysieke omgeving kan gewenst gedrag stimuleren en ongewenst gedrag ontmoedigen. Door psychologisch te ontwerpen kan er een stadionomgeving gecreëerd worden waar veiligheid niet voelt als controle, maar als vanzelfsprekendheid. De bezoekers worden niet gecorrigeerd, maar begeleid.»

#### Links (uit)
- «← Interieur» → p22

#### Media
- `twente-f2-c.jpg` · alt: «FC Twente: ontwerpimpressie»
- `twente-f1-a.jpg` · alt: «FC Twente – Fase 1 · Signing, impressie 1»
- `twente-f1-b.jpg` · alt: «FC Twente – Fase 1 · Signing, impressie 2»
- `twente-f1-c.jpg` · alt: «FC Twente – Fase 1 · Signing, impressie 3»
- `twente-f2-a.jpg` · alt: «FC Twente – Fase 2 · Clubcultuur, impressie 1»
- `twente-f2-b.jpg` · alt: «FC Twente – Fase 2 · Clubcultuur, impressie 2»
- `twente-f3-a.jpg` · alt: «FC Twente – Fase 3 · Verlichting, impressie 1»
- `twente-f3-b.jpg` · alt: «FC Twente – Fase 3 · Verlichting, impressie 2»
- `twente-f3-c.jpg` · alt: «FC Twente – Fase 3 · Verlichting, impressie 3»
- `twente-b-a.jpg` · alt: «FC Twente – Buiten, impressie 1»
- `twente-b-b.jpg` · alt: «FC Twente – Buiten, impressie 2»
- `twente-b-c.jpg` · alt: «FC Twente – Buiten, impressie 3»
- `twente-b-d.jpg` · alt: «FC Twente – Buiten, impressie 4»
- `twente-licht.jpg` · alt: «Rode lichtlijnen»

#### Theorie & bronnen
- Design_POSTER_FC_Twente.pdf (aangeleverd 2026-11)
- Nudging: Thaler, R. H., & Sunstein, C. R. (2008). *Nudge*. Yale University Press. (voorgesteld, nog niet in het magazine)

#### Open punten
- [ ] Ontwerpers van het concept vermelden.

### p24 · De Adelaarsroute (Go Ahead Eagles)

`pages/24-go-ahead-eagles.html` · Menutitel: «Go Ahead Eagles · De Adelaarsroute» · Status: concept

**Kernboodschap:** De Adelaarsroute verbindt plein, supportershome en hallen tot één gastvrije route.

**Verhaal:** Ontwerpconcept in vier fasen (signing & nudging, IJsseltribune & B-Side, supportershome, plein). Leidt naar de video over Go Ahead Eagles (p24).

#### Inhoud (letterlijk)
- «Wat · Clubconcepten» · «Go Ahead Eagles»
- «De Adelaarsroute»
- «“Eén route, één club, één adelaar”»
- «De Adelaarsroute verbindt het supportersplein, het supportershome en de hallen van De Adelaarshorst. Het concept is geïnspireerd op de adelaar als symbool van kracht, trots en richting. Lees meer»
- «Fase 1 · Signing & nudging»
- «Fase 2 · IJsseltribune & B-Side»
- «Fase 3 · Supportershome» · «Fase 4 · Plein»
- «De Adelaarsroute vormt de verbindende lijn tussen het supportersplein, het supportershome en de hallen van De Adelaarshorst. Het concept is geïnspireerd op de adelaar als symbool van kracht, trots en richting. De grote adelaar op het plein vormt het centrale herkenningspunt en het begin van de route.»
- «Vanuit dit middelpunt verspreidt de route zich over het terrein en door het stadion. De lijnen op de vloer zijn geïnspireerd op de vorm van adelaarsklauwen en veren. Ze vertakken zich naar de verschillende entrees, tribunes en voorzieningen. Zo ontstaat een wayfindingsysteem dat niet alleen functioneel is, maar ook direct verbonden is met de identiteit van Go Ahead Eagles.»
- «De Adelaarsroute staat voor meer dan alleen bewegwijzering. De route verbeeldt de gezamenlijke beweging van supporters: van aankomst op het plein tot het betreden van de tribune. Onderweg worden clubhistorie, supporterscultuur en trots zichtbaar gemaakt. Zo ontstaat één samenhangende bezoekerservaring waarin ontmoeting, oriëntatie en clubidentiteit samenkomen.»
- «Ons antwoord is» · «NUDGING»
- «De bezoekers worden niet gecorrigeerd, maar begeleid. Dit gebeurt onbewust door:»
- «Vorm bepaalt de stroom»
- «Kleur reguleert de emotie»
- «Materiaal geeft de grens aan»
- «Geur verzacht de sfeer» · «Waarom nudging?» · «Kleurenpalet» · «Lichtvisie»
- «Verbinder Gids voor de bezoeker Storyteller Sfeermaker»
- «← Interieur»

#### Interactie en verborgen inhoud
Als p23: fasetabs met galerij, tooltips, popup «Ons antwoord is nudging».
- **Tabblad:**
  - «Duidelijke signing zorgt voor snelle oriëntatie en een prettige gebruikerservaring. Bezoekers vinden intuïtief hun weg.»
  - «Toegepast: de visualiteit van tekst en vaknummers vergroten, in combinatie met de rode draad die supporters van aankomst tot hun vak naar binnen leidt.»
  - «De nieuwe IJsseltribune en B-Side krijgen een robuuste materialisering die aansluit op het karakter van De Adelaarshorst: zichtbaar beton, baksteen, roestvast staal en geperforeerd metaal.»
  - «Toegepast: gele en zwarte adelaarspoten die bezoekers naar tribunes, uitgiftepunten en doorgangen begeleiden; de aankleding versterkt zowel de routing als de clubbeleving.»
  - «Het supportershome is een plek waar elke supporter zich thuis hoort te voelen. Door kleurgebruik, afbeeldingen en sfeer voelt het nostalgisch aan, alsof er in al die tijd niks veranderd is.»
  - «Toegepast: de kleuren van Go Ahead Eagles, een schilderwand en de adelaar. De ruimte voelt en ziet er vertrouwd uit, waardoor mensen minder snel vanuit onveiligheid zullen handelen.»
  - «Met de memorial garden ontstaat een plek die heel belangrijk is voor de club centraal. Dit creëert respect voor iedereen die hier langskomt, en de identiteit van de club komt naar boven: de adelaar staat voor macht en onafhankelijkheid.»
  - «Toegepast: de adelaar als rotonde voor de routing door het stadion. Via de adelaarsklauwen en kleuren ontdek je eet- en drinkplekken, supportersplekken en vakken.»
- **Tooltips:**
  - «Vorm bepaalt de stroom»: «Vorm, bepaalt de stroom»
  - «Kleur reguleert de emotie»: «Kleur, reguleert de emotie»
  - «Materiaal geeft de grens aan»: «Materiaal, geeft de grens aan»
  - «Geur verzacht de sfeer»: «Geur, verzacht de sfeer»
  - (icoon): «#C11B30»
  - (icoon): «#F9D50B»
  - (icoon): «#211C1C»
  - (icoon): «#8F9195»
  - (icoon): «#FFFFFF»
  - «Verbinder Gids voor de bezoeker Storyteller Sfeermaker»: «Licht wordt strategisch toegepast om verschillende functies te versterken. Hierdoor draagt licht niet alleen bij aan functionaliteit, maar versterkt het ook de identiteit, beleving en routing binnen het stadion.»
- **Popup** «Ons antwoord is nudging» (via «Waarom nudging?»):
  - «Het doelgericht inrichten van een fysieke omgeving kan gewenst gedrag stimuleren en ongewenst gedrag ontmoedigen. Door psychologisch te ontwerpen kan er een stadionomgeving gecreëerd worden waar veiligheid niet voelt als controle, maar als vanzelfsprekendheid. De bezoekers worden niet gecorrigeerd, maar begeleid.»

#### Links (uit)
- «← Interieur» → p22

#### Media
- `gae-f4-b.jpg` · alt: «Go Ahead Eagles: ontwerpimpressie»
- `gae-f1-a.jpg` · alt: «Go Ahead Eagles – Fase 1 · Signing & nudging, impressie 1»
- `gae-f1-b.jpg` · alt: «Go Ahead Eagles – Fase 1 · Signing & nudging, impressie 2»
- `gae-f1-c.jpg` · alt: «Go Ahead Eagles – Fase 1 · Signing & nudging, impressie 3»
- `gae-f2-a.jpg` · alt: «Go Ahead Eagles – Fase 2 · IJsseltribune & B-Side, impressie 1»
- `gae-f2-b.jpg` · alt: «Go Ahead Eagles – Fase 2 · IJsseltribune & B-Side, impressie 2»
- `gae-f2-c.jpg` · alt: «Go Ahead Eagles – Fase 2 · IJsseltribune & B-Side, impressie 3»
- `gae-f3-a.jpg` · alt: «Go Ahead Eagles – Fase 3 · Supportershome, impressie 1»
- `gae-f3-b.jpg` · alt: «Go Ahead Eagles – Fase 3 · Supportershome, impressie 2»
- `gae-f3-c.jpg` · alt: «Go Ahead Eagles – Fase 3 · Supportershome, impressie 3»
- `gae-f4-a.jpg` · alt: «Go Ahead Eagles – Fase 4 · Plein, impressie 1»

#### Theorie & bronnen
- Design_POSTER_GAE_2.pdf (aangeleverd 2026-11)

#### Open punten
- [ ] Ontwerpers van het concept vermelden.
- [ ] Tekst «Toegepast: … rode draad» op deze pagina komt van FC Twente: klopt dat voor Go Ahead Eagles?

### p25 · Verbinding (Heracles Almelo)

`pages/25-heracles-almelo.html` · Menutitel: «Heracles Almelo · Verbinding» · Status: concept

**Kernboodschap:** Verbinding tussen spelers, supporters en club als ontwerpprincipe voor het stadion.

**Verhaal:** Ontwerpconcept in vier fasen (signing, clubcultuur, verlichting, verbinding). Sluit de clubconcepten af; daarna volgt fan-interactie (p26).

#### Inhoud (letterlijk)
- «Wat · Clubconcepten» · «Heracles Almelo»
- «Verbinding»
- «“Samen verbonden, samen Heracles”»
- «Binnen Heracles draait verbinding om meer dan alleen het spel: het is de kracht die spelers, supporters, trainers en de mensen achter de schermen samenbrengt en verbindt. Lees meer»
- «Fase 1 · Signing» · «Fase 2 · Clubcultuur» · «Fase 3 · Verlichting» · «Fase 4 · Verbinding»
- «Binnen Heracles draait verbinding om meer dan alleen het spel. Het is de kracht die spelers, supporters, trainers en de mensen achter de schermen samenbrengt en verbindt. Op en naast het veld ontstaan connecties door samenwerking, respect en een gedeelde passie. Iedereen draagt bij aan de identiteit van de club en voelt zich onderdeel van een groter geheel.»
- «Een sterke clubcultuur ontstaat vanuit betrokkenheid en communitygevoel. Jong en oud, talent en recreant, winnen en verliezen: alles wordt samen beleefd. Vanuit die connecties groeit een gemeenschap waarin mensen elkaar ondersteunen, motiveren en inspireren.»
- «Zo wordt Heracles meer dan alleen een plek om te sporten. Het wordt een plek waar vriendschappen ontstaan, herinneringen worden gemaakt en mensen samen bouwen aan een gevoel van trots, herkenning en verbondenheid.»
- «Verbinding staat centraal binnen het ontwerp»
- «Het DNA van Heracles terug laten komen in de aankleding, zodat clubcultuur voelbaar wordt.»
- «Cohesie creëren door buiten en binnen te verbinden met een samenhangende stijl.»
- «De lijnen komen terug in routing en belichting om de verschillende gebieden te verbinden voor overzicht.»
- «Ons antwoord is» · «NUDGING»
- «De bezoekers worden niet gecorrigeerd, maar begeleid. Dit gebeurt onbewust door:»
- «Vorm bepaalt de stroom»
- «Kleur reguleert de emotie»
- «Materiaal geeft de grens aan»
- «Geur verzacht de sfeer» · «Waarom nudging?» · «Kleurenpalet» · «Lichtvisie»
- «Verbinder Gids voor de bezoeker Storyteller Sfeermaker»
- «← Interieur»

#### Interactie en verborgen inhoud
Als p23: fasetabs met galerij, tooltips, popup «Ons antwoord is nudging».
- **Tabblad:**
  - «Duidelijke signing zorgt voor snelle oriëntatie en een prettige gebruikerservaring. Bezoekers vinden intuïtief hun weg.»
  - «Toegepast: kolommen zwart-wit in de strepen van Heracles te schilderen met vaknummers, in combinatie met wegwijsborden in overeenkomend lettertype vanuit de huisstijl van Heracles.»
  - «De zichtbare clubcultuur versterkt identiteit, trots en betrokkenheid. Dit creëert een sterkere emotionele verbinding met de omgeving en minder ongewenst gedrag.»
  - «Toegepast: afbeeldingen van spelers en supporters tijdens belangrijke hoogtepunten met emotie en trots, in combinatie met het logo en pakkende clubquotes.»
  - «Verlichting bepaalt de sfeer, stuurt onbewust de routing en verhoogt comfort. Er wordt een beleving gecreëerd; verlichting beïnvloedt het welzijn en gedrag van gebruikers positief.»
  - «Toegepast: lichtlijnen die de routing versterken en ronde lampen die verbinden met de business van Heracles.»
  - «De vloer verbindt de gebieden van het stadion. Het begeleidt gebruikers op een natuurlijke manier, versterkt de samenhang en maakt de omgeving overzichtelijker.»
  - «Toegepast: het bestaande checkerspatroon van buiten naar binnen te halen. Hierdoor worden alle verschillende gebieden van buiten naar binnen met elkaar verbonden.»
- **Tooltips:**
  - «Vorm bepaalt de stroom»: «Vorm, bepaalt de stroom»
  - «Kleur reguleert de emotie»: «Kleur, reguleert de emotie»
  - «Materiaal geeft de grens aan»: «Materiaal, geeft de grens aan»
  - «Geur verzacht de sfeer»: «Geur, verzacht de sfeer»
  - (icoon): «#53B6EA»
  - (icoon): «#060504»
  - (icoon): «#F8F228»
  - (icoon): «#FFFFFF»
  - (icoon): «#8F9398»
  - «Verbinder Gids voor de bezoeker Storyteller Sfeermaker»: «Licht wordt strategisch toegepast om verschillende functies te versterken. Hierdoor draagt licht niet alleen bij aan functionaliteit, maar versterkt het ook de identiteit, beleving en routing binnen het stadion.»
- **Popup** «Ons antwoord is nudging» (via «Waarom nudging?»):
  - «Het doelgericht inrichten van een fysieke omgeving kan gewenst gedrag stimuleren en ongewenst gedrag ontmoedigen. Door psychologisch te ontwerpen kan er een stadionomgeving gecreëerd worden waar veiligheid niet voelt als controle, maar als vanzelfsprekendheid. De bezoekers worden niet gecorrigeerd, maar begeleid.»
  - «Ontwerpvraag»
  - «“Hoe kan de huidige balans tussen veiligheid, gastvrijheid en voetbalsfeer in de stadionomgeving bij Heracles Almelo worden geanalyseerd en vertaald naar een ruimtelijk ontwerp dat zowel functioneel, veilig als mensgericht is en verbinding naar voren laat komen?”»

#### Links (uit)
- «← Interieur» → p22

#### Media
- `heracles-f2-a.jpg` · alt: «Heracles Almelo: ontwerpimpressie»
- `heracles-f1-a.jpg` · alt: «Heracles Almelo – Fase 1 · Signing, impressie 1»
- `heracles-f1-b.jpg` · alt: «Heracles Almelo – Fase 1 · Signing, impressie 2»
- `heracles-f1-c.jpg` · alt: «Heracles Almelo – Fase 1 · Signing, impressie 3»
- `heracles-f2-b.jpg` · alt: «Heracles Almelo – Fase 2 · Clubcultuur, impressie 2»
- `heracles-f2-c.jpg` · alt: «Heracles Almelo – Fase 2 · Clubcultuur, impressie 3»
- `heracles-f3-a.jpg` · alt: «Heracles Almelo – Fase 3 · Verlichting, impressie 1»
- `heracles-f3-b.jpg` · alt: «Heracles Almelo – Fase 3 · Verlichting, impressie 2»
- `heracles-f3-c.jpg` · alt: «Heracles Almelo – Fase 3 · Verlichting, impressie 3»
- `heracles-f4-a.jpg` · alt: «Heracles Almelo – Fase 4 · Verbinding, impressie 1»
- `heracles-f4-b.jpg` · alt: «Heracles Almelo – Fase 4 · Verbinding, impressie 2»
- `heracles-f4-c.jpg` · alt: «Heracles Almelo – Fase 4 · Verbinding, impressie 3»
- `heracles-concept.jpg` · alt: «Conceptbeeld: supporters verbonden door lijnen»

#### Theorie & bronnen
- DESIGN_POSTERS_Heracles_Almelo.pdf (aangeleverd 2026-11)

#### Open punten
- [ ] Ontwerpers van het concept vermelden.

---

## Wat · Fan-interactie

Supporters actief betrekken en positief gedrag belonen.

### p26 · Geef positief gedrag een podium

`pages/26-gamificatie.html` · Menutitel: «Fan-interactie: audio-gamificatie» · Status: concept

**Kernboodschap:** Audio-gamificatie zet tribunespanning om in collectief enthousiasme door positief gedrag te belonen.

**Verhaal:** Opent het hoofdstuk Fan-interactie: publieksgeluid gekoppeld aan visuele beloningen maakt supporters medescheppers van de sfeer (pijler «actieve betrokkenheid» in Positive Safety.md). Leidt naar de vier interventieconcepten (p27).

#### Inhoud (letterlijk)
- «Wat · Fan-interactie» · «Audio-gamificatie»
- «Geef positief gedrag een podium»
- «Actieve fan-interactie via audio-gamificatie kanaliseert tribunespanning in collectief enthousiasme.»
- «Door publieksgeluid te koppelen aan visuele beloningen op scoreborden of een gezamenlijk audio-ensemble, bouwen supporters samen de sfeer. De authentieke, rauwe energie wordt niet langer onderdrukt, maar direct benut als constructieve brandstof voor de wedstrijdbeleving: gericht op meer clubbinding en het proactief verlagen van het risico op escalaties.»
- «Stof tot nadenken»
- «Hoe kunnen we supportersenergie niet alleen beheersen, maar ook benutten?»
- «Gezamenlijk doel 0 / 100%»
- «0 dB»
- «Doel bereikt! Beloning op het scorebord»
- «▶ Bekijk demo’s (GIF & video)»
- «Houd vast & juich! DEMO» · «Positief belonen werkt»
- «Positieve stimulansen kunnen supporters activeren zonder de authenticiteit van de fanbeleving aan te tasten.»
- «Collectieve doelen verbinden»
- «Supporters raken sterker betrokken wanneer zij samen bijdragen aan een zichtbaar of hoorbaar resultaat.»
- «Voetbal blijft centraal staan»
- «Interventies zijn bedoeld als aanvulling op de wedstrijdbeleving, niet als vervanging daarvan.»
- «Timing is bepalend»
- «Natuurlijke momenten rondom de wedstrijd bieden kansen voor activering zonder het spel te verstoren.»

#### Interactie en verborgen inhoud
**Demo** «Houd vast & juich!» (eigen widget); popup met demo's (GIF/video, nu stilstaand beeld).
- **Popup** «Audio-gamificatie · demo’s» (via «▶ Bekijk demo’s (GIF & video)»):
  - «Bottle Shaker»
  - «Banner Battle»
  - «Anthem Builder»
  - «Fan Video»
  - «Demo-bestand BottleShaker.gif is nog niet toegevoegd: hier staat voorlopig een stilstaand beeld.»
  - «Naar de vier interventieconcepten →»
  - [media] `belonen-bottle-shaker.jpg` · «Bottle Shaker demo»

#### Links (uit)
- «Naar de vier interventieconcepten →» → p27

#### Media
- Geen.

#### Theorie & bronnen
- Magazine_V1.pptx, dia 15
- Bewerkte versie (gemini-code-1795789104129.html, aangeleverd 2026-11)
- Positive Safety.md, pijler 2 «Actieve betrokkenheid»

#### Les uit de praktijk
«Les uit de praktijk» · «Technologie verschuift van detectie en controle naar het meten van beleving en fan-interactie. Weet daarbij vooraf wat binnen het voetbal mag: regelgeving, statuten en afspraken over schermen en data. Een veilige start: inzetten vóór de aftrap of in de rust.» *(bron: tabel, fan-interactie: barrière club-acceptatie en KNVB-regels over wat op schermen mag en wanneer; advies: vóór de wedstrijd of in de rust)*  *(doorgevoerd in de HTML als tooltip)*

#### Open punten
- [ ] PLACEHOLDER: GIF's/video's van de demo's.

#### Wijzigingslog
- 2026-12-01: demo-tabs Bottle Shaker en Banner Battle tonen nu de aangeleverde animaties (omgezet van GIF naar MP4, ca. 1–2 MB); Fan Video en Anthem Builder openen YouTube (https://youtu.be/rVmCTLWyxtg, https://youtu.be/XgwmT0AeHZg). *(doorgevoerd in de HTML)*

### p27 · Vier interventieconcepten

`pages/27-vier-concepten.html` · Menutitel: «Vier interventieconcepten» · Status: concept

**Kernboodschap:** Supportersenergie kan worden omgezet in positieve betrokkenheid door te activeren, belonen, kanaliseren en verbinden.

**Verhaal:** Vier concepten (Fan Video, Bottle Shaker, Banner Battle, Anthem Builder) maken de vier strategieën concreet; Banner Battle is zelf te spelen. Daarna volgt «Aan de slag» met het canvas (p29).

#### Inhoud (letterlijk)
- «Wat · Fan-interactie» · «Vier interventieconcepten»
- «Hoe kan supportersenergie worden omgezet in positieve betrokkenheid?»
- «Vier concepten die supporters activeren, belonen, kanaliseren of verbinden.»
- «⚽ Speel Banner Battle» · «Activeren» · «Fan Video» ·  · «▶ Demo» · «Belonen» · «Bottle Shaker» · «Kanaliseren» · «Banner Battle» · «Verbinden» · «Anthem Builder»
- «Meer sfeer Meer betrokkenheid Meer clubbinding Positieve fanparticipatie»

#### Interactie en verborgen inhoud
**Vier flipkaarten** met demo-popups; **spel** «Banner Battle» (eigen widget).
- **Achterkant flipkaart:**
  - «Fan Video»
  - «Een stadionvideo met doelpunten, hoogtepunten en supportersbeelden die het publiek oproept om mee te doen en samen sfeer te maken.»
  - «Beoogd effect Meer betrokkenheid en collectieve aanmoediging.»
  - «Bottle Shaker»
  - «Een sponsoractivatie waarbij een virtuele fles reageert op het geluidsniveau van het publiek en een beloning onthult zodra een gezamenlijk doel is bereikt.»
  - «Beoogd effect Positieve participatie stimuleren.»
  - «Banner Battle»
  - «Een geluidsgestuurde wedstrijd tussen thuis- en uitsupporters waarbij een virtuele bal richting het doel beweegt van de luidste supportersgroep.»
  - «Beoogd effect Supportersenergie kanaliseren in spel en interactie.»
  - «Anthem Builder»
  - «Verschillende stadionvakken krijgen een eigen onderdeel van het clublied toegewezen. Alleen samen ontstaat het volledige muzikale geheel.»
  - «Beoogd effect Supporters verbinden en samenwerking stimuleren.»
- **Popup** «Banner Battle · probeer het zelf» (via «⚽ Speel Banner Battle»):
  - «Thuis- en uitvak strijden met geluid: de bal rolt richting het doel van de luidste groep. Klik snel (of gebruik toetsen A en L ) om je vak te laten juichen. Illustratieve demo van het concept.»
  - «⚽»
  - «GOAL!»
  - «📣 Thuisvak juicht (A)»
  - «↺ Opnieuw»
  - «Uitvak juicht (L) 📣»
- **Popup** «Activeren · Fan Video» (via «▶ Demo»):
  - «Demo-bestand FanVideo.mp4 is nog niet toegevoegd: hier staat voorlopig een stilstaand beeld.»
  - [media] `activeren-fan-video.jpg` · «Fan Video demo»
- **Popup** «Belonen · Bottle Shaker» (via «▶ Demo»):
  - «Demo-bestand BottleShaker.gif is nog niet toegevoegd: hier staat voorlopig een stilstaand beeld.»
  - [media] `belonen-bottle-shaker.jpg` · «Bottle Shaker demo»
- **Popup** «Kanaliseren · Banner Battle» (via «▶ Demo»):
  - «Demo-bestand BattleBanner.gif is nog niet toegevoegd: hier staat voorlopig een stilstaand beeld.»
  - [media] `kanaliseren-banner-battle.jpg` · «Banner Battle demo»
- **Popup** «Verbinden · Anthem Builder» (via «▶ Demo»):
  - «Demo-bestand AnthemBuilder.gif is nog niet toegevoegd: hier staat voorlopig een stilstaand beeld.»
  - [media] `verbinden-anthem-builder.jpg` · «Anthem Builder demo»

#### Links (uit)
- Geen.

#### Media
- `activeren-fan-video.jpg` · alt: «Fan Video»
- `belonen-bottle-shaker.jpg` · alt: «Bottle Shaker»
- `kanaliseren-banner-battle.jpg` · alt: «Banner Battle»
- `verbinden-anthem-builder.jpg` · alt: «Anthem Builder»

#### Theorie & bronnen
- Magazine_V1.pptx, dia 16
- Bewerkte versie (gemini-code-1795789125942.html, aangeleverd 2026-11)

#### Open punten
- [x] Punt 7: de spelinstructie in de Banner Battle-popup blijft staan (uitzondering, akkoord 2026-11-30).
- [ ] PLACEHOLDER: GIF's/video's van de vier concepten.

---

## Aan de slag

Zelf interventies ontwerpen en evalueren.

#### Wijzigingslog
- 2026-12-01: bij omdraaien van een kaart verdwijnen titel en demo-knop van de voorkant (stonden door de tekst heen). *(doorgevoerd in de HTML)*
- 2026-12-01: kaarten Belonen en Kanaliseren spelen de animaties (MP4, in een lus, zonder geluid); demo Activeren → YouTube https://youtu.be/rVmCTLWyxtg; demo Verbinden → YouTube https://youtu.be/XgwmT0AeHZg. *(doorgevoerd in de HTML)*

### p28 · Zo begin je

`pages/28-zo-begin-je.html` · Menutitel: «Zo begin je» · Status: concept

**Kernboodschap:** Begin klein: kies één gedrag, begrijp waar het ontstaat, kies ingrepen per fase, zorg voor draagvlak, en meet wat het doet. Zo werk je aan veiligheid aan de voorkant.

**Verhaal:** Beantwoordt de vierde vraag van de lezer («Hoe begin ik?») en vat het magazine samen in vijf stappen, elk met links naar de pagina's waar je die stap uitwerkt. Stap 4 haakt in op processen die clubs al kennen (vooroverleg en evaluatie van de wedstrijd). Leidt naar het canvas (p29).

#### Inhoud (letterlijk)
- «Aan de slag» · «Eerste stappen» · «Zo begin je» (accent: «begin»)
- «Positieve veiligheid hoef je niet in één keer in te voeren. Begin met één gedrag, en bouw van daaruit verder. Zo werk je aan veiligheid aan de voorkant.»
- Vijf stappen:
  1. «Kies één gedrag» · «Concreet en zichtbaar, bijvoorbeeld roken op de tribune.» → «Rookvrij →» (p15)
  2. «Zoek uit waar het ontstaat» · «Op welk moment van de reis, en langs welke route: bewust of uit gewoonte?» → «Guest journey →» (p11), «Twee routes →» (p07)
  3. «Kies ingrepen per fase» · «Ontwerp de omgeving, zet een campagne op, rust stewards toe.» → «Ontwerpen →» (p08), «Campagne →» (p10), «Stewards →» (p20)
  4. «Zorg voor draagvlak» · «Betrek vroeg wie mag beslissen, en de supporters zelf. Neem het mee in het vooroverleg en de evaluatie van de wedstrijd.» → «Causaal netwerk →» (p09), «De groep →» (p06)
  5. «Meet, leer en deel» · «Leg vast wat werkt, ook als het goed gaat, en deel het als goed praktijkvoorbeeld.» → «Monitoring →» (p13)
- «Werk je interventie uit: Canvas positieve veiligheid →» (p29)

#### Interactie en verborgen inhoud
- Geen; vijf kaarten met links.

#### Open punten
- [ ] Afvinkbaar maken en meenemen in de PDF van het canvas?

#### Wijzigingslog
- 2026-11-30: nieuwe pagina vóór het canvas. *(doorgevoerd in de HTML)*

### p29 · Canvas positieve veiligheid

`pages/29-canvas.html` · Menutitel: «Canvas positieve veiligheid» · Status: concept

**Kernboodschap:** Het canvas is een gespreksmiddel, een praatplaat: club, KNVB en partners bespreken er samen een interventie mee, en zien waar de barrières en de kansen liggen.

**Verhaal:** Opent «Aan de slag»: wat het canvas is en de uitkomst van 14 besproken interventies, die als inspiratie dienen; de onderzoeksopzet staat in de popup «Over het onderzoek». Elk vak van het canvas heeft een popup. Leidt naar het zelf invullen (p30).

#### Inhoud (letterlijk)
- «Aan de slag» · «Evaluatiecanvas»
- «Canvas positieve veiligheid»
- «Met het evaluatiecanvas beoordelen clubs interventies gestructureerd op regelgeving, supporterscultuur, haalbaarheid en bijdrage aan positieve veiligheid.»
- Knop «Over het onderzoek» → popup met: «NASSS-methode: opbouw geleend uit de zorg» · «Interviews: KNVB, Heracles Almelo, Sorama» · «Observaties tijdens wedstrijden» · «Literatuur: theoretische onderbouwing»
- «Uitkomst · 14 interventies beoordeeld» *(v18)*
- «Interventies buiten de directe wedstrijdcontext , zoals vóór de wedstrijd of in de rust, lijken de meeste kans van slagen te hebben. Interventies die het spel raken, zoals refcam-beelden, werden kritischer bekeken.»
- «Inspiratie: 14 interventies» · «Vul het canvas zelf in →»
- «Maak een bewuste keuze voor interventies: bezint eer ge begint.»
- «Gebruik het canvas als praatplaat: bespreek een interventie samen met club, KNVB en partners, en maak zichtbaar waar de barrières en de kansen liggen. Het canvas is aangescherpt met feedback van stakeholders; het rapport adviseert het een seizoen lang te gebruiken.»

#### Interactie en verborgen inhoud
**Canvas** met 8 klikbare vakken (popups) en tooltips; interventielijst; knop «Vul het canvas zelf in →».
- **Tooltips:**
  - «Interviews KNVB · Heracles Almelo · Sorama»: «KNVB (regelgeving, timing, type wedstrijd) en Heracles Almelo (cultuur, financiële haalbaarheid, organisatie); daarnaast gesprekken met Sorama»
  - «Observaties Tijdens wedstrijden»: «Observaties tijdens wedstrijden: hoe passen clubs interventies toe en hoe reageren supporters?»
  - «Literatuur Theoretische onderbouwing»: «Supportersgedrag, stadioncultuur, gedragsbeïnvloeding en positieve veiligheid»
  - «Doel / gewenst effect»: «Doel / gewenst effect»
  - «Timing & type wedstrijd»: «Timing & type wedstrijd»
  - «Supporters & cultuur»: «Supporters & cultuur»
  - «Technologie»: «Technologie»
  - «Organisatie & stakeholders»: «Organisatie & stakeholders»
  - «Regelgeving & context»: «Regelgeving & context»
  - «Stoplichtmodel»: «Stoplichtmodel»
  - «Implementatieniveau»: «Implementatieniveau & opmerkingen»
- **Popup** «Doel / gewenst effect» (via «Doel / gewenst effect»):
  - «Onderscheid tussen marketing (loyaliteit, delen van content), veiligheid (minder escalatie, naleving regels, sociale controle) en ervaring (betrokkenheid, positieve support). Audiovisuele interventies sturen niet altijd direct op veiligheid, maar vaak via beleving en fan engagement.»
- **Popup** «Timing & type wedstrijd» (via «Timing & type wedstrijd»):
  - «Vóór, tijdens, in de rust of na de wedstrijd, en laag-, gemiddeld-, hoog-risico of internationale wedstrijd. Uit observaties: bij internationale en vrouwenwedstrijden staan supporters vaak opener voor entertainment dan bij wedstrijden met veel rivaliteit.»
- **Popup** «Supporters & cultuur» (via «Supporters & cultuur»):
  - «Supporters zijn geen homogene groep. Het canvas vraagt op welke supportersgroep een interventie gericht is (Football fanatics, Club loyalists, Icon imitators, Fomo followers, Main eventers, Tag alongs) en of deze past bij de cultuur van de club.»
- **Popup** «Technologie» (via «Technologie»):
  - «Welke technologie is nodig, is die al aanwezig, en welke afhankelijkheden spelen mee (wifi, schermsystemen, apps)? De implementatiecomplexiteit is een praktische inschatting: moeilijk, gemiddeld of makkelijk.»
- **Popup** «Organisatie & stakeholders» (via «Organisatie & stakeholders»):
  - «Interventies gaan vaak langs meerdere afdelingen (marketing, communicatie, veiligheid, stadionorganisatie, directie), elk met een eigen kijk. Financiële haalbaarheid en prioritering bleken vaak belangrijker dan de techniek zelf.»
- **Popup** «Regelgeving & context» (via «Regelgeving & context»):
  - «Volgens de KNVB mogen interventies geen of nauwelijks invloed hebben op het verloop van de wedstrijd. Clubs mogen bij twijfel altijd navraag doen. Het canvas vraagt daarom of afstemming of een toezegging nodig is.»
- **Popup** «Stoplichtmodel» (via «Stoplichtmodel»):
  - «Stakeholders wilden na het invullen in één oogopslag zien of een interventie kansrijk is: rood = niet haalbaar, oranje = haalbaar met aanpassingen, groen = direct toepasbaar.»
- **Popup** «Implementatieniveau & opmerkingen» (via «Implementatieniveau»):
  - «Niet elke interventie hoeft nieuw te zijn: het canvas laat zien of een idee nog een concept is of al elders wordt toegepast (van concept/idee tot standaardpraktijk). In het opmerkingenvak noteer je welke aanpassingen nog nodig zijn, of waarom iets niet haalbaar is.»
- **Popup** «NASSS-methode» (via «NASSS-methode Opbouw, geleend uit de zorg»):
  - «De NASSS-methode (Non-adoption, Abandonment, Scale-up, Spread and Sustainability) komt uit de zorg en beoordeelt hoe innovaties landen in complexe organisaties: gebruikers, technologie, organisatie en context. Het model is niet volledig toegepast, maar diende als inspiratie voor de opbouw van het canvas.»
  - [media] `nasss-toolkit.jpg` · «NASSS-toolkit met zeven domeinen»
- **Popup** «Interventielijst (Tabel 1)» (via «Inspiratie: 14 interventies»):
  - «Veertien audiovisuele interventies, aangedragen door de GRASS-onderzoekers en besproken met het canvas. Nieuw: wordt nog nergens in de praktijk toegepast. Kansrijk: als haalbaar beoordeeld na bespreking met de KNVB, onderzoekers en de veiligheidscoördinatoren van de clubs. Deze interventies zijn relatief eenvoudig in te voeren, botsen minder snel met regelgeving en passen bij fanbeleving.» *(v18)*
  - «Alle 14»
  - «Nieuw»
  - «Kansrijk»
  - «#»
  - «Interventie»
  - «1»
  - «Fan Cam Supporters delen live beelden die op schermen worden getoond»
  - «●»
  - «2»
  - «Normatieve boodschap Positieve gedragsboodschappen via schermen of LED-boarding»
  - «3»
  - «Live of na-doelpunt visualisatie van geluidsniveau Geluidsniveau van supporters zichtbaar maken»
  - «4»
  - «Noise meter Geluidsniveau voorafgaand aan de wedstrijd meten en tonen»
  - «5»
  - «Pre-match fan activatie met live fotoweergave Supportersfoto’s tonen voor de wedstrijd»
  - «6»
  - «Refcam-beelden Beelden vanuit het perspectief van de scheidsrechter tonen»
  - «7»
  - «Stadionquiz Interactieve quiz voor supporters via schermen of app»
  - «8»
  - «Pushmeldingen via de clubapp met positieve boodschappen Positieve berichten sturen via de clubapp»
  - «9»
  - «Live stemmen Supporters laten stemmen via app of schermen»
  - «10»
  - «Half time challenge Challenge tijdens de rust met supporters»
  - «11»
  - «Stadionkaraoke Liedteksten tonen zodat supporters kunnen meezingen»
  - «12»
  - «Fan loyaliteitsprogramma Belonen van positief supportersgedrag en betrokkenheid»
  - «13»
  - «Gepersonaliseerde fan-feedback Persoonlijke feedback geven aan supporters»
  - «14»
  - «Detectie van ongewenste spreekkoren Automatische herkenning van discriminerende of ongewenste spreekkoren»

#### Links (uit)
- «Vul het canvas zelf in →» → p30

#### Media
- `evaluatiecanvas-template.jpg` · alt: «Evaluatiecanvas audiovisuele interventies binnen voetbalstadions (template)»
- `evaluatiecanvas-fan-cam.jpg` · alt: «Ingevuld evaluatiecanvas: Fan Cam»

#### Theorie & bronnen
- Magazine_V1.pptx, dia 14
- Kaptein, C. (2026). *Ontwikkeling van een evaluatiecanvas voor audiovisuele interventies in voetbalstadions* [verantwoordingsrapport]. Saxion Hogeschool.
- NASSS: Greenhalgh, T., et al. (2017). Beyond adoption: A new framework for theorizing and evaluating nonadoption, abandonment, and challenges to the scale-up, spread, and sustainability of health and care technologies. *Journal of Medical Internet Research, 19*(11), e367. (voorgesteld)

#### Open punten
- [ ] ⚠ Canvas: 4 tegenover 6 implementatieniveaus in de bronnen.
- [ ] NASSS-bron toevoegen aan het magazine?

#### Wijzigingslog
- 2026-11-30 · «Hoe het canvas tot stand kwam» → popup «Over het onderzoek»; interventielijst als inspiratie *(doorgevoerd in de HTML)*


### p30 · Evaluatiecanvas invullen

`pages/30-canvas-invullen.html` · Menutitel: «Evaluatiecanvas invullen» · Status: concept

**Kernboodschap:** Lezers vullen het canvas zelf in voor hun eigen interventie of bekijken het voorbeeld Fan Cam.

**Verhaal:** Activeert de lezer: het canvas als werkinstrument met stoplichtmodel. Sluit «Aan de slag» af; daarna volgt «Wie» (p31).

#### Inhoud (letterlijk)
- «Aan de slag» · «Canvas invullen» · «Titel:» (vrij invulveld)
- «Beschrijving:» (vrij invulveld, meerdere regels)
- «Inspiratie: kies een voorbeeld uit het onderzoek…»
- «Fan Cam» · «Normatieve boodschap»
- «Live of na-doelpunt visualisatie van geluidsniveau»
- «Noise meter»
- «Pre-match fan activatie met live fotoweergave»
- «Refcam-beelden» · «Stadionquiz»
- «Pushmeldingen via de clubapp met positieve boodschappen»
- «Live stemmen» · «Half time challenge» · «Stadionkaraoke» · «Fan loyaliteitsprogramma»
- «Gepersonaliseerde fan-feedback»
- «Detectie van ongewenste spreekkoren»
- «Laad voorbeeld: Fan Cam» · «Leegmaken» · «← Achtergrond»
- «Kies een interventie of laad het ingevulde voorbeeld uit het rapport.»
- «Rood: niet haalbaar · Oranje: haalbaar met aanpassingen · Groen: direct toepasbaar»
- «Doel / gewenst effect» · «Marketing» · «Loyaliteit (fanbinding)» · «Delen van content» · «Veiligheid»
- «Minder escalatie/agressie»
- «Naleving regels» · «Sociale controle» · «Ervaring» · «Betrokkenheid» · «Positieve support» · «Timing & type wedstrijd» · «Ervoor» · «Tijdens» · «In de rust» · «Erna» · «Hoge risico wedstrijd»
- «Gemiddeld risico wedstrijd»
- «Lage risico wedstrijd» · «Internationale wedstrijd» · «Supporters & cultuur» · «Football fanatics» · «Club loyalist» · «Icon imitators» · «Fomo followers» · «Main eventers» · «Tag alongs» · «Technologie»
- «Hoe complex is implementatie?»
- «Moeilijk» · «Gemiddeld» · «Makkelijk»
- «Organisatie & stakeholders»
- «Regelgeving & context»
- «Kan de interventie invloed hebben op de wedstrijd?»
- «Ja» · «Nee»
- «Is toezegging van de KNVB nodig?»
- «Misschien» · «Todo / opmerkingen» · «Implementatieniveau» · «Concept / idee» · «Onderzoek / verkenning» · «Pilot / testfase» · «Beperkte toepassing» · «Brede toepassing» · «Standaard praktijk» · «Toelichting»

- Knop «Opslaan als PDF»: opent het printvenster met een A4-opmaak van het ingevulde canvas (titel, beschrijving, alle vakken, stoplicht); kies daar «Opslaan als PDF».

#### Interactie en verborgen inhoud
**Invul-canvas** (eigen widget): titelveld, keuzeopties per vak, stoplicht; knoppen «Laad voorbeeld: Fan Cam» en «Leegmaken». Opties en voorbeeldtekst staan in custom.js.
- **(i) per onderdeel van het canvas** (achter de vaktitel; tooltip). Teksten naar Kaptein (2026), §3.3 en §3.4:
  - «Doel / gewenst effect» (i): «Waar draagt de interventie aan bij: marketing (loyaliteit, delen van content), veiligheid (minder escalatie, naleving van regels, sociale controle) of ervaring (betrokkenheid, positieve support)? Vaak is het een combinatie. Interventies sturen niet altijd direct op veiligheid, maar via beleving en betrokkenheid.»
  - «Timing & type wedstrijd» (i): «Wanneer zet je de interventie in: vóór, tijdens, in de rust of na de wedstrijd? Tijdens de wedstrijd is volgens de KNVB weinig ruimte; ervoor, in de rust en erna meer. Het type wedstrijd telt ook: wat werkt bij laag risico, past niet altijd bij hoog risico.»
  - «Supporters & cultuur» (i): «Op welke supporters richt de interventie zich? Supporters zijn geen homogene groep: de één zoekt sfeer en clubbinding, de ander entertainment of de totale ervaring. Past de interventie bij de cultuur en identiteit van de club?»
  - (i) per supporterstype (naar ECA, 2020, *Fan of the Future*; aandeel onder voetbalvolgers tussen haakjes, alleen in de bronvermelding, niet als boodschap):
    - «Football fanatics»: «Volgen het hele voetbal, met sterke emotionele betrokkenheid. Voetbal geeft hun een gevoel van gemeenschap.» (11%)
    - «Club loyalist»: «Langdurig en sterk betrokken bij de eigen club. De club is een deel van wie ze zijn.» (14%)
    - «Icon imitators»: «Volgen vooral individuele spelers, met wie ze zich identificeren; spelen vaak zelf.» (11%)
    - «Fomo followers»: «Volgen voetbal om erover mee te kunnen praten; licht betrokken bij de sport zelf.» (27%)
    - «Main eventers»: «Komen af op de grote momenten. Minder bezig met de uitslag, meer met het evenement.» (19%)
    - «Tag alongs»: «Het minst betrokken; komen mee door vrienden of familie, of door het nationale team.» (19%)
  - «Technologie» (i): «Welke techniek is nodig, en is die er al? Denk aan wifi, schermen of de clubapp. De complexiteit (moeilijk, gemiddeld, makkelijk) is een praktische inschatting, geen meting.»
  - «Organisatie & stakeholders» (i): «Welke afdelingen en partijen zijn betrokken? Een interventie gaat vaak langs marketing, communicatie, veiligheid, stadionorganisatie en directie, en elk kijkt er anders naar. Draagvlak bepaalt mee of het lukt.»
  - «Regelgeving & context» (i): «Kan de interventie invloed hebben op de wedstrijd, en is afstemming met de KNVB nodig? Audiovisuele interventies mogen het spel niet beïnvloeden. Twijfel je, vraag het de KNVB vooraf.»
  - «Implementatieniveau» (i): «Hoe ver is de interventie al? Van concept of idee tot standaardpraktijk. Een interventie hoeft niet nieuw te zijn om waardevol te zijn: wat elders al werkt, kun je meenemen.»
  - «Stoplicht» (i): «Je eindoordeel in één oogopslag: rood is niet haalbaar, oranje haalbaar met aanpassingen, groen direct toepasbaar.»
  - «Todo / opmerkingen» en «Toelichting» (i): «Onderbouw je oordeel. Bij oranje: welke aanpassingen zijn nodig? Bij groen: hoe en wanneer voer je het uit? Bij rood: waarom niet?»

#### Links (uit)
- «← Achtergrond» → p29

#### Media
- Geen.

#### Theorie & bronnen
- Kaptein (2026), voorbeeld «Fan Cam»
- Supporterstypen: European Club Association (2020). *Fan of the Future: Defining modern football fandom*. ECA. (De zes typen staan in het canvas zonder uitleg; het verantwoordingsrapport verwijst naar het ECA-rapport maar neemt de definities niet over. Definities opgezocht via het web, 03-12.)

#### Open punten
- [ ] Kan de lezer het ingevulde canvas opslaan of printen? Gewenst?

#### Wijzigingslog
- 2026-11-30 · Titel en beschrijving vrij invulbaar; knop «Opslaan als PDF»; lijst als inspiratie *(doorgevoerd in de HTML)*


---

## Wie

De mensen en bronnen achter het project.

### p31 · Samen voor een gastvrij en veilig stadion

`pages/31-partners.html` · Menutitel: «Partners» · Status: review

**Kernboodschap:** GRASS is een samenwerking van hogescholen, drie clubs, technologie- en veiligheidspartners, de KNVB en SIA.

**Verhaal:** Opent «Wie» met alle partners en hun rol. De clubs linken naar hun concepten (p23, p24, p25).

#### Inhoud (letterlijk)
- «Wie» · «Partners»
- «Samen voor een gastvrij en veilig stadion»
- «Kennisinstellingen»
- «Saxion Hogeschool Projectleider · Ambient Intelligence; Ethiek & Technologie»
- «Hogeschool Windesheim Digital Business & Society»
- «Clubs (praktijkomgeving)»
- «Heracles Almelo Co-creatie, implementatie, evaluatie»
- «FC Twente Co-creatie, implementatie, evaluatie»
- «Go Ahead Eagles Co-creatie, implementatie, evaluatie»
- «Technologie & veiligheid»
- «Adwise Digitale marketing, software, gepersonaliseerde communicatie»
- «Studio MAD Storytelling, interactieve media, gamification, AR/VR»
- «Go2Sure Software voor risicomanagement en veiligheidsdetectie»
- «RJ Safety & Security Slim voorkomen en opsporen van afwijkingen»
- «Sorama Audiovisuele toepassingen en fan engagement in stadions»
- «Netwerk & financier»
- «KNVB · KNVB Expertise Contextkennis, advies over innovatie, verspreiding naar clubs»
- «Sport Tech Center Twente Netwerk, valorisatie, innovatie-expertise»
- Ondertitel onder de titel: «Mogelijk gemaakt door Regieorgaan SIA (RAAK-mkb)», als gewone tekst met link naar https://regieorgaan-sia.nl
- Elke partnerkaart: logo + naam + rol; klik opent de website in een nieuw venster:

| Partner | Logo | Website |
|---|---|---|
| Saxion Hogeschool | `logo-saxion.png` | https://www.saxion.nl |
| Hogeschool Windesheim | `logo-windesheim.png` | https://www.windesheim.nl |
| Heracles Almelo | `logo-heracles-almelo.png` | https://www.heracles.nl |
| FC Twente | `logo-fc-twente.png` | https://www.fctwente.nl |
| Go Ahead Eagles | `logo-go-ahead-eagles.png` | https://www.ga-eagles.nl |
| Adwise | `logo-adwise.png` | https://www.adwise.nl |
| Studio MAD | `logo-studio-mad.png` | https://studiomad.nl |
| Go2Sure | `logo-go2sure.png` | https://www.go2chepp.nl |
| RJ Safety & Security | `logo-rj-safety-security.png` | https://www.rjsafety-security.nl |
| Sorama | `logo-sorama.png` | https://sorama.eu |
| KNVB · KNVB Expertise | `logo-knvb.png` | https://www.knvb.nl |
| Sport Tech Center Twente | `logo-sport-tech-center-twente.png` | https://www.sportinnovator.nl/innovatiecentrum/sport-tech-center-twente/ |
| Regieorgaan SIA (financier, in de ondertitel) | `logo-regieorgaan-sia.png` | https://regieorgaan-sia.nl |


#### Interactie en verborgen inhoud
**Partnerkaarten** met tooltips; clubkaarten zijn links. Paginanavigatie Partners / Onderzoekers / Bronnen.
- **Tooltips:**
  - «Saxion Hogeschool Projectleider · Ambient Intelligence; Ethi…»: «Projectleider. Expertise in human-computer interactie, data science (AI), het meten van gastvrijheid en de ethische inzet van technologie.»
  - «Hogeschool Windesheim Digital Business & Society»: «Expertise in marketing en de ethische begeleiding van digitale en sociale innovatie.»
  - «Heracles Almelo Co-creatie, implementatie, evaluatie»: «Locatie voor co-creatie, implementatie en evaluatie van interventies → conceptpagina»
  - «FC Twente Co-creatie, implementatie, evaluatie»: «Locatie voor co-creatie, implementatie en evaluatie van interventies → conceptpagina»
  - «Go Ahead Eagles Co-creatie, implementatie, evaluatie»: «Locatie voor co-creatie, implementatie en evaluatie van interventies → conceptpagina»

#### Links (uit)
- «Heracles Almelo Co-creatie, implementatie, evaluatie» → p25
- «FC Twente Co-creatie, implementatie, evaluatie» → p23
- «Go Ahead Eagles Co-creatie, implementatie, evaluatie» → p24
- Paginanavigatie: «Partners» → p31 · «Onderzoekers» → p32 · «Bronnen» → p33
- Overige links: zie de tooltips hierboven.

#### Media
- Geen.

#### Theorie & bronnen
- Partners.md
- Kaptein (2026), §3.1.4 (rol Sorama)

#### Open punten
- [x] Logo RJ Safety & Security: donkere versie aangeleverd (2026-11-30).
- [x] Logo Regieorgaan SIA aangeleverd (2026-11-30): `logo-regieorgaan-sia.png`, klein naast de ondertitel «Mogelijk gemaakt door Regieorgaan SIA (RAAK-mkb)».
- [x] Naam «Sport Tech Center Twente» geldt; het huidige logo (Sport Innovation Center Twente) blijft (akkoord 2026-11-30).
- [x] Websites aangeleverd door de opdrachtgever (2026-11-30); Saxion, Windesheim, Heracles, FC Twente en KNVB nog kort controleren.
- [ ] Logo's van de partners toevoegen?

#### Wijzigingslog
- 2026-11-30 · Logo's en websites per partner; SIA als ondertitel i.p.v. zwarte kaart *(doorgevoerd in de HTML)*


### p32 · De onderzoekers

`pages/32-onderzoekers.html` · Menutitel: «Onderzoekers» · Status: concept

**Kernboodschap:** De mensen achter GRASS: een team van Saxion en Windesheim met expertise in technologie, gastvrijheid en ethiek.

**Verhaal:** Stelt het onderzoeksteam voor. Volgorde: projectleider eerst, Egbert Siebrand en Peter Dubois achteraan (op verzoek).

#### Inhoud (letterlijk)
- «Wie» · «Onderzoekers» · «De onderzoekers»
- Kaarten (naam · rol · bijdrage · e-mail):
  1. «Ben van Oeveren» · «Projectleider · Saxion» · «Projectleiding; studentbegeleiding» · b.t.vanoeveren@saxion.nl
  2. «Wouter Teeuw» · «Lector Ambient Intelligence · Saxion» · «Slimme omgevingen, sensoren en AI» · w.b.teeuw@saxion.nl
  3. «Danny Plass-Oude Bos» · «Associate lector Ambient Intelligence · Saxion» · «Studentbegeleiding, o.a. Rookvrij Juichen; causaal netwerk roken» · d.plass@saxion.nl
  4. «Brenda Groen» · «Hospitality · Saxion» · «Beleving van gastvrijheid en interieur; mede-ontwikkelaar van de Inviting-Care-Comfort-schaal» · b.h.groen@saxion.nl
  5. «Dongying Wang» · «Saxion» · «ML-pipeline en dashboard» · d.wang@saxion.nl
  6. «Evander van Wolfswinkel» · «Saxion» · «ML-pipeline en dashboard» · e.m.vanwolfswinkel@saxion.nl
  7. «Michael de Louwere» · «Saxion» · «O.a. causaal netwerk en fanmeldingen» · m.h.e.delouwere@saxion.nl
  8. «Justin Meerenburgh» · «Saxion» · «Symposium, roken en interieur» · j.w.meerenburgh@saxion.nl
  9. «Wieger van Dalen» · «Windesheim» · «Campagne» · wk.van.dalen@windesheim.nl
  10. «Alejandro Moreno Celleri» · «Saxion» · «Fan-interactie» · a.m.morenocelleri@saxion.nl
  11. «Egbert Siebrand» · «Docent-onderzoeker Ethiek & Technologie · Saxion» · «Ethische reflectie op het project» · e.siebrand@saxion.nl
  12. «Peter Dubois» · «Saxion» · «Ontwerp introductiepagina» · p.d.dubois@saxion.nl

#### Interactie en verborgen inhoud
Kaarten; e-maillinks (mailto) bij alle twaalf.

#### Links (uit)
- Paginanavigatie: «Partners» → p31 · «Onderzoekers» → p32 · «Bronnen» → p33
- `mailto:` per onderzoeker (zie kaarten)

#### Media
- Portretten (aangeleverd door de gebruiker, vierkant bijgesneden): `ben-van-oeveren.jpg`, `wouter-teeuw.jpg`, `danny-plass.jpg`, `brenda-groen.jpg`, `dongying-wang.jpg`, `evander-van-wolfswinkel.jpg`, `michael-de-louwere.jpg`, `justin-meerenburgh.jpg`, `wieger-van-dalen.jpg`, `alejandro-moreno-celleri.jpg`, `egbert-siebrand.jpg`, `peter-dubois.jpg`

#### Theorie & bronnen
- Rollen gecontroleerd via openbare Saxion-pagina's (LinkedIn zelf is niet raadpleegbaar): Wouter Teeuw (lectorprofiel Ambient Intelligence), Danny Plass-Oude Bos (associate lector, pagina lectoraat Ambient Intelligence), Egbert Siebrand (docent-onderzoeker, lectoraat Ethiek & Technologie), Brenda Groen (LinkedIn-snippet: «Als lector Hospitality deed ik onderzoek naar de beleving van gastvrijheid»; mede-auteur Pijls e.a., 2017). Danny Plas(s) is ook opdrachtgever van Rookvrij Juichen.

#### Open punten
- [ ] Huidige functie Brenda Groen (lector Hospitality, of inmiddels anders?) bevestigen.

#### Wijzigingslog
- 2026-12-01: tien onderzoekers met foto toegevoegd; volgorde volgens verzoek. *(doorgevoerd in de HTML)*
- 2026-12-01: bijdragen ingevuld volgens opgave gebruiker (Peter, Evander, Dongying, Michael, Wieger, Justin; aanvullingen Brenda, Danny, Ben) *(doorgevoerd in de HTML)*
- 2026-12-01: Alejandro Moreno Celleri toegevoegd (12 kaarten, vóór Egbert en Peter).
- 2026-12-01: e-mailadressen toegevoegd; bijdrage Ben van Oeveren teruggebracht tot «Projectleiding» (ML-pipeline kwam uit een presentatie van Ben) *(doorgevoerd in de HTML)*

### p33 · Projecten, publicaties en auteurs

`pages/33-bronnen.html` · Menutitel: «Projecten, publicaties en auteurs» · Status: concept

**Kernboodschap:** Verder lezen: projecten en publicaties uit GRASS.

**Verhaal:** Sluit het magazine af met de bronnen; elke theorie linkt terug naar de pagina waar ze wordt gebruikt.

#### Inhoud (letterlijk)
- «Wie» · «Projecten en publicaties»
- «Projecten, publicaties en auteurs»
- Kolom «Uit GRASS»: Kaptein (2026) → canvas · Maassen (2026) → guest journey · Overeem e.a. (2026) → video · GRASS (2025) WP1-diagnose ongewenst gedrag → causaal netwerk · GRASS (2025) WP1-diagnose rookvrij stadion → rookvrij · GRASS (2025) Onderzoek naar ongewenst gedrag: stewards → stewards *(v16)*
- Kolom «Literatuur en beleid» (alfabetisch, elk met link naar de pagina): Balm (2021) · Brehm (1966) · Card & Dahl (2011) · Cialdini e.a. (1976) · De Boer, Heylen & Teeuw (2014) · De la Mar (2019) · Hollnagel (2014) · Mehrabian (1971) · Pickton & Broderick (2001) · Pijls e.a. (2017) · Raad van Europa (2016) · Stott e.a. (2007) · Stott, Hoggett & Pearson (2012) · Wann (2006) · Wolsink e.a. (2023) *(v16; Wolsink v18)*

- Kolom «Literatuur en beleid»: «European Club Association (2020). *Fan of the Future: Defining modern football fandom*. ECA.» → p30

#### Interactie en verborgen inhoud
Lijst met links naar p05, p12, p13, p29.

#### Links (uit)
- «→ canvas» → p29
- «→ rivier & dam» → p05
- «→ monitoring» → p13
- «→ beleving» → p12
- Paginanavigatie: «Partners» → p31 · «Onderzoekers» → p32 · «Bronnen» → p33

#### Media
- Geen.

#### Theorie & bronnen
- Zie de lijst op de pagina zelf

#### Open punten
- [ ] Punt 1: theorielijst vervalt; elke bron staat bij de pagina waar ze gebruikt wordt (zie hieronder).
- [ ] PLACEHOLDER: publicaties en projecten uit GRASS.
- [ ] Voorstel: toevoegen Schoonbeek, R., e.a. (2025). *Gastvrij en Respectvol gedrAg van Supporters in Stadions* [eindrapport FOCUS IV]; Maassen, T. (2026). Uitwerking guest journey; rookenquête (Saxion Smart Solutions Semester, 2026). Titels en jaartallen bevestigen.
- [ ] Literatuurgegevens controleren (Brehm, Hollnagel, Mehrabian, Pijls et al.).
- [ ] Voorgestelde extra bronnen (EfficientNet, Thaler & Sunstein, Greenhalgh e.a.) opnemen?

#### Wijzigingslog
- 2026-11-30 · Kolom «Theorie in dit magazine» verwijderd *(doorgevoerd in de HTML)*


## Feedback Peter Dubois (02-12) · *(doorgevoerd in de HTML, v18)*
- p02 doel: {~~«Bijdragen aan een positieve voetbalcultuur, gastvrij en veilig: interventies vinden en inzetten die positief gedrag van supporters stimuleren en belonen, naast handhaving.»~>«Bijdragen aan een positieve voetbalcultuur, gastvrij en veilig: samen met de clubs interventies ontwikkelen die supporters uitnodigen tot gewenst gedrag, naast handhaving, en die klaarmaken voor de praktijk.»~~}
- p01 hotspot Communicatie: {~~«Spandoek ‘Gastvrij’: één heldere boodschap → pagina 10»~>«Campagne maakt de norm zichtbaar → pagina 10»~~}
- p13 tegel «Onderzoek & onderwijs · Open ML-pipeline»: tooltip op de tegel vervangen door (i): {++«ML staat voor machine learning: een model leert van gelabelde voorbeelden. Een pipeline is een vaste reeks stappen, van audio-opname tot label. Open betekent dat de code openbaar is, zodat anderen hem kunnen gebruiken en verbeteren (github.com/SaxionAMI/2025-RAAKMKB-GRASS).»++}
- p30 kicker: {~~«Uitkomst · 14 interventies getoetst»~>«Uitkomst · 14 interventies beoordeeld»~~}
- p30 popup «Inspiratie: 14 interventies», boven de filter: {++«Veertien audiovisuele interventies, aangedragen door de GRASS-onderzoekers en beoordeeld met het canvas; ze zijn nog niet in de praktijk getest. Nieuw: wordt nog nergens in de praktijk toegepast. Kansrijk: als haalbaar beoordeeld na bespreking met de KNVB, onderzoekers en de veiligheidscoördinatoren van de clubs. Deze interventies zijn relatief eenvoudig in te voeren, botsen minder snel met regelgeving en passen bij fanbeleving.»++} (bron: Kaptein, 2026, Tabel 1 en §4; toelichting gebruiker)
- p33: nieuwe pasfoto Peter Dubois (`media/peter-dubois.jpg`).

## Wijzigingen v19 (02-12) · *(doorgevoerd in de HTML)*
- p16 bouwsteen 1: {~~«Afstemming op landelijke regels garandeert één eenduidige boodschap … en voorkomt vooraf al verwarring.»~>«Afstemming op landelijke regels en dezelfde, gastvrije handhaving garanderen één eenduidige boodschap … en voorkomen vooraf al verwarring.»~~}
- p16 bouwsteen 4: {++«Goede rookfaciliteiten buiten het stadion laten zien waar het wél mag.»++} (vervangt het citaat «Kerngedachte» dat op p09 verviel)
- p10 inleiding: {++«: wees vooraf helder over de regels én over hoe je ze handhaaft»++} (pijler «Proactieve communicatie»; aanname: akkoord, geen antwoord)
- p22 kicker: {~~«Wat · Stewards»~>«Wat · Melden»~~}
- p12 Care (mindmap): {--«te weinig maatregelen lijkt uitnodigend, maar verlaagt het gevoel van zorg en comfort»--} (geen bron gevonden; aanname). Bronnen (i): {~~«vervolgonderzoek naar entreeontwerp en zitcomfort (Pijls-Hoekstra e.a.)»~>Pijls e.a. (2019), *Applied Ergonomics, 81*, 102902 · Pijls e.a. (2023), *Journal of Environmental Psychology, 90*, 102106~~}
- p34: {++De Boer, Teeuw & Heylen (2013) · Pijls e.a. (2019) · Pijls e.a. (2023)++}
- «Over het onderzoek»: studenten en begeleiders uit het deelnemersoverzicht (monitoring, guest journey, rookvrij, stewards, interieur, fan-interactie, canvas); Tessa Maassen en Cas Kaptein als student.

**Open**
- [ ] Spelling: magazine «Luka Evelo», «Romée Jacobs», «Rico Kroef» tegenover deelnemersoverzicht «Luka Everlo», «Romeé Jacobs», «Rico Verhoef». Nu ongewijzigd.
- [ ] Zijn de drie club-meldconcepten (p22) gemaakt door de studentengroep «Stewards melding app» (Sil Benning e.a.)? Nu zo vermeld bij «Stewards en melden».
- [ ] TODO · Los project: Pello Schildwacht, Timo de Wilde, Isabella Junte en Roos Schoonbeek (Integrale Veiligheidskunde, begeleiding Ben van Oeveren, start 13-2-2025): scenarioanalyse, actorenanalyse, interventies en implementatieplan; in kaart brengen van alle actoren en hun invloed op crowd safety. Advies: «Er liggen vele kansen over de hele klantbeleving voor het verbeteren van positieve veiligheid.» Nog een plek in het magazine bepalen (niet onder «Causale netwerken»). Bevestigd: dit is het eindrapport FOCUS IV, Schoonbeek e.a. (2025), *Gastvrij en Respectvol gedrAg van Supporters in Stadions* (zie open punt p34; titel en jaar nog bevestigen).
- [ ] Care-zin p12: terugzetten als er een bron is.
