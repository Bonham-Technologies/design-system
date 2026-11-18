# Changelog

All notable changes to the Bonham Technologies design system. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and versions follow the
rules in the README.

## Unreleased

## 1.0.0 - 2026-11-18

The first release: the system as it shipped on bonham.tech.

### Added

- `tokens.json` and `tokens.css`: 27 colors with Daylight and Night values, nine spacing steps, four radii, two stroke weights, one overlay shadow and the two font stacks.
- `fonts/`: Archivo (variable, normal and italic) and IBM Plex Mono (400, 400 italic, 500, 600), latin subset, with `fonts.css` and the licence texts in `licenses/`.
- `components/bundle.css`: Button, Tag, Field, Panel, Readout, Terminal, Terrain and ProductLockup, each with guidelines and a sample.
- `GUIDELINES.md`: voice, color, typography, layout, the terrain motif, photography and the product family.
- `assets/Photography/`: four public-domain photographs of the Teton Range, with source and licence records.
- `index.html`: a preview of every token and component in both themes.
- Checks: the generated files match their sources, the two Night blocks are identical, text and control colors meet WCAG AA in both themes, components use only tokens that exist, and exported files are unchanged since the export.
