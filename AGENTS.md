# ThreeJSASCIIMonsoonRice Repository Instructions

## Scope

ThreeJSASCIIMonsoonRice is a single static page, `index.html`, with no build step; the page loads no local asset files. Node checks live in `checks/`, and the shared `threejs-sites` Worker answers `/api/visits` and holds the `DB` binding; `functions/api/visits.js` is the older Cloudflare Pages version of the visit counter, kept but not deployed. Its runtime is three.js r170 (ES modules from jsDelivr through an import map, pinned to an exact version) and Google Fonts. Do not add a framework, bundler, backend or analytics unless the project owner explicitly asks.

## Behavior contracts

- The simulation and the drawing live between `// SIM-START` and `// SIM-END`: plain JavaScript with no THREE or DOM use, so `checks/sim-check.mjs` can cut it out and run it. The comment there says it is shared with `PythonASCIIMonsoonRiceTerminal` (same seed, layout and physics); keep the two in step.
- `x` positions are fractions of the width and `y` positions fractions of the height; sizes are in screen heights, and horizontal speeds are divided by the aspect. `drawScene` draws only through `g.rect` on a W x H surface of square pixels: sky, clouds, two hills, `NT` = 6 terraces, ripples, the sala hut, three palms, the lightning bolt, then rain.
- Rain: heavy (`DROPS` = 340, default) or light (`DROPS_LIGHT` = 90). A drop that lands makes a ripple about half the time, at most `MAX_RIPPLES` = 48, each lasting `RIPPLE_S` = 1.1 s.
- Lightning: a bolt of 15 points with a 5-point fork, visible for 0.35 s; about 0.13 s in, the flash is lifted back to 0.7. The first comes after 3.5 s, then every 5-12 s in heavy rain and 11-25 s in light rain. A click strikes at the clicked x.
- The ASCII pass draws one scene pixel per cell across and 1.75 down, with the glyph ramp ` .,:-~=+*vxo%#&W@`.
- Keys: `R` heavy or light rain, `L` lightning, `Space` pause, `S` screenshot. Keys pressed with Cmd, Ctrl or Alt, and key repeats, are ignored.
- URL options: `rain=light`, `strike`, `t=N` (run the storm N seconds ahead, at most 60).
- When WebGL 2 is unavailable or three.js cannot be loaded, the page shows the `#nogl` message.
- The visit counter (site name `monsoonrice`) POSTs to `/api/visits` until a count comes back, then only GETs for the rest of that UTC day (localStorage key `monsoonrice-visit-day`; with storage blocked it POSTs on every load). It stays hidden when it cannot be reached.
- Change the look only when the project owner asks, one part at a time.

## Verification

Syntax-check the module script before committing:

```sh
awk '/<script type="module"/{f=1;next}/<\/script>/{f=0}f' index.html > /tmp/asciimonsoonrice-check.mjs && node --check /tmp/asciimonsoonrice-check.mjs
```

The Node checks live in `checks/`. Run everything below from `checks/`. First fetch the vendor file into `checks/vendor/` (ignored by Git):

```sh
curl --create-dirs -fsSLo vendor/three.module.js https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js
```

Then run each check and its control:

```sh
node sim-check.mjs      # exit 0: determinism, ripples, drops, bolt at the clicked x, second flash, strike rate by rain mode, drawing in both orientations
node control-sim.mjs    # exit 1: same check with strike() ignoring the clicked position
node api-check.mjs      # exit 0: import map pins three@0.170.0, vendor is r170, every THREE.* name the page uses exists in r170
node control-api.mjs    # exit 1: same check with a removed API (THREE.sRGBEncoding) added to the page
```

A shader or WebGL error does not show up in these checks, and neither do the key, click and URL handlers outside the SIM block. Serve the folder (`python3 -m http.server -b 127.0.0.1`) and ask the owner to confirm the render. The bind address is not optional: without it `http.server` listens on every interface and serves the whole folder. Do not use browser automation, screenshots, recordings or traces unless the project owner explicitly authorizes that exact action in the current request.

## Repository safety

- Use `SUDARSHANCHAUDHARI <sunny.sudarshan@gmail.com>` for Git operations.
- Stage files explicitly; do not use `git add .`.
- Never commit `.env*`, credentials, private keys, host-local state, or generated caches.
- Do not add GitHub Actions workflows.
