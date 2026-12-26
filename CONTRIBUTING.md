# Contributing to Sous CLI Engine

Keep changes to the starter small enough to demonstrate from `src/index.ts`. Include the expected terminal output and run the type check. Add a repeatable example before describing a new cooking feature as available.

From the repository root, run the following check in a POSIX shell.

```sh
npm ci --ignore-scripts --no-audit --no-fund && npm run check
```

## What to include in a change

For the first working feature, supply one concrete input, the expected output and an executable assertion. Keep type checking separate from behavior tests.

Include the revision you tested and the first failing step. See [setup and troubleshooting](README.md) and [security guidance](SECURITY.md).
