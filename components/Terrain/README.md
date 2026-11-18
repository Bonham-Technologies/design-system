# Terrain

The brand's terrain motif in its three forms: a photograph, the signature ridgeline traced from it, and a field of topographic contour lines.

All three are the same idea: the mountains the company is tied to, seen as they are (photograph), from the side (ridgeline) and from above (contours). The Teton Range is the primary reference; Mount Timpanogos is the secondary one, for founder and Utah content.

**Photograph** (`bt-photo`): a `<figure>` with the image and a credit caption. The primary image is the Teton peaks above the cloud (NPS / A. Falgoust). Only photographs listed in the Photography asset group, each with its licence recorded. In Night the image is dimmed slightly; the file is not altered.

**Ridgeline** (`bt-ridge`): the Teton skyline, with the Grand Teton at center, traced from the "Morning Light on Grand Teton" photograph (NPS / Adams) and kept at its true proportions. Three flat layers, `bt-ridge__far` (the traced skyline), `__mid` and `__near` (the same profile, smoothed and lowered), filled from the `ridge-*` tokens, plus `bt-ridge__beacon`, one small `signal-fill` square on the Grand Teton's summit. Copy the three paths from this preview unchanged. Keep the 4:1 shape: don't stretch it flat.

**Contours** (`bt-contours`): real contours of the Teton Range around the Grand Teton, from USGS 3DEP elevation data, 200 m interval, north up, as 1px lines in `contour-line`. A small `signal-fill` square (`bt-contours__summit`) marks the Grand Teton's summit, the same summit the ridgeline marks. Placed on the right of a `bt-band--forest` band behind a short statement in `bt-band__quote`. Copy the path from this preview unchanged.

**Bands**: `bt-band--forest` is the solid supporting-color field (text in `forest-on`); `bt-band--tint` is the quiet `forest-tint` background for alternating sections.

**Rules**

- Terrain has to mean something where it appears: the place the company is tied to, opening or closing a page, or behind a statement of belief. Never filler.
- One terrain form per section. A page typically opens with the photograph, carries contours behind one statement, and closes with the ridgeline.
- Where a photograph appears, leave the drawn forms out of that section.
- The ridgeline sits at the bottom edge of a page or section, full width, never boxed.
- Contours only on `forest-fill`, behind large text (20px or more).
- Don't redraw, recolor outside the tokens, animate or add to them (no trees, sun, clouds or wildlife).

**The consumer provides** the placement and, for a band, the statement.

Hand-written for this system; there is no React bundle yet.
