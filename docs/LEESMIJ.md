# Positieve Veiligheid · project GRASS – interactief magazine

## Starten

Pak de map uit en dubbelklik op **index.html**. De losse paginabestanden (`pagina-01.html` …) openen het magazine ook, op die pagina.

Er is geen internet en geen webserver nodig. Werkt in actuele versies van Chrome, Edge, Firefox en Safari.

## Bediening

| Actie | Muis / touch | Toetsenbord |
|---|---|---|
| Vorige / volgende pagina | pijlen in de onderbalk, vegen | ← / → |
| Eerste / laatste pagina | – | Home / End |
| Menu (inhoud) | knop **Menu** | M |
| Interactieve elementen tonen | handknop **Toon interactief** | I |
| Volledig scherm | knop ⛶ | F |
| Hulp | knop ? | H |
| Pop-up sluiten | ✕, klik buiten het venster | Esc |

## Aanpassen

Bestanden: `index.html` (start, menu en navigatie), `pagina-NN.html` (één per pagina), `stijl.css` (alle opmaak), `bediening.js` (al het gedrag – meestal niet nodig om aan te passen), `fotos/`, `lettertypes/`.

- **Tekst** is gewone HTML. Open het paginabestand (of het ene HTML-bestand) in een teksteditor en wijzig de tekst tussen de tags.
- **Kleuren en lettertypes**: het THEMA-deel onderaan `stijl.css` (variabelen zoals `--mz-accent`).
- **Foto's**: vervang een bestand in `fotos/` door een bestand met dezelfde naam (het wordt automatisch bijgesneden: `object-fit: cover`).
- **Hotspots**: `<button class="mz-hotspot" data-popup="id" aria-label="…" style="left:…px; top:…px">` – de positie is in pixels op een pagina van 1920×1080.
- **Pop-ups**: een element `<div class="mz-popup" id="id" data-title="Titel">…</div>` op dezelfde pagina; alles met `data-popup="id"` opent het.
- **Tooltips**: zet `data-tip="tekst"` op een element.
- **Interne links**: `data-goto="5"` springt naar pagina 5.
- **Pagina's / menu**: titels en volgorde staan in het `mz-config`-blok bovenaan `index.html`.
- **Lees-meer-lades**: `<div class="mz-drawer" id="id" data-title="…">`, geopend met `data-drawer="id"`.
- Accordeons (`mz-accordion`), tabbladen (`mz-tabs`), flipkaarten (`mz-flip`) en carrousels (`mz-carousel`) zijn ook gewone HTML; kopieer een bestaande om er nog een te maken.

## Interactieve elementen per pagina

**1. Het stadion (start)**
- hotspot 'Interventiecanvas' → jump to page 30
- hotspot 'Stewardtraining' → jump to page 21
- hotspot 'Fan-interactie' → jump to page 27
- hotspot 'Communicatie' → jump to page 10
- hotspot 'Audio opnemen' → jump to page 14
- hotspot 'Monitoring' → jump to page 13
- hotspot 'Rookvrij stadion' → jump to page 16
- hotspot 'Interieur' → jump to page 23
- hotspot 'Rivier en dam' → jump to page 5
- hotspot 'Guest journey' → jump to page 11
- hotspot 'Meldinstrument' → jump to page 22
- hotspot 'Gewenst gedrag' → jump to page 3
- popup window 'Project GRASS'
- popup window 'Over dit e-magazine'
- 1 hover tooltip(s)
- 2 jump link(s) to: 2, 18
- 2 custom interactive element

**2. Over GRASS: waarom dit project**
- popup window 'Project GRASS'
- 1 hover tooltip(s)
- 8 jump link(s) to: 3, 8, 30, 32, 33, 34
- 1 custom interactive element

**3. Positieve veiligheid**
- popup window 'Positieve veiligheid en beleid'
- 1 hover tooltip(s)
- 5 jump link(s) to: 5, 6, 8
- 1 accordion (5 sections)
- 2 custom interactive element

