// Pump.fun 6H Paper Sprint (Dec 16) entry: second-wave breakout bot.
// The grader runs `node /bot/main.ts`; the strategy lives in strategy.ts and
// the SDK shim is the kit's sdk/ts/makefun-bot.ts, vendored byte for byte.
// Protocol: the harness sends a hello, then one batch per slot; the bot
// answers each batch with its orders for that slot.

import { runBot } from './vendor/makefun-bot.ts';
import { createStrategy } from './strategy.ts';

await runBot(createStrategy());
