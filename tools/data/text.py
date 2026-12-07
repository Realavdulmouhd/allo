"""Letter skeletons for comparing two Uthmani texts that differ in marks."""

import re
import unicodedata

# Harakat, Quranic annotation signs, small letters and tatweel.
_MARKS = re.compile('[ً-ٰٟۖ-ۭـࣰ-ࣿ]')
_NOT_LETTER = re.compile('[^ء-ي]')
BASMALA = 'بسماللهالرحمنالرحيم'


def skeleton(text: str) -> str:
    t = unicodedata.normalize('NFC', text)
    t = _MARKS.sub('', t)
    t = t.replace('ٱ', 'ا')  # alif wasla
    t = re.sub('[آأإ]', 'ا', t)
    t = t.replace('ی', 'ي').replace('ى', 'ي')
    return _NOT_LETTER.sub('', t)


def tanzil_ayah(surah: int, ayah: int, text: str) -> str:
    """Tanzil writes the basmala into the first ayah of most surahs."""
    s = skeleton(text)
    if ayah == 1 and surah not in (1, 9) and s.startswith(BASMALA):
        return s[len(BASMALA):]
    return s
