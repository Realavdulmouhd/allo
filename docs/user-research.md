# User research

Each complaint becomes a requirement. Every row links its source; rows marked "to verify" have no source yet and must not drive scope until one is found.

| What users say | Source | Requirement |
| --- | --- | --- |
| Mistake detection is a paid feature | [Tarteel on the App Store](https://apps.apple.com/us/app/tarteel-%D8%AA%D8%B1%D8%AA%D9%8A%D9%84-ai-quran/id1391009396) | Free forever, on device |
| Voice features need a stable internet connection | [Tarteel on the App Store](https://apps.apple.com/us/app/tarteel-%D8%AA%D8%B1%D8%AA%D9%8A%D9%84-ai-quran/id1391009396) | Offline recognition after the first model download |
| Tajweed mistakes are not detected | [Tarteel launch post](https://tarteel.ai/blog/introducing-mistake-detection/) (word-level only) | Tajweed coach with per-word remarks |
| Words flagged that were recited correctly | [Tarteel help: a mistake was flagged that I didn't make](https://support.tarteel.ai/en/articles/16559266-a-mistake-was-flagged-that-i-didn-t-make) | False alarms under 1 per 100 words, measured in [accuracy.md](accuracy.md) |
| Battery use while reciting | [Tarteel help: does the app drain my battery](https://support.tarteel.ai/en/articles/12414467-does-the-app-drain-my-battery) | VAD pauses inference in silence; int8 models; mic released when idle |
| Voice search is slow | [Tarteel help: voice search or feedback is slow](https://support.tarteel.ai/en/articles/12159951-voice-search-or-feedback-is-slow) | On-device phoneme index; results under 1 s |
| App crashes or freezes | [Tarteel help: the app keeps crashing or freezing](https://support.tarteel.ai/en/articles/14061855-the-tarteel-app-keeps-crashing-or-freezing) | Performance budgets in [performance.md](performance.md) |
| Uthmani words render broken or overlapping | [Greentech feedback: An-Nahl 16:90 word broken](https://feedback.gtaf.org/quran/p/in-android-sura-nahl-1690-an-arabic-word-is-broken) | QPC page fonts only; rendering checks on fixed pages in CI |
| Last word of an ayah missing | [Greentech feedback: Ar-Ra'd 13:37](https://feedback.gtaf.org/quran/p/ar-rad-13-37-is-missing-the-last-word) | Word counts per ayah cross-checked against Tanzil in CI |
| Tajweed colours shown wrong | [Greentech feedback: tajweed not showing correctly](https://feedback.gtaf.org/quran/p/tajweed-is-not-showing-correctly) | Tajweed mushaf from the QPC V4 tajweed fonts, not our own colouring |
| Search works only sometimes | [Greentech feedback: search not always working](https://feedback.gtaf.org/quran/p/search-improvements-search-is-not-always-working-sometimes-working-sometimes-not) | Search covered by E2E tests |
| Search across all verb and noun forms | [Greentech feedback: search all forms](https://feedback.gtaf.org/quran/p/search-feature-all-forms-of-arabic-verb-and-noun-form) | Root-aware Arabic search (Day 6) |
| Teachers want to check homework; similar verses confuse memorizers | to verify (no public source found yet) | Teacher halaqa mode; mutashabihat guard |
| Listening to Sheikh Maher while memorizing and before sleep | to verify (ask testers) | Sleep timer with fade-out; Maher as default reciter |
