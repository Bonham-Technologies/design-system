# Bonham Technologies

Agent-built software for places the cloud can't go.

This is the visual and verbal system for Bonham Technologies and the products under it (Unvarnish, Wickmill, EscapeSuite and whatever comes next). It replaces the earlier amber-on-black look completely.

**North star: precision meets humanity.** Bonham Technologies should feel like a sophisticated software engineering company that solves human problems. The system started from a field-equipment idea (legible, plainly labelled, squared off, one safety-orange signal) and keeps that discipline, but it is not an equipment manufacturer or a military contractor, and it shouldn't look like one.

## The balance

Every design decision holds two things at once:

| Aim for | Without |
| --- | --- |
| Engineered precision | Industrial rigidity |
| Technical credibility | Developer-centric clutter |
| Human warmth | Losing professionalism |
| Geographic character | Looking like an outdoor recreation brand |
| Simplicity | Becoming generic |

## Principles

1. **Clear to a business decision-maker.** A buyer who isn't an engineer should understand what's offered, what it costs and what to do next, without decoding anything. Technical detail is available, not in the way.
2. **One signal.** Safety orange (`signal-fill`) marks the one thing that matters in a view: the primary action or the headline figure. If two things are orange, one of them is wrong.
3. **Structure from space and lines.** Whitespace does most of the work. Hairlines (`line-hairline`) separate; shadow (`shadow-overlay`) is only for things that float.
4. **Accents are rare.** Corner ticks, mono type and numbering each mean something, so each appears only where it means it (see Shape, Typography and Motifs).
5. **Plain and checkable.** Claims are specific and true: "0 outbound calls", not "secure by design".

## Voice and content

- **First person, one engineer.** "I build…", "I'll review every line." The practice is Matty's; agents do the volume and he's accountable for the result. Use "we" only for a client engagement ("we'll scope it together").
- **Lead with the customer's problem and the outcome**, then how it's built. "A private AI assistant on your own hardware" before "local models, hardened install".
- **Concrete over abstract.** "Runs on your hardware, with your models, without a network." Avoid "cutting-edge", "seamless", "leverage", "AI-powered".
- **Short.** Headlines under eight words. Paragraphs of two to three sentences. Buttons are a verb plus an object.
- **Sentence case** for headlines, buttons, labels and titles. UPPERCASE only in mono status tags.
- **Credentials are footnotes, not headlines.** Clearance and certifications appear in the About section and proposals, never as the pitch.
- **Numbers.** Use digits ("4 models"). Write units in full in prose and abbreviated in readouts.

Examples:

| Instead of | Write |
| --- | --- |
| Leveraging cutting-edge AI to transform your workflows | Agent-built tools that run where the cloud can't go |
| Submit | Start a project |
| Error: invalid input | That hash is too short. Paste all 64 characters. |
| Secure, scalable solutions | One offline bundle, signed, with no outbound calls |

## Color

Two themes, **Daylight** (light, the default) and **Night** (dark). Every token has a value in both. Build in Daylight first, then check Night.

- **Grounds.** Pages sit on `bg-ground` (a warm off-white, or near-black at night). Panels and inputs sit on `bg-surface`. Code and terminals sit in `bg-sunken`. Menus and dialogs use `bg-raised` with `shadow-overlay`.
- **Ink.** Text uses `ink-primary`. Secondary copy and labels use `ink-muted`. Metadata uses `ink-subtle`, which passes 4.5:1 but isn't meant for paragraphs.
- **Signal.** `signal-fill` is the brand color. Text on it is always `signal-on` (dark) in both themes, never white. Orange as text uses `signal-text`. Selection backgrounds use `signal-tint`.
- **Forest, the supporting color.** A muted forest green in four roles: `terrain` as text and line (section eyebrows, accent rules, data series two), `forest-fill` as one solid editorial band per page with `forest-on` text, `forest-tint` as a quiet alternate section background, and `contour-line` for the contours. Green never styles a button or a link. If it's clickable and colored, it's orange. The roles don't trade: orange is functional (it means "act here"), green is atmosphere and structure.
- **Ridge.** `ridge-far`, `ridge-mid` and `ridge-near` fill the three layers of the ridgeline illustration. They're decorative and never sit behind text.
- **Status.** `status-ok`, `status-warn`, `status-danger`, `status-info`. Each always comes with a word or a glyph. `status-warn` is deliberately browner than signal, so a warning never reads as the brand.
- **Focus.** `focus-ring` is blue (an alias of `status-info`), 2px, offset 2px, so focus is never mistaken for the orange signal.

