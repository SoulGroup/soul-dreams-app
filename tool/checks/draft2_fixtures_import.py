# The second intake of the Draft 2 documents (head's message 43, item 60).
# The owner runs it, through tool/import_draft2_fixtures.sh, on the same zip
# the instructions intake checked: Claude Code never reads the zip (R6; R7).
# From each of the seven documents in the zip's docs/ folder it copies, byte
# for byte, the whole TESTS section (the level-2 heading that begins with the
# number 6 as a section number, or has the word fixture in it) into
# server/scripts/draft2/, where the test scripts read it (head's message 45).
# The fixtures and the known-bad tables are in it together: the tables sit
# under bold labels, not headings. A section runs from its heading to the next
# heading of the same or a higher level; headings inside fenced code blocks
# (``` and ~~~) are not headings. ATX (#) and underlined headings are read.
# More than one candidate in a document, a section with nothing under its
# heading, or a fence never closed is ambiguous: it refuses and writes
# nothing. No candidate is allowed: the file is not written and
# FINGERPRINTS.txt says `# none:` for it, or `# waiting:` when the document
# points to review/fixtures.md (which stays out: no error).
# The only change made to a section's text: a byte order mark at the start of
# the document is dropped, every line end (CRLF, or a lone CR) becomes LF,
# the blank lines after the section's last line are dropped, and one newline
# ends the file. The zip is the one server/instructions/FINGERPRINTS.txt
# records, and each document is one it records. The zip's instructions/ and
# review/ members are never read. On any doubt it refuses and writes nothing.
# It prints codes, counts and document names, never a file's content.
# Usage: draft2_fixtures_import.py --zip PATH --sha HEX
# Exit 0 done, 1 refused, 2 internal error.
import os
import re
import sys
import unicodedata

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)

from guardlib import DRAFT2, DRAFT2_HEAD, DRAFT2_PRINTS, INSTRUCTION_PRINTS, report, sha256  # noqa: E402
from importer import TOP, Refused, git, on_main, write_atomic  # noqa: E402
from instructions_import import (COUNT_LIMIT, DOCUMENTS, HEX, MEMBER_LIMIT, RETIRED, SECTIONS,  # noqa: E402
                                 TO_RECORD, TOTAL_LIMIT, document_name_ok, entries_of, read_zip,
                                 retired_member)

KEYS = ('--zip', '--sha')
OUTPUT_NAME = re.compile(r'[A-Za-z0-9_][A-Za-z0-9._-]*')
ZIP_LINE = re.compile(r'zip ([0-9a-f]{64})')
DOCUMENT_LINE = re.compile(r'document ([0-9a-f]{64})  (\S.*)')
HEADING = re.compile(r'^ {0,3}(#{1,6})(?=[ \t]|$)(.*)$')
CLOSING = re.compile(r'(^|[ \t]+)#+[ \t]*$')
FENCE = re.compile(r'^ {0,3}(`{3,}|~{3,})(.*)$')
SETEXT = re.compile(r'^ {0,3}(=+|-+)[ \t]*$')
NOT_A_PARAGRAPH = re.compile(r'^(\s*$| {4}|\t|\s*[|>]|\s{0,3}([-*+]|\d+[.)])[ \t])')
SIX = re.compile(r'§?\s*6(?:(?![\w.])|\.(?!\d))')
POINTER = 'review/fixtures.md'
BOM = '﻿'


def recorded():
    # The zip and the documents the instructions intake recorded: the
    # one checked zip. Nothing recorded, or a record that does not say
    # one zip, is not recorded.
    text = text_of(INSTRUCTION_PRINTS)
    zips = [m.group(1) for m in (ZIP_LINE.fullmatch(l) for l in text.split('\n')) if m]
    documents = {m.group(1) for m in (DOCUMENT_LINE.fullmatch(l) for l in text.split('\n')) if m}
    return zips, documents


def text_of(rel):
    full = os.path.join(TOP, rel)
    if not os.path.isfile(full) or os.path.islink(full):
        return ''
    with open(full, 'rb') as f:
        data = f.read()
    try:
        return data.decode('utf-8')
    except UnicodeDecodeError:
        return ''


