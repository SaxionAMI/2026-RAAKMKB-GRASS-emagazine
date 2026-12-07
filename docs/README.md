# Positieve Veiligheid · project GRASS – interactive magazine

## Getting started

Unzip the folder and double-click **index.html**. The individual page files (`pages/page-01.html` …) also open the magazine at that page.

No internet connection or web server is needed. Works in current Chrome, Edge, Firefox and Safari.

## Controls

| Action | Mouse / touch | Keyboard |
|---|---|---|
| Previous / next page | arrows in the bottom bar, swipe | ← / → |
| First / last page | – | Home / End |
| Menu (contents) | **Menu** button | M |
| Highlight interactive elements | hand button **Show interactive** | I |
| Fullscreen | ⛶ button | F |
| Help | ? button | H |
| Close a popup | ✕, click outside the window | Esc |

## Editing

Files: `index.html` (start, menu and navigation), `pages/page-NN.html` (one per page), `style.css` (all styling), `controls.js` (all behaviour – normally no need to edit), `photos/`, `fonts/`.

- **Text** is plain HTML. Open the page file (or the single HTML file) in a text editor and change the text between the tags.
- **Colours and fonts**: the THEME section at the bottom of `style.css` (variables such as `--mz-accent`).
- **Photos**: replace a file in `photos/` with one of the same name (it is cropped automatically: `object-fit: cover`).
- **Hotspots**: `<button class="mz-hotspot" data-popup="id" aria-label="…" style="left:…px; top:…px">` – the position is in pixels on a 1920×1080 page.
- **Popups**: an element `<div class="mz-popup" id="id" data-title="Title">…</div>` on the same page; anything with `data-popup="id"` opens it.
- **Tooltips**: add `data-tip="text"` to any element.
- **Jump links**: `data-goto="5"` jumps to page 5.
- **Pages / menu**: titles and order are in the `mz-config` block at the top of `index.html`.
- **Read-more drawers**: `<div class="mz-drawer" id="id" data-title="…">` opened by `data-drawer="id"`.
- Accordions (`mz-accordion`), tabs (`mz-tabs`), flip cards (`mz-flip`) and carousels (`mz-carousel`) are plain HTML too; copy an existing one to make another.

## Interactive elements per page

**1. Het stadion (start)**
- hotspot 'Interventiecanvas' → jump to page 28
- hotspot 'Stewardtraining' → jump to page 20
- hotspot 'Fan-interactie' → jump to page 26
- hotspot 'Communicatie' → jump to page 10
- hotspot 'Audio opnemen' → jump to page 14
- hotspot 'Monitoring' → jump to page 13
- hotspot 'Rookvrij stadion' → jump to page 15
- hotspot 'Interieur' → jump to page 22
- hotspot 'Rivier en dam' → jump to page 5
- hotspot 'Guest journey' → jump to page 11
- hotspot 'Meldinstrument' → jump to page 21
- hotspot 'Gewenst gedrag' → jump to page 3
- popup window 'Project GRASS'
- popup window 'Over dit e-magazine'
- 1 hover tooltip(s)
- 2 jump link(s) to: 2, 17
- 2 custom interactive element

**2. Over GRASS: waarom dit project**
- popup window 'Project GRASS'
- 1 hover tooltip(s)
- 8 jump link(s) to: 3, 8, 28, 30, 31, 32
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
- 2 jump link(s) to: 20, 26
- 1 custom interactive element

**6. De kracht van de groep**
- popup window 'Zelfde fans, ander optreden'
- 1 hover tooltip(s)
- 1 jump link(s) to: 7
- 3 flip card
- 1 custom interactive element

**7. Hoe ontstaat en verandert gedrag?**
- 1 hover tooltip(s)
- 18 jump link(s) to: 5, 6, 8, 10, 11, 12, 13, 15, 16, 20, 22, 26

**8. Ontwerpen voor gewenst gedrag**
- popup window 'Fogg's Behavior Grid & 6 leerpunten'
- 10 jump link(s) to: 10, 12, 13, 15, 20, 21, 22, 23, 26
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
- 1 hover tooltip(s)
- 3 jump link(s) to: 20, 31, 32
- 1 custom interactive element

**10. Campagne**
- popup window 'Eén boodschap, samen · de reis van de supporter en de campagne'
- 1 hover tooltip(s)
- 1 jump link(s) to: 7

**11. Guest journey: de reis van de supporter**
- popup window 'Over het onderzoek · Guest journey'
- 3 hover tooltip(s)
- 6 jump link(s) to: 11, 12, 13, 17, 31, 32
- 1 custom interactive element

**12. Gastvrijheidsbeleving in stadions: killers, versterkers & Inviting, Care, Comfort**
- popup window 'Stadion Gastvrijheid Tycoon'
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
- 5 hover tooltip(s)
- 4 jump link(s) to: 11, 12, 31, 32
- 1 tabbed panel (2 tabs)
- 2 custom interactive element

**13. Monitoring: sfeer meetbaar maken**
- popup window 'Live sentimentdashboard · interactieve demo'
- popup window 'Over het onderzoek · Monitoring'
- 6 hover tooltip(s)
- 4 jump link(s) to: 14, 20, 31, 32
- 2 custom interactive element

**14. Audio monitoring: hoe werkt het?**
- popup window 'Live sentimentdashboard · interactieve demo'
- popup window 'Over het onderzoek · Monitoring'
- read-more drawer 'Onder de motorkap'
- 5 hover tooltip(s)
- 2 jump link(s) to: 31, 32
- 1 custom interactive element

