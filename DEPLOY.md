# Deploying nw-siding-demo

**Changes merged into `master` go live automatically** on https://northwestsiding.com (and
https://nw-siding-demo.pages.dev). This is the live site, not a preview.

## How it works
The Pages project `nw-siding-demo` is a Direct upload project, which cannot be connected to Git.
Instead, Cloudflare's Git connection builds a tiny Worker, `nw-siding-deployer` (see `ci/`), and its
deploy command uploads the site to the Pages project. It uses Cloudflare's free build minutes.

| Setting (Worker > Settings > Builds) | Value |
|---|---|
| Root directory | `/ci` |
| Build command | `cd .. && npm ci && npm run build` |
| Deploy command | `npx wrangler deploy && cd .. && CLOUDFLARE_API_TOKEN=$PAGES_TOKEN npx --yes wrangler@3 pages deploy dist --project-name nw-siding-demo --branch main` |
| Build secret | `PAGES_TOKEN`: a Cloudflare token with Account > Cloudflare Pages > Edit |

`--branch main` is the Pages production branch, not a git branch.

## By hand
Run `npm run build` first: it also prerenders the pages (`npm run deploy` skips that). Then
`npx --yes wrangler@3 pages deploy dist --project-name nw-siding-demo --branch main`.
Never commit tokens.

## Notes
- The contact form posts to `functions/api/lead.js`; see `BACKEND.md`.
- `dist/` in git is an old build and is rebuilt on every deploy.