# Security

## Reporting

Please do not open a public issue for a security problem. Use GitHub's private vulnerability reporting on this repository (Security tab, "Report a vulnerability"). You will get a reply within 72 hours.

## What we protect

- Recitation audio is processed on the device and is never uploaded.
- No account is needed for core use.
- The app holds no service keys. Server access goes through Supabase Row Level Security, deny by default.
- Downloaded models and data packs are checked against pinned SHA-256 sums before use.
- Analytics never include Quran content, audio or recitation results tied to a person.

## Scope

In scope: this repository, the Allo apps, and the Allo website. Out of scope: third-party services we link to.
