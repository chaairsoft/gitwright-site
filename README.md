# Gitwright website

Landing page for [Gitwright](https://github.com/chaairsoft/gitwright), built with
Vite, React, Tailwind CSS 4 and shadcn-style components. Bilingual English/Arabic
with true RTL, light and dark themes.

## Local development

```bash
npm install
npm run dev
```

The production build is written to `dist/`:

```bash
npm run build
npm run preview
```

## Publishing to GitHub Pages

1. Create the repository `gitwright-site` under the same account (or change the
   base path below).
2. Push this directory:

   ```bash
   git init
   git add .
   git commit -m "feat: Gitwright landing page"
   git branch -M main
   git remote add origin git@github.com:chaairsoft/gitwright-site.git
   git push -u origin main
   ```

3. On GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
4. The workflow in `.github/workflows/deploy.yml` builds and deploys on every push
   to `main`. The site is served from `https://chaairsoft.github.io/gitwright-site/`.

The base path is set in two places and must match the repository name:

- `vite.config.ts`: `SITE_BASE` defaults to `/gitwright-site/`.
- `.github/workflows/deploy.yml`: `SITE_BASE: /gitwright-site/`.

## Custom domain

For a domain such as `https://gitwright.dev/`:

1. Set `SITE_BASE: /` in the workflow (or export `SITE_BASE=/` locally).
2. Add `public/CNAME` containing the domain, for example `gitwright.dev`.
3. Update `og:url`, `og:image` and `twitter:image` in `index.html` to the new URL.
4. Point the DNS records at GitHub Pages and enable **Enforce HTTPS**.

## Structure

```text
src/
  components/       page sections and shadcn-style UI primitives
  lib/i18n.tsx      English and Arabic strings, direction and persistence
  lib/theme.tsx     light/dark theme with system default
  lib/links.ts      GitHub links and OS detection
  index.css         design tokens shared with the desktop app
public/
  icon.png
  og.png            social preview card
  screenshots/      product screenshots (light and dark)
```

Screenshots are copied from the app repository under `docs/screenshots/`. Update
them there first, then copy the new files here.
