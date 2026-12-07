# ADR-0003: Start EAS builds from GitHub Actions

- Status: accepted
- Date: 2026-12-07

## Context

Builds must run in the cloud. The Expo access token is a powerful secret.

## Decision

The `eas-build` workflow starts EAS builds (`--no-wait`). It runs by hand (choose profile and platform) and automatically on `main` when native inputs change (`package-lock.json`, `app.config.ts`, `eas.json`). The token lives only in GitHub Secrets as `EXPO_TOKEN`. JavaScript-only changes reach devices through EAS Update: the `eas-update` workflow publishes every merge to `main` to the `preview` channel.

Day-to-day testing uses **preview** builds (standalone, internal distribution), not development-client builds. A development client needs a Metro server on the tester's network, and our tester has no local machine to run one. The `development` profile stays for contributors who do.

## Consequences

- No developer machine or coding session holds the Expo token.
- Free EAS build minutes are spent only when native code changes.
- A merged JS change shows up on test phones after the app is restarted twice (download, then apply).
