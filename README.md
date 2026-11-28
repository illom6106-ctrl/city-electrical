# CITY ELECTRICAL (independent demo concept)
Not official and not approved by the business. The logo is an original temporary concept, not the business's logo.
Stack: React + Vite + TypeScript + Tailwind + Framer Motion + Lucide.

## Install and run
    npm install
    npm run dev        # http://localhost:5173/city-electrical/
    npm run build      # type-checks, then builds to dist/
    npm run preview

## Edit content
All business-specific content is in `src/config/site.ts` (contact, categories, sample products, text). Images are placeholders; add licensed or approved photos to `public/images` and set `image` to `/city-electrical/images/<file>`.

## Replace the logo
Logo files are in `public/logo/` (`logo-dark.svg`, `logo-light.svg`, `icon.svg`) and the favicon is `public/favicon.svg`. Replace them with the owner's files (keep the names, or update `site.logo` in the config). Set `demoMode: false` only after owner approval.

## Deploy to GitHub Pages
1. Create a repository named `city-electrical`.
2. Upload the extracted project contents (not the ZIP) to `main`.
3. Settings > Pages > Source: **GitHub Actions**.
4. Push; `.github/workflows/deploy.yml` builds and publishes.
5. Site: https://illom6106-ctrl.github.io/city-electrical/ (adjust the username if different). The page is a single page with hash links, so refreshing works.