**4. Waarom voetbal zo heftig is**
- 2 hover tooltip(s)
- 1 jump link(s) to: 6
- 1 custom interactive element

**5. De rivier en de dam**
- popup window 'Gastvrijheid als instrument voor veiligheid'
- 6 hover tooltip(s)
- 2 jump link(s) to: 21, 27
- 1 custom interactive element

**6. De kracht van de groep**
- popup window 'Zelfde fans, ander optreden'
- 1 hover tooltip(s)
- 1 jump link(s) to: 7
- 3 flip card
- 1 custom interactive element

**7. Hoe ontstaat en verandert gedrag?**
- 1 hover tooltip(s)
- 18 jump link(s) to: 5, 6, 8, 10, 11, 12, 13, 16, 17, 21, 23, 27

**8. Ontwerpen voor gewenst gedrag**
- popup window 'Fogg's Behavior Grid & 6 leerpunten'
- 10 jump link(s) to: 10, 12, 13, 16, 21, 22, 23, 24, 27
- 1 tabbed panel (4 tabs)

**9. Causaal netwerk**
- hotspot 'Netwerk bij Online / Social Media / Ticketing' → popup
- hotspot 'Netwerk bij Openbaar vervoer (Trein/Bus)' → popup
- hotspot 'Netwerk bij Pendelbus & Opstapplek' → popup
- hotspot 'Netwerk bij Parkeerterrein & Aanlooproute' → popup
- hotspot 'Netwerk bij Stadionomgeving / Foodtrucks' → popup
- hotspot 'Netwerk bij Ingang / Poort / Fouillering' → popup
- hotspot 'Netwerk bij Stadionomloop / Catering / Rookzone' → popup
- hotspot 'Netwerk bij Tribune / Zitplaatsen' → popup
- hotspot 'Netwerk bij Speelveld / Arbitrage' → popup
- hotspot 'Netwerk bij Uitgang & Looproutes' → popup
- hotspot 'Netwerk bij Fanshop' → popup
- hotspot 'Netwerk bij Stadionbreed / Cluborganisatie' → popup
- popup window 'Causaal netwerk · Van reis tot nazorg'
- popup window 'Causaal netwerk · Roken in het stadion'
- popup window 'Causaal netwerk · Ongewenst gedrag (positief)'
- popup window 'Causaal netwerk · Ongewenst gedrag (negatief)'
- popup window 'Over het onderzoek · Causale netwerken'
- 3 hover tooltip(s)
- 3 jump link(s) to: 21, 33, 34
- 2 custom interactive element

**10. Campagne**
- popup window 'Eén boodschap, samen · de reis van de supporter en de campagne'
- 1 hover tooltip(s)
- 1 jump link(s) to: 7

**11. Guest journey: de reis van de supporter**
- popup window 'Over het onderzoek · Guest journey'
- 3 hover tooltip(s)
- 6 jump link(s) to: 11, 12, 13, 18, 33, 34
- 1 custom interactive element

**12. Gastvrijheidsbeleving in stadions: killers, versterkers & Inviting, Care, Comfort**
- popup window 'Belevingskiller: Nonchalante medewerkers'
- popup window 'Belevingskiller: Viezigheid en rommel'
- popup window 'Belevingskiller: Oncomfortabele omgeving'
- popup window 'Belevingskiller: Wachten'
- popup window 'Belevingskiller: Moeite moeten doen'
- popup window 'Belevingskiller: Regels eerst & negatieve communicatie'
- popup window 'Belevingsversterker: Dynamisch verrassen'
- popup window 'Belevingsversterker: Persoonlijk zijn'
- popup window 'Belevingsversterker: Ambiance'
- popup window 'Belevingsversterker: Positieve communicatie'
- popup window 'Belevingsversterker: Zintuigen prikkelen'
- popup window 'Belevingsversterker: Storytelling'
- popup window 'Belevingsversterker: Humor'
- popup window 'Belevingsversterker: Entertainment'
- popup window 'Belevingsversterker: Leereffect'
- popup window 'Belevingsversterker: Ontsnapping'
- popup window 'Over het onderzoek · Guest journey'
- 1 hover tooltip(s)
- 4 jump link(s) to: 11, 12, 33, 34
- 1 tabbed panel (2 tabs)
- 1 custom interactive element