Ratio guide: one page is about 80% grounds and ink, about 15% forest and imagery, and at most 5% signal.

## Typography

Two families, both self-hosted (no font CDN, so pages render offline):

- **Archivo** (variable, 100–900, with italic) is the voice of the brand: headlines, body, labels, buttons, forms. Display sizes use 800 with tight negative tracking. Body uses 400 and 600.
- **IBM Plex Mono** (400, 500, 600, plus 400 italic) is for genuinely technical content only: prices and figures, IDs and versions, status tags, step numbers, code and terminal output.

If a piece of text isn't a number, a status or code, it's Archivo. Section labels, form labels, navigation and credentials are all Archivo in sentence case.

Scale: `display-xl` 72, `display-l` 52, `heading-1` 36, `heading-2` 26, `heading-3` 20, `body-l` 18, `body` 16, `body-s` 14, `eyebrow` 14 (600 weight); mono `meta` 12 (uppercase), `data` 13, `code` 14, `readout` 40.

- One `display-xl` per page. Under 768px wide, step headlines down one size.
- Body measure is 60–72 characters.
- An `eyebrow` sits above each section title: one or two plain words ("Offers", "How I work"), in `terrain`.
- Use tabular figures (`font-variant-numeric: tabular-nums`) wherever numbers line up.

## Layout and spacing

- A 4px base; layout gaps snap to 8: `space-1` 4, `space-2` 8, `space-3` 12, `space-4` 16, `space-6` 24, `space-8` 32, `space-12` 48, `space-16` 64, `space-24` 96.
- Be generous. Sections get `space-24` vertical padding on desktop and `space-16` on mobile, with `space-12` between a section title and its content.
- Panels: `space-8` padding and `space-6` gutters.
- Content max width 1200px on a 12-column grid. Text columns cap at 720px.
- Align to a left edge.
- **Compose like an editorial page, not a dashboard.** The tools are asymmetric columns, scale contrast and space, never added ornament:
  - *Section head:* title on the left (5 of 12 columns), its standfirst on the right (7 of 12), baselines aligned at the bottom.
  - *Lead and aside:* a large lead paragraph (20px) beside a short side column under a `terrain` rule ("Who it's for").
  - *Portrait column:* a square portrait with a caption and credentials beside the text, figures in a row beneath.
  - *One statement band:* a single large quote on `forest-fill`, attributed to a person.
  - *Rhythm:* alternate `bg-ground` sections with at most one `forest-tint` and one `forest-fill` band per page.
  - Layouts step down, they don't jump: three and four columns become two under 960px, and everything becomes one column only under 640px.
- Not everything is a box. Use panels for things a customer chooses between (offers, products). Use open columns under a `line-strong` rule for lists of services or features.

## Shape and lines

- **Corners are square.** `radius-none` for panels, tags and blocks; `radius-sm` (2px) for buttons and inputs; `radius-md` (4px) for menus; `radius-lg` (8px) for dialogs only. Nothing is a pill.
- **Strokes.** `stroke-hairline` (1px) for outlines and dividers, `stroke-rule` (2px) for section rules, focus and the rule above a readout.
- **Corner ticks are an accent.** Two small L-shaped ticks in `signal-fill`, at the top-left and bottom-right of a panel, mark the one featured or selected panel in a group. Plain panels have none. Use them once or twice on a page at most.

## The terrain motif

One idea in three forms: the mountains of the Mountain West that the company is tied to. It gives the brand a place, and it carries the positioning: independent, and somewhere the cloud can't go.

**Geographic identity.** Two real ranges, never generic mountains:

- **The Teton Range, Wyoming** is the signature range and the primary reference. It informs the corporate imagery and the signature ridgeline.
- **Mount Timpanogos, Utah** is the secondary reference, for the company's local roots: founder-oriented and Utah-specific content.

