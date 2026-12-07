# Data sources

`data.yml` builds `quran.db` from files the owner downloads from the Quranic Universal Library (QUL, https://qul.tarteel.ai) while signed in, and attaches to a **draft** release named `qul-sources-v1`. QUL downloads need a free account; the workflow never signs in or works around that.

`qul-sources-v1` stays a draft and is never published. QUL lists its licence as not yet confirmed, and a published release would redistribute the files to anyone. Only people and tokens with push access can see a draft, which is why `data.yml` asks for `contents: write`.

The built files (`quran.db` and the page fonts) go to the `data-v1` release, which the app downloads. It is a normal release, published only after QUL confirms in writing that a free app may package their data.

| File name in the release                  | QUL resource                                            | Used for                             |
| ----------------------------------------- | ------------------------------------------------------- | ------------------------------------ |
| `qpc-v2-glyph-word-by-word.json`          | Quran script > QPC V2 Glyph - Word by Word (JSON)       | glyph codes for the page fonts       |
| `uthmani-word-by-word.json`               | Quran script > Uthmani - Word by Word (JSON)            | readable Uthmani text per word       |
| `kfgqpc-v2-layout-1421h-print.db`         | Mushaf layout > KFGQPC V2 layout (1421H print) (SQLite) | the 15-line pages                    |
| `surah-names.json`                        | Quran metadata > Surah names (JSON)                     | names, revelation place, ayah counts |
| `juz.json`                                | Quran metadata > Juz (JSON)                             | juz boundaries                       |
| `hizb.json`                               | Quran metadata > Hizb (JSON)                            | hizb boundaries                      |
| any `.zip` holding `p1.ttf` to `p604.ttf` | Font > QPC V2 Font (TTF)                                | page fonts                           |
| `surah-names.ttf` (optional)              | Font > a surah name font                                | surah headings                       |

The workflow also downloads Tanzil's Uthmani text (https://tanzil.net/download) to cross-check every ayah letter by letter.

Translations are not part of data v1. QUL lists their licence as not yet confirmed, and neither Saheeh International nor the Hausa translation of Abubakar Mahmud Gumi has a licence recorded for redistribution. The tables exist and stay empty until a licence is on record in LICENSES.md.

## What the checks prove

- 114 surahs and 6,236 ayahs, and each surah's ayah count matches its metadata.
- 604 pages; 15 lines on every page except the first two, which have 8.
- Every ayah line's word range starts right after the previous one ends, and the last line ends on the last word.
- Every word sits on a line.
- Every ayah has the same letters as Tanzil once marks are set aside.
- Every glyph code exists in the font of its page.
- Every translation key is a real verse key.
- One SHA-256 per surah, recorded in the `checksums` table and in `checksums.txt`.

Run the unit tests with `python -m unittest discover -s tools/data/tests`.
