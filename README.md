# EMBERDECK — Dungeon Kitchen Deckbuilder

[![make.fun bounty](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600)
[![rank](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600/Nugroho281/emberdeck-roguelike/rank.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600)
[![reward](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600/reward.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600)

Entry for the make.fun **Best Roguelike Deckbuilder Game** bounty.

Climb a **branching 9-floor map** of battles, elites, campfire rests, shops
and events. Draft from **26 card types** (common / uncommon / rare, all
upgradeable), collect **12 relics** with real combat hooks, read **enemy
intents** before you commit, and defeat **THE DRAGON CHEF** on the top floor.

## Play

Open `game/index.html` in any desktop or mobile browser — one self-contained
file, plays fully offline, no assets or dependencies.

- **Map:** click a glowing room — ⚔ battle, ★ elite (relic reward), 🔥 rest
  (heal or upgrade), ◉ shop, ? event, 🐉 boss
- **Combat:** 3 energy per turn, hand of 5, draw / discard / exhaust piles
  with counts, block, strength, vulnerable, weak and poison
- **Cards:** click a card (or press 1–5); targeted cards ask you to click an
  enemy when more than one is alive. `E` / Enter ends the turn
- **After battle:** gold plus a draft of 3 cards (4 with the Chef's Hat
  relic) — or skip to keep your deck lean
- **Shop:** buy cards and relics, heal, or pay to remove a basic card
- **Run ends** at the Dragon Chef: victory and game-over screens show full
  run stats (battles, damage, cards played, gold earned…)
- `M` mutes the WebAudio effects

## Screenshots

![Title screen over the branching map](screenshots/01-title.png)
![Combat: hand, energy, enemy intents, piles](screenshots/02-combat.png)
![Branching room map mid-run](screenshots/03-map.png)
![Victory over the Dragon Chef with run stats](screenshots/04-victory.png)

## Build / dossier

`main.ts` (Node 22+) copies `game/` and `screenshots/` into
`MAKEFUN_OUTPUT_DIR` (default `/output`) and writes `dossier.json` via the
vendored `vendor/makefun-game.ts` helper.

## License

MIT — see [LICENSE](LICENSE).
