# Gauri Savale · portfolio

Live at **https://gaurisavale.github.io/portfolio/**

Personal site where every software project runs live on the page: CodeReviewX, MindEase, VisionTale and Musify. Hand-written HTML, CSS and JavaScript, no frameworks or build step.

## Files

```
index.html          content and page structure
style.css           design tokens at the top: colours, type scale
script.js           live demo list, certificate list, small interactions
assets/
  profile.jpg       900 × 900 portrait
  favicon.svg
  fonts/archivo.woff2   self-hosted Archivo variable font (weight + width axes)
  certificates/         full-size certificate images
  certificates/thumbs/  640 px thumbnails for the grid
  Gauri_Savale_Resume.pdf
```

## Editing

- **Add a certificate:** put the image in `assets/certificates/` and a 640 px copy in `assets/certificates/thumbs/` with the same name, then add a line to `CERTIFICATES` in `script.js`.
- **Add a live demo:** add an entry to `DEMOS` in `script.js` and a matching tab button in the `.switch` block of `index.html`. The demo site must allow being shown in a frame (GitHub Pages and Vercel do by default).

## Live demos it embeds

| Project | Demo URL | Hosting |
|---|---|---|
| CodeReviewX | https://gaurisavale.github.io/CodeReviewX/ | GitHub Pages, built by the repo's `pages.yml` workflow |
| MindEase | https://gaurisavale.github.io/mindease/ | GitHub Pages from the repo root |
| VisionTale | https://shader-hero-two.vercel.app | Vercel |
| Musify | https://gaurisavale.github.io/Musify/ | GitHub Pages |
