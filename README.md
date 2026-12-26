# Sous CLI Engine

[Contributing](CONTRIBUTING.md) · [Security and privacy](SECURITY.md) · [Source history](https://github.com/fruscai/sous_cli_engine-public/commits/main/)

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

## Checking the starter without a camera

[src/index.ts](src/index.ts) is the executable entry point. [package.json](package.json) maps `dev` to the TypeScript runner and `check` to the compiler. [tsconfig.json](tsconfig.json) defines compiler settings. The [learning modules](learning_modules) are reference material.

After the locked install in Quick start, run `npm run check` and then `npm run dev`. The compiler should exit successfully without producing a build directory. The development command prints `Sous engine — not built yet.` and exits.

**Troubleshooting.** If the runner is missing, confirm the shell is in the directory containing the lockfile and that development dependencies were installed. Use `npm ci --include=dev --ignore-scripts` there. The placeholder test command intentionally fails.

## Source status

**December 26, 2026.** The locked install, type check and development command passed. The entry point still prints a placeholder. There is no behavioral test suite.

No GitHub release was published as of this check. Use the source history above to identify the revision you tested.
