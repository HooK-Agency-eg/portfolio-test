# SHAHIN VISUALS — the site files

Static HTML, CSS and JavaScript. Upload the **contents of this folder** to the GitHub Pages repo,
nothing else. The backend is the Apps Script in `../apps-script/Code.gs`.

## What is where

```
site-files/
  index.html            home: the portrait, the slider, the work, About, Contact
  works/index.html      the full gallery
  about/index.html      the About page
  admin/index.html      management: clients, orders, payments   (owner only)
  admin/dashboard/      visits and views                        (owner only)
  clients/index.html    clients and their videos                (owner only)
  404.html              the page for a wrong address
  app.js                content, the slider, the player, the inline editing
  gallery.js            the gallery: categories, search, the cards
  about.js              the About page
  admin.js              the panel behind the key icon
  init.js               config, the footer credit, visit counting
  config.js             the API endpoint (and the YouTube client id)
  sw.js                 the offline cache; bump SITE when you ship
  admin.css             the panel's styles
  assets/css/           base, home, gallery, about, motion, fonts
  assets/js/motion.js   the movement: Lenis, GSAP, scroll reveals
  assets/fonts/         Poppins, Rubik, Cairo (served from here, no Google Fonts)
  vendor/               gsap, ScrollTrigger, lenis (local copies)
  fonts/                the woff2 files the font sheet points at
  img/                  the built-in pictures and the placeholder tiles
```

## Editing

* Words and works come from the panel (the key icon) and are stored in the Sheet.
  `app.js` holds the built-in defaults used before the first load.
* The panel's data wins; the built-in copy is only what a visitor sees if the API is silent.
* Text you can click on the page while "Edit page" is on is saved to the Sheet, not to the files.

## Shipping a change

1. Upload everything in `site-files/` to the repo in one go (unchanged files are harmless).
2. `sw.js`: raise the number in `SITE` so visitors pick up the new files.
3. If `Code.gs` changed: Apps Script → Deploy → Manage deployments → edit the /exec one → New version.
4. Press Ctrl+F5 once on the live site.

## Notes for this build (v12)

* Fonts and motion libraries are served from the site: a page needs no other domain to look right.
* Page to page movement uses the browser's own cross-document view transitions where it exists
  (Chrome/Edge 126+), and a normal navigation everywhere else.
* Scroll work: CSS scroll-driven reveals where the browser has them, GSAP ScrollTrigger for the
  pinned About block and the light parallax, Lenis for smooth wheel scrolling on a desktop.
* `prefers-reduced-motion` turns all of it off; every page is complete without a single animation.
* The slider's arrows, dots and the middle card are keyboard reachable; the player takes the
  keyboard while it is open and gives it back when it closes.
