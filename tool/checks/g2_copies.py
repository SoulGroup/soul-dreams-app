# G2 copies: every file in docs/source/ is listed in SOURCES with its
# sha256 and matches it. NOT ARMED while the awaiting-import marker
# exists; refuses the marker beside any file in docs/source/. Armed or
# not, no tracked path anywhere may be privacy-ethics-safety.md or sit in
# a folder named restricted (D32 Q18): those never leave the documents.
# The fonts (D49 a), the screenshots (D58) and the night paintings
# (D147), armed or not: every file
# in each folder is listed in its fingerprints file with its sha256, and
# matches it. The model's instructions (head's message 35), armed or not:
# with no INSTRUCTION_PRINTS the folder holds only the empty placeholder;
# with it, every file at the folder's top is listed with its sha256 and
# matches it, nothing listed is missing, the placeholder is gone, and its
# second line says DRAFT or APPROVED. The lens files below it are G10's.
# The Draft 2 documents' fixtures and known-bad tables (head's message 43,
# item 60), armed or not: with no DRAFT2 folder nothing is proven; with
# it, see draft2_findings.
import re

from guardlib import (INSERTS, CSV, DRAFT2, DRAFT2_HEAD, DRAFT2_PRINTS, FINGERPRINT, FINGERPRINTS, FONTS,
                      INSTRUCTION_PLACEHOLDER, INSTRUCTION_PRINTS, INSTRUCTIONS, LENSES, LISTS, MARKER,
                      PAINTING_PRINTS, PAINTINGS, SCREEN_PRINTS, SCREENS, SOURCES, Finding,
                      parse_sources, sha256)

CODE = 'G2'
NAME = 'copies'
DIR = 'docs/source/'
REFUSED_NAMES = ('privacy-ethics-safety.md',)


def refused_document(path):
    parts = path.split('/')
    return parts[-1] in REFUSED_NAMES or 'restricted' in parts[:-1]


def fingerprint_findings(src, folder, prints, what):
    files = [p for p in src.paths if p.startswith(folder) and p != prints]
    if not src.has(prints):
        return [Finding(prints, 0, 'no-fingerprints')] if files else []
    listed = {}
    findings = []
    for n, line in enumerate((src.text(prints) or '').split('\n'), 1):
        if not line:
            continue
        m = FINGERPRINT.match(line)
        if not m or folder + m.group(2) in listed:
            findings.append(Finding(prints, n, 'fingerprints-malformed'))
            continue
        listed[folder + m.group(2)] = m.group(1)
    for path in files:
        if path not in listed:
            findings.append(Finding(path, 0, what + '-unlisted'))
        elif sha256(src.read(path) or b'') != listed[path]:
            findings.append(Finding(path, 0, what + '-hash-mismatch'))
    for path in sorted(listed):
        if not src.has(path):
            findings.append(Finding(path, 0, what + '-missing'))
    return findings


INSTRUCTION_HEAD = "# The model's instructions, as the owner's intake copied them"
INSTRUCTION_STATUS = re.compile(r'^# (DRAFT|APPROVED): \S.*$')
INSTRUCTION_ZIP = re.compile(r'^zip [0-9a-f]{64}$')
INSTRUCTION_DOCUMENT = re.compile(r'^document [0-9a-f]{64}  \S.*$')


def instruction_findings(src):
    files = [p for p in src.paths if p.startswith(INSTRUCTIONS) and '/' not in p[len(INSTRUCTIONS):]
             and p != INSTRUCTION_PRINTS]
    # G4 exempts the whole folder and G2 proves only its top: nothing may
    # sit below it but the lens files (G10's) and the inserts, both made
    # from the checked copies (modelgen.py; G1's, D182).
    findings = [Finding(p, 0, 'instruction-subfolder') for p in src.paths
                if p.startswith(INSTRUCTIONS) and '/' in p[len(INSTRUCTIONS):]
                and not p.startswith((LENSES, INSERTS))]
    if not src.has(INSTRUCTION_PRINTS):
        for path in files:
            if path != INSTRUCTION_PLACEHOLDER:
                findings.append(Finding(path, 0, 'instructions-unfingerprinted'))
            elif src.read(path) != b'':
                findings.append(Finding(path, 0, 'placeholder-not-empty'))
        return findings
    lines = (src.text(INSTRUCTION_PRINTS) or '').split('\n')
    if (len(lines) < 3 or not lines[0].startswith(INSTRUCTION_HEAD)
            or not INSTRUCTION_STATUS.match(lines[1]) or not INSTRUCTION_ZIP.match(lines[2])):
        findings.append(Finding(INSTRUCTION_PRINTS, 1, 'instructions-fingerprints-malformed'))
    listed = {}
    for n, line in enumerate(lines[3:], 4):
        if not line or INSTRUCTION_DOCUMENT.match(line):
            continue
        m = FINGERPRINT.match(line)
        if not m or INSTRUCTIONS + m.group(2) in listed:
            findings.append(Finding(INSTRUCTION_PRINTS, n, 'instructions-fingerprints-malformed'))
            continue
        listed[INSTRUCTIONS + m.group(2)] = m.group(1)
    for path in files:
        if path == INSTRUCTION_PLACEHOLDER:
            findings.append(Finding(path, 0, 'placeholder-with-instructions'))
        elif path not in listed:
            findings.append(Finding(path, 0, 'instruction-unlisted'))
        elif listed[path] != sha256(src.read(path) or b''):
            findings.append(Finding(path, 0, 'instruction-hash-mismatch'))
    for path in sorted(listed):
        if not src.has(path):
            findings.append(Finding(path, 0, 'instruction-missing'))
    return findings


