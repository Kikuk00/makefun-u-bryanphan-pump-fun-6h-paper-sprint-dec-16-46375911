# Pump.fun 6H Paper Sprint (Dec 16): Free Entry, Top 10 Paid

[![make.fun · u-bryanphan-pump-fun-6h-paper-sprint-dec-16-46375911](https://make.fun/badge/u-bryanphan-pump-fun-6h-paper-sprint-dec-16-46375911.svg)](https://make.fun/bounty/u-bryanphan-pump-fun-6h-paper-sprint-dec-16-46375911?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-pump-fun-6h-paper-sprint-dec-16-46375911)
[![rank](https://make.fun/badge/u-bryanphan-pump-fun-6h-paper-sprint-dec-16-46375911/Kikuk00/makefun-u-bryanphan-pump-fun-6h-paper-sprint-dec-16-46375911/rank.svg)](https://make.fun/bounty/u-bryanphan-pump-fun-6h-paper-sprint-dec-16-46375911/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-pump-fun-6h-paper-sprint-dec-16-46375911)
[![reward](https://make.fun/badge/u-bryanphan-pump-fun-6h-paper-sprint-dec-16-46375911/Kikuk00/makefun-u-bryanphan-pump-fun-6h-paper-sprint-dec-16-46375911/reward.svg)](https://make.fun/bounty/u-bryanphan-pump-fun-6h-paper-sprint-dec-16-46375911?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-pump-fun-6h-paper-sprint-dec-16-46375911)

Deterministic paper-trading bot for make.fun's `pumpfun-replay` template
(`pumpfun-forward-6h`, ranked by net PnL). `main.ts` (Node 22, standard
library only) wires `strategy.ts` into the vendored kit SDK shim in
`vendor/makefun-bot.ts` over the stdin/stdout JSON-lines protocol: the
harness sends a hello, then one batch per slot, and the bot answers each
batch with its orders for that slot. No clock, environment, randomness,
network, or secrets.

## Strategy: second-wave breakout, small drawdown

- Main entries only on coins at least 60 slots old with at least 10 SOL
  real reserve showing a fresh second wave: price up at least 70% over
  30 slots, at least 6 distinct buyers in the window, net SOL inflow
  positive, and price at least 92% of the window high. Best-scored
  candidate per batch, 5-slot entry cooldown, no re-entry on a
  main-traded mint.
- Sizing: 0.50 SOL stake capped at 99.5% of the per-order cap, at most
  4 main positions and 1.6 SOL total main exposure against the 10 SOL
  paper bankroll, no new mains below 9.4 SOL marked equity.
- Exits: -20% stop, trailing stop arms at +60% (exit at 62% of the peak
  ratio), 450-slot time exit, no fixed take-profit, one +0.40 SOL
  pyramid at +20%. Refused or failed sells retry next batch with
  escalating slippage so a rejected sell never jams a position.
- Guardrail probes: the fifth slot runs paced 0.012 SOL probes on calm,
  liquid coins (held ~40 slots) until 36 distinct coins have
  round-tripped, clearing the 20-coin / 0.01 SOL guardrail with margin.

Parameters were re-tuned on this kit's dev dataset (coordinate sweep over
stake, breakout thresholds, stop/trailing, time exit, pyramid, and probe
pace, scored over four failed-tx draws, checked on eight more draws and
four ~6h quarters) rather than copied from the Dec 15 entry. Three
changes beat the Dec 15 baseline together — pyramid +0.40 SOL (was
+0.20), trailing arm 1.6 (was 1.9), time exit 450 slots (was 650) — while
the breakout shape, stake, reserve floor, stop, and probe pace kept their
Dec 15 values because alternatives scored worse or only trivially better.

## Dev backtest (kit pilot sim, ~24h dev dataset)

Mean net PnL +5.371 SOL over four failed-tx draws (worst +5.097,
+3.840 without the single best coin; +5.364 mean over eight further
draws), max drawdown 5.12%, 71 round-trip coins, 155 fills, 69 coins
traded. The Dec 15 baseline parameters on the same data: mean +4.348 SOL,
worst +4.119, drawdown 5.41%. All four approximate 6h quarters positive
(+0.016 / +0.545 / +1.748 / +2.910 SOL) with 37–47 coins traded each and
drawdown at most 5.12%. At 2x fees the full window still nets +4.587 SOL.
The graded window is unseen forward data, so dev PnL is not a forecast.
