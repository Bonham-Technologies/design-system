# Security Policy

## Supported Versions

Only the latest release and the current default branch receive fixes.

## Reporting a Vulnerability

Please **do not** open a public issue for security problems. Report privately via
[GitHub Security Advisories](https://github.com/Bonham-Technologies/design-system/security/advisories/new).

Include what you found, where, and how to reproduce it. You should hear back within a few
business days; please allow a reasonable window for a fix before public disclosure.

## Scope notes

This repository holds static files (stylesheets, fonts, images, documentation) and a small
build script with no dependencies. It runs no service and holds no secrets. In scope:
anything in the build script, the checks or the GitHub Actions workflow that could run code
from a pull request with more access than it should have, and anything in the published files
that could harm a site that copies them (for example a stylesheet rule or preview script that
loads something from another host). Out of scope: the sites that use this system; report
those to the site's own repository.
