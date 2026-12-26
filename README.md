# Sous CLI Engine

A TypeScript learning project for a future state-dependent cooking assistant. The long-term idea is to use camera observations to provide proactive cooking guidance. This public snapshot is a **starter**, not a working recipe or vision engine: `src/index.ts` prints a placeholder message.

## Quick start

Install Node.js 18 or newer and npm, then run from a local checkout:

```sh
git clone https://github.com/fruscai/sous_cli_engine-public.git
cd sous_cli_engine-public
npm ci --ignore-scripts
npm run dev
npm run check
```

The current entry point prints `Sous engine — not built yet.` The `check` command runs the TypeScript compiler without emitting files. The `test` script is a placeholder and intentionally exits unsuccessfully; there is no automated test suite in this snapshot. Verified in an isolated checkout with Node.js 26.5.0 and npm 11.17.0: lockfile install with lifecycle scripts disabled, `npm run check`, and `npm run dev` all succeeded. The program printed the expected placeholder. This verifies setup only, not cooking functionality.

## Layout

- `src/index.ts`: current engine entry point.
- `learning_modules/`: small TypeScript exercises; not product functionality.
- `package.json` and `package-lock.json`: scripts and locked dependencies.
- `tsconfig.json`: TypeScript configuration.

To run a single exercise after installation: `npx tsx learning_modules/hello.ts`.

## Limitations

There is no camera integration, recipe state machine, speech interface, or published executable in this snapshot. Private development logs and decisions are not included.

## Contributing

Keep changes to the starter small enough to demonstrate from `src/index.ts`. Include the expected terminal output and run the type check. Add a repeatable example before describing a new cooking feature as available.

From the repository root, run the following check in a POSIX shell.

```sh
npm ci --ignore-scripts --no-audit --no-fund && npm run check
```
