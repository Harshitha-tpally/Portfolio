# Portfolio website

A React + TypeScript portfolio built with TanStack Start, Vite, and Tailwind CSS.

## Requirements

- Node.js 22 or newer
- npm 10 or newer

## Run locally

```bash
npm ci
npm run dev
```

Open the local URL printed by Vite (usually http://localhost:3000).

## Production build

```bash
npm ci
npm run build
npm run preview
```

## Deploying to GitHub Pages (GitHub Actions)

The workflow in `.github/workflows/ci.yml` lints, tests and builds the site on every push and pull request, and **deploys to GitHub Pages on pushes to `main`**.

One-time setup in your GitHub repository:

1. Go to **Settings → Pages**.
2. Under **Build and deployment → Source**, choose **GitHub Actions**.
3. Push to `main`. The site appears at `https://<your-username>.github.io/<repo-name>/`.

How it works: GitHub Pages only serves static files, so the workflow sets `GITHUB_PAGES=true` and `BASE_PATH=/<repo-name>/`. `vite.config.ts` then builds a static single-page app into `dist/client` instead of the server (Nitro/Cloudflare) bundle. Normal builds (Lovable, local `npm run build`) are unchanged.

If you use a custom domain or a `<user>.github.io` repository, set `BASE_PATH` to `/` in the workflow.

To test the Pages build locally:

```bash
GITHUB_PAGES=true BASE_PATH=/Portfolio/ npm run build
```

This project does not use Git submodules. Do not add `submodules: recursive` to checkout.

## Scripts

- `npm run dev` — start the development server
- `npm run build` — create a production build
- `npm run preview` — preview the production build
- `npm run lint` — run ESLint
- `npm test` — run the test suite
