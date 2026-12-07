# Causal network explorer

Interactive causal network of project GRASS (explorer v8): phenomena and interventions, linked to the places in and around
the stadium and the phases of the match visit. Search, filters, layouts (phases, sub-phases, locations on a stadium map),
cards, relations, adding cards and Excel import/export.

- Open `index.html` (double-click) or embed: `<iframe src="tools/causal-network/index.html#magazine" title="Causaal netwerk" loading="lazy"></iframe>`.
- Hash modes:
  - none: the explorer's own defaults (light mode, phase layout).
  - `#magazine`: dark mode, layout "Hubs: Locatie", all locations ticked.
  - `#locatie=<name>`: as `#magazine`, with that location's hub selected, e.g. `#locatie=Tribune%20%2F%20Zitplaatsen`.
- Data: built in (input v5, `causaal_netwerk_input_v5.xlsx`). Over http(s) it also looks for `Knowledge_Graph_GRASS*.xlsx`
  next to `index.html`; on file:// it uses the built-in data.
- Offline: `lib/` holds d3, SheetJS and the compiled Tailwind CSS; `fonts/` the fonts; `stadion-locaties-grijs.jpg` the map.