**15. Samen naar een rookvrij stadion**
- popup window 'Over het onderzoek · Rookvrij stadion'
- 3 jump link(s) to: 17, 31, 32
- 1 custom interactive element

**16. Bewustzijnsvideo: roken**
- popup window 'Rookvrij Juichen · Realisatie op de tribune'
- popup window 'Rookvrij Juichen · 90 minuten (in de rust)'
- popup window 'Over het onderzoek · Rookvrij stadion'
- 4 jump link(s) to: 15, 17, 31, 32
- 1 custom interactive element

**17. Enquête roken 1/3: deelname & mening**
- popup window 'Over het onderzoek · Rookvrij stadion'
- 2 hover tooltip(s)
- 6 jump link(s) to: 17, 18, 19, 31, 32
- 1 custom interactive element

**18. Enquête roken 2/3: beleving & reactie**
- popup window 'Over het onderzoek · Rookvrij stadion'
- 6 jump link(s) to: 17, 18, 19, 21, 31, 32
- 1 custom interactive element

**19. Enquête roken 3/3: stemmen & conclusie**
- popup window 'Over het onderzoek · Rookvrij stadion'
- 4 hover tooltip(s)
- 8 jump link(s) to: 15, 17, 18, 19, 31, 32
- 4 flip card
- 2 custom interactive element

**20. Stewardtraining: stewards als gastheer**
- popup window 'Over het onderzoek · Stewards en melden'
- 1 hover tooltip(s)
- 5 jump link(s) to: 13, 21, 31, 32
- 1 custom interactive element

**21. Meld wat er gebeurt**
- popup window 'Over het onderzoek · Stewards en melden'
- 2 jump link(s) to: 31, 32
- 1 accordion (4 sections)
- 1 custom interactive element

**22. Interieur**
- popup window 'Over het onderzoek · Interieur'
- 6 jump link(s) to: 7, 23, 24, 25, 31, 32
- 1 custom interactive element

**23. FC Twente · De Rode Draad**
- popup window 'Ons antwoord is nudging'
- popup window 'Over het onderzoek · Interieur'
- read-more drawer 'FC Twente · De Rode Draad'
- 10 hover tooltip(s)
- lightbox gallery 'p11-g' (13 images)
- 3 jump link(s) to: 22, 31, 32
- 1 tabbed panel (4 tabs)
- 1 custom interactive element

**24. Go Ahead Eagles · De Adelaarsroute**
- popup window 'Ons antwoord is nudging'
- popup window 'Over het onderzoek · Interieur'
- read-more drawer 'Go Ahead Eagles · De Adelaarsroute'
- 10 hover tooltip(s)
- lightbox gallery 'p12-g' (11 images)
- 3 jump link(s) to: 22, 31, 32
- 1 tabbed panel (4 tabs)
- 1 custom interactive element

**25. Heracles Almelo · Verbinding**
- popup window 'Ons antwoord is nudging'
- popup window 'Over het onderzoek · Interieur'
- read-more drawer 'Heracles Almelo · Verbinding'
- 10 hover tooltip(s)
- lightbox gallery 'p13-g' (12 images)
- 3 jump link(s) to: 22, 31, 32
- 1 tabbed panel (4 tabs)
- 1 custom interactive element

**26. Fan-interactie: audio-gamificatie en vier concepten**
- popup window 'Probeer het zelf · houd vast & juich'
- popup window 'Waarom audio-gamificatie werkt'
- popup window 'Audio-gamificatie · demo’s'
- popup window 'Banner Battle · probeer het zelf'
- popup window 'Activeren · Fan Video'
- popup window 'Belonen · Bottle Shaker'
- popup window 'Kanaliseren · Banner Battle'
- popup window 'Verbinden · Anthem Builder'
- popup window 'Over het onderzoek · Fan-interactie'
- 1 hover tooltip(s)
- 3 jump link(s) to: 7, 31, 32
- 4 flip card
- 3 custom interactive element

**27. Zo begin je**
- 10 jump link(s) to: 6, 7, 8, 9, 10, 11, 13, 15, 20, 28

**28. Canvas positieve veiligheid**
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
- 3 jump link(s) to: 29, 31, 32
- 1 custom interactive element

**29. Evaluatiecanvas invullen**
- popup window 'Over het onderzoek · Interventiecanvas'
- 16 hover tooltip(s)
- 3 jump link(s) to: 28, 31, 32
- 17 custom interactive element

**30. Partners**
- 5 hover tooltip(s)
- 3 jump link(s) to: 30, 31, 32

**31. Onderzoekers**
- 3 jump link(s) to: 30, 31, 32

**32. Projecten, publicaties en auteurs**
- 28 jump link(s) to: 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 15, 16, 20, 28, 29, 30, 31, 32

## Not carried over from the presentation

These files are placeholders – replace them with the real content (same file name):

- `Slide 1 (verborgen werkdia met interne links) is niet opgenomen`
- `Pictogrammen op dia 7–15 (SVG-graphics, niet leesbaar) vervangen door eigen lijniconen`
- `grass-demo-standalone.html (dia 19) niet aangeleverd: vervangen door een ingebouwde gesimuleerde dashboard-demo`
- `Lettertype Aptos (eigendomslettertype) vervangen door Inter; Montserrat meegeleverd`
- `Pitch-dia 2→3 (morph-overgang) nagebouwd als interactieve rivier/dam-pagina; teksten vertaald naar het Nederlands`

## Applied choices

Layout: canvas · Output: folder · Navigation: menu · Transition: flip · Interactivity: auto · Cues: pulse · Motion: lively · Design: refresh · Progress: both
