# sous_cli_engine

A state dependent, reactive recipe engine, to be built out into a multimodal
vision processing AI.

The long term goal is an assistant that watches the cooking process through a
phone camera and gives proactive guidance while you cook, rather than waiting to
be asked. The AI observes and reports what it sees, and my own code validates
that report and decides what to do about it.

This repository is a learning project first and a product second. I started
programming on 2026-07-13, and LOG.md records what was done and learned each day
from that point. COMMANDS.md is the command reference and DECISIONS.md holds the
choices made and the reasoning behind them.

The exercises in learning_modules are TypeScript practice and are kept
deliberately rather than deleted. The real engine code goes in src.

```bash
npm run dev      # run the engine
npm run check    # typecheck only, which is the real safety check
npx tsx <file>   # run any single .ts file
```
