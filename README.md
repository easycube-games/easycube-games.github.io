# Easy Cube Games

The official landing page for Easy Cube Games: https://easycube-games.github.io/

A lightweight, responsive static website featuring the Easy Cube Games Android catalog (11 released games on Google Play plus 5 upcoming titles in testing and development), YouTube Shorts links, and per-game Privacy Policy links. All nine languages from [Base Stack](../packages/com.easycube.docs.basestack/GOOGLE_PLAY_LISTING.md) are available: English (United States), Russian, German, French, Spanish (Spain), Portuguese (Brazil), Italian, Polish and Turkish.

The language menu uses each language's native name. A manual choice is saved in local storage under `easycube.language`. Otherwise, the first supported language in the browser's preference list is selected; regional variants map to the supported locale (for example, `es-MX` to `es-ES` and `pt-PT` to `pt-BR`). English is the fallback. When storage is unavailable, switching still works for the current visit. Without JavaScript, the English page remains readable and the language menu is disabled.

## Released Games (Google Play)

| Game | Website status | Package ID | Privacy Policy |
| --- | --- | --- | --- |
| Alibi Manor: Detective Puzzle | New release | `com.easycube.alibigrid` | [Policy](policies/PrivacyPolicy_AlibiGrid.html) |
| Keepsake Nonogram: Large Print | New release | `com.easycube.keepsake` | [Policy](policies/PrivacyPolicy_KeepsakeNonogram.html) |
| Goblin Warcamp: Auto Battler | Updated | `com.easycube.goblinwarcamp` | [Policy](policies/PrivacyPolicy_GoblinWarcamp.html) |
| Puck Rogue: Ice Hockey Manager | Updated | `com.easycube.puckrogue` | [Policy](policies/PrivacyPolicy_PuckRogue.html) |
| Tinker Factory: Automation | New release | `com.easycube.conveyorworks` | [Policy](policies/PrivacyPolicy_ConveyorWorks.html) |
| Fish Fiasco: Arcade Fishing | New release | `com.easycube.fishfiasco` | [Policy](policies/PrivacyPolicy_FishFiasco.html) |
| Sew Cozy: Tailor Atelier | New release | `com.easycube.sewcozy` | [Policy](policies/PrivacyPolicy_SewCozy.html) |
| Iron Dominion: Match 3 RPG | Updated | `com.easycube.irondominion` | [Policy](policies/PrivacyPolicy_IronDominion.html) |
| Lunisol: Binary Logic Puzzle | Available now | `com.easycube.lunisol` | [Policy](policies/PrivacyPolicy_Lunisol.html) |
| Swipe Sprint: Reaction Game | Available now | `com.easycube.swipepuzzle` | [Policy](policies/PrivacyPolicy_SwipePuzzle.html) |
| Spellarium: Magic Clicker | Available now | `com.easycube.spellarium` | [Policy](policies/PrivacyPolicy_Spellarium.html) |

## In Testing & Coming Soon

| Game | Website status | Privacy Policy |
| --- | --- | --- |
| Gemsmith: Cozy Gem Cutting | In testing | [Policy](policies/PrivacyPolicy_Gemsmith.html) |
| Dice Foundry: Roguelike Dice | In testing | [Policy](policies/PrivacyPolicy_DiceFoundry.html) |
| Retro Hearts | In testing | [Policy](policies/PrivacyPolicy_RetroHearts.html) |
| Hexagic: Hex Roguelite RPG | Coming soon | [Policy](policies/PrivacyPolicy_Hexagic.html) |
| Earthgate: Alien Border Police | Coming soon | — |

Catalog updated on December 20, 2026.

## Files

- `index.html` — page content, Google Play UTM links, YouTube Shorts links, and Privacy Policy links. The English page also works without JavaScript.
- `styles.css` — responsive layout, dark-teal palette, world-art backdrops, and reduced-motion support.
- `site.js` — all nine translation dictionaries, locale detection and language selection.
- `assets/` — optimized 384×384 WebP icons, 640×320 text-free world backdrops, and Easy Cube Games branding kit.
- `policies/` — per-game Privacy Policy HTML documents, preserved.
- `app-ads.txt` — advertising declaration, preserved.
- `.nojekyll` — lets GitHub Pages serve static files directly.

## Preview and publish

No dependencies or build step are required. Start any static HTTP server in this directory, for example `python3 -m http.server 8000`, then open http://localhost:8000/.

GitHub Pages publishes the repository root from `main`. The public URL is https://easycube-games.github.io/.
