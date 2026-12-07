# Product spec

## What Allo is

A Quran reading, listening and memorization app for Android, iOS and the web. Its core is on-device recitation checking: the app follows the user's recitation word by word and flags mistakes, offline and free.

The allo is the wooden slate West African children use to memorize the Quran. Allo is that slate for every Muslim.

## Principles

1. **The text is exact.** Every letter, harakah, waqf sign and ayah number matches the authoritative source. Text comes only from verified sources, and integrity tests run on every PR. One wrong mark blocks a release.
2. **Offline first.** Reading, downloaded audio and recitation checking work without internet after the first download.
3. **Private by design.** Recitation audio never leaves the device. No account needed for core use.
4. **Recitation checking is free forever.** No paywall on mistake detection, hifz mode or tajweed feedback.
5. **Arabic first.** Every screen is designed in Arabic (RTL) and then checked in English and Hausa.
6. **Cheap phones are first-class.** The target device is a 2 GB RAM Android phone on a slow network.
7. **Calm.** It should feel like a printed mushaf. No ads, ever. No cheap gamification of worship.
8. **A practice aid, not a sheikh.** Feedback is labelled as practice feedback and points users to a qualified teacher.

## V1 scope

| Feature                                                                 | Done when                                                                              |
| ----------------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| Onboarding                                                              | A new user reaches page 1 in under 30 s with 3 taps or fewer                           |
| Mushaf reader (604 pages, QPC fonts, RTL flip, themes, two-page spread) | Pages 1, 2, 50, 300, 582 and 604 match print; 60 fps page turns on a 2 GB Android      |
| Translation view with word-by-word                                      | Rows map to the right ayah keys (CI)                                                   |
| Audio player (Maher Al-Muaiqly default)                                 | Word highlight stays in sync for a full surah; playback survives screen lock           |
| Live follow-along                                                       | Reciting Al-Mulk from memory lights every word with under 500 ms lag, airplane mode on |
| Mistake detection                                                       | 27 of 30 planted mistakes on Juz 30 caught; under 1 false alarm per 100 correct words  |
| Hifz mode, peek                                                         | Hidden text appears as words are recited correctly                                     |
| Mutashabihat guard                                                      | A 2:48 to 2:123 slip is detected and explained                                         |
| Search (text and voice)                                                 | Results in under 1 s, offline                                                          |
| Progress, heat map, gentle streaks                                      |                                                                                        |
| Sabaq, sabqi, manzil scheduler (FSRS)                                   | Fed by recitation scores, not self-rating                                              |
| Optional accounts and sync                                              | App fully usable signed out                                                            |
| Share as text, image, video                                             | Every share credits Allo                                                               |

V1.1 and V2 items are tracked in [ideas.md](ideas.md) and the issue tracker.

## User complaints we answer

See [user-research.md](user-research.md).
