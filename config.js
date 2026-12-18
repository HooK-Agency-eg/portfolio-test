/* Where the content comes from.
   Leave this empty and the site shows the sample content built into app.js.
   After you deploy the Apps Script web app, paste its /exec URL here (between the quotes),
   or paste it once in the panel: Settings > API endpoint. Either way works; the panel keeps
   the URL on that device without touching this file. */
window.SITE_CONFIG = {
  apiUrl: 'https://script.google.com/macros/s/AKfycbxlF0TRv9U971kcO3QpxTodxLXshXFO1DhYBcSR2-fY_pFO21yPM1VxS6QjP83s9Lx0Eg/exec',
  /* Google Cloud OAuth client id (web application). With it filled, a video you upload goes
     straight from the browser to your own YouTube channel as an unlisted video, with no size
     limit from Apps Script. Leave it empty and uploads use the smaller Apps Script path.
     See README-youtube-ar.md. */
  youtubeClientId: ''
};
