# JSmol 3D atom-numbering overlay — reference notes (Yiannis' Molecular GPS)

Captured: 2026-12-27. Status: **idea capture / reference only — not adopted, not implemented.**
Purpose: remember how the nice 3D atom numbering in Yiannis' Molecular GPS works, for a possible later stage in MuLERMoCs.

Source examined (public GitHub Pages, `scientific-42`):
- Game page: `https://yanisken9.github.io/organic-nomenclature-3/scientific-42/games/molecular-gps.html`
- `scientific-42/js/namelecule-molecular-gps-3d.mjs` — **main implementation** (JSmol mount + SVG number overlay)
- `scientific-42/js/namelecule-molecular-gps-representations.mjs` — imports the 3D module (`threeDDrawing` → `mount3D`)
- `scientific-42/js/namelecule-molecular-gps-lesson.js` — mounts the 3D view (`mountPaneModel` / `mountModel`), handles form switching, 3D marks
- `scientific-42/css/namelecule-gps-feedback.css` — `.nl-gps-3d`, `.nl-gps-3d-canvas`, `.nl-gps-3d-locants`, `--nl-gps-3d-locant-size`, assessment ink colours
- JSmol runtime: `scientific-42/js/vendor/jsmol/namelecule-20261031-r1/` (JSmol `16.4.23` / `16.5.11` checked)

## Core idea

Do **not** ask JSmol to draw the numbers with `label` / `echo`.

JSmol renders only the 3D ball-and-stick model; the numbers are drawn in a **separate SVG overlay** positioned exactly above the JSmol canvas. Projection coordinates come from JSmol's own screen coordinates (`{*}.sx.all`, `{*}.sy.all`).

Benefits:
- crisp browser-rendered text at any zoom;
- CSS styling/theming and feedback colours;
- collision avoidance against atoms, bonds, other numbers and toolbar;
- leader line from atom to badge;
- independent hit-testing for atom picking;
- avoids JSmol label scaling/zoom quirks.

## DOM / CSS layout

```html
<div class="nl-gps-3d">
  <div class="nl-gps-3d-canvas"><!-- JSmol applet --></div>
  <svg class="nl-gps-3d-locants" viewBox="0 0 W H"><!-- number badges --></svg>
  <div class="nl-gps-3d-tools">← → ↑ ↓ − +</div>
</div>
```

```css
.nl-gps-3d {
  --nl-gps-3d-locant-size: 20;
  position: relative;
  isolation: isolate;
  inline-size: 100%;
  block-size: clamp(136px, 30vh, 310px);
}
.nl-gps-3d-canvas {
  position: absolute;
  inset: 0;
  z-index: 0;
  overflow: hidden;
  touch-action: none;
}
.nl-gps-3d-locants {
  position: absolute;
  inset: 0;
  z-index: 1;
  inline-size: 100%;
  block-size: 100%;
  pointer-events: none;          /* picking is done manually on the canvas surface */
  font-family: system-ui, sans-serif;
}
.nl-gps-3d-tools { z-index: 2; }
```

Assessment ink variables in `namelecule-molecular-gps.css` / `namelecule-gps-feedback.css`:

```css
--nl-gps-selected-ink: #425b65;
--nl-gps-correct-ink: #19583e;
--nl-gps-incorrect-ink: #ac2626;
```

## Loading JSmol

JSmol is loaded on demand (script injected for `JSmol.min.js`), then an HTML5 applet is created with a pinned runtime and a load callback:

```js
surface.innerHTML = api.getAppletHtml(name, {
  use: "HTML5", width: "100%", height: "100%", color: "white",
  j2sPath: new URL("j2s", runtime).href, serverURL: "",
  disableJ2SLoadMonitor: true, disableInitialConsole: true,
  loadStructCallback: "NameleculeGPS3DModelReady",
  readyFunction: instance => {
    applet = instance;
    calibrateInput(instance);
    api.script(applet,
      'frank off;load data "model.sdf"\n' + sdfText + 'end "model.sdf";' +
      'select all; set zoomLarge false; zoom 110; spacefill 23%; wireframe 0.13;'
    );
  }
});
```

