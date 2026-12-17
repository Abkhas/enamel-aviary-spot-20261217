# The Enamel Aviary — turn the sun ring, expose 14 lies, accuse the enameller

[![make.fun](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/c/best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/Abkhas/enamel-aviary-spot-20261217/rank.svg)](https://make.fun/c/best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/Abkhas/enamel-aviary-spot-20261217/reward.svg)](https://make.fun/c/best-spot-the-difference-game-20261216-0400)

**Turn the sun ring to expose 14 lies — or Master Glazier Voss
locks the aviary at dusk.** Two cloisonne enamel panels of the
same aviary garden hang side by side; the right one was forged
at dawn. Drag the brass sun ring and every honest thing swings
in both twins: lanterns sway, birds tilt on their perches, the
fountain jet bends, sun rays rotate, shadows slide. A forged
lie was fired at dawn and stays frozen — scrubbing the ring
exposes it. Click a lie in either twin; found lies ring in red,
numbered large, on both, and the giant centre medallion always
says how many are LEFT.

Then the second deduction: **accuse one of three named
enamellers.** Mara Vane swaps enamel colours, Tobin Ash adds or
drops a piece, Priya Sol reletters and mirrors. Every exposed
lie signs its family in the clue log on the cover, and the
tally under each portrait points at one hand. Accusing is
priced: **wrong −45 seconds and −2 lanterns, right +60
seconds** and the aviary stays open past dusk.

The atlas behind the scene: **42 gardens × 28 ring stops × 12
dawns = 14,112 plates**, 14 lies a plate, **197,568
differences** across **81 kinds** of lie (32 enamel objects ×
their allowed stamps, counted from the anchor table).
`node tools/verify.mjs` audits every plate: all signatures
unique, every kind used, and the culprit's clue family is the
plurality on every sampled plate, so the accusation is a real
deduction, not a guess. The codex screen re-runs the audit live.

Wrong clicks cost 8 seconds and the streak; Hint costs 20
seconds and names one lying object, Blink costs 30 and flickers
every lie gold once. One material everywhere — enamel cells,
brass leading, cream lettering — across twins, portraits, clue
chips and buttons, so the frame reads as a single fired panel.

Play: open `game/index.html` in a desktop browser. Drag the
sun ring (or arrow keys), click lies, keys 1/2/3 for
hint/blink/pause, C for the codex of enamellers, N for the
next plate, R to replay. No network, no build step.

Source layout: `game/src/catalogue.js` (gardens, suspects,
anchors, stamps, plate generator and audit), `game/src/enamel.js`
(the one material: palette, leading, medallions),
`game/src/scene.js` (the twin aviary painting),
`game/src/ring.js` (turn-the-sun-ring: honest swing vs frozen
lies), `game/src/accusation.js` (accuse the enameller, priced),
`game/src/clue-log.js` (the cover clue log naming each lie's
kind), `game/src/codex.js` (codex, atlas audit, results),
`game/src/main.js` (hunt, ring, tools, timer), `game/src/style.css`,
`tools/verify.mjs`, `main.ts` (dossier). MIT licensed.
