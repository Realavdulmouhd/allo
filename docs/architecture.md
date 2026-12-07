# Architecture

## Overview

One TypeScript codebase on Expo builds Android, iOS and the web. Builds run on EAS (mobile) and GitHub Actions (web). Nothing needs to be installed on a contributor's laptop beyond Node.

```
app/                 Expo Router routes (screens)
src/features/<x>/    feature code: reader, audio, recitation, hifz, review, search, share, teacher, account
src/db/              Drizzle schemas and queries
src/i18n/            i18next setup and locale files
src/theme/           design tokens, fonts, contrast helper
src/lib/             shared utilities (settings store, storage)
tools/data/          data pipeline and integrity checks
supabase/            migrations (with RLS) and edge functions
```

## Key choices

| Concern       | Choice                                                                                      | Notes                                                         |
| ------------- | ------------------------------------------------------------------------------------------- | ------------------------------------------------------------- |
| App framework | Expo SDK 58, Expo Router, New Architecture                                                  | [ADR-0001](adr/0001-expo.md)                                  |
| Builds        | EAS, started from GitHub Actions                                                            | [ADR-0003](adr/0003-builds-from-ci.md)                        |
| App state     | Zustand, persisted to `expo-sqlite/kv-store` (native) or `localStorage` (web)               | Sync reads, so the first frame already has the saved language |
| Local data    | `expo-sqlite` + Drizzle. Read-only `quran.db`, separate `user.db`                           | Day 2                                                         |
| i18n          | i18next + expo-localization                                                                 | Arabic, English, Hausa in v1                                  |
| Recitation    | `@tilawa/core` behind an engine interface; onnxruntime on mobile and in a Web Worker on web | Day 4                                                         |
| Backend       | Supabase (Frankfurt), RLS deny by default                                                   | Day 7                                                         |

## Right-to-left

- `expo-localization` is configured with `supportsRTL: true`.
- React Native fixes layout direction at startup. Changing between an RTL and an LTR language calls `I18nManager.forceRTL` and reloads the app (`src/i18n/direction.ts`).
- On the web, direction follows `<html dir>`, set without a reload (`direction.web.ts`).
- Styles use `start`/`end`. ESLint rejects `left`/`right`/`marginLeft` and friends.

## Web rendering

Web pages are rendered ahead of time (`web.output: "static"`) in Arabic. To keep the first client render identical to the HTML, saved settings load on the web only after a screen has hydrated (`hydrateWebSettings` in `src/lib/settings.ts`, called from `Screen`). Hosting is Cloudflare Pages; `public/_headers` sets COOP/COEP (needed for WebAssembly threads) and a Content Security Policy.

`script-src` allows `'unsafe-inline'` because Expo inlines a hydration flag script. Replace with a hash once the output is stable.

## Build variants

`APP_VARIANT` (set per EAS profile) picks the app id and name, so dev, preview and store builds can be installed side by side:

| Profile     | App id                   | Channel     |
| ----------- | ------------------------ | ----------- |
| development | `app.allo.quran.dev`     | development |
| preview     | `app.allo.quran.preview` | preview     |
| production  | per ADR-0002             | production  |
