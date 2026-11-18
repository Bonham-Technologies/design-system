# Panel

The basic container: a plain hairline box on `bg-surface` with square corners and generous padding.

**Parts**: `bt-panel`, then optionally `bt-panel__head` (a `bt-label` on the left, a tag or ghost button on the right), `bt-panel__title` (heading-2) and `bt-panel__body` (body in `ink-muted`).

**The accent**: `bt-panel--active` adds two small orange corner ticks and a stronger border. It marks the one featured or recommended panel in a group. Plain panels have no ticks.

**Rules**

- Outline with `line-hairline` and no shadow. Shadow is only for things that float (see `shadow-overlay`).
- One `bt-panel--active` per group, and not in every group. The ticks only read as an accent if they're rare.
- Don't number panels unless they're steps in a real sequence.
- Not everything needs a box. A list of services or features reads lighter as open columns under a `line-strong` rule.
- Padding is `space-8`; the gutter between panels is `space-6`.

**The consumer provides** the content and the layout grid.

Hand-written for this system; there is no React bundle yet.
