# CLAUDE.md

Personal portfolio of Vinicius Costa (data scientist, PhD candidate at PUC-Rio), published at https://viniciuscosta-dev.github.io. Site text is in English; talk to the owner in Portuguese.

## Stack

- Astro 6 (static output, no adapter) + React islands + Tailwind 4, based on the Starfolio theme (MIT, credited in the footer and README).
- pnpm 12, Node >= 22.12. Build scripts allowed only for esbuild and sharp (`pnpm-workspace.yaml`).
- Deployed to GitHub Pages by `.github/workflows/deploy.yml` (withastro/action + actions/deploy-pages) on push to `main`. No `base` in `astro.config.mjs`: this is a user site.

## Commands

- `pnpm dev`: dev server at http://localhost:4321
- `pnpm build`: static site in `dist/` (an "empty blog collection" warning is expected while there are no posts)
- `pnpm astro check`: type check
- `pnpm preview`: serve `dist/`

## Where things live

- `src/data/resume.tsx`: all content and section toggles (`sections.*.enabled`, `order`). The "hackathons" section of the theme became `publications` (Publications & Awards). Teaching reuses the work accordion.
- `src/data/config.ts`: site URL, SEO, theme colors (neutral palette for now).
- `public/`: `me.jpg` (placeholder avatar), `og_image.png`, `favicon.svg`, `.nojekyll`.
- Dark mode is the default (`NavbarIsland.tsx` + inline script in `src/layouts/Layout.astro`); the toggle stays.
- Blog is hidden (no navbar link, no posts) but `/blog` still builds; add `.mdx` files to `src/content/blog/` to bring it back.

## Rules

- Never `git push` or change GitHub settings without asking first.
- Do not invent data: content comes from the owner. Mark gaps with `TODO:`.
- Never publish phone number, home address or the GitHub noreply email.

## Pending

- [ ] Accent colors (shadcn/tweakcn theme pasted into `config.ts`)
- [ ] Replace placeholder photo (`public/me.jpg`)
- [ ] Add resume PDF (`public/Vinicius-Costa-Resume.pdf`) and set `navbar: true` on `contact.social.Resume`
- [ ] Cover images for the 4 projects (1200 x 675 px)
- [ ] Metrics for Stock Sentiment Analysis and Sports Betting Odds Analysis
- [ ] Security checklist of the 4 project repositories before promoting the site
- [ ] (Optional) Per-project pages, custom domain, blog