**13. Monitoring: sfeer meetbaar maken**
- popup window 'Live sentimentdashboard · interactieve demo'
- popup window 'Over het onderzoek · Monitoring'
- 6 hover tooltip(s)
- 4 jump link(s) to: 14, 21, 33, 34
- 2 custom interactive element

**14. Audio monitoring: hoe werkt het?**
- popup window 'Live sentimentdashboard · interactieve demo'
- popup window 'Over het onderzoek · Monitoring'
- read-more drawer 'Onder de motorkap'
- 5 hover tooltip(s)
- 2 jump link(s) to: 33, 34
- 1 custom interactive element

**15. Live dashboard (demo)**
- popup window 'Over het onderzoek · Monitoring'
- 2 jump link(s) to: 33, 34
- 2 custom interactive element

**16. Samen naar een rookvrij stadion**
- popup window 'Over het onderzoek · Rookvrij stadion'
- 3 jump link(s) to: 18, 33, 34
- 1 custom interactive element

**17. Bewustzijnsvideo: roken**
- popup window 'Rookvrij Juichen · Realisatie op de tribune'
- popup window 'Rookvrij Juichen · 90 minuten (in de rust)'
- popup window 'Over het onderzoek · Rookvrij stadion'
- 4 jump link(s) to: 16, 18, 33, 34
- 1 custom interactive element

**18. Enquête roken 1/3: deelname & mening**
- popup window 'Over het onderzoek · Rookvrij stadion'
- 2 hover tooltip(s)
- 6 jump link(s) to: 18, 19, 20, 33, 34
- 1 custom interactive element

**19. Enquête roken 2/3: beleving & reactie**
- popup window 'Over het onderzoek · Rookvrij stadion'
- 6 jump link(s) to: 18, 19, 20, 22, 33, 34
- 1 custom interactive element

**20. Enquête roken 3/3: stemmen & conclusie**
- popup window 'Over het onderzoek · Rookvrij stadion'
- 4 hover tooltip(s)
- 8 jump link(s) to: 16, 18, 19, 20, 33, 34
- 4 flip card
- 2 custom interactive element

**21. Stewardtraining: stewards als gastheer**
- popup window 'Over het onderzoek · Stewards en melden'
- 1 hover tooltip(s)
- 5 jump link(s) to: 13, 22, 33, 34
- 1 custom interactive element

**22. Meld wat er gebeurt**
- popup window 'Over het onderzoek · Stewards en melden'
- 2 jump link(s) to: 33, 34
- 1 accordion (4 sections)
- 1 custom interactive element

**23. Interieur**
- popup window 'Over het onderzoek · Interieur'
- 6 jump link(s) to: 7, 24, 25, 26, 33, 34
- 1 custom interactive element

**24. FC Twente · De Rode Draad**
- popup window 'Ons antwoord is nudging'
- popup window 'Over het onderzoek · Interieur'
- read-more drawer 'FC Twente · De Rode Draad'
- 10 hover tooltip(s)
- lightbox gallery 'p11-g' (13 images)
- 3 jump link(s) to: 23, 33, 34
- 1 tabbed panel (4 tabs)
- 1 custom interactive element

**25. Go Ahead Eagles · De Adelaarsroute**
- popup window 'Ons antwoord is nudging'
- popup window 'Over het onderzoek · Interieur'
- read-more drawer 'Go Ahead Eagles · De Adelaarsroute'
- 10 hover tooltip(s)
- lightbox gallery 'p12-g' (11 images)
- 3 jump link(s) to: 23, 33, 34
- 1 tabbed panel (4 tabs)
- 1 custom interactive element

