# Portfolio site

Static site for GitHub Pages. No build step. Plain HTML, CSS and JavaScript.
Arabic version of this file: `README-ar.md`.

## Files

- `index.html` — the home page at the site root: intro, the slider, the works gallery, about, contact
- `works/index.html` — the full gallery page at `/works/`, loads more as the visitor scrolls
- `about/index.html` — the about page at `/about/`

Every page has its own folder so the address bar reads `/`, `/works/`, `/about/` with no `.html`.
- `style.css` — the public design
- `admin.css` — the editing panel
- `app.js` — the content fallback: one `DATA` object at the top (five sample items + site strings)
- `gallery.js` — the works gallery: categories, search, three/four/five across, three-row cap, infinite scroll
- `admin.js` — the editing panel behind the key icon
- `config.js` — where the backend URL goes
- `sw.js` — service worker. Bump `portfolio-site-vNN` in it when you want every visitor to pick up new files on their next load.
- `img/` — placeholder images

## Run it as a plain static site

Open the folder on any static host, or run `python3 -m http.server` inside it.
With `config.js` empty, the page shows the samples in `app.js` and the panel edits a copy in the browser only.

## Connect the backend

1. Create a Google Sheet, then Extensions > Apps Script.
2. Replace the editor contents with `apps-script/Code.gs`, save.
3. Deploy > New deployment > Web app: Execute as **me**, Who has access **anyone**.
4. Copy the `/exec` URL and paste it into `config.js` as `apiUrl`, or into the panel's Settings.
5. Open the site, tap the key icon, and sign in with the starting password set in `apps-script/Code.gs` (`DEFAULT_PASSWORD`). Change it straight away from the avatar in the header (your account).

The first request sets the Sheet up on its own: the five sheets, the sample content, and the hourly trigger that keeps the reach numbers fresh.

Content is stored in five sheets the script creates: `Items`, `Settings`, `Clients`, `Orders` and `Payments`. Uploaded images and videos go to a Drive folder called `Portfolio media` and are shared view-only.

## How the site behaves

- **Slider** — fills itself with the five newest **vertical (9:16)** items. A wide or square cut stays in the gallery and never takes a slot. Each project has a *Pin in the slider* switch (five pinned at most). The video in the middle plays by itself, muted.
- **Gallery** — categories from the items' own categories, a search box, and a 3 / 4 / 5 across switch. Every card takes the shape of its own video, so nothing is cropped. The home page stops at three rows behind a black shading with a "see the rest of the work" button that opens `/works/`.
- **Playback** — a gallery card plays on hover (on touch: first tap plays, second opens the player). Nothing plays by itself on load, and with reduced motion on, nothing plays at all.
- **Reach numbers** — views, likes, comments and shares under each card and under the slider. YouTube, Vimeo and TikTok are read from the video page itself every hour by `refreshStats` in the script, with no API key. Instagram and Facebook answer a server with a login wall, so their numbers are typed in the panel, and the date under them moves when he types.

## Speed

The hero backdrop is a 48px copy of the poster stretched up, not a blurred full-size image. Cards use 520px stills; the grid and lightbox use the 1100px ones. Below-the-fold sections are `content-visibility:auto`. The page makes one API call on load.

## Editing

Tap the key in the header. Password only. Inside:

- **Work** — add, edit, reorder, hide or delete items. Each item has an image, a small label, a title (`Client / Campaign` gives the two-line hero title), a one-line subtitle, a duration, a video link (YouTube, Vimeo or .mp4) or an outside link. Only YouTube, Vimeo and direct video files play inside the page; anything else is kept as a link that opens in a new tab.
- **Settings** — wordmark, hero line, showreel, about, contact, social links, accent colour, and the panel password.
