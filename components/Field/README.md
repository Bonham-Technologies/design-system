# Field

A labelled text input with help text underneath that turns into the error message when needed.

**Parts**: `bt-field` (the `<label>` wrapper), a `bt-label` span, `bt-field__input`, `bt-field__help`. Add `bt-field--error` to the wrapper and `aria-invalid="true"` to the input for the error state. Use `bt-field__input--mono` for hashes, keys, paths and IDs.

**Rules**

- The label sits above the input in the sans `eyebrow` style, sentence case. Placeholder text is an example ("you@agency.gov"), never the label.
- Inputs are 44px tall with a `line-strong` border (3.5:1 against `bg-surface`), so the box reads without color.
- Error text says what to do, in one sentence: "Paste all 64 characters", not "Invalid input".
- Errors switch the border to a 2px `status-danger` line, so the state shows in weight as well as hue.

**The consumer provides** the label, the input's name and type, the help text and the validation.

Hand-written for this system; there is no React bundle yet.
