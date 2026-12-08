"""Cut Material Symbols Rounded (filled, 400) down to the icons Allo uses.

The full font is 1.8 MB. The subset keeps only the glyphs named in ICONS,
reached by their codepoints, so the app needs no ligature support.

    python tools/icons/subset.py
"""
import json
import sys
from pathlib import Path

from fontTools import subset
from fontTools.ttLib import TTFont

ROOT = Path(__file__).resolve().parents[2]
SOURCE = ROOT / 'node_modules/@expo-google-fonts/material-symbols-rounded/400Regular_Filled/MaterialSymbolsRounded_400Regular_Filled.ttf'
OUT_FONT = ROOT / 'assets/fonts/AlloIcons.ttf'
OUT_MAP = ROOT / 'src/components/icon-codepoints.json'

ICONS = [
    'auto_stories', 'bar_chart', 'bookmark', 'bookmarks', 'check', 'chevron_left',
    'chevron_right', 'code', 'contrast', 'description', 'download', 'error',
    'format_size', 'globe', 'graphic_eq', 'headphones', 'info', 'local_fire_department',
    'lock', 'menu', 'menu_book', 'mic', 'palette', 'record_voice_over', 'repeat',
    'search', 'settings', 'speed', 'tag', 'translate', 'vibration', 'visibility_off',
]


def ligature_targets(font: TTFont) -> dict[str, str]:
    """Map each icon name to its glyph through the font's liga lookups."""
    best = font.getBestCmap()
    glyph_to_char = {glyph: chr(code) for code, glyph in best.items()}
    found: dict[str, str] = {}
    for lookup in font['GSUB'].table.LookupList.Lookup:
        for sub in lookup.SubTable:
            if sub.LookupType == 7:
                sub = sub.ExtSubTable
            if not hasattr(sub, 'ligatures'):
                continue
            for first, ligs in sub.ligatures.items():
                for lig in ligs:
                    name = ''.join(glyph_to_char.get(g, '?') for g in [first, *lig.Component])
                    found.setdefault(name, lig.LigGlyph)
    return found


def main() -> int:
    font = TTFont(SOURCE)
    targets = ligature_targets(font)
    reverse_cmap = {glyph: code for code, glyph in font.getBestCmap().items() if code >= 0xE000}
    codepoints = {}
    for name in ICONS:
        glyph = targets.get(name)
        if glyph is None or glyph not in reverse_cmap:
            print(f'no glyph for {name}', file=sys.stderr)
            return 1
        codepoints[name] = reverse_cmap[glyph]

    options = subset.Options()
    options.layout_features = []
    options.name_IDs = ['*']
    options.notdef_outline = True
    sub = subset.Subsetter(options)
    sub.populate(unicodes=codepoints.values())
    sub.subset(font)
    OUT_FONT.parent.mkdir(parents=True, exist_ok=True)
    font.save(OUT_FONT)
    OUT_MAP.write_text(json.dumps(dict(sorted(codepoints.items())), indent=2) + '\n')
    print(f'{len(codepoints)} icons, {OUT_FONT.stat().st_size} bytes')
    return 0


if __name__ == '__main__':
    sys.exit(main())
