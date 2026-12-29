# Ferry landing

Marketing site for Ferry. Next.js App Router, Tailwind CSS, and TypeScript.
It does not build or start the Electron desktop app.

`pnpm build` writes a static export to `apps/landing/out`. Any static file host
can serve that directory. The page is a single route with in-page anchors, so
hosts only need to serve `index.html` at `/` and the generated assets.

## Local commands

From the repository root, install only this app and the workspace tooling:

```sh
pnpm install --filter ferry --filter @ferry/landing...
pnpm --filter @ferry/landing dev
pnpm --filter @ferry/landing build
pnpm --filter @ferry/landing start
```

From this directory, after dependencies are linked:

```sh
pnpm build
pnpm start
```

`pnpm build` runs `next build` and does not run `electron-vite` or package the
desktop app. `pnpm start` serves the static export on port 3000.

Set `NEXT_PUBLIC_SITE_URL` to the production origin, including `https://`, so
canonical, Open Graph, sitemap, and robots URLs stay absolute. If it is unset,
the build uses `http://localhost:3000`.

Brand marks and product screenshots are copied into `public/`.

## Page

1. Nav with the Ferry mark, section links, and Download.
2. Hero with a React Bits Gradient Waves background, ferry headline, dual CTAs, and the desktop home screenshot.
3. The crossing: provider marks flip through the catalog into Ferry, then out to one OpenAI-compatible Gateway.
4. Feature cards.
5. Three steps: add keys, pick a route, code.
6. Routing screenshot.
7. FAQ accordion.
8. Final download CTA and footer.

Reduced motion skips the WebGL sea and the provider-card flips. Narrow viewports use a lower wave detail setting.
