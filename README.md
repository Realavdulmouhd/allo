<div dir="rtl">

# ألو

**لوحك في جيبك.**

ألو تطبيق مجاني لقراءة القرآن الكريم وحفظه، على أندرويد وآيفون والويب. يتابع تلاوتك كلمة بكلمة وينبّهك إلى الأخطاء، دون اتصال بالإنترنت، ودون أن يغادر صوتك جهازك.

سُمّي التطبيق باسم «الألو»، وهو اللوح الخشبي الذي حفظ عليه أجيال من أطفال غرب أفريقيا كتاب الله.

- مصحف المدينة (١٥ سطرًا) مطابق للطبعة سطرًا بسطر
- تصحيح التلاوة بالذكاء الاصطناعي، مجاني دائمًا
- وضع الحفظ، والمتشابهات، وجدول المراجعة (السبق والسبقي والمنزل)
- العربية أولًا، ثم الإنجليزية والهوسا

ألو أداة للتدرّب، وليس شيخًا. واصل التعلّم على يد معلّم متقن.

</div>

---

# Allo

**Your allo, in your pocket.**

Allo is a free Quran reading and memorization app for Android, iOS and the web. It follows your recitation word by word and flags mistakes, offline, and your voice never leaves your phone.

The name comes from the allo, the wooden slate on which generations of children in West Africa memorized the Quran.

- The 15-line Madani mushaf, matching the printed page line for line
- AI recitation checking, free forever
- Hifz mode, similar-verse (mutashabihat) guard, and a sabaq, sabqi and manzil review schedule
- Arabic first, then English and Hausa

Allo is a practice aid, not a sheikh. Keep learning with a qualified teacher.

## Status

Early development. See [docs/product-spec.md](docs/product-spec.md) for the plan.

## Contributing

```bash
npm ci
npm test
npm run web
```

Native features need a development build from EAS; Expo Go is not supported. See [docs/architecture.md](docs/architecture.md).

Rules that apply to every change:

- The Quran text comes only from verified sources and is checked in CI. A single wrong mark blocks a release.
- Every new string needs Arabic, English and Hausa entries.
- Use `start`/`end`, never `left`/`right`, so layouts flip in RTL.

To report a security issue, see [SECURITY.md](SECURITY.md).

## Licence

Code: [AGPL-3.0](LICENSE). Data, fonts, models and audio keep their own licences, listed in [LICENSES.md](LICENSES.md).
