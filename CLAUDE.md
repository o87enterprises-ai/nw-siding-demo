# nw-siding-demo — standing instructions

## Official o87 footer (applies every session)
Every page of this site ends with the official o87 footer (last element, never
reworded or restyled; theme colours only). Exact wording, links, phone, and checklist:
`o87-footer/DESIGN-NOTE.md` in https://github.com/o87enterprises-ai/o87-portfolio
(snippet: `o87-footer/o87-footer.html`). Where it lives in this repo: `src/components/O87Footer.jsx` (+ `.css`), rendered once in `AppRoutes` in `src/App.jsx` so every route — including `/pay` and `/pos` — gets it, and the prerenderer bakes it into the static HTML. Themed to the navy/gold tokens (colours only). It replaced the old unofficial "Property of o87Enterprises" credit and corner logo in `Footer.jsx`. Do not edit `dist/` (rebuilt on every deploy). Note: `janet-piano/` is a separate app in this repo and does not carry the footer yet — ask the owner before changing it.
