# Contributing to the Bonham Technologies design system

Thanks for helping. Two things to know first.

**The design is decided elsewhere.** The tokens, components, guidelines, fonts and photographs
are exported from the design source and copied here unchanged (`export.json` lists them, and
the checks fail if one is edited here). A pull request that changes a color, a size or a
component's look will be closed with thanks. If a value seems wrong, for example a contrast
failure or a broken rule, open an issue saying what you see and where.

**Pull requests are welcome for everything else:** the build script, the checks, the preview
page template, the README and the workflow.

## Setup

Node 22. There is nothing to install.

```bash
node scripts/build.mjs      # rebuild tokens.css, fonts/fonts.css and index.html
node --test tests/*.test.mjs          # run the checks
```

## Before you open a PR

- `node --test tests/*.test.mjs` passes, and `node scripts/build.mjs --check` reports nothing out of date.
- Keep PRs focused, and add or update a test for a behaviour change.
- Conventional-commit style titles (`feat:`, `fix:`, `docs:`, `chore:`).
- Add a line under `## Unreleased` in `CHANGELOG.md`.
- `main` is protected: open a pull request, wait for the `ci-status` check to pass, and
  squash-merge.

## Developer Certificate of Origin

Every commit needs a `Signed-off-by: Name <email>` line with the same name and email as the
commit's author; `git commit -s` adds it from your git config. The sign-off certifies the
[Developer Certificate of Origin](https://developercertificate.org/). The DCO check on each
pull request enforces it for every contributor who is not a verified member of the
Bonham-Technologies organisation. `git commit --amend -s` signs off the last commit, and
`git rebase --signoff HEAD~N` the last N. Contributions are accepted under the Apache License 2.0
(see `LICENSE`).
