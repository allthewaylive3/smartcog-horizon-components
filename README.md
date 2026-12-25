# smartcog-horizon-components

The cards Horizon shows above its light: products, carts, rooms, appointments, forms and more. Each is one file on
`cards.smartcogai.com`, loaded when an assistant first needs it.

```sh
pnpm install
pnpm exec playwright install chromium   # once: the tests run in a real browser
pnpm check && pnpm test
pnpm dev                                # the gallery: every card, in four colors, English and Hebrew
```

## How a card works

- **Its file** exports `contract` and a function that draws it in a shadow root it is given: props in, taps out
  (`cardContract.ts` in `packages/shared` of `smartcog-chat-back`). It never calls a backend.
- **What it is given** is in `cardProps.ts` there. The functions that answer for it are held to the same page.
- **A tap** calls `onAction` with one of the platform's own actions. A test checks each one against the
  dashboard's migrations, so a card can't send something the server doesn't know.
- **One Svelte** for every card and for Horizon: `runtime/svelte-5.57.2.js`. The version is pinned here, in
  `smartcog-horizon` and in `cardContract.ts`, and the build and a test in each repo fail when they differ. To raise it,
  change all three, and give every card a new version.
- **Colors** come in as `--action`, `--action-ink` and `--accent-text`. Everything else is the October design
  system, in `src/kit/card.css`.

## Change a card

1. Change it in `src/cards/<name>/`, and look at it in the gallery.
2. Raise its version in `src/manifest.ts`. The old file stays on the site for as long as `dist/` has it, so keep an old
   version's file in `public/` while a client still uses it.
3. `pnpm run deploy`, then commit `published.json`. The build refuses to change a file that went out.
4. In the dashboard, a client's Cards tab holds the new address.

A company's own card may use this Svelte, one of its own, or none, as long as it keeps the contract.
