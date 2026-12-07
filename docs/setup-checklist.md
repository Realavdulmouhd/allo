# Setup checklist

Accounts and dashboard settings the project depends on. Secrets never go in this repo; each item names where its secret lives.

## GitHub

- [ ] Create `Realavdulmouhd/allo`: public, empty (no README, licence or .gitignore)
- [ ] Ruleset `protect-main` on the default branch: PR required, status check `ci` required, block force pushes, restrict deletions
- [ ] Dependabot alerts and security updates on
- [ ] CodeQL default setup on
- [ ] Secret scanning and push protection on
- [ ] Topics: quran, hifz, expo, react-native, offline-first, islam

## Expo / EAS

- [ ] Expo account created (username: ______)
- [ ] Project `allo` created; project ID added to `app.config.ts` (not secret)
- [ ] Access token `github-actions` stored as GitHub Secret `EXPO_TOKEN`
- [ ] First Android preview build installed on the Samsung phone

## Supabase

- [ ] Organisation `Allo`, project `allo-prod` in Frankfurt (eu-central-1); database password in password manager
- [ ] Project `allo-dev`
- [ ] EAS environment variables `EXPO_PUBLIC_SUPABASE_URL`, `EXPO_PUBLIC_SUPABASE_ANON_KEY`
- [ ] GitHub Secrets `SUPABASE_ACCESS_TOKEN`, `SUPABASE_DB_PASSWORD`, `SUPABASE_PROJECT_REF`

## Hugging Face

- [ ] Accept the Quran-Lab model terms on the model page
- [ ] Read token stored as GitHub Secret `HF_TOKEN`

## Cloudflare

- [ ] Account created; Pages project `allo`
- [ ] GitHub Secrets `CLOUDFLARE_API_TOKEN` (Pages edit only), `CLOUDFLARE_ACCOUNT_ID`
- [ ] Domain bought (try in order: allo.app, getallo.app, alloquran.app, allo-quran.org, alloapp.org)
- [ ] Email Routing for support@ and hello@
- [ ] ADR-0002 accepted with the final app id

## Google Play

- [ ] Personal developer account ($25), identity verified
- [ ] App "Allo: Quran Hifz & Recitation" created
- [ ] Closed testing track; 20 to 25 testers recruited (12 must stay opted in for 14 days)
- [ ] Service account JSON key stored in EAS (for EAS Submit)

## Apple (when ready to pay)

- [ ] Apple Developer Program ($99/year)
- [ ] App Store Connect record, bundle id per ADR-0002

## Monitoring

- [ ] Sentry project `allo-app`: EAS env `EXPO_PUBLIC_SENTRY_DSN`, secret `SENTRY_AUTH_TOKEN`
- [ ] PostHog EU project: EAS env `EXPO_PUBLIC_POSTHOG_KEY`

## Auth providers

- [ ] Google Cloud OAuth clients (Android, iOS, web) configured in Supabase Auth
- [ ] Sign in with Apple (after Apple enrolment)

## Social handles

- [ ] Reserve handles on X, Instagram, TikTok, YouTube, Facebook
