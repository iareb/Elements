# Setup

Elements is a static web app: Node and pnpm are all it needs, on Windows, Linux or macOS.

## Tools

| Tool | Version | Check |
| --- | --- | --- |
| [Node.js](https://nodejs.org) | 22 or later (CI uses the current LTS) | `node --version` |
| [pnpm](https://pnpm.io) | the one in `packageManager` of `package.json` | `pnpm --version` |
| Git | any recent | `git --version` |

On Windows, Node from the official installer or `winget install OpenJS.NodeJS.LTS`, then `corepack enable pnpm` (or `npm install -g pnpm`). Use a terminal that does not run as administrator: files created from an administrator terminal belong to "Administrators", and git then refuses the folder ("dubious ownership").

## First run

```sh
pnpm install
pnpm dev
```

The app opens at http://localhost:5173/Elements/ (the `/Elements/` part matches the address on GitHub Pages). Changes to the code show up at once.

To see it on a phone on the same Wi-Fi network: `pnpm dev --host`, then open the "Network" address Vite prints.

## Before handing over a change

```sh
pnpm format
pnpm check
pnpm test
pnpm build
```

`pnpm check` runs the TypeScript compiler, ESLint and Prettier; `pnpm test` runs Vitest once. CI runs the same commands, then publishes `dist/` to GitHub Pages.

## GitHub Pages

The site is published by the `deploy` job of `.github/workflows/ci.yml` at https://iareb.github.io/Elements/. The address follows the repository name and is case-sensitive: `/elements/` gives a 404. It needs, once, Pages set to "GitHub Actions" in the repository settings (Settings → Pages → Source), or:

```sh
gh api -X POST repos/iareb/Elements/pages -f build_type=workflow
```
