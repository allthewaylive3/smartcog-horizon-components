# smartcog-horizon-components: build instructions for Claude

- The plan is `claude/SmartCog_horizon_plan.md` in the SmartCog Agent Platform project. Follow it; say so
  when the code has to differ.
- Code rules follow `CODE_STRUCTURE_RULES.md` in `smartcog-chat-back`: named imports, zod at every edge, no
  abbreviations, and a plain-English comment above every function and step.
- Work through pull requests: a branch per change (`claude/<topic>`), the gates green, then a pull request.
  Eli reviews and merges. Never push to `main`.
- Gates: `pnpm check` (0 errors) and `pnpm test`.
- `@smartcog/shared` comes from `smartcog-chat-back` by exact commit. Never copy a contract here.
- Never put secrets in files. Never create or change anything on Eli's Cloudflare account.
- New packages need Eli's OK. Pin exact versions; pnpm refuses any published less than a day ago.
- Tests never reach a real model, a real site or a microphone.
- A card takes props in and reports actions out. It never calls a backend, and never sends or hears a window event.
- Svelte is one shared file. Its version is the same exact number here and in `smartcog-horizon`; a test fails when
  they differ.
- A published file never changes: a change to a card is a new version.
- The look is the October SmartCog AI Design System. A client's color comes in as CSS variables, never in a card.
- The legacy card library (`component-library`) is live. Never change it from here.
