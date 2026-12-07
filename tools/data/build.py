"""Build quran.db from the QUL source files.

Usage: python tools/data/build.py SOURCES_DIR OUT_DB

SOURCES_DIR holds the files listed in tools/data/sources.md. Nothing here
downloads anything; data.yml fetches the sources first.
"""

import hashlib
import json
import sqlite3
import sys
from pathlib import Path

SCHEMA = """
CREATE TABLE meta (key TEXT PRIMARY KEY, value TEXT NOT NULL);
CREATE TABLE surahs (
  id INTEGER PRIMARY KEY, name_arabic TEXT NOT NULL, name_simple TEXT NOT NULL,
  name_translit TEXT, revelation_place TEXT NOT NULL, revelation_order INTEGER,
  ayah_count INTEGER NOT NULL, bismillah_pre INTEGER NOT NULL,
  first_page INTEGER, last_page INTEGER);
CREATE TABLE ayahs (
  id INTEGER PRIMARY KEY, surah INTEGER NOT NULL, ayah INTEGER NOT NULL,
  verse_key TEXT NOT NULL UNIQUE, page INTEGER, juz INTEGER, hizb INTEGER,
  first_word_id INTEGER, last_word_id INTEGER);
CREATE TABLE words (
  id INTEGER PRIMARY KEY, surah INTEGER NOT NULL, ayah INTEGER NOT NULL,
  position INTEGER NOT NULL, text_uthmani TEXT, glyph_v2 TEXT NOT NULL,
  page INTEGER, line INTEGER);
CREATE INDEX words_page ON words (page, line);
CREATE INDEX words_ayah ON words (surah, ayah);
CREATE TABLE pages (
  page INTEGER PRIMARY KEY, first_word_id INTEGER, last_word_id INTEGER,
  juz INTEGER, line_count INTEGER NOT NULL);
CREATE TABLE lines (
  page INTEGER NOT NULL, line INTEGER NOT NULL, type TEXT NOT NULL,
  centered INTEGER NOT NULL, first_word_id INTEGER, last_word_id INTEGER,
  surah INTEGER, PRIMARY KEY (page, line));
CREATE TABLE juz (juz INTEGER PRIMARY KEY, first_verse_key TEXT NOT NULL,
  last_verse_key TEXT NOT NULL, first_page INTEGER);
CREATE TABLE hizb (hizb INTEGER PRIMARY KEY, first_verse_key TEXT NOT NULL,
  last_verse_key TEXT NOT NULL, first_page INTEGER);
CREATE TABLE translations (id INTEGER PRIMARY KEY, name TEXT NOT NULL,
  language TEXT NOT NULL, author TEXT, licence TEXT NOT NULL, source_url TEXT NOT NULL);
CREATE TABLE translation_texts (translation_id INTEGER NOT NULL, verse_key TEXT NOT NULL,
  text TEXT NOT NULL, PRIMARY KEY (translation_id, verse_key));
CREATE TABLE wbw_texts (word_id INTEGER NOT NULL, language TEXT NOT NULL,
  text TEXT NOT NULL, PRIMARY KEY (word_id, language));
CREATE TABLE checksums (surah INTEGER PRIMARY KEY, sha256 TEXT NOT NULL);
"""

SOURCES = {
    'glyphs': 'qpc-v2-glyph-word-by-word.json',
    'uthmani': 'uthmani-word-by-word.json',
    'layout': 'kfgqpc-v2-layout-1421h-print.db',
    'surahs': 'surah-names.json',
    'juz': 'juz.json',
    'hizb': 'hizb.json',
}


def load_json(path: Path):
    with path.open(encoding='utf-8') as f:
        return json.load(f)


def verse_order(script: dict):
    def key(k):
        s, a = k.split(':')
        return int(s), int(a)
    return sorted(script, key=key)


def words_in_order(glyphs: dict, uthmani: dict):
    """Yield one row per word, numbered across the whole Quran.

    QUL layouts number words globally in reading order, ayah-end markers
    included, so the row number is the word id the layout refers to.
    """
    text_by_location = {
        w['location']: w['text'] for v in uthmani.values() for w in v['words']
    }
    word_id = 0
    for key in verse_order(glyphs):
        verse = glyphs[key]
        surah, ayah = map(int, key.split(':'))
        for w in sorted(verse['words'], key=lambda w: w['position']):
            word_id += 1
            yield {
                'id': word_id,
                'surah': surah,
                'ayah': ayah,
                'position': w['position'],
                'glyph_v2': w['text'],
                'text_uthmani': text_by_location.get(w['location']),
                'page': verse.get('page_number'),
                'juz': verse.get('juz_number'),
                'hizb': verse.get('hizb_number'),
            }