def documents_of(data):
    # The seven documents of the zip's docs/ folder by name, with the same
    # member rules as the instructions intake: one wrapping folder at most,
    # each file one level below a folder, no duplicate (case or Unicode
    # form aside), nothing too large. Only docs/ is read; the other
    # folders' members are counted and checked by path, never opened.
    z, entries = entries_of(data)
    if len(entries) > COUNT_LIMIT:
        raise Refused('too-large')
    firsts = {parts[0] for _, parts, _ in entries}
    wrapped = (len(firsts) == 1 and not firsts & set(SECTIONS)
               and all(len(parts) > 1 or folder for _, parts, folder in entries))
    out = {}
    seen = set()
    total = 0
    for info, parts, folder in entries:
        if wrapped:
            parts = parts[1:]
            if not parts:
                continue
        if retired_member(parts, folder):  # set aside, never read (head's message 72)
            if not folder:
                key = (RETIRED, unicodedata.normalize('NFC', parts[2]).casefold())
                if key in seen:
                    raise Refused('duplicate-member')
                seen.add(key)
            continue
        if (not folder and len(parts) == 1) or len(parts) > 2 or (folder and len(parts) > 1):
            raise Refused('nested')
        if folder:
            continue
        section, base = parts
        if section not in SECTIONS:
            raise Refused('unexpected-member')
        key = (section, unicodedata.normalize('NFC', base).casefold())
        if key in seen:
            raise Refused('duplicate-member')
        seen.add(key)
        if section != TO_RECORD:
            continue  # instructions/ and review/: never read
        if info.file_size > MEMBER_LIMIT:
            raise Refused('too-large')
        total += info.file_size
        if total > TOTAL_LIMIT:
            raise Refused('too-large')
        try:
            body = z.read(info)
        except Exception:
            raise Refused('not-a-zip')
        if len(body) > MEMBER_LIMIT:
            raise Refused('too-large')
        if b'\0' in body:
            raise Refused('not-text')
        try:
            body.decode('utf-8')
        except UnicodeDecodeError:
            raise Refused('not-text')
        if not document_name_ok(base):
            raise Refused('unexpected-member')
        out[base] = body
    if len(out) != DOCUMENTS:
        raise Refused('documents-not-seven')
    return out


def headings_of(lines):
    # (line index, level, text) of every ATX heading outside a fenced code
    # block. A fence never closed hides every heading after it: refused.
    found = []
    fence = None
    for i, line in enumerate(lines):
        if fence is not None:
            m = FENCE.match(line)
            if (m and m.group(1)[0] == fence[0] and len(m.group(1)) >= len(fence)
                    and m.group(2).strip() == ''):
                fence = None
            continue
        m = FENCE.match(line)
        if m and not (m.group(1)[0] == '`' and '`' in m.group(2)):
            fence = m.group(1)
            continue
        m = HEADING.match(line)
        if m:
            found.append((i, len(m.group(1)), CLOSING.sub('', m.group(2).strip()).strip()))
            continue
        # An underlined line is a heading too (level 1 for =, 2 for -): the
        # one line above, when it is a paragraph of its own; a paragraph of
        # several lines is ambiguous, refused.
        if SETEXT.match(line) and i > 0 and not (NOT_A_PARAGRAPH.match(lines[i - 1])
                                                  or HEADING.match(lines[i - 1]) or FENCE.match(lines[i - 1])):
            if i > 1 and not (NOT_A_PARAGRAPH.match(lines[i - 2]) or HEADING.match(lines[i - 2])
                              or FENCE.match(lines[i - 2])):
                raise Refused('ambiguous-section')
            found.append((i - 1, 1 if line.lstrip()[0] == '=' else 2, lines[i - 1].strip()))
    if fence is not None:
        raise Refused('ambiguous-section')
    return found


