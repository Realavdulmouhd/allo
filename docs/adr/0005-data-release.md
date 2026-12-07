# ADR-0005: Build the Quran data in CI and ship it as a release

- Status: accepted
- Date: 2026-12-08

## Context

The Mushaf page needs every word, its glyph code, its page and line, and one font per page. QUL has all of it, but downloads need a signed-in account. The 604 page fonts are large: the woff2 copies Quran.com serves add up to 97.7 MB. A text error in a Quran app is not a small bug.

## Decision

- The owner downloads the QUL files while signed in and attaches them to a draft release named `qul-sources-v1`, which is never published, because QUL has not confirmed a licence that allows redistribution. Nothing signs in on the owner's behalf.
- The manual `data` workflow builds `quran.db` with `tools/data/build.py`, runs `tools/data/check.py`, and uploads the result as an artifact. It never publishes. The owner attaches the artifact's files to a release named `data-v1` and publishes it only after QUL confirms in writing that a free app may package their data.
- The checks fail the build unless every ayah matches Tanzil letter for letter (marks set aside), every page has the right number of lines, every word sits on a line and every glyph exists in its page font.
- `data/manifest.json` pins each release file to its SHA-256. `scripts/fetch-data.mjs` downloads and checks them in CI and on EAS (`eas-build-post-install`). Data files never enter git.
- The app bundles the fonts for Juz 1 and Juz 30 (pages 1 to 21 and 582 to 604). Their woff2 copies come to 5.9 MB; the app uses the TTFs, and the `data` workflow lists their exact size. The rest come as one font pack, downloaded once on first open of a page outside those ranges.

## Consequences

- A fresh install reads Al-Fatiha, the start of Al-Baqarah and Juz 30 with no network.
- Rebuilding the data is one click, and every build is checked the same way.
- The first open of a middle page needs one download. The app must say so and work offline after it.
- The KFGQPC page terms are recorded in LICENSES.md. QUL's written answer must be recorded there before `data-v1` is published.
- The data job needs `contents: write` to read a draft release. It runs only by hand and never writes.
