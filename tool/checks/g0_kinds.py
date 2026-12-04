# G0 file kinds: every file must be of a kind the guards know, so that
# nothing goes unread by mistake. Known: guardlib's code kinds, config,
# and the unscanned types, names and paths below, each only when it
# reads as UTF-8 text; and binary files (a NUL byte). A file with an
# unknown '#!' interpreter, or of any other kind, is refused as
# unknown-kind. A branch that brings a new kind of file extends these
# lists, and the owner approves the change at the prompt. D49 a: .txt is
# known in the fonts folder only (the licences and the fingerprints);
# D57 Q11: and the pending lines' fingerprint, by exact path; D58: and
# the screenshots' fingerprints, by exact path; D147: and the night
# paintings' fingerprints, by exact path; head's message 35: and the
# model's instructions' fingerprints, by exact path.
import posixpath

from guardlib import (DRAFT2_PRINTS, FONTS, INSTRUCTION_PRINTS, LOCKFILES, MARKER, PAINTING_PRINTS, PENDING_FINGERPRINT,
                      PENDING_LISTS_FINGERPRINT, SCREEN_PRINTS, SOURCES, STRINGS_EN, STRINGS_SV, Finding)

CODE = 'G0'
NAME = 'file kinds'
UNSCANNED_EXT = ('.md', '.csv')
UNSCANNED_NAMES = ('.gitignore',) + LOCKFILES
# The two generated InfoPlist.strings, by exact path: G1 proves them (D32).
# The pending lines' fingerprint, by exact path: G1 proves it (D57 Q11).
# The screenshots' fingerprints, by exact path: G2 proves them (D58).
# The paintings' fingerprints, by exact path: G2 proves them (D147).
# The instructions' fingerprints, by exact path: G2 proves them (head's
# message 35).
# The Draft 2 fixtures' fingerprints, by exact path: G2 proves them (head's
# message 43, item 60).
UNSCANNED_PATHS = (SOURCES, MARKER, STRINGS_EN, STRINGS_SV, PENDING_FINGERPRINT, PENDING_LISTS_FINGERPRINT, SCREEN_PRINTS,
                   PAINTING_PRINTS, INSTRUCTION_PRINTS)
UNSCANNED_PATHS += (DRAFT2_PRINTS,)


def known(src, path):
    if src.kind(path) is not None and src.text(path) is None:
        # Code and config are read as text. One that is not UTF-8 with no
        # NUL byte is skipped by G6 and G7, and config is read as empty by
        # G4, G5 and G9: refused (fail closed; Task 2d, D1 and D3).
        return False
    if src.kind(path) is not None:
        return True
    b = posixpath.basename(path)
    ext = posixpath.splitext(b)[1].lower()
    data = src.read(path)
    if ext == '' and data is not None and data.startswith(b'#!'):
        return False
    fonts_txt = ext == '.txt' and posixpath.dirname(path) + '/' == FONTS
    if fonts_txt or ext in UNSCANNED_EXT or b in UNSCANNED_NAMES or path in UNSCANNED_PATHS:
        # Known only as UTF-8 text with no NUL byte. Otherwise no guard
        # can read it (G7 skips it), so it is refused (fail closed).
        return src.text(path) is not None
    # A binary file: one with a NUL byte. Other text is not known.
    return data is not None and b'\0' in data


def check(src):
    return [Finding(p, 0, 'unknown-kind') for p in src.paths if not known(src, p)], []
