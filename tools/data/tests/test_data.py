import sqlite3
import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent.parent))
import build  # noqa: E402
import check  # noqa: E402
from text import skeleton, tanzil_ayah  # noqa: E402


class SkeletonTest(unittest.TestCase):
    def test_marks_do_not_count(self):
        self.assertEqual(skeleton('بِسۡمِ ٱللَّهِ'), skeleton('بِسْمِ ٱللَّهِ'))
        self.assertEqual(skeleton('ٱلرَّحۡمَٰنِ'), 'الرحمن')

    def test_ayah_numbers_and_spaces_drop_out(self):
        self.assertEqual(skeleton('مَٰلِكِ يَوۡمِ ٱلدِّينِ ٤'), 'ملكيومالدين')

    def test_tanzil_basmala_is_removed_from_first_ayahs(self):
        text = 'بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ الٓمٓ'
        self.assertEqual(tanzil_ayah(2, 1, text), 'الم')
        self.assertEqual(tanzil_ayah(1, 1, 'بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ'), 'بسماللهالرحمنالرحيم')

    def test_tanzil_basmala_with_shadda_is_removed(self):
        self.assertEqual(tanzil_ayah(95, 1, 'بِّسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ وَٱلتِّينِ'), 'والتين')


class WordOrderTest(unittest.TestCase):
    def test_numbers_words_across_ayahs_in_reading_order(self):
        glyphs = {
            '1:2': {'words': [{'position': 1, 'text': 'c', 'location': '1:2:1'}], 'page_number': 1},
            '1:1': {'words': [
                {'position': 2, 'text': 'b', 'location': '1:1:2'},
                {'position': 1, 'text': 'a', 'location': '1:1:1'},
            ], 'page_number': 1},
            '1:10': {'words': [{'position': 1, 'text': 'd', 'location': '1:10:1'}], 'page_number': 1},
        }
        uthmani = {'1:1': {'words': [{'position': 1, 'text': 'x', 'location': '1:1:1'}]}}
        rows = list(build.words_in_order(glyphs, uthmani))
        self.assertEqual([(r['id'], r['glyph_v2']) for r in rows], [(1, 'a'), (2, 'b'), (3, 'c'), (4, 'd')])
        self.assertEqual(rows[0]['text_uthmani'], 'x')
        self.assertIsNone(rows[1]['text_uthmani'])


def tiny_db(lines, word_count):
    db = sqlite3.connect(':memory:')
    db.executescript(build.SCHEMA)
    for i in range(1, word_count + 1):
        db.execute('INSERT INTO words VALUES (?,1,1,?,?,?,1,1)', (i, i, 't', 'g'))
    for page, line, kind, first, last in lines:
        db.execute('INSERT INTO lines VALUES (?,?,?,0,?,?,NULL)', (page, line, kind, first, last))
    return db


class WordRangeTest(unittest.TestCase):
    def test_contiguous_ranges_pass(self):
        db = tiny_db([(1, 1, 'surah_name', None, None), (1, 2, 'ayah', 1, 3), (1, 3, 'ayah', 4, 5)], 5)
        self.assertEqual(check.check_word_ranges(db), [])

    def test_gap_is_reported(self):
        db = tiny_db([(1, 1, 'ayah', 1, 2), (1, 2, 'ayah', 4, 5)], 5)
        self.assertIn('page 1 line 2: starts at word 4, expected 3', check.check_word_ranges(db))

    def test_reversed_range_and_missing_word_are_reported(self):
        db = tiny_db([(1, 1, 'ayah', 1, 2), (1, 2, 'ayah', 4, 3), (1, 3, 'ayah', 5, 9)], 5)
        failures = check.check_word_ranges(db)
        self.assertIn('page 1 line 2: first word 4 after last word 3', failures)
        self.assertIn('page 1 line 3: word 9 does not exist', failures)


class LineCountTest(unittest.TestCase):
    def test_short_first_pages_and_full_pages(self):
        db = sqlite3.connect(':memory:')
        db.executescript(build.SCHEMA)
        db.execute('INSERT INTO pages VALUES (1, 1, 2, 1, 8)')
        db.execute('INSERT INTO pages VALUES (3, 3, 4, 1, 14)')
        failures = check.check_lines(db)
        self.assertIn('page 3: 14 lines, expected 15', failures)
        self.assertFalse(any(f.startswith('page 1:') for f in failures))


if __name__ == '__main__':
    unittest.main()