def first_verse(mapping_row: dict) -> tuple:
    s, a = mapping_row['first_verse_key'].split(':')
    return int(s), int(a)


def build(src: Path, out: Path) -> None:
    missing = [name for name in SOURCES.values() if not (src / name).exists()]
    if missing:
        raise SystemExit(f'missing source files: {", ".join(missing)}')

    glyphs = load_json(src / SOURCES['glyphs'])
    uthmani = load_json(src / SOURCES['uthmani'])
    surahs = load_json(src / SOURCES['surahs'])
    juz = load_json(src / SOURCES['juz'])
    hizb = load_json(src / SOURCES['hizb'])
    layout = sqlite3.connect(src / SOURCES['layout'])

    if out.exists():
        out.unlink()
    db = sqlite3.connect(out)
    db.executescript(SCHEMA)

    words = list(words_in_order(glyphs, uthmani))
    line_of = {}
    for page, line, kind, centered, first, last, surah in layout.execute(
        'SELECT page_number, line_number, line_type, is_centered, first_word_id, '
        'last_word_id, surah_number FROM pages ORDER BY page_number, line_number'
    ):
        db.execute(
            'INSERT INTO lines VALUES (?,?,?,?,?,?,?)',
            (page, line, kind, int(centered or 0), first or None, last or None, surah or None),
        )
        if kind == 'ayah' and first and last:
            for word_id in range(first, last + 1):
                line_of[word_id] = (page, line)

    for w in words:
        page, line = line_of.get(w['id'], (w['page'], None))
        db.execute(
            'INSERT INTO words VALUES (?,?,?,?,?,?,?,?)',
            (w['id'], w['surah'], w['ayah'], w['position'], w['text_uthmani'],
             w['glyph_v2'], page, line),
        )

    db.execute(
        'INSERT INTO ayahs (surah, ayah, verse_key, page, juz, hizb, first_word_id, last_word_id) '
        "SELECT surah, ayah, surah || ':' || ayah, MIN(page), NULL, NULL, MIN(id), MAX(id) "
        'FROM words GROUP BY surah, ayah ORDER BY surah, ayah'
    )
    for key, verse in glyphs.items():
        db.execute(
            'UPDATE ayahs SET juz = ?, hizb = ? WHERE verse_key = ?',
            (verse.get('juz_number'), verse.get('hizb_number'), key),
        )

    for row in surahs.values():
        pages = db.execute(
            'SELECT MIN(page), MAX(page) FROM words WHERE surah = ?', (row['id'],)
        ).fetchone()
        db.execute(
            'INSERT INTO surahs VALUES (?,?,?,?,?,?,?,?,?,?)',
            (row['id'], row['name_arabic'], row['name_simple'], row.get('name'),
             row['revelation_place'], row.get('revelation_order'), row['verses_count'],
             int(bool(row.get('bismillah_pre'))), pages[0], pages[1]),
        )

    for table, rows, number in (('juz', juz, 'juz_number'), ('hizb', hizb, 'hizb_number')):
        for row in rows.values():
            s, a = first_verse(row)
            page = db.execute(
                'SELECT page FROM ayahs WHERE surah = ? AND ayah = ?', (s, a)
            ).fetchone()
            db.execute(
                f'INSERT INTO {table} VALUES (?,?,?,?)',
                (row[number], row['first_verse_key'], row['last_verse_key'],
                 page[0] if page else None),
            )

    db.execute(
        'INSERT INTO pages SELECT l.page, MIN(l.first_word_id), MAX(l.last_word_id), '
        '(SELECT MAX(j.juz) FROM juz j WHERE j.first_page <= l.page), COUNT(*) '
        'FROM lines l GROUP BY l.page'
    )

    for (surah,) in db.execute('SELECT id FROM surahs ORDER BY id').fetchall():
        h = hashlib.sha256()
        for glyph, text in db.execute(
            'SELECT glyph_v2, COALESCE(text_uthmani, "") FROM words WHERE surah = ? ORDER BY id',
            (surah,),
        ):
            h.update(f'{glyph}\t{text}\n'.encode('utf-8'))
        db.execute('INSERT INTO checksums VALUES (?, ?)', (surah, h.hexdigest()))

    info = layout.execute('SELECT name, number_of_pages, lines_per_page, font_name FROM info').fetchone()
    for key, value in zip(('layout_name', 'number_of_pages', 'lines_per_page', 'font_name'), info):
        db.execute('INSERT INTO meta VALUES (?, ?)', (key, str(value)))
    db.execute("INSERT INTO meta VALUES ('schema_version', '1')")
    db.commit()
    db.execute('VACUUM')
    db.close()


if __name__ == '__main__':
    if len(sys.argv) != 3:
        raise SystemExit(__doc__)
    build(Path(sys.argv[1]), Path(sys.argv[2]))
