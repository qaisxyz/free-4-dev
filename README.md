# free 4 dev

A fast, searchable directory of services with real free tiers for developers. 1,396 services across 57 categories, with logos, dark and light themes, and saved favourites. Plain HTML, CSS and JavaScript: no build step, no dependencies.

## Features

- Search across names, descriptions, categories and domains (press `Ctrl K` or `⌘K`)
- Browse by category, with shareable links such as `/#dns`
- Logos for every service, with a letter-tile fallback
- Dark and light mode that follows the system and remembers your choice
- Save services to a personal list (kept in your browser)
- Responsive layout for phones, tablets and desktops

## Run locally

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8080
```

## Deploy

**GitHub Pages:** push to GitHub, then Settings → Pages → Deploy from a branch → `main` / root.

**Vercel or Netlify:** import the repo. No framework and no build command; the output directory is the repo root.

## Update the data

The list comes from the free-for.dev source README. Rebuild it any time:

```bash
python3 scripts/build_data.py
```

The workflow in `.github/workflows/update-data.yml` does this every Monday and commits any changes. You can also run it manually from the Actions tab.

## Project structure

```
index.html            page shell
assets/style.css      styles (light and dark tokens, responsive rules)
assets/app.js         search, filters, rendering, theme, saved items
assets/data.js        generated data (do not edit by hand)
scripts/build_data.py data generator
```

## Credits

Listing data is derived from [free-for.dev](https://github.com/ripienaar/free-for-dev) by its contributors. Check the upstream repository for its license terms before reusing the data. Logos are loaded at runtime from public favicon services and belong to their respective owners.

Built by [@qaisdotai](https://x.com/qaisdotai). Code is released under the MIT License.
