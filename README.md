# every-voice-matters-frontend

A single prerendered page built with Vue 3 and Vite, hosted on Cloudflare Pages. Needs Node 26 (`nvm use`).

```
npm install          # install dependencies
npm run dev          # develop with hot reload
npm run build        # prerender the production site into dist/
npm run preview      # serve the production build locally
npm test             # run unit tests
npm run lint         # lint
npm run type-check   # check types
```

## Deployment

Cloudflare Pages settings:

- Build command: `npm run build`
- Build output directory: `dist` (also set in `wrangler.toml`)
- Node version: read from `.nvmrc`

To try the built site with Cloudflare's redirects and 404 page, run `npx wrangler pages dev`.
