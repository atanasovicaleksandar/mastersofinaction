# Masters of Inaction — starter site

A small static band website built with HTML, CSS and vanilla JavaScript.

## Run it

Open `index.html` in a browser, or use a local server:

```bash
python3 -m http.server 8000
```

Then visit http://localhost:8000.

## What's included

- Responsive one-page layout and the supplied artwork in `assets/`
- Navigation: Bio, Demos, Album, Archive
- Browser-local audio preview: choose audio files and play them in the page
- YouTube embed field for adding videos during the current browser session

## Important notes

- Audio selected through **Add audio files** is only loaded in your browser. It is not uploaded, shared, or saved. To publish tracks, add audio files to the repository and link them with `<audio>` elements, or add a backend/storage service later.
- YouTube embeds added through the form are temporary. To make one permanent, add an iframe to `index.html` or later store video URLs in a content system.
- The CSS asks for Rockwell first. Rockwell is not installed on every device; the browser will use the listed serif fallbacks if unavailable. For consistent typography across devices, use a properly licensed webfont file and add it with `@font-face`.
- Replace the placeholder bio, album title and copy with your own content.

## Deploy

This is a static site, so it can be hosted on GitHub Pages, Netlify, Vercel or any ordinary web host without a build step.
