# Devanshi's 2027 — The Year of Her

A photo-forward, mobile-first New Year experience made for Devanshi. It uses plain HTML, CSS, and JavaScript, with no build step or backend.

## Run locally

Open `index.html` in a browser, or serve this folder with any static file server. For example, with Python installed:

```sh
python -m http.server 8000
```

Then open `http://localhost:8000` from this folder.

## Photographs

The supplied WebP photos are in `images/`. To replace one, keep its filename (`devanshi-01.webp`, `devanshi-02.webp`, or `devanshi-03.webp`) and overwrite the corresponding file. The first image appears on the opening screen and gallery, the second appears in the gallery and finale, and the third is the main gallery photo.

## Deploy to GitHub Pages

This is a static site and works from a repository root or project subdirectory. The included workflow publishes the repository root to GitHub Pages. Push the project files to a GitHub repository, then open **Settings → Pages** and choose **GitHub Actions** as the build and deployment source. Subsequent pushes to `main` publish automatically.

No API keys, paid services, or local dependencies are needed. Google Fonts enhance the typography when online; system serif and sans-serif fonts remain available offline.
