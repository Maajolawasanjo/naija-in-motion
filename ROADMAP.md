# Roadmap

Built in small releases. Each phase ships on its own, and every feature gets a phone test before the next one starts.

## Phase 0: foundations (done in this release)
- Mobile layout: single-row scrolling toolbar, compact story card, draggable bottom sheet, pinch-to-zoom, landscape side panel, larger tap targets
- Population shown as ranges from published estimates (no census since 2006)
- robots.txt and sitemap.xml for Google Search Console

## Phase 1: reasons to share
1. **My state** button: pick your state, the map flies there, show a "Proudly from ..." banner (saved in localStorage)
2. **State facts**: nickname, languages, food, festivals, landmarks in `assets/facts.js`, shown in the panel
3. **Share cards**: draw a state card to a canvas, share with the Web Share API (WhatsApp) or download as PNG
4. **Link previews**: Open Graph and Twitter tags with a 1200x630 image
5. **State quiz**: "Find Kano" with timer, score and a share-your-score button

## Phase 2: reasons to return
6. LGA search ("Jos North" flies to it)
7. Overlays: languages, universities, markets, rivers, climate
8. "Naija through time" slider: 1963 regions, then 1967, 1976, 1987, 1991 and 1996 state creation
9. Daily mystery-state challenge

## Phase 3: bigger bets
10. Yoruba, Hausa, Igbo and Pidgin toggle
11. Community pins (needs a backend and moderation)
12. Live data layers (weather, fuel prices) if a reliable source exists

## Engineering rules
- One feature per branch, one pull request each, preview link tested on a phone before merging
- Split `app.js` into ES modules (`map`, `panel`, `quiz`, `share`) once it passes about 1,000 lines
- Keep data in `assets/*.js` files, never in the logic
- Lite mode for weak phones (lower pixel ratio, fewer effects) before adding heavy features
- Test list: iPhone Safari, Android Chrome, a low-end phone, landscape, and slow 3G

## Shipped in Phase 1 (no backend)
- My state (saved on the device), state nicknames and facts, share cards (canvas image, Web Share), Open Graph link preview, 10-question state quiz with shareable score
- Still to do: LGA search, overlays, time slider, daily challenge, language toggle. Parked: backend features (community pins, live data)
