# Car dealer website

- `site/` is the finished website. Upload this folder to any web host.
- `site.config.json` holds the name, logo, phone, email, address and licence numbers.
- `build.mjs` holds the page text and the car listings.
- After changing either file, run `node build.mjs`.

Logo: `site/img/logo.svg` (yellow) and `site/img/logo-black.svg` (transparent), redrawn from the business card.
Language: the site opens in Japanese; the header button switches to English.
Brand colours: first lines of `site/style.css`.
Contact form: set `email` to open the visitor's mail app, or `formEndpoint` to post to a form service.
Photos: see `PHOTO-SOURCES.txt`.