**26. Heracles Almelo · Verbinding**
- popup window 'Ons antwoord is nudging'
- popup window 'Over het onderzoek · Interieur'
- read-more drawer 'Heracles Almelo · Verbinding'
- 10 hover tooltip(s)
- lightbox gallery 'p13-g' (12 images)
- 3 jump link(s) to: 23, 33, 34
- 1 tabbed panel (4 tabs)
- 1 custom interactive element

**27. Fan-interactie: audio-gamificatie**
- popup window 'Audio-gamificatie · demo’s'
- popup window 'Over het onderzoek · Fan-interactie'
- 1 hover tooltip(s)
- 4 jump link(s) to: 7, 28, 33, 34
- 3 custom interactive element

**28. Vier interventieconcepten**
- popup window 'Banner Battle · probeer het zelf'
- popup window 'Activeren · Fan Video'
- popup window 'Belonen · Bottle Shaker'
- popup window 'Kanaliseren · Banner Battle'
- popup window 'Verbinden · Anthem Builder'
- popup window 'Over het onderzoek · Fan-interactie'
- 2 jump link(s) to: 33, 34
- 4 flip card
- 1 custom interactive element

**29. Zo begin je**
- 10 jump link(s) to: 6, 7, 8, 9, 10, 11, 13, 16, 21, 30

**30. Canvas positieve veiligheid**
- hotspot 'Doel / gewenst effect' → popup
- hotspot 'Timing & type wedstrijd' → popup
- hotspot 'Supporters & cultuur' → popup
- hotspot 'Technologie' → popup
- hotspot 'Organisatie & stakeholders' → popup
- hotspot 'Regelgeving & context' → popup
- hotspot 'Stoplichtmodel' → popup
- hotspot 'Implementatieniveau' → popup
- popup window 'Doel / gewenst effect'
- popup window 'Timing & type wedstrijd'
- popup window 'Supporters & cultuur'
- popup window 'Technologie'
- popup window 'Organisatie & stakeholders'
- popup window 'Regelgeving & context'
- popup window 'Stoplichtmodel'
- popup window 'Implementatieniveau & opmerkingen'
- popup window 'Inspiratie: 14 interventies uit het onderzoek'
- popup window 'Over het onderzoek · Interventiecanvas'
- lightbox gallery 'p16-g' (1 images)
- 3 jump link(s) to: 31, 33, 34
- 1 custom interactive element

**31. Evaluatiecanvas invullen**
- popup window 'Over het onderzoek · Interventiecanvas'
- 16 hover tooltip(s)
- 3 jump link(s) to: 30, 33, 34
- 17 custom interactive element

**32. Partners**
- 5 hover tooltip(s)
- 3 jump link(s) to: 32, 33, 34

**33. Onderzoekers**
- 3 jump link(s) to: 32, 33, 34

**34. Projecten, publicaties en auteurs**
- 28 jump link(s) to: 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 16, 17, 21, 30, 31, 32, 33, 34

## Niet overgenomen uit de presentatie

Deze bestanden zijn plaatshouders – vervang ze door de echte inhoud (zelfde bestandsnaam):

- `Slide 1 (verborgen werkdia met interne links) is niet opgenomen`
- `Pictogrammen op dia 7–15 (SVG-graphics, niet leesbaar) vervangen door eigen lijniconen`
- `grass-demo-standalone.html (dia 19) niet aangeleverd: vervangen door een ingebouwde gesimuleerde dashboard-demo`
- `Lettertype Aptos (eigendomslettertype) vervangen door Inter; Montserrat meegeleverd`
- `Pitch-dia 2→3 (morph-overgang) nagebouwd als interactieve rivier/dam-pagina; teksten vertaald naar het Nederlands`

## Toegepaste keuzes

Layout: canvas · Output: folder · Navigation: menu · Transition: flip · Interactivity: auto · Cues: pulse · Motion: lively · Design: refresh · Progress: both
