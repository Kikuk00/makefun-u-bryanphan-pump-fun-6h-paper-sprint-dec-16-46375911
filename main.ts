// Entry point for the Dec 16 pump.fun six-hour paper sprint.
//
// The grader launches this file directly with Node. All trading decisions
// live in strategy.ts; the vendored SDK shim in vendor/makefun-bot.ts owns
// the stdin/stdout JSON-lines conversation with the harness (a hello, then
// one batch per slot, answered with that slot's orders). This file only
// connects the two.

import { runBot } from './vendor/makefun-bot.ts';
import { createStrategy } from './strategy.ts';

await runBot(createStrategy());
