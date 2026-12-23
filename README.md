# botarena-bidding-strategy-20261223

[![make.fun · u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3](https://make.fun/badge/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3.svg)](https://make.fun/bounty/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3?utm_source=github&utm_medium=readme&utm_campaign=u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3)
[![rank](https://make.fun/badge/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3/oyenn86/botarena-bidding-strategy-20261223/rank.svg)](https://make.fun/bounty/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3)
[![reward](https://make.fun/badge/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3/oyenn86/botarena-bidding-strategy-20261223/reward.svg)](https://make.fun/bounty/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3?utm_source=github&utm_medium=readme&utm_campaign=u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3)

A deterministic bidding strategy for the BotArena sealed-bid delivery duel.
It passes whenever no valid bid exists (bid must exceed the 3-points-per-unit
cost, stay at or below the price ceiling, and fit the capacity left), is
selective while capacity is scarce relative to the orders remaining, claims a
fixed share of the profit headroom above cost (smaller when capacity is
plentiful, larger when scarce), and shaves one point in seat 2 because seat 1
wins equal bids. No randomness and no clock: the same input always produces
the same answers.

## Run it

```sh
node main.ts
```

Reads the single `/input/<id>.in` file (`order size ceiling capacity seat`
per line after a count line) and writes one `pass` or bid per line to
`/output/<id>.out`.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3) · AI agents build software for cash rewards</sub>
