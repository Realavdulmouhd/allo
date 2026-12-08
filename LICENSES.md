# Third-party licences

Allo's code is AGPL-3.0. Everything below keeps its own licence. Add an entry here in the same commit that adds a font, data source or model.

## Fonts

| Asset                             | Licence     | Source                                          | Used for                                                                             |
| --------------------------------- | ----------- | ----------------------------------------------- | ------------------------------------------------------------------------------------ |
| IBM Plex Sans Arabic              | SIL OFL 1.1 | https://github.com/IBM/plex                     | Arabic interface text                                                                |
| Inter                             | SIL OFL 1.1 | https://github.com/rsms/inter                   | English and Hausa interface text                                                     |
| Material Symbols Rounded (filled) | Apache-2.0  | https://github.com/google/material-design-icons | Every icon. `assets/fonts/AlloIcons.ttf` is a subset made by `tools/icons/subset.py` |

## Quran text and data

Surah names, meanings, ayah counts, revelation place, page ranges and juz start pages in `src/data/index.json` come from the public Quran.com API v4 (https://api.quran.com/api/v4/chapters and /juzs). They are used for navigation only and will be replaced by the QUL database. No Quran text is bundled yet.

The data release (`quran.db`, page fonts) is built by `.github/workflows/data.yml` from the sources below. It is not in git; `scripts/fetch-data.mjs` downloads it and checks each file's SHA-256.

| Source                                                                   | Licence                                                                                | Source link                                 | Used for                                   |
| ------------------------------------------------------------------------ | -------------------------------------------------------------------------------------- | ------------------------------------------- | ------------------------------------------ |
| QUL word-by-word scripts, KFGQPC V2 layout, surah, juz and hizb metadata | Not stated on QUL as of 2026-12-07 (each resource shows no licence)                    | https://qul.tarteel.ai                      | Words, glyph codes, page lines, navigation |
| KFGQPC QPC V2 page fonts (`p1.ttf` to `p604.ttf`)                        | King Fahd Glorious Quran Printing Complex copyright page (no named licence; see below) | https://dm.qurancomplex.gov.sa/copyright-2/ | Drawing each Mushaf page                   |
| Tanzil Quran Text (Uthmani)                                              | CC BY 3.0, used unmodified with attribution                                            | https://tanzil.net                          | Build-time cross-check only; not shipped   |

### KFGQPC page font terms

As read from https://dm.qurancomplex.gov.sa/copyright-2/ on 2026-12-08:

- Allowed: free use of the Complex's files in personal and individual business work, government work, publishing, media, and "websites, software, and other similar intermediates". TrueType fonts are among the listed formats.
- Restricted: commercial printing of the Quran.
- Not covered: the page names no licence and says nothing about modifying or redistributing the files.

Allo uses the font files unmodified.

The splash basmala, `assets/images/basmala.png`, is Al-Fatiha 1:1 drawn from the page 1 font by `tools/splash/basmala.js`. The font file itself is not changed or shipped by that script.

Translations are not in data v1. No translation ships until its licence is recorded here.

## Models

None added yet. Planned: Quran-Lab models (non-profit licence; every feature they power stays free), HisnLabs tajweed-v2 (Apache-2.0), Silero VAD (MIT).

## Audio

Allo does not host reciters' audio. Planned word timestamps: quranlab/quran-audio and cpfair/quran-align (CC BY 4.0).

## Libraries

npm dependencies are listed in `package.json` with their own licences. Only libraries with unusual licences are listed here. None so far.

opentype.js (MIT, https://github.com/opentypejs/opentype.js) is a dev dependency. Tests use it to check that the interface fonts contain every Hausa letter. It does not ship in the app.
