# 🎣 Copperfin Cove — one dusk, twelve fish, a ledger to fill

![make.fun](https://make.fun/badge/best-fishing-game-20261213-1200.svg)
![reward](https://make.fun/badge/best-fishing-game-20261213-1200/ayangg88/copperfin-cove-fishing-20261213/reward.svg)

The sun is already touching the pines when you take your seat on the dock.
You have one dusk — **18:12 to 19:30** — a lantern-lit pier, a rod with a
good bend in it, and an empty **Day Ledger** waiting on the right side of
the screen. Twelve species cruise the copper water. Every one you land is
written into the ledger with its weight and its worth, and the day's total
is yours to spend in the **Dock Shop** before dark.

Aim the ring far out where the rare shapes circle. Hold to charge the cast,
let the bobber settle, and watch the pale shadow nose toward it. When the
bobber dips and the ring shrinks — *hook it*. Then the real game begins:
hold to reel and keep the line tension in the green, ease off when the fish
gathers itself and **SURGE!** flashes, or the line snaps and the ledger
stays a line shorter.

## 🕹️ How to play

| Input | What it does |
|---|---|
| Mouse, `A`/`D`, `←`/`→` (+ `W`/`S`) | Aim the target ring on the water |
| **Hold** Space or mouse | Charge cast power (watch the meter) |
| Release | Cast — the line arcs, the bobber splashes |
| Click / Space on the `!` | Hook the bite (PERFECT / GOOD / JUST IN TIME) |
| **Hold** during the fight | Reel in — green tension tires the fish |
| Release on **SURGE!** | Give line, or red tension snaps it |
| `1` / `2` / `3` (or click) | Buy rod / line / bait upgrades |
| `H` | Help overlay |
| `R` | Another dusk, after the summary |

Farther casts meet rarer fish, and a PERFECT hook tempts something better
still. The day ends with a graded summary — total caught, day worth, best
fish, and an S/A/B/C/D grade for the ledger you filled.

## 🐟 The twelve fish

| Rarity | Species |
|---|---|
| 🟢 Common | Copperfin · Dusk Perch · Reed Pike |
| 🔵 Rare | Ember Trout · Glass Eel · Mooncatfish · Velvet Bream |
| 🟣 Epic | Storm Salmon · Ember Koi · Night Sturgeon |
| 🟡 Legendary | Sunken Crown · Lantern Koi |

Each species has its own colors, shape, size, weight range and price per
kilo. Landed fish get a full species card — name, rarity, weight, worth,
and its number in the day's catch — before joining the ledger.

## 📒 Day Ledger & 🛒 Dock Shop

The right-hand panel never leaves the screen. The **Day Ledger** lists your
recent catches with rarity dots, weights and prices, over a running day
total. Below it, the **Dock Shop** sells three lines of upgrades, five
levels each:

- **🎣 Rod** — longer, truer casts and faster reeling
- **🧵 Line** — forgives time spent in the red before snapping
- **🪱 Bait** — rarer fish come looking, and bite sooner

Spending the day's worth mid-dusk is the whole strategy: better bait at
18:40 can pay for itself in a single golden Lantern Koi at 19:10.

## 📸 Screenshots

- `screenshots/1-cast.jpg` — line in the water, a big shadow circling the bobber
- `screenshots/2-fight.jpg` — Storm Salmon on a bent line, tension in the green
- `screenshots/3-catch.jpg` — Ember Koi species card, catch #6 in the ledger
- `screenshots/4-shop.jpg` — the Dock Shop, bait upgrade selected

## 🔧 Tech notes

One self-contained `game/index.html`: a 1280×720 canvas that scales to the
window, inline CSS and JS, **zero network requests and zero external
assets**. The dusk, hills, water, dock, angler and all twelve fish are drawn
in code; sound (cast whoosh, splash, bite ding, reel clicks, catch chime)
is synthesized with WebAudio on first interaction. `main.ts` (Node 22,
stdlib only) copies `game/` + `screenshots/` to `MAKEFUN_OUTPUT_DIR` and
seals `dossier.json` via the vendored `buildDossier` helper under this
bounty's caps. Staged screenshot states are real renders of the game via
`?shot=cast|fight|catch|shop`.

Built for make.fun — join via https://make.fun/?ref=ye9vf8mj