`NameleculeGPS3DModelReady = (name) => access.get(String(name))?.loaded()` runs `loadFinished()`, which verifies the loaded view (see Verification below).

`verifiedView()` checks:
- runtime `appletInfo.version` is in `["16.4.23", "16.5.11"]`;
- `modelInfo`: one model, expected atom/bond counts;
- each `atomInfo`: `atomno`, `sym`, `atomIndex`, formal charge, coordinates (≤ .001 tolerance);
- each `bondInfo`: order and mapped `_bpt` index;
- builds maps `gpsToAtoms` / `gpsToBonds` between semantic GPS atom ids and JSmol indices.

## Backing-buffer / DPR calibration

The applet canvas buffer may differ from CSS size (software renderer pixel cap, DPR). He tracks:

```js
scaleX = bufferWidth / surface.clientWidth;
scaleY = bufferHeight / surface.clientHeight;
wrapper.style.transformOrigin = "0 0";
wrapper.style.transform = `scale(${1 / scaleX}, ${1 / scaleY})`;
jmol.resizeApplet(applet, [bufferWidth, bufferHeight]);
```

`resize()` uses `ResizeObserver` on the surface and re-runs number painting after resize. Pixel budget is capped (`Math.min(devicePixelRatio, 2, Math.sqrt(1000000 / (width * height)))`) so two concurrent 3D views stay safe on software rendering.

## Projection: 3D → screen positions

After renders/camera moves:

```js
const xs = jmol.evaluateVar(applet, "{*}.sx.all");
const ys = jmol.evaluateVar(applet, "{*}.sy.all");

const points = xs.map((x, index) => ({
  x: x / scaleX,
  y: surface.clientHeight - ys[index] / scaleY      // JSmol y is bottom-up
}));
```

Atom screen radius estimate from projected bond lengths vs 3D bond distances:

```js
const scale = Math.max(...row.bonds.map(([, a, b]) => {
  const start = points[a - 1], end = points[b - 1];
  const xyz = row.atoms[a - 1], other = row.atoms[b - 1];
  return Math.hypot(start.x - end.x, start.y - end.y) /
         Math.hypot(xyz[2] - other[2], xyz[3] - other[3], xyz[4] - other[4]);
}));

return points.map((point, index) => ({
  ...point,
  radius: Math.max(6, scale * (row.atoms[index][1] === "H" ? 0.29 : 0.44))
}));
```

## Badge placement (`paintNumbers`)

For each atom in the chosen numbering path (`state.path`, in selection order):

```js
const font = Number(getComputedStyle(element)
  .getPropertyValue("--nl-gps-3d-locant-size")) || 16;
const segments = row.bonds.map(([, a, b]) => [points[a - 1], points[b - 1]]);
const occupied = [];

for (const [index, id] of path.entries()) {
  const anchor = points[row.gpsToAtoms[id][0] - 1];
  const value = String(index + 1);                       // 1..N in picked order
  const radius = Math.max(font * 0.57, font * 0.33 * value.length + 3);

  let box;
  // Search rings outward from the atom; 16 directions around -45°.
  for (let distance = radius + anchor.radius + 4;
       distance <= Math.hypot(width, height) && !box;
       distance += 6) {
    for (let octant = 0; octant < 16 && !box; octant++) {
      const angle = -Math.PI / 4 +
        (octant % 2 ? 1 : -1) * Math.ceil(octant / 2) * Math.PI / 8;
      const x = anchor.x + Math.cos(angle) * distance;
      const y = anchor.y + Math.sin(angle) * distance;

      if (x < radius + 3 || y < radius + 3 ||
          x > width - radius - 3 || y > height - radius - 3) continue;
      if (points.some(p => Math.hypot(x - p.x, y - p.y) < radius + p.radius + 1)) continue;
      if (occupied.some(p => Math.hypot(x - p.x, y - p.y) < radius + p.radius + 2)) continue;
      if (y - radius < toolbar.bottom && y + radius > toolbar.top &&
          x + radius > toolbar.left && x - radius < toolbar.right) continue;
      if (segments.some(([a, b]) => segmentDistance(x, y, a, b) < radius + 2)) continue;

      box = { x, y, radius };
    }
  }

  if (!box) { element.dataset.gpsUnplacedNumber = ""; continue; }
  occupied.push(box);

  const ink = paintedMarks?.locants.includes(id)
    ? accent.label
    : assessmentInk(state.direction);

  // Leader line starts at the edge of the atom circle.
  const length = Math.hypot(box.x - anchor.x, box.y - anchor.y);
  const x1 = anchor.x + (box.x - anchor.x) * anchor.radius / length;
  const y1 = anchor.y + (box.y - anchor.y) * anchor.radius / length;

  const label = svg("g", {
    "data-gps-number": index + 1,
    "data-gps-number-atom": id
  });
  label.append(
    svg("line", { x1, y1, x2: box.x, y2: box.y, stroke: ink, "stroke-opacity": 0.7 }),
    svg("circle", { cx: box.x, cy: box.y, r: radius, fill: "white", stroke: ink }),
    svg("text", {
      x: box.x, y: box.y, fill: ink, "text-anchor": "middle",
      "dominant-baseline": "central", "font-size": font, "font-weight": 700
    })
  );
  label.querySelector("text").textContent = value;
  numbers.append(label);
}
```

