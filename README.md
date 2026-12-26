# Iamuday
Mahmud Uday's personal portfolio website — live at https://itsuday.vercel.app

## Folder structure
| Path | What it is |
|---|---|
| `index.html` | Page content (HTML only) |
| `css/style.css` | All styles (kept in their original order; later blocks override earlier ones) |
| `js/app.js` | All site logic in one file (intro, language, theme, gallery, contact form, settings, effects). The editable `CONFIG` is at the top. |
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
- `index.html`: `css/style.css?v=XXXX` and `js/app.js?v=XXXX`
- `sw.js`: `CACHE_VERSION` and the same `?v=XXXX` URLs in `APP_SHELL`

## Notes
- Do not change the Agency FB font; Bengali text falls back to Hind Siliguri.
- Branch `backup-2026-12-06-before-ui` keeps an older backup.


## Changelog

### 2026-12-26
- Added AIO CALENDAR as the fourth app tile, matching the existing bilingual app cards and detail popups.
- Updated the Apps layout to show four equal cards in one row on wide screens and a balanced 2 × 2 layout on tablet widths; narrow screens remain responsive.
- Added AIO CALENDAR repository, v1.9.0 release and APK links to its detail popup.
- Updated the service-worker cache and asset versions so visitors receive the new app content and icon.
- Fixed the desktop app grid breakpoint so all four app tiles stay on one row on desktop; tablets and phones retain responsive layouts.
- Bumped CSS/JS asset versions and the service-worker cache to ensure the AIO CALENDAR detail popup and corrected layout are not hidden by stale cached files.

### 2026-12-26 (APK download links)
- Added verified permanent GitHub Release APK download links to the WAQT, ORION FILES and MOTOPEDIA BD bilingual detail popups.
- Preserved the existing four-app layout and AIO CALENDAR details.
- Bumped CSS/JS asset query versions and the service-worker cache to v9702.


### 2026-12-26 (Light Mode audit)
- Fixed low-contrast Light Mode hero greeting and time label, which retained light text on the light background.
- Corrected the rotating role label gradient for readable Light Mode contrast.
- Left Dark Mode, layout, content, app tiles and all other features unchanged.
- Bumped CSS/JS asset query versions and service-worker cache to v9703.
