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
import re

from guardlib import (CSV, FINGERPRINT, FINGERPRINTS, FONTS, INSTRUCTION_PLACEHOLDER, INSTRUCTION_PRINTS,
                      INSTRUCTIONS, LENSES, LISTS, MARKER, PAINTING_PRINTS, PAINTINGS, SCREEN_PRINTS,
                      SCREENS, SOURCES, Finding, parse_sources, sha256)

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
    # sit below it but the lens files, which are G10's.
    findings = [Finding(p, 0, 'instruction-subfolder') for p in src.paths
                if p.startswith(INSTRUCTIONS) and '/' in p[len(INSTRUCTIONS):]
                and not p.startswith(LENSES)]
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


def font_findings(src):
    return fingerprint_findings(src, FONTS, FINGERPRINTS, 'font')


def check(src):
    refused = [Finding(p, 0, 'refused-document') for p in src.paths if refused_document(p)]
    refused += font_findings(src)
    refused += fingerprint_findings(src, SCREENS, SCREEN_PRINTS, 'screen')
    refused += fingerprint_findings(src, PAINTINGS, PAINTING_PRINTS, 'painting')
    refused += instruction_findings(src)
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