| Application | Reference |
|---|---|
| Website hero | Tetons |
| Signature ridgeline | Tetons |
| Corporate social banners | Tetons |
| Founder and About imagery | Timpanogos |
| Presentations and business materials | Both |
| Topographic patterns | Both |

**The three forms**

1. **Photography.** The mountains as they are. See the art direction below.
2. **Ridgeline.** The mountains from the side: the Teton skyline with the Grand Teton at center, traced from a photograph and kept at true proportions, in three flat layers (`ridge-far`, `ridge-mid`, `ridge-near`) with one small `signal-fill` square on the summit.
3. **Contours.** The mountains from above: thin topographic lines in `contour-line` on a `forest-fill` band, behind one large statement. Drawn from real USGS elevation data for the Teton Range, with the Grand Teton's summit marked. Timpanogos contours can follow the same method.

**Terrain is identity, not filler.** Use it where it says something about the company: opening or closing a page, behind a statement of what the company believes, on a cover. Don't use it to fill an empty area, break up a long page or dress a card. If removing it would change nothing about what the section says, remove it.

Use one form per section. A page typically opens with the photograph, carries contours behind one statement and closes with the ridgeline. Where a photograph appears, leave the drawn forms out of that section. The fixed drawings and their rules are in the **Terrain** component.

## Photography

**Art direction**

- Authentic Mountain West landscapes, the Tetons and Timpanogos first. Never stock "mountain" imagery from somewhere else.
- Natural lighting and realistic color, as the place actually looked. No HDR, heavy filters, sky replacement, tinting or generated imagery.
- The palette to look for: muted forest greens, warm earth tones, charcoal shadows. Avoid oversaturated skies and foliage.
- Expansive compositions with atmospheric depth: layered ridges, haze, open sky. Leave calm space beside (not behind) a headline.
- Landscape, not adventure: no skiers, bikes, climbers, gear or summit selfies.
- A photo has to sit well in both themes. Daylight shows it as is; Night dims it slightly in the page, never in the file.
- Never recolor a landscape to match the palette. Natural alpenglow is fine as it is, provided the orange primary button stays visually distinct in the same view; if it doesn't, choose a different frame, don't edit the photo.

**Sourcing and records**

- Wikimedia Commons is the first source. Prefer high-resolution, public-domain National Park Service photographs.
- Verify the licence on each file's own page before use. Don't rely on a caption, a search result or a list.
- Record every photo in the **Photography** asset group's README (and in the consuming repository): source URL, photographer and credit, licence, attribution requirement, modifications.
- Credit the photographer in a caption even when the licence doesn't require it.
- Share-alike licences (CC BY-SA) need a visible credit and licence link, and edited versions must be shared under the same licence. Prefer public-domain or commissioned work for anything that will be cropped into banners or composites.

Cleared so far, all NPS and public domain: the Teton peaks above the cloud (A. Falgoust), which is the primary corporate image and the bonham.tech hero; the warm sunrise slopes (David Restivo), the second image; "Morning Light on Grand Teton" (Adams), the source of the traced ridgeline; and the black-and-white Schwabacher's Landing (Adams), for editorial and print. Timpanogos imagery is on hold until a suitable public-domain or original photograph exists. The Photography asset group lists every photo.

## Imagery and details

- **People.** Real portraits of real people (the founder; later, customers who agree to it). Square crop, natural light, hairline `line-strong` border.
- **Numbering.** Number things only when they are a real sequence, such as process steps (01–04). Section labels, offers and services are not numbered.
- **Solid color bands.** Full-bleed strips of `signal-fill` and the forest greens in unequal widths, for covers and slide title bars.

Avoid: gradients (blue-to-purple especially), glassmorphism, glow, emoji as icons, cards with a colored left border, persistent background grids, scroll animations, stock photos of server rooms or "AI brains", and military or tactical styling (stencil type, hazard stripes, camouflage, crosshairs).

## Iconography

No icon set is chosen yet. When one is, it should be outline icons on a 24px grid with a 1.5px stroke, in `ink-primary` or `ink-muted`, sized 16 or 20 next to text. Icons only appear with a label, except in toolbars where they get a tooltip. Status uses the square marker from Tag, not icons.

