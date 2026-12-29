# Frostline House

[![make.fun competition](https://make.fun/badge/best-curling-game-20261228-2125.svg)](https://make.fun/bounty/best-curling-game-20261228-2125?utm_source=github&utm_medium=readme&utm_campaign=frostline-house-curling)
[![rank](https://make.fun/badge/best-curling-game-20261228-2125/boom0936521977-cmyk/frostline-house-curling/rank.svg)](https://make.fun/bounty/best-curling-game-20261228-2125?utm_source=github&utm_medium=readme&utm_campaign=frostline-house-curling)
[![reward](https://make.fun/badge/best-curling-game-20261228-2125/boom0936521977-cmyk/frostline-house-curling/reward.svg)](https://make.fun/bounty/best-curling-game-20261228-2125?utm_source=github&utm_medium=readme&utm_campaign=frostline-house-curling)

A complete, original curling match that plays offline in a desktop
browser from its own static files. Under aurora ribbons and lantern
light you skip the Ember rink against the Tide AI: four ends, six
stones a side each end, the hammer throwing last.

## The match

- **A real sheet from above** — hack, hog line, tee and back lines,
  the house with its rings and button, mown lanes and snowflake
  inlays frozen into the ice, both teams' granite stones with team
  bands and turning handles.
- **Call the shot** — draw, guard or takeout (keys 1/2/3), aim with
  the mouse or arrow keys along a dotted preview of the stone's line,
  set in-turn or out-turn curl with Q/E or the wheel, then hold to
  charge the weight and release to throw. Enter throws at the called
  weight for a steadier hand.
- **Sweep it home** — while your stone slides, hold Space or the
  mouse (or wiggle it) and your two sweepers work the ice ahead of
  the stone: friction eases, the line straightens, and a bright brush
  trail is left behind. Stamina limits how long you can sweep.
- **Honest curling physics and scoring** — friction, curl that grows
  as the stone slows, elastic stone-on-stone collisions with spin
  transfer, hog-line and through-the-house removals. Only the side
  sitting closest scores, one point per stone beating the other
  side's best; the hammer passes to the side that did not score and
  stays on a blank end. End, hammer, score, stones remaining and the
  end-by-end table stay on screen throughout.
- **A skip across the sheet** — the Tide AI reads the house and
  chooses draws, guards and takeouts, steadier in the late ends,
  and sweeps its own stones. All art and sound are drawn and
  synthesised in code; no assets, no network requests.

## Play

Open `game/index.html` in a desktop browser, or serve the folder:

```
node serve.ts   # then open http://localhost:8080
```

Mouse or ←/→ aim, Q/E curl, hold Space or mouse to charge and
release to throw, hold or wiggle to sweep. 1/2/3 call the shot,
Enter throws at called weight, P pauses, H helps, M mutes,
R restarts the match.
