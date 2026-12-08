# capinaut.com

The Capinaut project's website, live at [capinaut.com](https://capinaut.com): a static site served by an assets-only Cloudflare Worker.

- `public/`: the site (plain HTML and CSS, no scripts or trackers). Fonts are self-hosted (EB Garamond and Inter, both under the SIL Open Font License) in `public/fonts/`. Paintings are public-domain works from Wikimedia Commons in `public/art/`, with each credit shown on the page.
- `cloudflare.config.ts`: the Worker name and custom domains (capinaut.com, capinaut.dev and their `www.` hosts).

Deploy with the [`cf` CLI](https://developers.cloudflare.com/cf/):

```sh
npm install
cf deploy ./public
```

The project itself lives in [capinaut/workspace](https://github.com/capinaut/workspace). Licensed under Apache-2.0.
