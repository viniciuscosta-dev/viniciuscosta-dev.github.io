# viniciuscosta-dev.github.io

Personal portfolio of **Vinicius Costa**, data scientist and PhD candidate in Computer Science at PUC-Rio.

Live site: **https://viniciuscosta-dev.github.io**

Built with [Astro](https://astro.build) as a static site and deployed to GitHub Pages by GitHub Actions (`.github/workflows/deploy.yml`) on every push to `main`.

## Run locally

Requires Node.js 22.12+ and [pnpm](https://pnpm.io).

```bash
pnpm install
pnpm dev       # http://localhost:4321
pnpm build     # static output in dist/
pnpm preview   # serve dist/ locally
```

## Where to edit

- `src/data/resume.tsx`: all content (bio, experience, education, skills, projects, publications & awards, contact links, section toggles).
- `src/data/config.ts`: site URL, SEO and theme colors.
- `public/`: avatar (`me.jpg`), Open Graph image (`og_image.png`), favicon and, later, the resume PDF.

## Credits

Based on the [Starfolio](https://github.com/webrating/starfolio) theme by websiterating, released under the MIT License (see [`LICENSE`](LICENSE)). The footer of the site also credits Starfolio.
