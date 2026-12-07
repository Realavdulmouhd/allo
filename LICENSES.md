# Third-party licences

Allo's code is AGPL-3.0. Everything below keeps its own licence. Add an entry here in the same commit that adds a font, data source or model.

## Fonts

| Asset                | Licence     | Source                                            | Used for                                    |
| -------------------- | ----------- | ------------------------------------------------- | ------------------------------------------- |
| IBM Plex Sans Arabic | SIL OFL 1.1 | https://github.com/IBM/plex                       | Arabic interface text                       |
| Noto Sans            | SIL OFL 1.1 | https://github.com/notofonts/latin-greek-cyrillic | English and Hausa interface text            |
| Amiri                | SIL OFL 1.1 | https://github.com/aliftype/amiri                 | Arabic headings                             |
| Material Symbols     | Apache-2.0  | https://github.com/google/material-design-icons   | Icons on Android and web (via expo-symbols) |

## Quran text and data

Surah names, meanings, ayah counts, revelation place, page ranges and juz start pages in `src/data/index.json` come from the public Quran.com API v4 (https://api.quran.com/api/v4/chapters and /juzs). They are used for navigation only and will be replaced by the QUL database. No Quran text is bundled yet.

Planned: Tanzil Uthmani (CC BY 3.0), QUL scripts, layout and metadata (licence per resource, recorded when imported).

## Models

None added yet. Planned: Quran-Lab models (non-profit licence; every feature they power stays free), HisnLabs tajweed-v2 (Apache-2.0), Silero VAD (MIT).

## Audio

Allo does not host reciters' audio. Planned word timestamps: quranlab/quran-audio and cpfair/quran-align (CC BY 4.0).

## Libraries

npm dependencies are listed in `package.json` with their own licences. Only libraries with unusual licences are listed here. None so far.

opentype.js (MIT, https://github.com/opentypejs/opentype.js) is a dev dependency. Tests use it to check that the interface fonts contain every Hausa letter. It does not ship in the app.
