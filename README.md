# Allo

**Your allo, in your pocket.** · <span dir="rtl">لوحك في جيبك</span>

Allo is a free Quran app for reading, listening and memorizing, on Android, iOS and the web. It follows your recitation word by word and shows you where you went wrong. It works offline, and your voice never leaves your phone.

The allo is the wooden slate that children in West Africa have used for generations to memorize the Quran.

<div dir="rtl">

تطبيق مجاني لقراءة القرآن الكريم والاستماع إليه وحفظه، على أندرويد وآيفون والويب. يتابع تلاوتك كلمة بكلمة وينبهك إلى أخطائك، ويعمل دون إنترنت، ولا يغادر صوتك هاتفك.

</div>

## What it does

- The 15-line Madani mushaf, line for line as printed
- Recitation checking, free for everyone
- Hifz mode, help with verses that sound alike, and a sabaq, sabqi and manzil review plan
- Arabic first, then English and Hausa

Allo is for practice. Keep reading with a teacher.

## About me

I'm Abdulrahman Suleiman, a software engineer from Zamfara, Nigeria. I teach Qur'an recitation and Arabic. I'm building Allo as sadaqah jariyah, so it will stay free.

## Status

Early days. The plan is in [docs/product-spec.md](docs/product-spec.md).

## Run it

```bash
npm ci
npm test
npm run web
```

Phone builds come from EAS (the `eas-build` workflow). Expo Go won't work because the app uses native modules. See [docs/architecture.md](docs/architecture.md).

## Rules for changes

- Quran text comes only from checked sources, and CI tests it. One wrong mark blocks a release.
- Every new string needs Arabic, English and Hausa.
- Use `start` and `end`, never `left` and `right`, so layouts flip for right-to-left languages.

Found a security problem? Please read [SECURITY.md](SECURITY.md).

## Licence

The code is [AGPL-3.0](LICENSE). Fonts, data, models and audio keep their own licences, listed in [LICENSES.md](LICENSES.md).
