# Readout

A single figure with its label: mono numerals under a 2px rule, with the label and note in plain sans.

**Parts**: `bt-readout`, a `bt-label`, `bt-readout__value` (the readout style, tabular figures), an optional `bt-readout__unit` inside the value, and a `bt-readout__note` in `ink-muted`. `bt-readout--signal` turns the rule orange for the headline figure.

**Rules**

- Real numbers only. If a figure isn't known, leave the readout out rather than inventing one.
- Three or four readouts in a row at most, one of them `--signal`.
- Units go in `bt-readout__unit`, smaller and muted, so the number reads first.
- The note says where the number comes from or what it means, in under six words.

**The consumer provides** the label, value, unit and note.

Hand-written for this system; there is no React bundle yet.
