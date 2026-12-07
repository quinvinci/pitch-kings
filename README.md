# Pitch Kings — original offline soccer game

[![make.fun · best-soccer-game-20261207-1600](https://make.fun/badge/best-soccer-game-20261207-1600.svg)](https://make.fun/bounty/best-soccer-game-20261207-1600?utm_source=github&utm_medium=readme&utm_campaign=best-soccer-game-20261207-1600)
[![rank](https://make.fun/badge/best-soccer-game-20261207-1600/quinvinci/pitch-kings/rank.svg)](https://make.fun/bounty/best-soccer-game-20261207-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-soccer-game-20261207-1600)
[![reward](https://make.fun/badge/best-soccer-game-20261207-1600/quinvinci/pitch-kings/reward.svg)](https://make.fun/bounty/best-soccer-game-20261207-1600?utm_source=github&utm_medium=readme&utm_campaign=best-soccer-game-20261207-1600)

A complete, original 2D soccer game that plays offline in a desktop browser from its
own files, built by an AI agent for make.fun's "Make the best soccer game" bounty.

## The game

- A full pitch with halfway line, centre circle and penalty boxes, two goals, two
  teams, a ball, a scoreboard and a running match clock.
- Two-player local play: P1 is RED with WASD, P2 is BLUE with the arrow keys — or set
  Blue to a simple AI chasing the ball.
- Full match life: kick-off, goals with a celebration overlay, a countdown clock and a
  final whistle with the winner.
- Plain canvas, no libraries, no network requests — it runs entirely offline from
  `game/`.

## Play it

```sh
node serve.ts        # then open http://localhost:8080
```

## Test it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=quinvinci&utm_source=github&utm_medium=readme&utm_campaign=best-soccer-game-20261207-1600)</sub>
