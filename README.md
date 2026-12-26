# REDLINE DELVER - 24 floors, 240 chambers, 60 species, 60 synergising relics, 24 bosses

[![make.fun · best-dungeon-crawler-game-20261226-1200](https://make.fun/badge/best-dungeon-crawler-game-20261226-1200.svg)](https://make.fun/bounty/best-dungeon-crawler-game-20261226-1200?utm_source=github&utm_medium=readme&utm_campaign=best-dungeon-crawler-game-20261226-1200)
[![rank](https://make.fun/badge/best-dungeon-crawler-game-20261226-1200/lih186452-droid/makefun-redline-delver/rank.svg)](https://make.fun/bounty/best-dungeon-crawler-game-20261226-1200/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-dungeon-crawler-game-20261226-1200)
[![reward](https://make.fun/badge/best-dungeon-crawler-game-20261226-1200/lih186452-droid/makefun-redline-delver/reward.svg)](https://make.fun/bounty/best-dungeon-crawler-game-20261226-1200?utm_source=github&utm_medium=readme&utm_campaign=best-dungeon-crawler-game-20261226-1200)

The dungeon is a blueprint. You're the red pen. Draw a wall across a doorway, let the monsters crowd behind it, then circle the pack and release. Your ink is also your health.

Open `game/index.html` directly in a modern browser. The entire game runs on a 1280 × 720 canvas from `file://`, with no server, downloads or external assets. The first move, stroke or action starts combat.

## The descent

- **24 seeded floors, 10 chambers each, 240 chambers per run.** Each sheet is a 5 × 2 grid. The run seed and floor number determine the name, door positions, hazards and contents. All 13 shared chamber boundaries have passages. The barred alcove is a recess within a chamber.
- **8 biomes, 3 floors each.** Blueprint, Amber Archive, Verdigris, Bone Grey, Toxic Green, Violet Void, Ember Orange and Dark-red Deep each tint the drafting paper, HUD and floor plan.
- **60 named species.** Six passes assign each of 10 bodies a different pairing of behaviour and affix. The 10 behaviours include pursuit, erratic flight, ambush, spitting, charging, summoning, phasing, healing, leaping and splitting. The 10 affixes change speed, inflict poison or frost, add fire shots, reduce damage, drain health, explode, shield, enlarge or spawn offspring. The pool grows from 5 species on floor 1 to all 60 on floor 16.
- **24 named bosses.** Each floor has an enlarged roster species with a radial burst, summon wave, triple charge or below-half-health enrage. Kill every enemy, including offspring, to ink in the red stairs. Descending restores up to 16 HP and keeps your pack, gold and relics. Take the stairs after clearing floor 24 to win.
- **8 to 16 starting monsters per floor**, including the boss. Floor `n` starts with `8 + round(8 × (n − 1) / 23)`, for 288 across a run before reinforcements. HP, speed and damage scale with depth. Summoning and splitting share a limit of 6 living offspring and 12 spawned per floor. Offspring cannot reproduce.
- **24 barred doors and 24 locked chests.** Each floor has 2 reachable keys, 1 door and 1 chest. Touch a lock to spend a key. Walk inside the open alcove for a relic. A chest gives its relic immediately. Both are optional.
- **Spike traps and 8 shrines.** Floor `n` has `2 + floor(n / 6)` spike traps. Gold warns of a strike, red spikes hurt, and clearing the floor disarms them. Every third floor has a violet altar. Touch it and pick 1 of 3 different relics.

## Build a chain reaction

**60 relics** come from 20 effects with 3 trigger variants each. The seven trigger types are passive, kill, blast, dash, hurt, pickup and floor clear. Duplicates add, multiply or improve the chance of triggering. Relics can drop from ordinary monsters. Bosses always drop one.

Copies count toward **8 tags** — Blast, Ink, Fire, Frost, Blood, Gold, Dash and Wall. At 2 and 4 copies of a tag, its bonus activates or improves. Check the ledger for thresholds, effects and stack rules. The HUD shows the latest 10 distinct relics and their stack counts.

Try an Echoing Conduit with an Echoing Prism, a Reaper’s Sun and an Eternal Lens. A blast can jump to a second target, fork into two more rings and land a critical hit. Kills can set off fresh blasts. Any combination can interact through the same effects. Secondary blasts go up to 4 levels deep, with at most 48 waiting and 8 processed per update.

**10 other pickup types** are separate from the relic roster. Gold coins increase your haul, keys open locks, gems restore up to 12 HP and ink bottles refill you. Potions and bombs go in the pack. Shields block a hit, boots boost movement for 14 seconds, hearts add 6 max HP and blast scrolls multiply damage by 1.6 for 16 seconds.

## Controls

| Input | Action |
| --- | --- |
| WASD or arrows | Move and collect loot by touch |
| Drag | Draw a wall for 5 seconds before modifiers. Longer strokes cost more HP. |
| Shift + drag | Trace a loop or drag a radius from the centre. Release on **LOCKED** to hit the bracketed targets. |
| Space | Dash in your movement or facing direction. The dash meter shows recharge. |
| Q | Spend a potion to restore up to 32 HP |
| E | Spend a bomb to blast the entire floor |
| 1, 2, 3 or click | Choose a shrine reward |
| Tab | Pause and open or close the relic ledger. Use left and right arrows to change pages. |
| R or Enter | Restart after death or victory |

The gold segment on the blood-ink bar previews the cost of a stroke. A stroke that would spend your last HP is refused. Below 12 HP, ink slowly recovers.

## Preview and testing

- `game/index.html?demo` shows a slow-motion encounter on floor 17. Press Enter to play a new run.
- `game/index.html?stamp` shows the approved settlement card for a completed run.
- `game/index.html?seed=7` starts a reproducible layout. Change the number to try another seed.
- `window.__redline.state()` returns a frozen summary. The test helpers `jumpToFloor(n)` and `grantRandomRelics(n)` are on the same object.
