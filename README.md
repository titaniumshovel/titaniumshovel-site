# TitaniumShovel

[Chris Mackle’s portfolio](https://titaniumshovel.com/) covers applied AI, security engineering and a search for an unidentified fishing vessel off Cape Cod.

## Local preview

Open `index.html` in a browser or serve the repository root with `python3 -m http.server 8000 --bind 127.0.0.1` and visit http://127.0.0.1:8000. There is no build step, external API, analytics script or form backend.

## Updating the site

- Edit `index.html` for the biography, links, featured projects and work history. The print layout uses the same data as the page. The separate public résumé is in `assets/documents/Christopher-Mackle-Resume-2026.pdf`. Use only public contact details and links when replacing it.
- Edit `assets/css/portfolio.css` for screen and print styles. The three project covers use the top, center and bottom strips of `assets/images/projects.webp` in order.
- Edit `assets/js/portfolio.js` for the menu, print behavior, copy button and Easter egg hunt. The browser stores discovered egg IDs in `titaniumshovel.hunt.v1`. The hunt also works without persistent storage.
- The hero illustration is based on the existing headshot. Keep its five button locations aligned when changing artwork.
- Outfit is self-hosted under the SIL Open Font License in `assets/fonts/OFL.txt`.

## Smoke checks

Check navigation and the project links at phone, tablet and desktop sizes. Download the public PDF and check both pages. Expand the experience rows, preview the résumé in print and verify that closing print restores the rows. Try the email copy action and keyboard navigation. Check that all nine hints are solvable on touch, reduced motion disables particle effects, and reload keeps discoveries when storage is available.

Keep the root `CNAME` for GitHub Pages.