## Logo

The permanent mark is being decided separately and isn't part of this system yet. The wordmark and the orange-square favicon are the agreed interim.

**Criteria for the mark:** distinctive, simple and memorable; drawable by hand; works in one color; recognizable at favicon and social-profile size. Concepts in play combine digital geometry, circuitry, mountain terrain and possibly human cognition. A B monogram is a strong candidate but not the only construction being considered.

**Until then:**

- **Wordmark.** **BONHAM** in Archivo 800, uppercase, tracking −0.01em, followed by **TECHNOLOGIES** in IBM Plex Mono 500, uppercase, 0.08em tracking, at about 45% of BONHAM's cap height, aligned to its baseline. `ink-primary` on any ground. Clear space on every side equals BONHAM's cap height.
- **Favicon.** A solid `signal-fill` square. This is a temporary placeholder and gets replaced as soon as the mark exists.

## Parent brand and product family

Bonham Technologies is the parent. Products (Unvarnish, Wickmill, EscapeSuite, Coglossa, Corelata and whatever comes next) should be recognizably from the same maker and still have room to be themselves.

**Fixed across every product:** the grounds and ink, both themes, Archivo and IBM Plex Mono, the spacing scale, square corners and hairlines, safety orange as the only action color, and the voice.

**Free for each product:**

- **One accent color**, set through `product-accent` (it defaults to `terrain`). It colors the square beside the product's name, its charts and its illustrations. It must pass 4.5:1 as text on `bg-ground` and `bg-surface` in both themes, and must not be orange, red or the `status-warn` brown.
- **Its own motif**, if it has one, in place of the terrain motif. The terrain motif belongs to the parent.
- **Its own mark**, later, in place of the accent square.

**The lockup.** A product name is set as in the **ProductLockup** component: accent square, name in Archivo 800 uppercase, "by Bonham Technologies" beneath.

**Same discipline, different products.** Products inherit the parent's discipline, not its face. A product should be recognizably from Bonham Technologies and still be told apart from its siblings at a glance, which is what the accent, motif and mark are for.

**Nothing is assigned yet.** No product has a permanent color, motif or mark. Don't assign one in passing (in a mockup, a README badge, a slide). Each product's identity gets decided in its own deliberate exploration; until then every product uses the default accent.

## Accessibility

- Text meets 4.5:1 on its intended grounds in both themes; large text, control borders, focus rings and icons meet 3:1. (Checked when the tokens were set; recheck any new pair.)
- States never rely on hue alone: tags carry words, errors thicken their border, the featured panel changes its border as well as gaining ticks.
- Touch targets are 44px (`bt-button`, `bt-field__input`); the 32px small button is for pointer-dense tools only.
- Respect `prefers-reduced-motion`: transitions are 120ms color fades and nothing moves.

## Fonts and licences

Archivo (Omnibus-Type) and IBM Plex Mono (IBM) are both under the SIL Open Font License 1.1, taken from Fontsource 5.3.0 (latin subset). The licence texts are in `licenses/`. Ship the licence beside the font files in any repository that self-hosts them.

## Components

Eight hand-written components ship as `components/bundle.css` with static previews: **Button**, **Tag**, **Field**, **Panel**, **Readout**, **Terminal**, **Terrain** and **ProductLockup**. Each has guidelines in `components/<Name>/README.md`. Class names are prefixed `bt-`, and every value is a token. There's no React bundle yet.

## Source note

This system was designed fresh on 2026-11-17 and refined in two passes the same day after Matty's design feedback on Bonham.Tech PR #14. Matty approved the direction on 2026-11-17: no further fundamental redesign. Work from here is visual refinement, photography, responsive composition and consistency. On 2026-11-17 the photography direction widened from Utah to the Mountain West, with the Tetons as the signature range and Timpanogos as the local one. No colors, fonts, assets or components were carried over from the old brand. The bonham.tech redesign built on this system was merged and went live on 2026-11-17 (Bonham.Tech PR #14). Next: bring the product sites into the family, each with its own identity explored deliberately. The permanent logo is being developed separately and will be integrated once approved.
