// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// Never set ssr.external or resolve.external: the Worker has no runtime module resolution, so
// the build fails. Never add compression (compressPublicAssets, vite-plugin-compression):
// hosting already compresses at the edge.
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

// GitHub Pages can only serve static files, so the GitHub Actions workflow sets
// GITHUB_PAGES=true to build a static SPA (no server / Nitro output) under the repo's sub-path.
// Every other build (Lovable, Cloudflare, local) keeps the normal SSR + Nitro behaviour.
const isGitHubPages = process.env["GITHUB_PAGES"] === "true";
const base = process.env["BASE_PATH"] ?? "/";

export default defineConfig(
  isGitHubPages
    ? {
        nitro: false,
        vite: { base },
        tanstackStart: {
          // Prerenders the app shell to index.html; the router takes over in the browser.
          spa: { enabled: true, prerender: { outputPath: "/index.html" } },
        },
      }
    : {
        tanstackStart: {
          // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
          // nitro/vite builds from this
          server: { entry: "server" },
        },
      },
);
