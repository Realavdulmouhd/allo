# ADR-0002: Application id and bundle id

- Status: proposed
- Date: 2026-12-07

## Context

The Android package name and iOS bundle id can never change after the first store release.

## Proposal

`app.allo.quran` for production on both platforms, unless the domain we buy points to a better reverse-domain id. Development and preview builds append `.dev` and `.preview`, so they can use this id family before the decision is final.

## Decision

Pending the domain purchase (setup checklist, Cloudflare step).
