"""Integrity checks for a built quran.db.

Usage: python tools/data/check.py QURAN_DB TANZIL_TXT [FONTS_DIR]

Prints one line per failure and exits non-zero if there is any.
"""

import sqlite3
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
from text import skeleton, tanzil_ayah  # noqa: E402

SURAHS = 114
AYAHS = 6236
PAGES = 604
LINES = 15
# The first two pages of the Madani mushaf hold Al-Fatiha and the opening
# of Al-Baqarah in a decorated frame with fewer lines.
SHORT_PAGES = {1: 8, 2: 8}


def read_tanzil(path: Path) -> dict:
    ayahs = {}
    for line in path.read_text(encoding='utf-8').splitlines():
        parts = line.split('|')
        if len(parts) == 3 and parts[0].isdigit():
            s, a, text = int(parts[0]), int(parts[1]), parts[2]
            ayahs[(s, a)] = tanzil_ayah(s, a, text)
    return ayahs


def check_counts(db) -> list:
    out = []
    surahs = db.execute('SELECT COUNT(*) FROM surahs').fetchone()[0]
    ayahs = db.execute('SELECT COUNT(*) FROM ayahs').fetchone()[0]
    if surahs != SURAHS:
        out.append(f'{surahs} surahs, expected {SURAHS}')
    if ayahs != AYAHS:
        out.append(f'{ayahs} ayahs, expected {AYAHS}')
    for s, count, declared in db.execute(
        'SELECT s.id, COUNT(a.id), s.ayah_count FROM surahs s '
        'LEFT JOIN ayahs a ON a.surah = s.id GROUP BY s.id'
    ):
        if count != declared:
            out.append(f'surah {s}: {count} ayahs, metadata says {declared}')
    return out


def check_lines(db) -> list:
    out = []
    pages = dict(db.execute('SELECT page, line_count FROM pages'))
    if len(pages) != PAGES:
        out.append(f'{len(pages)} pages, expected {PAGES}')
    for page, count in pages.items():
        expected = SHORT_PAGES.get(page, LINES)
        if count != expected:
            out.append(f'page {page}: {count} lines, expected {expected}')
    return out


def check_word_ranges(db) -> list:
    out = []
    max_id = db.execute('SELECT MAX(id) FROM words').fetchone()[0]
    previous_last = 0
    for page, line, first, last in db.execute(
        "SELECT page, line, first_word_id, last_word_id FROM lines "
        "WHERE type = 'ayah' ORDER BY page, line"
    ):
        where = f'page {page} line {line}'
        if first is None or last is None:
            out.append(f'{where}: ayah line without a word range')
            continue
        if first > last:
            out.append(f'{where}: first word {first} after last word {last}')
        if first != previous_last + 1:
            out.append(f'{where}: starts at word {first}, expected {previous_last + 1}')
        if last > max_id:
            out.append(f'{where}: word {last} does not exist')
        previous_last = last
    if previous_last != max_id:
        out.append(f'layout ends at word {previous_last}, script has {max_id} words')
    unplaced = db.execute('SELECT COUNT(*) FROM words WHERE line IS NULL').fetchone()[0]
    if unplaced:
        out.append(f'{unplaced} words are on no line')
    return out


def check_against_tanzil(db, tanzil: dict) -> list:
    out = []
    for s, a, text in db.execute(
        "SELECT surah, ayah, group_concat(text_uthmani, ' ') FROM "
        '(SELECT surah, ayah, text_uthmani FROM words ORDER BY id) GROUP BY surah, ayah'
    ):
        ours = skeleton(text or '')
        theirs = tanzil.get((s, a))
        if theirs is None:
            out.append(f'{s}:{a} missing from Tanzil')
        elif ours != theirs:
            out.append(f'{s}:{a} letters differ from Tanzil')
    return out


def check_glyphs(db, fonts: Path) -> list:
    from fontTools.ttLib import TTFont

    out = []
    for page in range(1, PAGES + 1):
        path = next((fonts / f'p{page}.{ext}' for ext in ('ttf', 'woff2')
                     if (fonts / f'p{page}.{ext}').exists()), None)
        if path is None:
            out.append(f'font p{page} missing')
            continue
        cmap = TTFont(path, lazy=True).getBestCmap()
        for word_id, glyph in db.execute('SELECT id, glyph_v2 FROM words WHERE page = ?', (page,)):
            for ch in glyph:
                if ch.isspace():
                    continue
                if ord(ch) not in cmap:
                    out.append(f'word {word_id}: glyph U+{ord(ch):04X} not in {path.name}')
    return out


def check_translations(db) -> list:
    out = []
    for tid, key in db.execute(
        'SELECT t.translation_id, t.verse_key FROM translation_texts t '
        'LEFT JOIN ayahs a ON a.verse_key = t.verse_key WHERE a.id IS NULL'
    ):
        out.append(f'translation {tid}: unknown verse key {key}')
    for (tid,) in db.execute(
        'SELECT DISTINCT translation_id FROM translation_texts '
        'WHERE translation_id NOT IN (SELECT id FROM translations)'
    ):
        out.append(f'translation {tid}: texts without a translations row')
    return out


def check_checksums(db) -> list:
    n = db.execute('SELECT COUNT(*) FROM checksums').fetchone()[0]
    return [] if n == SURAHS else [f'{n} surah checksums, expected {SURAHS}']


def run(db_path: Path, tanzil_path: Path, fonts: Path | None) -> list:
    db = sqlite3.connect(db_path)
    failures = (
        check_counts(db)
        + check_lines(db)
        + check_word_ranges(db)
        + check_against_tanzil(db, read_tanzil(tanzil_path))
        + check_translations(db)
        + check_checksums(db)
    )
    if fonts:
        failures += check_glyphs(db, fonts)
    return failures


if __name__ == '__main__':
    if len(sys.argv) not in (3, 4):
        raise SystemExit(__doc__)
    fonts = Path(sys.argv[3]) if len(sys.argv) == 4 else None
    failures = run(Path(sys.argv[1]), Path(sys.argv[2]), fonts)
    for f in failures:
        print(f)
    print(f'{len(failures)} failures')
    sys.exit(1 if failures else 0)
