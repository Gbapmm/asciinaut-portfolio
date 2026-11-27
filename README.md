# ASCII Portfolio — Astro template

A one-page developer portfolio with a terminal / ASCII look: monospace pixel type,
white-on-black, an animated ASCII planet, and a drifting starfield. Static, fast, no UI
framework and no animation libraries. All your content lives in one file.

<!-- Add a screenshot: ![Screenshot](./screenshot.png) -->

## Quick start

1. Click **Use this template** on GitHub (or clone the repo).
2. Install and run:

   ```sh
   npm install
   npm run dev        # http://localhost:4321
   ```

3. Edit `src/data/site.ts` with your name, links, technologies and projects.
4. Deploy (see [Deploy](#deploy)).

Requires Node.js 22.23.4 or newer (Astro's minimum).

## Configuration

Everything personal is in **`src/data/site.ts`**:

| Export         | What it controls                                                        |
| :------------- | :---------------------------------------------------------------------- |
| `SITE`         | Name, page title, hero text, description, email and social links, site URL |
| `LABELS`       | Section headings and button text (handy for translating the page)      |
| `TECHNOLOGIES` | The pills in the Tech Stack section                                     |
| `PROJECTS`     | The project cards                                                       |

- **Hiding a link**: set `email`, `github` or `linkedin` to `""` and it disappears from
  the nav and contact section.
- **Site URL**: set `SITE.url` to where the site will live. It is used for the canonical
  link and the Open Graph / Twitter tags that make link previews work.
- **Project links**: each project's "Visit" link defaults to
  `https://<slug>.<SITE.domain>` (one subdomain per project). Set `url` on a project to
  point anywhere else. "Visit" is only clickable when `status` is `"live"`; `repo` adds a
  "Code" link.
- **Favicon**: replace `public/favicon.svg`.
- **Cursors**: the pixel-art cursors are in `src/assets/cursors/`.

## Deploy

`npm run build` outputs a static site to `dist/`, which any static host can serve.

- **Netlify / Vercel / Cloudflare Pages**: import the repo. Build command `npm run build`,
  output directory `dist`.
- **GitHub Pages**: follow [Astro's GitHub Pages guide](https://docs.astro.build/en/guides/deploy/github/).
  For a project site (`https://<user>.github.io/<repo>`), set `SITE.url` to
  `https://<user>.github.io` and uncomment `base: '/<repo>'` in `astro.config.mjs`.

## Stack

- **[Astro](https://astro.build)**: static site, `.astro` components, no UI framework.
- **TypeScript**: client-side scripts and the content data file.
- **Plain CSS**: one global stylesheet plus scoped `<style>` blocks in components.
- **[VT323](https://fonts.google.com/specimen/VT323)** (Google Fonts) for the terminal font.

There are no animation or 3D libraries. All animations are written by hand with the
Canvas 2D API, `requestAnimationFrame`, `IntersectionObserver` and CSS transitions.

## Animations and effects

- **Starfield background**: a full-window `<canvas>` behind the page with ASCII stars in
  three parallax layers. The stars drift and twinkle, and a shooting star passes now and
  then. On mobile, resizing (for example when the address bar hides) stretches the
  existing stars to the new size, so the sky isn't redrawn at random while scrolling.
- **ASCII hero art**: a ringed planet and moon drawn as ASCII in the browser, with moving
  cloud bands.
- **Tech stack decrypt**: when the section scrolls into view, the tech pills appear one
  after another and "decrypt" from random glyphs into their names. Hovering a pill
  inverts its colours and decrypts it again.
- **Spotlight hover**: in the nav, project cards, tech pills and contact links, items
  fade the farther they are from the hovered one (`src/scripts/spotlight.ts`; add
  `data-spotlight="<item selector>"` to a container to use it).
- **Blinking caret** in the title.
- **Copy email**: clicking the email in Contact copies it and shows a small "Email
  copied" notification (falls back to a normal `mailto:` link without JavaScript).

All motion respects `prefers-reduced-motion` and pauses while the tab is hidden.

> **Animations not showing?** The site follows the operating system's reduced-motion
> setting. If it is on, the browser reports `prefers-reduced-motion: reduce` and every
> animation is replaced by a static frame. On Windows, turn on **Settings → Accessibility
> → Visual effects → Animation effects** (Windows 10: **Ease of Access → Display → Show
> animations in Windows**), then reload the page. On macOS the setting is **System
> Settings → Accessibility → Display → Reduce motion**, which should be off.

## Project structure

```text
src/
├── assets/       cursors/ (pixel-art cursor SVGs)
├── components/   StarfieldBackground, AsciiArt, ProjectCard, TechStack
├── data/         site.ts (all personal content)
├── layouts/      Layout.astro (head, meta tags)
├── pages/        index.astro
├── scripts/      ascii.ts (planet renderer), spotlight.ts
└── styles/       global.css
public/           favicon.svg
```

## Commands

| Command           | Action                                      |
| :---------------- | :------------------------------------------ |
| `npm install`     | Install dependencies                        |
| `npm run dev`     | Start the dev server at `localhost:4321`    |
| `npm run build`   | Build the production site to `./dist/`      |
| `npm run preview` | Preview the build locally                   |

## License

[MIT](./LICENSE.md)
