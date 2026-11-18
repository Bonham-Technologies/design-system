# Terminal

A command and its output in a sunken mono well, used to show how a tool actually runs.

**Parts**: `bt-terminal` (a `<figure>`), `bt-terminal__bar` (a `<figcaption>` with two `bt-meta` labels: what and where), `bt-terminal__body` (a `<pre>`). Inside the body: `bt-terminal__prompt` (the orange `$`), `bt-terminal__muted` for progress text, `bt-terminal__ok` for results.

**Rules**

- Show real commands for a real tool. Don't decorate a page with fake output.
- The prompt is the only orange in the block.
- Keep it to eight lines or fewer. Link out to docs for anything longer.
- On `bg-sunken`, text is `ink-primary` or `ink-muted` only.

**The consumer provides** the commands and output, escaped as text.

Hand-written for this system; there is no React bundle yet.