def candidates(found):
    # The tests section: the one level-2 heading that begins with the number
    # 6 or has fixture in it. The known-bad tables sit inside it (head's
    # message 45), so they come with it and are no section of their own.
    fixtures = [h for h in found if h[1] == 2 and (SIX.match(h[2]) or 'fixture' in h[2].casefold())]
    if len(fixtures) > 1:
        raise Refused('ambiguous-section')
    return fixtures


def section_of(lines, found, heading):
    start, level, _ = heading
    end = len(lines)
    for i, lv, _ in found:
        if i > start and lv <= level:
            end = i
            break
    body = lines[start:end]
    while body and body[-1].strip() == '':
        body.pop()
    if len(body) < 2:
        raise Refused('ambiguous-section')
    return ('\n'.join(body) + '\n').encode('utf-8')


def section_state(body):
    # (the tests section's bytes or None, 'copied', 'waiting' or 'none') for
    # one document's text. With no section, a pointer to review/fixtures.md
    # says the document waits for it (head's message 45): no error.
    text = body.decode('utf-8')
    if text.startswith(BOM):
        text = text[1:]
    lines = text.replace('\r\n', '\n').replace('\r', '\n').split('\n')
    found = headings_of(lines)
    heads = candidates(found)
    if heads:
        return section_of(lines, found, heads[0]), 'copied'
    return None, 'waiting' if POINTER in text else 'none'


def prints_text(digest, documents, written, none):
    # [none]: (name, 'none' or 'waiting') for each document with no section.
    lines = [DRAFT2_HEAD + '\n', 'zip %s\n' % digest]
    lines += ['document %s  %s\n' % (sha256(documents[n]), n) for n in sorted(documents)]
    lines += ['%s  %s\n' % (sha256(written[n]), n) for n in sorted(written)]
    lines += ['# %s: %s tests\n' % (state, name) for name, state in none]
    return ''.join(lines).encode('utf-8')


def run(path, digest):
    if not HEX.fullmatch(digest):
        raise Refused('bad-hash')
    if git(TOP, 'rev-parse', '--git-dir') is None:
        raise Refused('app-not-a-repository')
    if on_main():
        raise Refused('on-main')
    data = read_zip(path, digest)
    zips, recorded_documents = recorded()
    if zips != [digest]:
        raise Refused('zip-not-recorded')
    documents = documents_of(data)
    if any(sha256(body) not in recorded_documents for body in documents.values()):
        raise Refused('document-not-recorded')
    if any(not OUTPUT_NAME.fullmatch(name[:-3] + '.fixtures.md') for name in documents):
        raise Refused('bad-output-name')
    written = {}
    none = []
    for name in sorted(documents):
        body, state = section_state(documents[name])
        if body is None:
            none.append((name, state))
        else:
            written[name[:-3] + '.fixtures.md'] = body
    for name in sorted(written):
        write_atomic(DRAFT2 + name, written[name])
    write_atomic(DRAFT2_PRINTS, prints_text(digest, documents, written, none))
    keep = set(written) | {os.path.basename(DRAFT2_PRINTS)}
    folder = os.path.join(TOP, DRAFT2)
    for name in os.listdir(folder):
        full = os.path.join(folder, name)
        if name not in keep and os.path.isfile(full) and not os.path.islink(full):
            os.unlink(full)
    report('draft2: copied %d files from %d documents' % (len(written), len(documents)))
    for name, state in none:
        if state == 'waiting':
            report('draft2: waiting for %s tests (%s)' % (name, POINTER))
        else:
            report('draft2: none for %s tests' % name)
    return 0


def main(argv):
    if len(argv) != 4 or tuple(argv[0::2]) != KEYS:
        report('draft2: refused usage')
        return 1
    try:
        run(argv[1], argv[3])
    except Refused as e:
        report('draft2: refused ' + e.code)
        return 1
    report('draft2: review git status, then commit')
    return 0


if __name__ == '__main__':
    try:
        sys.exit(main(sys.argv[1:]))
    except Exception as e:  # never print a message: it could quote a file
        report('draft2: internal error ' + type(e).__name__)
        sys.exit(2)
