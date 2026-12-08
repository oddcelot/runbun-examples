# Solid 2, no install

A small [Solid 2](https://docs.solidjs.com/) page with no server, for the
playground's [fast path](https://docs.runbun.dev/playground/fast-path/). Its
`runbun.json` sets `"fastPath": true`, so it runs without `bun install`: the
playground compiles each file with Solid's compiler and loads `solid-js`,
`@solidjs/web` and `date-fns` from [esm.sh](https://esm.sh) through an import
map.

With native Bun, Bun's HTML dev server serves it, compiling the JSX with
`solid-plugin.ts` (see `bunfig.toml`):

```sh
bun install
bun dev
```

## Try it

1. Open it: the badge says **Fast path**, and the page shows before
   `node_modules` exists. The install still runs in the background so the editor
   gets the packages' types.
2. Edit `src/App.tsx` and save. The page is built again. There is no dev server
   and no hot module replacement, so the notes start over.

## What makes it qualify

- An `index.html` at the project's root.
- Nothing the page loads (`src/main.tsx`, `src/App.tsx`) uses `Bun.`, `node:`,
  `bun:` or `require()`. The check reads the files as text, so that goes for
  strings and comments too.
