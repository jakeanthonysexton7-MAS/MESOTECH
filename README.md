# MESOTECH

Live radar (including full-resolution Level II), NWS warnings, SPC outlooks, satellite, and **Gizmo**, the storm-watch assistant.

## What's in this folder

| File | What it does |
|---|---|
| `index.html` | The whole app |
| `manifest.webmanifest` | Lets phones install it with the MESOTECH name and icon |
| `sw.js` | Makes it open instantly and work as an installed app |
| `icons/` | App icons for iPhone, Android and notifications |

## Put it online with GitHub Pages (free, about 10 minutes)

1. Make a free account at **github.com** if you don't have one.
2. Click **+** (top right) → **New repository**. Name it `mesotech`, set it to **Public**, and click **Create repository**.
3. On the new repo page, click **uploading an existing file**.
4. Drag **everything inside this folder** (index.html, manifest.webmanifest, sw.js, README.md and the icons folder) into the upload box. Click **Commit changes**.
5. Go to **Settings → Pages**. Under **Build and deployment**, set Source to **Deploy from a branch**, Branch to **main** and **/(root)**, then **Save**.
6. Wait 1–2 minutes and refresh that page. Your link appears at the top: `https://YOUR-USERNAME.github.io/mesotech/`

## Install it on your phone

- **iPhone (Safari):** open the link → tap **Share** → **Add to Home Screen** → **Add**.
- **Android (Chrome):** open the link → tap **Install app** (or ⋮ menu → **Install app**).
- **Computer (Chrome or Edge):** click the install icon in the address bar, or MESOTECH's own download button in the header.

Open it from the home-screen icon and allow **location**. To get Gizmo's alerts as notifications, open **Settings** in the app and turn on **Desktop notifications** (on iPhone this only works from the installed app, not from Safari).

## Updating

Upload the new `index.html` to the repo the same way (it replaces the old one). The app picks up the new version the next time it's opened. If you change icons, also edit `sw.js` and bump `VERSION` (for example `mesotech-v2`).

## Good to know

- Gizmo scans while the app is open or recently opened. Phones pause apps in the background, so true around-the-clock alerts need the Stage 2 server.
- Your Anthropic API key (optional) is stored only on your device. It is never part of these files, so the public repo is safe.
- Gizmo's heads-ups are early nudges, not official warnings. NWS warnings always come first.

## What's new in 2.0: the Gizmo Brain

- **Threat levels:** Gizmo rates every storm near you on 4 levels (Heads up, Keep an eye on it, Take action, Tornado threat). It judges each storm by:
  - **NWS radar algorithms:** tornado vortex signatures, mesocyclones, hail.
  - **Gizmo's own radar scan:** rotation and tornado debris signatures found in the raw Level II data, from the live feed.
  - **Storm reports:** tornado, hail and wind reports from spotters and the public.
  - **Watches:** SPC watches, including PDS (particularly dangerous situation) watches.
  - **Tornado ingredients:** CAPE, helicity, shear and STP from the model forecast.
  - **Trends:** whether the storm is strengthening.
  - **Track and timing:** where it's headed, how close it will pass, and when.
- **New on the map:** rotation markers (pink "!" means a debris signature), storm reports (T/F/H/W), watch boxes, and a path cone for the most dangerous storm.
- **Background alerts:** push alerts even when the app is closed, through your own Gizmo Watch server. See `SETUP-GIZMO-WATCH.md`.
- **Mobile-home mode:** tornado alerts come sooner and say to leave for sturdy shelter.
