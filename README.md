# Iamuday
Mahmud Uday's portfolio website (Orion Graphy) — live at https://itsuday.vercel.app

## Folder structure
| Path | What it is |
|---|---|
| `index.html` | Page content (HTML only) |
| `css/style.css` | All styles (kept in their original order; later blocks override earlier ones) |
| `js/main.js` | Main site logic: intro, language, theme, gallery, contact form, settings |
| `js/pointer.js`, `js/dynamic-ui.js`, `js/beauty.js` | Extra motion / UI effects |
| `fonts/` | Agency FB (`.woff2` used first, `.ttf` fallback) |
| `images/` | Profile, gallery photos, hero backgrounds, share image (`og-cover.jpg`) |
| `images/thumbs/` | Small `.webp` gallery thumbnails (optional) |
| `images/photos.json` | List of gallery photos |
| `sw.js` | Service worker (offline + caching) |
| `vercel.json` | Cache rules for Vercel |

## Add a new gallery photo
1. Upload it to `images/` with the next number, e.g. `photo24.jpg` (or `nature-1.jpg` for a category: portrait, nature, street, wedding, travel, event).
2. Add the file name to `images/photos.json`.
   (If you forget, the site notices the new `photoN.jpg` and finds it automatically — just a bit slower.)
3. Optional: add a ~720px wide `images/thumbs/photo24.webp` for faster loading.

## When you change CSS or JS
Bump the version in **both** places, otherwise visitors may keep the old file:
- `index.html`: `css/style.css?v=XXXX` and every `js/*.js?v=XXXX`
- `sw.js`: `CACHE_VERSION` and the same `?v=XXXX` URLs in `APP_SHELL`

## Notes
- Do not change the Agency FB font; Bengali text falls back to Hind Siliguri.
- Branch `backup-2026-12-06-before-ui` keeps an older backup.