Key placement rules:
- start outside the atom radius (`radius + anchor.radius + 4`);
- reject viewport edges, other atom circles, already placed number circles, the DOM toolbar rect, and bond segments (`segmentDistance < radius + 2`);
- radius scales with digit count: `max(font*.57, font*.33*len + 3)`;
- first valid candidate wins; if none, skip this frame and flag `data-gps-unplaced-number`.

## Colours and state

`state` on the view tracks:
- `path` — picked atom ids;
- `atoms` — per-atom assessment state (`neutral` / `correct` / `incorrect`);
- `direction` — overall numbering direction status;
- `locked`, `submitted`, `numberingVisible`.

Badge ink:
- if the atom is highlighted by a name-component mark (`setMarks` locants), use accent label colour (`turquoise` default; `gold`/`violet` via `?gpsMark=`);
- otherwise `assessmentInk(state.direction)` from CSS variables.

## JSmol-side drawing scripts

JSmol only draws the molecule + selection/halo state (`paint()`):

```js
const base = [
  "select all",
  "color atoms CPK",
  "spacefill 23%",
  "wireframe 0.13",
  "color bonds none",
  "halos off"
];

// Selected path atoms:
base.push("select " + atomSet(atomIndices(id)),
          "color atoms " + jmolInk(assessmentInk(tone)),
          "spacefill 27%");

// Keyboard focus halo:
base.push("select " + atomSet(...), "halos on",
          "color halos " + jmolInk(assessmentInk("neutral")));

// Name-component marks:
"select " + bondSet(...) + "; color bonds " + accent.atom;
"select " + atomSet(...) + "; halos on; color halos " + accent.atom;
```

Scripts run with `jmol.scriptWait(applet, script)`, then error checked with `jmol.getPropertyAsString(applet, "errorMessage")` (`null`/empty is success). Colours use JSmol `[xRRGGBB]` syntax (`jmolInk('#00C9DC')` → `[x00C9DC]`).

## Scheduling / camera sync

- `scheduleNumbers()` queues one `requestAnimationFrame(() => paintNumbers())`.
- `schedulePaint()` likewise for JSmol state paints.
- Called on: initial load, state updates, rotate/zoom buttons, mouse drag moves, wheel/pinch zoom, resize, pointer up, keyboard selection.
- `settleNumbers(fit)` schedules numbers and a 90 ms debounce; after settling it may restore camera, call `fitZoom()`, then repaint numbers.
- Camera saved/restored via `orientationInfo`:
  `quaternion, zoom, transXPercent, transYPercent, centerPt, modelRadius`; restore with `moveto 0 quaternion {…} zoom tx ty {cx cy cz} radius;`.
- `fitZoom()` uses projected atoms + radii + toolbar rect to compute a zoom cap so labels stay inside the canvas; `renderedOpticalGeometry()` reads canvas pixels to find the rendered ink bounds.

## Picking and keyboard interaction

