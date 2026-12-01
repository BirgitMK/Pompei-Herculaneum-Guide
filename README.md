# Pompeii & Herculaneum guide (prototype)

An offline-capable web app (PWA) that shows where you are on the site, points you to the nearest stop and plays commentary in German or English when you arrive.

## Folder structure

```
index.html, styles.css, app.js   the app
sw.js                            offline layer (service worker)
manifest.webmanifest, icons/     makes it installable on the home screen
content/stops.json               ALL text, coordinates and image paths, in DE and EN
audio/de/<stop-id>.mp3           German audio, one file per stop
audio/en/<stop-id>.mp3           English audio
images/                          photos referenced in stops.json
vendor/, fonts/                  map library and typeface, stored locally for offline use
```

## Editing content

Everything lives in `content/stops.json`. Per stop:

- `id`: never change once audio exists, because the audio file is named after it
- `coords`: [latitude, longitude]; `coordsVerified`: set to `true` once checked on site
- `radius`: trigger zone in metres (15 for a small house, 50 for the amphitheatre)
- `orientation`: how to recognise the place when you get there
- `text`: the commentary; a blank line (`\n\n`) starts a new paragraph
- `images`: e.g. `["images/forum-1.jpg"]`

The first 13 Pompeii coordinates are approximate and need checking (see "Next steps").

## Audio

If `audio/<lang>/<id>.mp3` exists, the app plays it. Otherwise it reads the text with the phone's built-in voice, marked "Preview with device voice". Drop in a file with the right name and it is used automatically.

## Testing on your computer

Any static web server works, for example from this folder:

```
python3 -m http.server 8000
```

Then open http://localhost:8000. In Settings, turn on Simulation and tap the map to "walk".

## Putting it on your phone (GitHub Pages)

1. Create a free GitHub account and a new public repository, e.g. `pompeii-guide`.
2. Upload the contents of this folder (Add file → Upload files).
3. Settings → Pages → Source: "Deploy from a branch", branch `main`, folder `/ (root)`.
4. After a minute the app is at `https://<your-name>.github.io/pompeii-guide/`.
5. Open it on your phone on wifi, allow location, then Share → Add to Home Screen (iPhone) or Install app (Android).
6. Open Settings in the app and check "Offline ready".

After you change content or audio: upload the changed files, then tap "Reload content" in the app.
After you change app code (app.js, styles.css, index.html): also raise `SHELL_VERSION` in sw.js.

## Map

The map uses OpenStreetMap tiles. Only tiles you have actually viewed are kept for offline use, as OSM's usage policy forbids bulk downloading. Before the visit, open the app on wifi and pan once across both sites at the zoom you'll use. A cached site plan replaces this in a later step.
