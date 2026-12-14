# Naija in Motion

An interactive 3D atlas of Nigeria, created by **Ma'ajo Lawasanjo** ([@maajolawasanjo](https://github.com/maajolawasanjo)).

Scroll through a short story (zones, population, tech hubs), then click any state to open its local government areas (LGAs). It is plain HTML, CSS and JavaScript with Three.js loaded from a CDN, and there is no build step.

## Features

- 3D extruded map of all 36 states and the FCT, with names on hover
- Scroll story with layers: Zones, Population, Tech hubs
- Click a state to open its LGAs as 3D blocks (taller and brighter means larger area)
- Compare two states side by side, guided tour, search, spin, zoom controls
- Every toggle works both ways: click again to deselect. Esc steps back one level

## Run locally

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

## Deploy

**GitHub:** push this folder so `index.html` is at the top level of the repo.

**Vercel:** import the repository, set Framework Preset to **Other**, leave the build command and output directory empty, then deploy.

## Files

- `index.html` page structure
- `assets/style.css` styling
- `assets/data.js` state outlines, LGA outlines and state facts
- `assets/app.js` the 3D scene and interactions
- `scripts/` Python used to build the map data (`prep.py` for states, `lga.py` for LGAs)

## Credits

- State outlines: [Natural Earth](https://www.naturalearthdata.com/) (public domain), simplified.
- LGA areas: approximated from ward locations in [temikeezy/nigeria-geojson-data](https://github.com/temikeezy/nigeria-geojson-data) (MIT License), clipped to the state outlines.
- 3D engine: [Three.js](https://threejs.org/) (MIT), loaded from cdnjs.
- Typeface: Bricolage Grotesque (SIL Open Font License) via Google Fonts.

## Data notes

LGA borders and km² figures are estimates built from ward points, not official boundaries. Population figures are rounded estimates and tech-hub notes are qualitative. Check them before citing.

## License

MIT License. Copyright (c) 2026 Ma'ajo Lawasanjo (@maajolawasanjo). See `LICENSE`.

## Population data

Nigeria has had no census since 2006, so every state figure is an estimate. Each state shows a range that spans two families of estimates: World Bank-based figures (Wikipedia, Legit.ng, NBS bulletins) and NPC-style 2026 projections built on the 2006 census (compiled by currentaffairs.com.ng). Map heights, colours and rankings use the NPC-style projection. The NPC-style total (about 259.6 million) is higher than the UN estimate for Nigeria (about 242-244 million, via World Population Review), so treat the upper figures as optimistic. Lagos ranges from about 13.4 million (World Bank-based) to 17.8 million (urban-area estimates).

## More data notes

State areas come from Wikipedia's list of states by area. The 'largest urban area' line uses the UN World Urbanization Prospects 2025 city list (via StatisticsTimes, 2026 estimates), which counts built-up urban areas, so city figures differ from other sources. Gombe has no listed city. Sound is generated in the browser (Web Audio) with no audio files, and can be switched off with the Sound button.
