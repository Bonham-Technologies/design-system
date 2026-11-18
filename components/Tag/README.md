# Tag

Shows a short state as a square marker plus an uppercase mono label, or a plain fact as a quiet sans chip.

**Status variants**: `bt-tag--ok`, `--warn`, `--danger`, `--info` color the marker from the `status-*` tokens; plain `bt-tag` is neutral; `bt-tag--signal` fills it with `signal-fill` for the single thing on screen that is the headline ("Airgap ready", "New").

**Plain variant**: `bt-tag--plain` drops the marker and the mono face. Use it for things that aren't a status, such as credentials or categories ("M.S. Computer Science").

**Rules**

- Status tags are one of the few places mono type appears. Keep them for real states ("In development", "Live").
- The label carries the meaning, the marker only backs it up. Never a colored dot with no word.
- One to three words, no punctuation.
- Square corners (`radius-none`), never a pill.
- At most one `bt-tag--signal` per view.

**The consumer provides** the label and picks the variant.

Hand-written for this system; there is no React bundle yet.
