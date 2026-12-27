# REDLINE DELVER — Draw a circle, stitch 3+ monsters, OVERLOAD: 30 floors, 300 chambers, 90 species, 96 relics, 30 bosses

[![make.fun · best-dungeon-crawler-game-20261226-1200](https://make.fun/badge/best-dungeon-crawler-game-20261226-1200.svg)](https://make.fun/bounty/best-dungeon-crawler-game-20261226-1200?utm_source=github&utm_medium=readme&utm_campaign=best-dungeon-crawler-game-20261226-1200)
[![rank](https://make.fun/badge/best-dungeon-crawler-game-20261226-1200/lih186452-droid/makefun-redline-delver/rank.svg)](https://make.fun/bounty/best-dungeon-crawler-game-20261226-1200/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-dungeon-crawler-game-20261226-1200)
[![reward](https://make.fun/badge/best-dungeon-crawler-game-20261226-1200/lih186452-droid/makefun-redline-delver/reward.svg)](https://make.fun/bounty/best-dungeon-crawler-game-20261226-1200?utm_source=github&utm_medium=readme&utm_campaign=best-dungeon-crawler-game-20261226-1200)

The dungeon is a blueprint and you are the red pen — and your ink is your blood. Drag to draw walls the monsters must route around. Shift-drag a circle around a pack and release: 3+ monsters get stitched together with red thread, every hit splashing through the whole knot. Every stitch, beat-perfect blast, rift crossing, cursed chest and sprite zap charges one meter — the INK CIRCUIT. Fill it, and your next stitch OVERLOADS: chain blasts arc across the sheet, every relay pylon fires, your ink echo re-blasts the knot, and your blood-ink floods back. Spend yourself to kill, kill to refill: 30 floors, 300 chambers, 90 species, 96 chain-reaction relics, 265 traps and 30 bosses stand between you and the Blood Moon.

Open `game/index.html` directly in a modern browser. The entire game runs on a 1280 × 720 canvas from `file://`, with no server, downloads or external assets. The first move, stroke or action starts combat.

## Content at a glance

| System | Count |
| --- | --- |
| Floors / chambers / biomes | 30 floors × 10 chambers = 300 chambers, 10 biomes |
| Monsters | 90 species (9 passes × 10 bodies, drawn from 10 behaviours and 10 affixes), 390 starting monsters per run, 30 named bosses with 6 rotating patterns, 6 gilded-elite affixes |
| Relics | 96 relics (32 effects × 3 trigger variants), 8 synergy tags, 10 other pickup types |
| Floor content | 265 traps of 8 kinds (spike, slick ink, ember vent, snare rune, void maw that drags you in, ink leech that steals gold, frost vent that freezes your dash, magnet rune that drags you and your gold), 60 locks (30 barred doors + 30 locked chests), 30 ink wells (one centre-chamber refill of +14 blood-ink per floor), 30 ink-rift pairs (60 portals: step in to cross the sheet and exit with a +40% radius surge on your next circle blast), twin sprite companions (ink + ember sprites orbit you all run, each zaps a monster every 1.6s for 8+floor damage), an ink-circuit loop fusing stitch/beat/rift/curse/well/sprites/synergies into overload chain blasts, 90 relay pylons (3 per floor: stitch near one and it conducts a chain blast and feeds +8 circuit back; overload fires every pylon), ink echoes (every stitch leaves a ghost circle that re-blasts 1.1s later and charges the circuit per pack hit), circuit tiers at 25/50/75 charge (+8% blast power, +4% move speed, +3 sprite damage per tier — charge itself is power, taking a hit drops your tier), a chaos tithe altar every floor (pay 15 blood-ink, 10 with 2+ duo boons, for a full circuit and a double-chain chaos overload with double refund), a conductor elite every floor (stitch it for double charge; killing it arcs lightning into the nearest 3 monsters, +6 circuit each, and drops a relic), an ink-storm front sweeping every floor (stitch inside for ×1.6 charge, trickle charge, sprites zap ~2× faster), 150 glyph runes (5 per floor, +7 circuit each, every 3rd discharges a glyph nova), 60 gravity anchors (2 per floor, stitch near one to drag the pack into the knot, +3 charge per monster pulled), a charge bank (overflow past full banks to 50, overload power and refund scale with it), a stitch combo (re-stitch within 4.5s, up to ×5, +18% charge per step), an ink-frenzy meter (kills fill it; full = 6s of +50% blast radius and damage), a 100 BPM beat pulse (release a circle-blast on the pulse for +35% damage, dash on the pulse to halve its cooldown), duo boons (every pair of active synergy tags adds +12% blast damage and +6% radius), one cursed chest per floor (−12 blood-ink for a relic + 60 gold), 10 shrines, 8 merchants, 12 floor mutators, 6 bounty contracts, 16 feats |

## The descent

**New in this build: ink storm, glyph runes, gravity anchors, charge bank and stitch combo — the loop now has weather.** An INK STORM front sweeps every floor: stitch inside it for ×1.6 charge while it trickle-charges you and your sprites zap nearly twice as fast. Five GLYPH RUNES per floor (150 per run) feed +7 circuit each by foot or by stitch, and every third glyph discharges a GLYPH NOVA. Two GRAVITY ANCHORS per floor (60 per run) drag the whole pack into your stitch knot when you circle near one, +3 charge per monster pulled. Charge past full is no longer wasted: it BANKS up to 50 and makes the overload hit harder and refund more. And stitching again within 4.5s builds a STITCH COMBO (up to ×5, +18% charge per step). Storm, glyphs, anchors, bank and combo all feed the same INK CIRCUIT as relays, echoes, tiers, tithe and conductor.

**Previous build: relays, echoes and circuit tiers — the loop now has conductors.** Three relay pylons stand on every floor (90 per run): stitch a pack near one and it fires, chaining a blast from the pylon and feeding +8 charge back into the circuit; an overload discharge fires every pylon on the sheet at once. Every stitch also leaves an ink echo, a ghost circle that re-blasts the same pack 1.1 seconds later at growing power and charges the circuit for every pack it catches — stitch, echo, relay, overload. And charge itself is now power: circuit tiers at 25/50/75 each grant +8% blast power, +4% move speed and +3 sprite damage, so a hot circuit makes you faster and deadlier, while taking a hit drains charge and drops your tier — aggression is armour, caution is decay.

Pay 15 ink at the CHAOS TITHE: full circuit, double-chain OVERLOAD. Stitch the CONDUCTOR elite: double charge, chain lightning on kill. OVERLOAD leaves an ECHO that detonates again — and every stitch echoes.

**The INK CIRCUIT — every system feeds one loop.** Stitching 3+ monsters closes the circuit and charges it (×2 on the beat, ×1.5 rift-fed, +25% per duo boon); stitched kills, sprite zaps on stitched targets, on-beat dashes, ink wells (+20), rift crossings (+25), cursed chests (+50 for −12 blood-ink) and synergy unlocks all charge the same meter, while taking a hit drains it — ink is health, so the circuit is your aggression made visible. At 100 the next stitch OVERLOADS: +60% blast power, chain blasts arc to the farthest stitched monster and the nearest unstitched pack, and blood-ink is refunded (4 + stitched + 2 per duo). Twin sprites now hunt stitched targets first and hit harder as circuit and duos grow; stitching during ink frenzy refunds ink per monster. Nothing is an isolated feature: beat, rift, curse, well, sprites, frenzy and relic synergies all exist to close, charge and discharge the circuit. Every kill fills the red frenzy meter under the sheet (+8, double under Moon Tithe); at 100 it unleashes 6 seconds of +50% circle-blast radius and damage. Two companions — the cyan ink sprite and the rose ember sprite — orbit you all run and each zaps a different monster every 1.6s (0.8s under Sprite Storm) for 8+floor damage. The run is now 30 floors through 10 biomes ending in the Blood Moon, with 90 species, 96 relics, 265 traps of 8 kinds, 12 mutators, 6 contracts and 16 feats.

- **30 seeded floors, 10 chambers each, 300 chambers per run.** Each sheet is a 5 × 2 grid. The run seed and floor number determine the name, door positions, hazards and contents. All 13 shared chamber boundaries have passages. The barred alcove is a recess within a chamber.
Floor generation is exact, not hand-placed. The sheet spans x 40-1240, y 116-580, so each chamber is 240 x 232 px and you start at the centre of chamber 0. One seeded generator (run seed XOR floor x 0x9e3779b9) rolls everything on the floor, name included (12 x 12 = 144 name pairs), so the same seed and floor always rebuild the same sheet. The 13 passages are 78-110 px wide: vertical gaps sit within +/-36 px of the chamber centre (80-110 px wide), horizontal gaps within +/-38 px (78-106 px), except gaps beside the vault chamber, pinned 32 px toward its outer edge. The vault is never chamber 0 or 5; its alcove is a 124 px-wide recess 70 px deep behind a 76 px barred door, with the relic 34 px inside the outer wall. Everything else stands on shuffled sockets: a 3 x 3 grid per chamber (offsets -61/0/+61 by -57/0/+57 px, jittered +/-5 px), popped one per occupant so nothing overlaps. The vault keeps only its outer row of 3 sockets, your start chamber keeps only sockets 80+ px from its centre, and the boss chamber (one of 3, 4, 8, 9, never the vault; boss at its centre) keeps only sockets over 72 px from centre. The exit socket is in chamber 4 or 9, the chest in 1, 2, 3, 6, 7 or 8 (never vault or boss), the first key is always in your start chamber, and seeded loot, shrine, merchant and traps draw sockets outside the boss chamber. Any chamber 1-9 besides the boss chamber whose 9 sockets are all still untouched after seeding gains a bonus gold coin, on top of the 2 seeded coins.

- **10 biomes, 3 floors each.** Blueprint, Amber Archive, Verdigris, Bone Grey, Toxic Green, Violet Void, Ember Orange, Dark-red Deep, Ultraviolet Abyss and Blood Moon each tint the drafting paper, HUD and floor plan. Every chamber is furnished with 2 to 3 line-art props in its biome's style (20 to 30 per floor): drafting tables and rolled plans, archive shelves and candelabra, valve wheels and copper tanks, sarcophagi and bone piles, mushroom clusters and barrels, crystal clusters and rune circles, braziers and anvils, altar slabs and blood-red rugs.
- **90 named species.** Nine passes assign each of 10 bodies a different pairing of behaviour and affix. The 10 behaviours include pursuit, erratic flight, ambush, spitting, charging, summoning, phasing, healing, leaping and splitting. The 10 affixes change speed, inflict poison or frost, add fire shots, reduce damage, drain health, explode, shield, enlarge or spawn offspring. The pool grows from 5 species on floor 1 to all 90 on floor 20.

The 10 bodies start from these base stats (speed in px/s, radius in px), before behaviour, affix and depth scaling:

| Body | HP | Speed | Damage | Radius |
| --- | --- | --- | --- | --- |
| Skeleton | 38 | 56 | 7 | 16 |
| Bat | 26 | 91 | 5 | 13 |
| Mimic | 55 | 40 | 10 | 20 |
| Slime | 40 | 47 | 6 | 16 |
| Spider | 32 | 65 | 6 | 15 |
| Golem | 61 | 38 | 10 | 20 |
| Wraith | 34 | 63 | 7 | 16 |
| Imp | 29 | 76 | 6 | 14 |
| Cultist | 37 | 49 | 7 | 16 |
| Knight | 50 | 50 | 9 | 18 |

Pass `i` (0–5) pairs body `b` with behaviour `(b + 3i) % 10` from Hunter, Flier, Lurker, Spitter, Charger, Caller, Phaser, Mender, Leaper, Splitter and affix `(3b + 7i) % 10` from Swift, Frost, Ember, Venom, Armoured, Vampiric, Volatile, Shielded, Giant, Budding — 60 distinct named species (pass 0 opens with the Swift Hunter Skeleton; pass 1 turns it into the Shielded Spitter Skeleton), and the spawn pool on floor `n` is `min(60, 5 + floor(55 × (n − 1) / 15))`. Base-stat modifiers: Giant ×1.65 HP, ×1.45 damage, ×1.28 radius; Swift ×1.38 speed; Charger ×1.14 HP and ×1.22 damage; Splitter ×0.8 HP; Flier ×1.18 speed; Spitter ×0.85 speed. Depth then scales every monster on floor `n` (with `f = n − 1`) to HP ×(1 + .072f), speed ×(1 + .022f) and damage ×(1 + .044f), rounded — ×2.656 / ×1.506 / ×2.012 by floor 24, before boss and elite multipliers.


Each of the 10 behaviours is likewise a concrete rule (specials first come off a 1–2.9-second initial cooldown):

| Behaviour | Rule |
| --- | --- |
| Hunter | Pursues you directly, steering around walls; contact damage only |
| Flier | Speed ×1.18, heading wobbles by sin(7t + phase) × .96 + sin(13t) × .32 rad |
| Lurker | Creeps at ×0.28 speed beyond 224 px; within 224 px, lunges every 2.65 seconds (.62-second wind-up, .23-second rush at 480 px/s) |
| Spitter | Speed ×0.85, slows to ×0.13 within 200 px, and shoots every 2.25 seconds (shot speed 158 + 3 × floor px/s, 4.8-second life) |
| Charger | ×1.14 HP, ×1.22 damage; within 370 px, charges every 3.1 seconds (.62-second wind-up, .46-second rush at 480 px/s) |
| Caller | Summons 1 offspring every 6 seconds, at most 3 per caller (shared caps: 6 living offspring, 12 spawned per floor) |
| Phaser | Teleports to a random point within ±158 px of you (never within 84 px), then waits 4 seconds |
| Mender | Every 2.65 seconds, heals the first injured ally within 270 px for round(14% of its max HP) |
| Leaper | Within 320 px, leaps every 3.6 seconds (.52-second wind-up, up to 230 px toward you); landing within 56 px deals its damage |
| Splitter | ×0.8 HP; on death, spawns 2 offspring (shared caps as Caller; offspring cannot reproduce) |

Each of the 10 affixes is a concrete rule, not just a name:

| Affix | Effect |
| --- | --- |
| Swift | Move speed ×1.38 |
| Frost | A hit chills you for 2.4 seconds: move speed ×0.62 |
| Ember | Fires a fire shot every 3 seconds (first after 1.5–3.5 seconds, shot speed 158 + 3 × floor px/s); a hit also leaves fire (25 px radius, 2.5 seconds, 5 damage per .42-second tick inside) |
| Venom | A hit poisons you for 3.2 seconds: 2 damage per second (3 ticks, 6 total if uninterrupted) |
| Armoured | Takes ×0.66 damage (minimum 1 per hit) |
| Vampiric | When it hits you, heals ceil(.8 × the damage dealt), up to its max HP |
| Volatile | On death, explodes: if you are within 78 px you take its damage |
| Shielded | Warded and invulnerable for 1.2 seconds of every 5-second cycle |
| Giant | ×1.65 HP, ×1.45 damage, ×1.28 radius |
| Budding | On death, spawns 2 offspring (shared caps: 6 living offspring, 12 spawned per floor; offspring cannot reproduce) |

- **30 named bosses.** Each floor has an enlarged roster species with one of 6 rotating patterns — radial burst, summon wave, triple charge, below-half-health enrage, an 18-shot spiral barrage, or an ink siphon that drags you in and drinks your ink. The floor-30 final boss tears the page at half health: phase II is faster, hits harder, inks in reinforcements and cycles its pattern sooner. Kill every enemy, including offspring, to ink in the red stairs. Descending restores up to 16 HP and keeps your pack, gold and relics. Take the stairs after clearing floor 30 to win.
- **8 to 16 starting monsters per floor**, including the boss. Floor `n` starts with `8 + round(8 × (n − 1) / 23)`, for 288 across a run before reinforcements. HP, speed and damage scale with depth. Summoning and splitting share a limit of 6 living offspring and 12 spawned per floor. Offspring cannot reproduce.
- **60 locks: 30 barred doors and 30 locked chests.** Each floor has 2 reachable keys, 1 door and 1 chest. Touch a lock to spend a key. Walk inside the open alcove for a relic. A chest gives its relic immediately. Both are optional.
- **265 traps of 8 kinds and 10 shrines.** Floor `n` has `4 + floor(n / 3)` traps, 265 across a run, cycling through spike, slick ink, ember vent, snare rune, void maw, ink leech, frost vent and magnet rune. Gold warns of a strike, the trap's own colour means it is live, and clearing the floor disarms them. Every third floor has a violet altar. Touch it and pick 1 of 3 different relics.

All 4 trap kinds share one timing cycle: each trap warns in gold for .82 seconds, then goes live in its own colour for .94 seconds of every 3.4-second cycle, and strikes only if you are within 29 px while it is live (at most once per 1.4 seconds per trap; clearing the floor disarms them all). Kinds rotate as `(floor - 1 + i) % 4`, so every floor mixes them:

| Trap | Effect on floor `n` |
| --- | --- |
| Spike | `8 + floor(n / 4)` damage (8 on floor 1, 14 on floor 24) |
| Slick ink | Chilled 1.4 seconds: move speed x0.62 |
| Ember vent | `5 + floor(n / 6)` damage (5 on floor 1, 9 on floor 24), plus poison for 2 seconds at 2 damage per tick |
| Snare rune | Dash locked for 1.2 seconds and chilled .8 seconds (move speed x0.62) |
- **8 merchants and 16 feats.** Floors 2, 6, 10, 14, 18, 22, 26 and 30 host a margin merchant: touch the stall and spend gold on a potion (30), a bomb (50) or a relic (120), one purchase per stall. Sixteen feats (First Stitch, Stitch Five, Circle Five, Rampage Eight, Elite Eraser, Boss Breaker, Contractor x3, Lockpicker x5, Relic Hoard x10, Gilded Haul 300, Halfway Down, Final Sheet, Frenzy Unleashed, Rift Runner x5, Twin Sprite Bond, Blood Moon Survivor) toast as you earn them, list in the relic ledger, and stamp onto the settlement sheet.

## Build a chain reaction

**96 relics** come from 32 effects with 3 trigger variants each. The seven trigger types are passive, kill, blast, dash, hurt, pickup and floor clear. Duplicates add, multiply or improve the chance of triggering. Relics can drop from ordinary monsters. Bosses always drop one.

The 20 effect families below each come in 3 trigger variants (P = Always/Eternal, K = On kill/Reaper’s, B = On blast/Echoing, D = On dash/Fleet, H = On hurt/Scarred, L = On pickup/Seeker’s, F = On clear/Vault). The value shown is the base: a non-passive variant scales it ×1.5 (stat variants then last 7 seconds; chance variants roll that chance per copy), and the 2 floor-clear variants (Aegis, Powder) always proc:

| Effect family | Tag | Triggers | Base value |
| --- | --- | --- | --- |
| Fang | Blast | P/K/H | +18% blast damage |
| Compass | Ink | P/D/L | +14% blast radius |
| Lens | Blast | P/K/D | +12% critical chance |
| Conduit | Blast | B/K/D | 44% chance to chain to a distant foe |
| Prism | Ink | B/K/H | 34% chance to fork into two more rings |
| Sun | Fire | K/D/H | 48% chance to detonate a free blast |
| Wick | Fire | P/B/D | +4 burn per tick |
| Snowflake | Frost | P/B/H | +28% frost slow |
| Shard | Frost | P/K/L | +35% damage to chilled foes |
| Chalice | Blood | K/B/L | 52% chance to recover 3 blood-ink |
| Lodestone | Gold | P/D/K | +110 coin range |
| Crown | Gold | P/K/L | +50% gold value |
| Spur | Dash | P/L/H | +13% move speed |
| Dial | Dash | P/K/H | +18% dash recharge speed |
| Brand | Fire | D/B/H | 72% chance to leave burning ground |
| Bastion | Wall | P/K/D | +3 wall seconds |
| Mirror | Wall | P/B/L | +56% wall reflection chance |
| Aegis | Ink | H/D/F | 21% chance to gain a shield |
| Thorn | Blood | P/D/L | +20 retaliation damage |
| Powder | Gold | K/L/F | 4% chance to find a bomb |

Copies count toward **8 tags** — Blast, Ink, Fire, Frost, Blood, Gold, Dash and Wall. At 2 and 4 copies of a tag, its bonus activates or improves. Check the ledger for thresholds, effects and stack rules. The HUD shows the latest 10 distinct relics and their stack counts.

| Tag | Bonus at 2 / 4 copies |
| --- | --- |
| Blast | ×1.22 / ×1.6 damage |
| Ink | ×1.15 / ×1.4 radius |
| Fire | Burn +2 / +5 per tick |
| Frost | Slow 30% / 55% |
| Blood | +1 / +3 HP per kill |
| Gold | ×2 / ×4 coin value |
| Dash | −16% / −35% cooldown |
| Wall | +2 / +5 sec walls |

Circle-blasting 3 or more monsters **stitches** the pack together with red thread for 4.5 seconds: damage dealt to one stitched monster splashes 35% to every other stitched monster, and the blast knocks survivors back. Each floor also rolls one of **8 floor mutators** (Ink Flood, Gilded Sheet, Swift Draft, Heavy Pen, Thin Paper, Blood Tithe, Thorn Margin, Wide Margin), one **bounty contract** (streak, big blast, lock or elite; +30 gold and +6 blood-ink), and one **gilded elite** — a crowned monster with 2.2x HP that always drops a relic and carries one of 6 rotating affixes (Swift, Thorned, Warded, Vampiric, Splitting, Bombardier), labelled under its crown.

Every gilded elite also scales to ×2.2 HP, ×1.3 damage and ×1.25 radius. Its affix rotates as `(floor − 1) % 6`, so each of the 6 appears on exactly 4 floors:

| Elite affix | Effect |
| --- | --- |
| Swift | Move speed ×1.45 |
| Thorned | Within 130 px, deals 4 damage to you at most once per 1.6 seconds |
| Warded | Invulnerable for 1.2 seconds of every 5-second cycle |
| Vampiric | Regenerates .012 × max HP per second (1.2%/s) |
| Splitting | Summons 2 offspring when killed |
| Bombardier | Fires a bomb shot every 3.2 seconds (first after 2.2 seconds) |

Boss patterns rotate as `(floor − 1) % 6`, so each of the 6 governs exactly 5 floors. A boss is its species scaled to ×1.8 radius, ×1.32 damage and ×0.85 speed, with HP ×(3.35 + .125 × (floor − 1)) × (1 + .072 × (floor − 1)). Timed patterns fire on a 5.8-second cycle (first after 3 seconds); Enrage instead triggers once:

| Boss pattern | Effect |
| --- | --- |
| Radial burst | 12 shots evenly around the boss |
| Summon wave | Summons 3 offspring |
| Triple charge | 3 aimed charges in sequence |
| Enrage | Below half HP, once: move speed ×1.65, damage ×1.4 |
| Spiral barrage | 18 shots, one every .09 seconds, angle +.62 rad each |
| Ink siphon | Within 360 px, drags you 92 px toward the boss and heals it round(.02 × max HP); within 200 px, also deals 4 damage |

On floor 24, dropping below half HP also triggers phase II once: move speed ×1.3, damage ×1.25, pattern cycle 5.8 → 4.2 seconds, and 3 reinforcements summoned.

The 12 mutators rotate deterministically (`(floor − 1) % 12`), so each one governs 2-3 of the 30 floors:

| Mutator | Effect |
| --- | --- |
| Ink Flood | Blast radius +12% |
| Gilded Sheet | Gold +50% |
| Swift Draft | Move speed +12% |
| Heavy Pen | Blast damage +15%, walls +1 HP |
| Thin Paper | Dash recharge −25% |
| Blood Tithe | +1 blood-ink per kill |
| Thorn Margin | +6 retaliation damage |
| Wide Margin | Walls last +2 seconds |

The 4 bounty contracts rotate the same way (`(floor − 1) % 4`, 6 floors each): reach a kill streak of 4, circle-blast 3+ monsters at once, open any lock, or erase the gilded elite.

Kill streaks feed the pen: at a streak of 3 or more, circle-blasts deal ×1.2 damage (the HUD streak counter turns gold and reads STREAK ×1.2), and erasing a boss restores 10 blood-ink.

The streak itself runs on a 1.65-second chain window: every kill adds 1 to the streak and refreshes the window to 1.65 seconds, and if it lapses the streak resets to 0. The x1.2 bonus applies only to your own (depth-0) circle-blasts cast while the streak is 3 or more, not to chained secondary blasts. Kills announce DOUBLE KILL at 2, TRIPLE KILL at 3 and RAMPAGE xN from 4, the run tracks your best streak, and reaching a streak of 4 completes that floor's streak contract where rolled. The 16 feats each toast once (2.6 seconds, with your running x/16 count) on these exact triggers:

| Feat | Trigger |
| --- | --- |
| First Stitch | Stitch 3+ living monsters in one circle-blast |
| Stitch Five | Stitch 5+ living monsters in one circle-blast |
| Circle Five | Catch 5+ monsters in one circle-blast |
| Rampage Eight | Best streak reaches 8 |
| Elite Eraser | Kill a gilded elite |
| Boss Breaker | Kill a boss |
| Contractor x3 | Complete 3 bounty contracts |
| Lockpicker x5 | Open 5 locks |
| Relic Hoard x10 | Hold 10 relic copies in total |
| Gilded Haul 300 | Gold reaches 300 |
| Halfway Down | Reach floor 12 |
| Final Sheet | Reach floor 30 |

Try an Echoing Conduit with an Echoing Prism, a Reaper’s Sun and an Eternal Lens. A blast can jump to a second target, fork into two more rings and land a critical hit. Kills can set off fresh blasts. Any combination can interact through the same effects. Secondary blasts go up to 4 levels deep, with at most 48 waiting and 8 processed per update.

The chain reaction itself is exact. Every cast, secondary ones included, fires its On-blast relics before dealing damage, and every kill fires On-kill relics at the corpse (dash, pickup, hurt and floor-clear fire theirs likewise). A chance relic rolls once per event, not once per target, at combined odds `1 - (1 - p)^copies` for `p` its listed chance and however many copies you hold; chance variants keep the base `p` (the x1.5 above applies only to timed stat variants, whose 7-second buff refreshes to 7 rather than stacking, and whose copies combine as `(1 + value)^min(copies, 16)` for multiplicative stats or `copies x value` for additive ones). When the three blast-makers proc they queue, not cast: Conduit arcs to the nearest living monster more than 28 px and under 490 px from the proc point and queues an 82 px ring at x0.84 power on it (no such monster, no ring); Prism queues two 84 px rings at x0.72 power, centred 90 px either side of the proc point along a random axis; Sun queues a 128 px ring at full x1 power on the proc point. The queue is first-in-first-out, holds at most 48 waiting rings (overflow is dropped), accepts depth 4 at most, and drains up to 8 rings per update tick while any monster lives; a queued ring's radius is multiplied by your reach stat when it finally casts. Its damage is the usual `42 x queued power x blast power` (so a fork of a fork hits at x0.72^2 = x0.5184 before stats), rolled for crit per target and applying your burn and frost, but depth-1-or-deeper rings never stitch, knock back, take the streak x1.2, or count toward the circle-blast contract and feats - those are depth-0 only, where survivors are pushed directly away from the centre by `30 x (1 - .55 x min(1, distance / (radius + 40)))` px (8 in place of 30 for a boss). Secondary kills still build the streak, drop loot and fire On-kill relics one depth deeper, and stitch splash is 35% of the rounded post-armour hit, never re-splashing from a splashed monster.

**10 other pickup types** are separate from the relic roster. Every floor seeds 2 keys, 1 potion, 2 gems, 2 gold coins and 1 wildcard (bomb, shield, boots, heart, scroll or ink bottle). Touch within 26 px to collect; gold is pulled in from your magnet radius (25 px before relics):

| Pickup | Effect |
| --- | --- |
| Gold coin | `round(5 x gold value)`, x1.5 again on a Gilded Sheet floor (5 base) |
| Key | +1 key for a barred door or locked chest |
| Potion | +1 in the pack; Q restores up to 32 HP |
| Gem | Restores up to 12 HP |
| Heart | +6 max HP and restores 6 HP |
| Shield | +1 shield; each blocks one hit outright |
| Boots | +14 seconds at x1.35 move speed (durations stack) |
| Blast scroll | +16 seconds at x1.6 blast damage (durations stack) |
| Ink bottle | Restores HP to full |
| Bomb | +1 in the pack; E blasts the whole floor (1,480 px, x1.12 power) |

Drops follow one table: a boss or gilded elite always drops a relic; any other non-offspring monster drops a relic 8% of the time, else a pickup 48% of the remainder (44.16% overall) weighted gold 3, gem 2 and potion/shield/bomb/boots/heart/scroll/ink 1 each out of 12, and nothing the other 47.84%. Offspring drop nothing.

Your own base numbers, before relics and mutators: you start at 82/100 HP with 1 potion and 1 bomb, move at 190 px/s with a 13 px radius, and a circle-blast deals 42 base damage with 4% critical chance at x2.35 (burn lasts 2.6 seconds, ticking every .5 seconds; frost chills for 2.8 seconds). A wall stroke costs `ceil(length x .045)` HP (minimum drag 10 px; +1 HP on a Heavy Pen floor) and stands 5 seconds; a blast costs `max(1, round(radius x .035))` HP for a drawn radius clamped to 30-175 px. Dash covers 112 px with .34 seconds of immunity on a 1.8-second recharge. Below 12 HP you regenerate 1 HP every .7 seconds. Stacking is capped: blast power x32, radius x4, move speed x1.85, wall life 25 seconds, gold value x100, frost slow 85%, dash recharge floored at .32 seconds.

Enemy shots and taking a hit follow exact rules too. At most 94 shots are live at once; each travels at `158 + 3 x floor` px/s for 4.8 seconds, hits within 18 px for the shooter's damage, and a hot shot (Ember affix, Bombardier elite or boss spiral) leaves a 25 px fire patch where it lands. Any wall stops a shot that comes within 11 px of it, but only your own drawn (timed) walls can reflect one, at your Mirror chance: the shot reverses once, then hits the first monster within its radius + 6 px for `70 x blast power` before armour. Burning ground lasts 2.5 seconds and ticks every .42 seconds (at most 56 patches): enemy fire is 25 px for 5 damage, your Brand fire is 50 px for `10 x blast power + 2 x burn`. A landed hit makes you immune for .78 seconds (.26 seconds for a poison tick), so contact, shots, traps and fire cannot chain inside that window, and dashing raises immunity to at least .34 seconds. A shield is spent only on a hit that lands outside immunity, and a blocked hit still starts the .78-second window but applies no Frost chill, Venom poison or Vampiric heal, triggers no thorns and fires no On-hurt relics. Once the floor is cleared and the stairs are inked, further damage is refused outright.

Clearing a floor, descending and the settlement sheet are exact too. A floor counts as cleared only when every monster, offspring included, is dead; the red stairs then ink in at the exit socket, become usable .55 seconds later, and stepping within 32 px of them (with no shrine, merchant or ledger open) descends — or wins the run on floor 24. The clear itself empties live enemy shots, burning ground and queued secondary blasts, cures poison, disarms traps and fires your On-clear relics, and no further damage can land while the stairs stand. Descending restores 16 HP (never above your max) and carries down your pack, gold, keys, shields, relics, feats and any boots, scroll or timed relic buff still running; cold and poison are wiped, and each new floor resets your streak, dash and immunity. Death is the opposite stamp: a hit that takes you to 0 HP ends the run (a stroke can never do it — one costing your last HP is refused). Either way the settlement sheet lists exactly 7 figures — floors cleared /24, monsters erased, best streak, gold recovered, blood-ink spent (only wall and blast stroke costs count), feats earned /12 and time on sheet as mm:ss, which runs only during active play after your first move and pauses in the ledger, shrine and merchant. The stamp reads APPROVED / DELVER for a win and REJECTED / INK DRY for a death, and R or Enter starts a fresh run on a new random seed.

How a stroke is read is exact too. Only the left button starts one, only inside the sheet band y 107-589, and only one pointer at a time; releasing an unclosed loop, cancelling the pointer or losing window focus cancels the stroke for free, and ink is charged only on a successful release (a stroke costing your last HP is refused, also for free). A plain drag under 10 px is nothing; longer, it becomes a straight wall from press point to release point, standing for your wall-life stat (+2 seconds on a Wide Margin floor) and rebuilding the monster pathing grid the moment it lands, so the pack reroutes around it until it fades. Shift-drag is read two ways: if its accumulated swept-area measure beats a quarter of the drag box's squared diagonal it counts as a loop, centred on the box midpoint with base radius (width + height) / 4, and it only locks once your pen returns within max(80, .9 x base) px of where it started (until then the preview reads CLOSE THE LOOP); a straighter drag instead centres on the press point with base radius equal to the drag length and is always closed. Either way a base under 26 px (loop) or 21 px (straight) is discarded, the drawn radius is clamped to 30-175 px for costing, and the live radius is that clamp x your reach stat (x1.12 again on an Ink Flood floor). The preview brackets every living monster whose centre is within live radius + its own radius and reads LOCKED xN (plus STITCH at 3+, STREAK x1.2 at a 3+ streak) with the exact HP cost, so what is bracketed on release is exactly what the blast hits - no line of sight is needed through walls.

Shrines, merchants and the ledger are exact too, and all three pause the sheet. A shrine stands on every floor divisible by 3, offering 3 distinct relics shuffled from all 60; stepping within 30 px opens it (clearing held keys and any stroke in progress, uncharged), and pressing 1, 2 or 3 or clicking a card grants that relic and consumes the altar, while clicking outside the cards does nothing and Esc merely closes the panel with the altar unconsumed. A merchant stands on floors 2, 6, 10, 14, 18 and 22 with one relic rolled from all 60; stepping within 32 px opens the stall unless it is already sold out or still cooling down. Buying deducts the price, marks the stall sold and grants the goods at once - one purchase per stall, ever. Picking something you cannot afford charges nothing and sells nothing: the panel closes, tells you the price and your purse, and the stall will not reopen for 2 seconds; leaving by Esc or clicking outside the cards sets a 1.5-second cooldown instead, so standing on the stall never instantly reopens it. Tab (or clicking the footer strip at y 610-677, x over 435) opens the relic ledger and Tab or Esc closes it; it lists all 8 tag counts with their 2- and 4-copy bonuses, your feats, and your distinct relics 12 to a page with stack counts, paged with the left and right arrows and clamped at both ends. While any of the three is open - and likewise before your first move, stroke or action, and after the run ends - the simulation does not advance at all: monsters, shots, traps, poison, cooldowns, buffs and the settlement clock all freeze, held movement keys are cleared on opening so nothing sticks, and held keys never auto-repeat dash, potion or bomb.

## Controls

| Input | Action |
| --- | --- |
| WASD or arrows | Move and collect loot by touch |
| Drag | Draw a wall for 5 seconds before modifiers. Longer strokes cost more HP. |
| Shift + drag | Trace a loop or drag a radius from the centre. Release on **LOCKED** to hit the bracketed targets. |
| Space | Dash in your movement or facing direction. The dash meter shows recharge. |
| Q | Spend a potion to restore up to 32 HP |
| E | Spend a bomb to blast the entire floor |
| 1, 2, 3 or click | Choose a shrine reward or buy from a merchant (Esc leaves the stall) |
| Tab | Pause and open or close the relic ledger. Use left and right arrows to change pages. |
| R or Enter | Restart after death or victory |

The gold segment on the blood-ink bar previews the cost of a stroke. A stroke that would spend your last HP is refused. Below 12 HP, ink slowly recovers.

## Preview and testing

- `game/index.html?demo` shows a slow-motion encounter on floor 17. Press Enter to play a new run.
- `game/index.html?stamp` shows the approved settlement card for a completed run.
- `game/index.html?seed=7` starts a reproducible layout. Change the number to try another seed.
- `window.__redline.state()` returns a frozen summary. The test helpers `jumpToFloor(n)` and `grantRandomRelics(n)` are on the same object.
