# Quiesco landing page

The site at [quiesco.rest](https://quiesco.rest), built with [Astro](https://astro.build) as a static page.

```sh
npm install
npm run dev      # http://localhost:4321
npm run check    # type-check
npm run build    # static site in dist/
```

## Layout

| Path | Contents |
|---|---|
| `src/pages/index.astro` | The page, assembled from the sections in `src/components/` |
| `src/pages/privacy.astro` | The privacy page (quiesco.rest/privacy) |
| `src/pages/guides/` | Guides for readers who arrive from search |
| `src/layouts/Guide.astro` | The shell and text styles of a guide |
| `src/layouts/Base.astro` | The shared page shell |
| `src/components/UnitDemo.astro` | The unit's bento screen with the example rooms |
| `src/lib/bento.ts` | Bento layout and comfort bands, ported from `firmware/src/ui` |
| `src/lib/units.ts` | °F for visitors whose time zone is in the US (or another °F country) |
| `src/lib/night.ts` | The generated sample night on the app preview |
| `src/lib/inview.ts` | Holds each section's animations until it scrolls into view |
| `src/components/Photos.astro` | Photos of the unit, resized at build time from `src/assets/` |
| `src/site.ts` | External links (GitHub, Google Play, the build guide, the campaign) and the title, description and preview image |
| `public/social-card.jpg` | The preview image for shared links, 1200 × 630 |
| `src/styles/global.css` | Tide & Sand palette and shared styles |

Fonts are self-hosted through Fontsource, and the page loads nothing from third parties.

## Deploying

The site lives in the Quiesco monorepo, and its workflows are at the repository root. Pushing to `master` with changes under `landing/` runs [`landing-deploy.yml`](../.github/workflows/landing-deploy.yml), which builds the site and publishes it to GitHub Pages. Pull requests that touch `landing/` run [`landing-check.yml`](../.github/workflows/landing-check.yml) (type-check and build). Changes elsewhere in the repository don't trigger either one.

One-time setup on GitHub:

1. **Settings → Pages → Build and deployment → Source:** GitHub Actions.
2. **Custom domain:** `public/CNAME` sets `quiesco.rest`. Its DNS is on Cloudflare: proxied A records point at GitHub Pages (`185.199.108.153`, `185.199.109.153`), and a redirect rule sends `www.quiesco.rest` to `quiesco.rest`.