DRAFT2_ZIP = re.compile(r'^zip ([0-9a-f]{64})$')
DRAFT2_NONE = re.compile(r'^# (none|waiting): (\S.*) tests$')


def draft2_findings(src):
    # The Draft 2 documents' tests sections, fixtures and known-bad tables
    # together (head's messages 43 and 45): with no folder nothing is proven. With it, every file
    # is listed and matches, the header and the zip line are there, and the
    # zip and the documents are the ones INSTRUCTION_PRINTS records: the
    # same checked zip. Each document and kind has its file or its none line.
    files = [p for p in src.paths if p.startswith(DRAFT2) and p != DRAFT2_PRINTS]
    if not src.has(DRAFT2_PRINTS):
        return [Finding(p, 0, 'draft2-unlisted') for p in files]
    lines = (src.text(DRAFT2_PRINTS) or '').split('\n')
    findings = []
    if len(lines) < 2 or lines[0] != DRAFT2_HEAD or not DRAFT2_ZIP.match(lines[1]):
        findings.append(Finding(DRAFT2_PRINTS, 1, 'draft2-fingerprints-malformed'))
    listed, documents, none = {}, [], []
    for n, line in enumerate(lines[2:], 3):
        if not line:
            continue
        m = FINGERPRINT.match(line)
        if INSTRUCTION_DOCUMENT.match(line):
            documents.append(line)
        elif DRAFT2_NONE.match(line) and line not in none:
            none.append(line)
        elif m and DRAFT2 + m.group(2) not in listed:
            listed[DRAFT2 + m.group(2)] = m.group(1)
        else:
            findings.append(Finding(DRAFT2_PRINTS, n, 'draft2-fingerprints-malformed'))
    record = (src.text(INSTRUCTION_PRINTS) or '').split('\n')
    if lines[1:2] != [l for l in record if DRAFT2_ZIP.match(l)]:
        findings.append(Finding(DRAFT2_PRINTS, 2, 'draft2-zip-differs'))
    if sorted(documents) != sorted(l for l in record if INSTRUCTION_DOCUMENT.match(l)):
        findings.append(Finding(DRAFT2_PRINTS, 0, 'draft2-document-differs'))
    names = [d.split('  ', 1)[1] for d in documents]
    expected = {DRAFT2 + n[:-3] + '.fixtures.md': ('# none: %s tests' % n, '# waiting: %s tests' % n)
                for n in names}
    # Each document has its file, or one none or waiting line (head's message
    # 45: a pointer to review/fixtures.md waits), never both and never
    # neither; nothing is listed or none-listed for another document.
    odd = [p for p, lines in expected.items() if (p in listed) == (sum(l in none for l in lines) > 0)]
    odd += [p for p, lines in expected.items() if sum(l in none for l in lines) > 1]
    odd += [p for p in listed if p not in expected]
    odd += [l for l in none if l not in [x for lines in expected.values() for x in lines]]
    if odd:
        findings.append(Finding(DRAFT2_PRINTS, 0, 'draft2-fingerprints-malformed'))
    for path in files:
        if path not in listed:
            findings.append(Finding(path, 0, 'draft2-unlisted'))
        elif listed[path] != sha256(src.read(path) or b''):
            findings.append(Finding(path, 0, 'draft2-hash-mismatch'))
    for path in sorted(listed):
        if not src.has(path):
            findings.append(Finding(path, 0, 'draft2-missing'))
    return findings


def font_findings(src):
    return fingerprint_findings(src, FONTS, FINGERPRINTS, 'font')


def check(src):
    refused = [Finding(p, 0, 'refused-document') for p in src.paths if refused_document(p)]
    refused += font_findings(src)
    refused += fingerprint_findings(src, SCREENS, SCREEN_PRINTS, 'screen')
    refused += fingerprint_findings(src, PAINTINGS, PAINTING_PRINTS, 'painting')
    refused += instruction_findings(src)
    refused += draft2_findings(src)
    in_dir = [p for p in src.paths if p.startswith(DIR)]
    if src.has(MARKER):
        if in_dir:
            return refused + [Finding(p, 0, 'marker-with-sources') for p in in_dir], []
        if refused:
            return refused, []
        return [], ['NOT ARMED (awaiting import)']
    if not src.has(SOURCES):
        return refused + [Finding(SOURCES, 0, 'no-sources')], []
    entries, findings = parse_sources(src)
    findings = refused + findings
    for path, (digest, line) in sorted(entries.items()):
        if path.startswith(DIR):
            if not src.has(path):
                findings.append(Finding(path, 0, 'missing'))
            elif sha256(src.read(path)) != digest:
                findings.append(Finding(path, 0, 'hash-mismatch'))
        elif path not in (CSV, LISTS):
            findings.append(Finding(SOURCES, line, 'unknown-path'))
    for path in in_dir:
        if path != SOURCES and path not in entries:
            findings.append(Finding(path, 0, 'unlisted'))
    return findings, []
