# ASCII Portfolio — Astro template

A one-page developer portfolio  centered arround space themed Ascii art.

<!-- Add a screenshot: ![Screenshot](./screenshot.png) -->

## Quick start

1. Click **Use this template** on GitHub (or clone the repo).
2. Install and run:

   ```sh
   npm install
   npm run dev       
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
- **GitHub Pages**: already set up in `.github/workflows/deploy.yml`. In your repo go to
  **Settings → Pages → Source** and choose **GitHub Actions**; every push to `main` then
  deploys to `https://<user>.github.io/<repo>/` (or `https://<user>.github.io/` if the
  repo is named `<user>.github.io`). The URL and base path are set automatically, so no
  config changes are needed. With a custom domain, remove the `--site`/`--base` flags in
  the workflow and set `SITE.url` instead.

## Stack

- **[Astro](https://astro.build)**: static site, `.astro` components, no UI framework.
- **TypeScript**: client-side scripts and the content data file.
- **Plain CSS**: one global stylesheet plus scoped `<style>` blocks in components.
- **[VT323](https://fonts.google.com/specimen/VT323)** (Google Fonts) for the terminal font.

There are no animation or 3D libraries. All animations are written by hand with the
Canvas 2D API, `requestAnimationFrame`, `IntersectionObserver` and CSS transitions.

## Animations and effects

> **Animations not showing?** The site follows the operating system's reduced-motion
> setting. If it is on, the browser reports `prefers-reduced-motion: reduce` and every
> animation is replaced by a static frame. On Windows, turn on **Settings → Accessibility
> → Visual effects → Animation effects** (Windows 10: **Ease of Access → Display → Show
> animations in Windows**), then reload the page. On macOS the setting is **System
> Settings → Accessibility → Display → Reduce motion**, which should be off.