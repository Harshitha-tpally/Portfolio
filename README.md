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

## GitHub Actions

The workflow in `.github/workflows/ci.yml` checks out this repository without initializing submodules, installs the locked npm dependencies, and builds the site.

This project does not require Git submodules. If your GitHub repository previously tracked a folder named `Portfolio` as a submodule, remove that stale gitlink from the repository index when applying this repaired project:

```bash
git rm --cached Portfolio
```

If Git says the path does not exist, that is okay. Then stage and commit the repaired files:

```bash
git add -A
git commit -m "Fix repository checkout and CI build"
git push
```

Do not add `submodules: recursive` to checkout unless you intentionally add and configure real submodules in `.gitmodules`.

## Scripts

- `npm run dev` — start the development server
- `npm run build` — create a production build
- `npm run preview` — preview the production build
- `npm run lint` — run ESLint
- `npm test` — run the test suite

\n## Uploading to a different GitHub account\n\n1. Extract this ZIP on your computer. Open the extracted `Portfolio-main` folder (the folder containing `package.json`).\n2. Sign in to the GitHub account that should own the portfolio. Create a new repository (for example, `portfolio`) and choose `main` as the default branch. Do not initialize it with a README, license, or `.gitignore`.\n3. Upload the **contents** of the extracted folder to the repository root (not the ZIP file and not the enclosing folder). Include hidden files and folders such as `.github`.\n4. Commit the upload to `main`. The `Portfolio CI` workflow will run automatically and check the production build.\n\n## Publishing\n\nThis project uses TanStack Start with a Nitro server build. The included GitHub Actions workflow validates the build; it does not publish the server runtime to GitHub Pages. GitHub Pages only hosts static files and cannot run the generated server. To publish this exact build, connect the repository to a compatible host such as Cloudflare Workers or another TanStack Start/Nitro-compatible deployment platform, and add that host's deployment credentials as GitHub Actions secrets. Do not enable a GitHub Pages deployment using the server build output as if it were a static `dist` site.\n