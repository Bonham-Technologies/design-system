# Button

Starts an action. Primary is safety orange with dark text, and each view gets one primary.

**Variants** (`bt-button` plus one modifier)

| Modifier | Use |
| --- | --- |
| `bt-button--primary` | The one action you want taken: "Start a project", "Deploy". `signal-fill` with `signal-on` text. |
| `bt-button--secondary` | Every other action of equal weight. `bg-surface` with a `line-strong` border. |
| `bt-button--ghost` | Low-emphasis actions in toolbars and panel headers. |
| `bt-button--danger` | Destructive actions. Outlined in `status-danger`, never filled orange. |
| `bt-button--sm` | 32px tall, for dense tables and toolbars. The default is 44px, a full touch target. |

**Rules**

- Labels are a verb plus an object, sentence case, no trailing period: "Deploy bundle", not "Submit".
- An arrow (`bt-button__arrow`, the mono `→`) only on links that take you somewhere else.
- Disabled buttons keep their label and say why nearby. Prefer `aria-disabled="true"` so the button stays focusable.
- Focus shows a 2px `focus-ring` outline, offset 2px. Never remove it.

**The consumer provides** the element (`<button>` for actions, `<a>` for navigation), the label and the handler.

Hand-written for this system; there is no React bundle yet.
