# Design

Allo looks like the board it is named after: warm wood, a clay-washed surface, brown-black ink. Green marks what is selected and nothing else.

## Colour

- Wood, clay and ink carry the page. Green (`primary`) is for selection, toggles that are on, and the main button.
- Every text and control pairing is checked in `src/theme/__tests__/contrast.test.ts`: 4.5:1 for text, 3:1 for control edges and graphics (WCAG 1.4.11).
- The paper and light themes get a faint grain (`assets/images/grain.png`). It is off in the dark themes, off on Android phones with under 3 GB of memory, and can be turned off in Settings.

## Type

- IBM Plex Sans Arabic for Arabic interface text, Noto Sans for English and Hausa, Amiri for Arabic headings.
- Font and base direction follow the script of each string; alignment follows the interface.
- The Arabic interface uses Arabic-Indic digits (٠١٢), with a setting to switch to 0 1 2.
- Tab labels cap at 1.3× and segment labels at 1.4× the user's text size so they stay whole; everything else scales to 2×.

## Layout

- 8 pt grid (`space` in `src/theme/tokens.ts`), 44 pt minimum touch target.
- Content is at most 640 wide, so tablets and the web keep a reading column.
- The top bar is a plain row: gear or back on the start side, title in the middle, search on the end side. React Native reverses rows in right-to-left layouts, so the same code puts the gear on the right in Arabic and on the left in English and Hausa.
- Chevrons and arrows flip in right-to-left; nothing else does.

## Ornament

One ornament: a hairline rule with an eight-point star drawn from two squares (`Ornament`). The same star frames list numbers (`NumberMark`). No crescents, mosques, gradients, glass or emoji.

## Motion

- Tab and segment changes: the selection pill springs in (300 ms, damping 0.8). Screens do not slide between tabs.
- Settings toggles do not animate; the colour change is enough for something flipped often.
- Onboarding steps fade in over 200 ms.
- Every spring uses `ReduceMotion.System`.
- One light haptic tick per committed choice (tab, segment, swatch, toggle), never alone and never on scroll. It can be turned off.

## What we took from others

- **Index by surah, juz and page** (quran_android: its index offers Surahs and Juz' tabs, and describes a position as "Page N, Juz' M"; `app/src/main/res/values/strings.xml`). Readers already think in these three units, so Home has a Surah · Juz · Page control and the Continue card reads "Juz 1 · Page 1".
- **Back to the last page in one tap** (quran_android's "Last page" jump, same file). Allo puts it first on Home as the Continue card instead of in a menu.
- **A tab bar for the top-level sections only** (Apple Human Interface Guidelines, Tab bars: https://developer.apple.com/design/human-interface-guidelines/tab-bars; Material 3, Navigation bar: https://m3.material.io/components/navigation-bar). Four peer sections, always visible, no actions in the bar. Sections not built yet say what is coming instead of hiding.
