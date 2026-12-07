# Allo

**Your allo, in your pocket.** · <span dir="rtl">لوحُك في جيبك</span>

A free Quran app for reading, listening and memorizing, on Android, iOS and the web. It follows your recitation word by word and points out mistakes. It works offline, and your voice never leaves your phone.

The allo is the wooden slate children in West Africa have used for generations to memorize the Quran.

<div dir="rtl">

تطبيق مجاني لقراءة القرآن الكريم وسماعه وحفظه، على أندرويد وآيفون والويب. يتابع تلاوتك كلمةً كلمة وينبّهك إلى الخطأ، دون إنترنت، ولا يغادر صوتُك جهازك.

</div>

## What it does

- The 15-line Madani mushaf, line for line as printed
- Recitation checking, free for everyone
- Hifz mode, a guard against mixing up similar verses, and a sabaq, sabqi and manzil review schedule
- Arabic first, then English and Hausa

Allo helps you practise. It does not replace a teacher.

## Status

Early development. The plan is in [docs/product-spec.md](docs/product-spec.md).

## Run it

```bash
npm ci
npm test
npm run web
```

Phone builds come from EAS (`eas-build` workflow). Expo Go is not supported because the app uses native modules. See [docs/architecture.md](docs/architecture.md).

## Rules for changes

- Quran text comes only from verified sources and is checked in CI. One wrong mark blocks a release.
- Every new string needs Arabic, English and Hausa.
- Use `start` and `end`, never `left` and `right`, so layouts flip in RTL.

Security reports: see [SECURITY.md](SECURITY.md).

## Licence

Code: [AGPL-3.0](LICENSE). Data, fonts, models and audio keep their own licences, listed in [LICENSES.md](LICENSES.md).