- The SVG overlay has `pointer-events: none`.
- Picking happens on the `.nl-gps-3d-canvas` surface:
  - `pointerdown` records pointer;
  - drag > 6 px counts as rotation (`suppressPickUntil` blocks subsequent click-pick and schedules numbers);
  - on `pointerup`, if not locked and movement ≤ 6 px, compare pointer coordinates to `projectedAtoms()`; nearest atom within `max(atom radius, pointerType === "touch" ? 17 : 12)` is selected;
  - `atomPick` maps JSmol 0-based atom index → GPS atom id (`carbonIds`).
- Keyboard: ArrowLeft/Right/Up/Down cycle through carbon atoms (`focusIndex`); JSmol paints a focus halo; Enter/Space picks the focused carbon; `aria-label`/`aria-live` hint updated.
- Buttons call JSmol `rotate y -15`, `rotate y 15`, `rotate x 15`, `rotate x -15`, and `zoom` scripts, then `settleNumbers()`.

## Verification / integrity (why it feels solid)

- 3D manifest: `games/assets/gps-sc41-3d/manifest.json` fetched via verified catalog with SHA-256 (`manifestSHA256`).
- SDF verified by `row.sdfSHA256`; manifest row must match `entry.sourceSHA256`, identity status and stereo check, allowed source paths; SDF text checked for forbidden `end "..."` lines.
- Mounted model verified against row data (`atoms`, `bonds`, coordinates, charges, isotopes, `_bpt` bond indices).
- SDF/assets fetched as verified bytes; JSmol version pinned to supported versions.

## Potential adaptation for MuLERMoCs (later discussion only)

Our app already has JSmol 3D (`spt/init-3-59.spt`, JSmol CDN-loaded) with:
- JSmol labels/echoes via `showAtomSymbols3D`, `fMulerEchoZoomWrap()` (font scaling fixes);
- 3D atom/bond picking via JSmol `pickCallback`;
- 3D highlight channels (cyan picks, green solved component, locant emphasis `#193F8F`/`#9ac1ed`);
- closed/Drupal constraints: no runtime molecule fetch, relative paths, static artifacts, CSP/Drupal hosting later.

If we consider copying the overlay idea later:
- Keep JSmol for 3D rendering; add a sibling SVG overlay with `pointer-events: none` for numbered locants.
- Use `{*}.sx.all` / `{*}.sy.all` in our JSmol init/applet, with our own buffer scaling/DPR handling (JSmol may be remote CDN; verify version + coordinate space).
- Coordinate with existing 3D picking/hover/paint; avoid double handling or interfering with `fMulerSelectPresentBlocked` / quiz target logic.
- Repaint overlay on JSmol camera changes (rotate/zoom/resize) and on our 3D paint/solved green flushes (`fMulerAfter3DLoad`, `fMulerPresentSolved3DFlush`).
- Style with our palette/UI (dark blue `#193F8F` locants, light blue `#9ac1ed` secondary numbering, white badges/leader lines; optional rings per state; our fonts/Arial override).
- Decide scope: selected path only vs all carbons; show numbers for chain/locant/quiz target; review mode; keyboard/touch accessibility; Greek labels/ARIA.
- Test in closed/Drupal constraints: no extra network fetch beyond JSmol; fallback if JSmol unavailable; performance on school hardware; narrow viewer layout; dual 2D/3D split.
- This is **not** a current task — owner wants to think about it for a later stage. M8 remains deferred; cyclic/aromatic discussion also later.

## Quick copy-paste checklist if implemented later

1. Add overlay DOM (`svg.locants`) inside 3D host wrapper with absolute positioning.
2. Expose a function that evaluates `{*}.sx.all`/`{*}.sy.all` on the mounted applet and converts to CSS px.
3. Implement `projectedAtoms()` with radius estimate from 3D bond lengths.
4. Implement badge placement + leader lines + digit-width badge radius.
5. Schedule on RAF; debounce after camera moves; repaint on resize/drag/zoom.
6. Style badges via CSS custom props and state classes; keep black/coloured molecule rendering untouched.
7. Add hit-testing/keyboard only if needed (we already have JSmol picking; may not need manual hit-testing).
8. Verify model/source integrity as our existing loader/release contract already does; do not weaken our 3D load/flush order invariants.
