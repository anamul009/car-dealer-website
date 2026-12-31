# Car dealer website

- `site/` is the finished website. Upload this folder to any web host.
- `site.config.json` holds the name, logo, phone, email, address and licence numbers.
- `build.mjs` holds the page text and the car listings.
- After changing either file, run `node build.mjs`.

Logo: put the file in `site/img/` and set `"logo": "img/logo.svg"`.
Brand colours: first lines of `site/style.css`.
Contact form: set `email` to open the visitor's mail app, or `formEndpoint` to post to a form service.
Photos: see `PHOTO-SOURCES.txt`.
