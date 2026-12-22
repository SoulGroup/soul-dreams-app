# The words generator (R1; D32, D36). From the places register and the
# founder's lists to the app's words: lines.g.dart, lists.g.dart, and
# the iOS home-screen name and microphone text; and from the owner's
# pending lines, if any, pending.g.dart (D57 Q11). A pure function of
# the files' bytes, so G1 can run it again and compare. It stops on
# anything it does not expect, with a reason code and a row number,
# never a file's content.
# Usage: wordsgen.py --write           write the five files (the owner)
#        wordsgen.py --check           exit 1 if any file differs
#        add --root DIR to read the inputs, --out DIR to write or compare
#        elsewhere (the tests and the plan's proof).
# Exit 0 done, 1 refused or different, 2 internal error.
import csv
import io
import os
import re
import sys
import tempfile

HERE = os.path.dirname(os.path.abspath(__file__))
TOP = os.path.dirname(os.path.dirname(HERE))
sys.path.insert(0, HERE)

from guardlib import (CSV, GENERATED, LINES, LIST_WORDS, LISTS, PENDING_CSV,  # noqa: E402
                      PENDING_DART, STRINGS_EN, STRINGS_SV, WORDS_XCCONFIG, report, sha256)

HEADER = ('handle', 'place', 'source', 'screen', 'also_on', 'moment', 'must', 'never',
          'length', 'status', 'draft', 'english', 'swedish', 'flag')
# The statuses with a line, and whether the line is a stand-in (R1).
# The owner, 2026-11-21 (C18-P's import, item 3): a place "to rewrite" is
# built as written, a stand-in, until its new line is filed. A sentence
# still owed in it, whole in braces and starting with a capital (C18-P),
# is shown as written, braces and all, never filled as a slot.
LINE = {'written': False, 'written, in its parts': False,
        'composed (stand-in written)': True, 'to rewrite': True}
REWRITE = 'to rewrite'
OWED = re.compile(r'\{[^{}]*\}')
# D36 Q2: this status may have both fields empty; its parts carry the text.
IN_PARTS = 'written, in its parts'
# Known statuses with no line. Waiting places show their handle; the
# others have no constant at all (D32 Q6, Q7).
# D109: "English written, Swedish to write" waits until both are filed.
WAITING = ('to write', 'composed, no stand-in',
           'English written, Swedish to write')
# D188 (owner, 2026-12-03): Cohort 0 reads in English only, so the English of
# this status also stands, for the Dev and founder builds, in EnglishOnlyLines;
# in Lines the place keeps waiting (the testers' build), its Swedish owed.
ENGLISH_ONLY = 'English written, Swedish to write'
WAITING_PREFIXES = ('paused:', 'blocked:')
NO_LINE = ('retired', 'no line: by decision', 'no line: prohibition')
MERGED = 'merged into '
# Each slot: its token in the register, its Dart argument and type.
SLOTS = (('{n}', 'n', 'int'), ('{pointed image}', 'pointedImage', 'String'),
         ('{tradition}', 'tradition', 'String'), ('{read image}', 'readImage', 'String'))
# D36 Q1: the register's real forms, W3, P1, C4-P·2, C125-I·3, MP·55.
HANDLE = re.compile(r'^[A-Z][A-Z0-9]*(-[A-Z0-9]+)*(·[0-9]+)?$')
APP_NAME = 'MP·55'
MIC = 'EM·3'
# D36 Q3: "## TECH·n — <title>", n from 1 to 5, in this order.
TECH = tuple('TECH·%d' % n for n in range(1, 6))
LIST_HEADING = re.compile(r'^## (TECH·[1-5]) — \S')
REGISTER = 'register'
LIST_FILE = 'lists'
# The pending lines (D57 Q11; D58 Q11): lines given and approved but not
# yet filed in the register. Shown in SoulDreams Dev only, never as a
# filed line (pending.g.dart's PendingLine). A row whose handle the
# register already holds stops the generator, so a filed place retires
# its pending row.
PENDING = 'pending'
PENDING_HEADER = ('handle', 'place', 'status', 'english', 'swedish', 'given')
PENDING_STATUS = 'pending'


class WordsError(Exception):
    def __init__(self, source, code, row):
        Exception.__init__(self, code)
        self.source = source
        self.code = code
        self.row = row


class Place:
    def __init__(self, row, handle, en, sv, stand_in, slots):
        self.row = row
        self.handle = handle
        self.en = en
        self.sv = sv
        self.stand_in = stand_in
        self.slots = slots
        # The English parts of a place whose Swedish is owed (D188), else None.
        self.en_only = None


def decode(data, source):
    if data is None:
        raise WordsError(source, 'missing', 0)
    try:
        text = data.decode('utf-8')
    except UnicodeDecodeError:
        raise WordsError(source, 'not-utf8', 0)
    return text[1:] if text.startswith('﻿') else text


def has_control(text):
    return any(ord(c) < 32 or ord(c) == 127 for c in text)


def ident(handle):
    # The Dart name: the handle with "·" and "-" as "_" (D36 Q1).
    return handle.replace('·', '_').replace('-', '_')


def classify(status):
    if status in LINE:
        return 'line'
    if status in WAITING or status.startswith(WAITING_PREFIXES):
        return 'waiting'
    if status in NO_LINE:
        return 'none'
    if status.startswith(MERGED):
        return 'merged'
    return None


def label(status):
    # The status as counted in the summary: free text is never shown.
    for prefix in WAITING_PREFIXES:
        if status.startswith(prefix):
            return prefix
    if status.startswith(MERGED):
        return MERGED.strip()
    return status


def read_register(data):
    text = decode(data, REGISTER)
    reader = csv.reader(io.StringIO(text, newline=''), strict=True)
    try:
        rows = list(reader)
    except csv.Error:
        raise WordsError(REGISTER, 'bad-csv', reader.line_num)
    if not rows or tuple(rows[0]) != HEADER:
        raise WordsError(REGISTER, 'bad-header', 1)
    out = []
    seen = set()
    names = set()
    for n, r in enumerate(rows[1:], 2):
        if len(r) != len(HEADER):
            raise WordsError(REGISTER, 'bad-row', n)
        f = dict(zip(HEADER, r))
        if not HANDLE.match(f['handle']):
            raise WordsError(REGISTER, 'bad-handle', n)
        if f['handle'] in seen:
            raise WordsError(REGISTER, 'repeated-handle', n)
        name = ident(f['handle'])
        if name in names:
            raise WordsError(REGISTER, 'dart-name-clash', n)
        if has_control(f['status']):
            raise WordsError(REGISTER, 'control-character', n)
        seen.add(f['handle'])
        names.add(name)
        out.append((n, f['handle'], f['status'], f['english'], f['swedish']))
    return out


def parse_text(text, row, source=REGISTER):
    # " / " separates parts; a pilcrow separates paragraphs (D32 Q11, Q12).
    if has_control(text):
        raise WordsError(source, 'control-character', row)
    parts = []
    for part in text.strip().split(' / '):
        paragraphs = [p.strip() for p in part.split('¶')]
        if not all(paragraphs):
            raise WordsError(source, 'empty-part', row)
        parts.append('\n\n'.join(paragraphs))
    return parts


def owed_of(parts):
    # The sentences still owed: a brace whose words start with a capital.
    return [m for part in parts for m in OWED.findall(part) if m[1:2].isupper()]


def slots_of(parts, row, owed=False):
    found = set()
    for part in parts:
        rest = part
        if owed:
            for m in owed_of([part]):
                rest = rest.replace(m, '')
        for token, _, _ in SLOTS:
            if token in rest:
                found.add(token)
                rest = rest.replace(token, '')
        if '{' in rest or '}' in rest:
            raise WordsError(REGISTER, 'unknown-slot', row)
    return found


def places_of(rows):
    handles = set(r[1] for r in rows)
    out = []
    for row, handle, status, en, sv in rows:
        kind = classify(status)
        if kind is None:
            raise WordsError(REGISTER, 'unknown-status', row)
        if kind == 'merged':
            if status[len(MERGED):] not in handles:
                raise WordsError(REGISTER, 'merged-unknown', row)
            continue
        if kind == 'none':
            continue
        if kind == 'waiting':
            place = Place(row, handle, None, None, False, ())
            if status == ENGLISH_ONLY and en.strip() and not sv.strip():
                place.en_only = parse_text(en, row)
                if slots_of(place.en_only, row):
                    raise WordsError(REGISTER, 'slots-differ', row)
            out.append(place)
            continue
        if status == IN_PARTS and not en.strip() and not sv.strip():
            continue
        if not en.strip() or not sv.strip():
            raise WordsError(REGISTER, 'missing-language', row)
        en_parts, sv_parts = parse_text(en, row), parse_text(sv, row)
        if len(en_parts) != len(sv_parts):
            raise WordsError(REGISTER, 'parts-differ', row)
        owed = status == REWRITE
        if owed and len(owed_of(en_parts)) != len(owed_of(sv_parts)):
            raise WordsError(REGISTER, 'owed-differs', row)
        en_slots, sv_slots = slots_of(en_parts, row, owed), slots_of(sv_parts, row, owed)
        if en_slots != sv_slots:
            raise WordsError(REGISTER, 'slots-differ', row)
        slots = tuple(s for s in SLOTS if s[0] in en_slots)
        out.append(Place(row, handle, en_parts, sv_parts, LINE[status], slots))
    return out


def read_pending(data, register_rows):
    # None (no file) is no pending line. Each row: a handle of the
    # register's shape that the register does not hold, the status
    # "pending", where it was given, and one plain line in each language,
    # with the same number of parts and no slot.
    if data is None:
        return []
    text = decode(data, PENDING)
    reader = csv.reader(io.StringIO(text, newline=''), strict=True)
    try:
        rows = list(reader)
    except csv.Error:
        raise WordsError(PENDING, 'bad-csv', reader.line_num)
    if not rows or tuple(rows[0]) != PENDING_HEADER:
        raise WordsError(PENDING, 'bad-header', 1)
    filed = set(r[1] for r in register_rows)
    names = set(ident(h) for h in filed)
    seen = set()
    out = []
    for n, r in enumerate(rows[1:], 2):
        if len(r) != len(PENDING_HEADER):
            raise WordsError(PENDING, 'bad-row', n)
        f = dict(zip(PENDING_HEADER, r))
        handle = f['handle']
        if not HANDLE.match(handle):
            raise WordsError(PENDING, 'bad-handle', n)
        if handle in seen:
            raise WordsError(PENDING, 'repeated-handle', n)
        if handle in filed:
            raise WordsError(PENDING, 'pending-filed', n)
        if ident(handle) in names:
            raise WordsError(PENDING, 'dart-name-clash', n)
        if f['status'] != PENDING_STATUS:
            raise WordsError(PENDING, 'pending-status', n)
        if not f['given'].strip() or has_control(f['given']):
            raise WordsError(PENDING, 'pending-given', n)
        if not f['english'].strip() or not f['swedish'].strip():
            raise WordsError(PENDING, 'missing-language', n)
        en, sv = parse_text(f['english'], n, PENDING), parse_text(f['swedish'], n, PENDING)
        if len(en) != len(sv):
            raise WordsError(PENDING, 'parts-differ', n)
        if any('{' in p or '}' in p for p in en + sv):
            raise WordsError(PENDING, 'pending-slot', n)
        seen.add(handle)
        names.add(ident(handle))
        out.append((handle, en, sv))
    return out


PENDING_HEAD = ''.join(line + '\n' for line in (
    '// GENERATED by tool/checks/wordsgen.py from the pending lines',
    '// (sha256 @SHA@). Do not edit: the owner changes pending-lines.csv.',
    '// ignore_for_file: constant_identifier_names',
    "import 'package:flutter/services.dart' show appFlavor;",
    '',
    "import 'lines.g.dart' show Lang;",
    '',
    '/// A line given and approved, not yet filed',
    '/// in the register (D57 Q11). Not a [Line]:',
    '/// it cannot stand where a filed line is asked.',
    '/// Its words show in SoulDreams Dev and the',
    "/// founder's app (D210); the testers' build",
    '/// shows its handle (R1).',
    'final class PendingLine {',
    '  const PendingLine(this.handle, this._en, this._sv);',
    '',
    '  final String handle;',
    '  final List<String> _en;',
    '  final List<String> _sv;',
    '',
    "  /// The parts, in SoulDreams Dev and the founder's app.",
    '  List<String> parts(Lang lang, {String? flavor = appFlavor}) {',
    "    if (flavor != 'dev' && flavor != 'founder') return ['[$handle]'];",
    '    return lang == Lang.en ? _en : _sv;',
    '  }',
    '',
    '  /// A line of one part.',
    '  String text(Lang lang, {String? flavor = appFlavor}) {',
    '    final all = parts(lang, flavor: flavor);',
    "    assert(all.length == 1, 'text() needs a line of one part');",
    '    return all.single;',
    '  }',
    '}',
    '',
    '/// Every pending line, by handle.',
    'abstract final class PendingLines {',
))


def pending_dart(pending, digest):
    out = [PENDING_HEAD.replace('@SHA@', digest)]
    for handle, en, sv in pending:
        out.append('  static const %s = PendingLine(%s, %s, %s);\n'
                   % (ident(handle), dart_string(handle), dart_list(en), dart_list(sv)))
    out.append('\n  /// Every pending line above, in the file\'s order.\n')
    out.append('  static const all = <PendingLine>[%s];\n}\n'
               % ', '.join(ident(h) for h, _, _ in pending))
    return ''.join(out)


def item_like(line):
    # D38: a line that looks like a list item. A dash-led line is one
    # unless it is a rule of three dashes or more; "*" and "+" count only
    # as bullets, so bold and italic lines are prose.
    s = line.lstrip()
    if s[:1] == '-':
        return not (s.count('-') >= 3 and set(s) <= {'-', ' '})
    return s[:2] in ('* ', '+ ')


def read_lists(data):
    # D36 Q3: a level-1 title, then the five "## TECH·n — <title>"
    # sections in order. In each, the "**English**" and "**Swedish**"
    # marker lines, and the "- " items under each as that language's
    # list. Every other line is ignored, except that a non-blank line
    # that is not an item closes the list (D37); a line that looks like an
    # item but is not one stops (D38); anything unexpected stops.
    text = decode(data, LIST_FILE)
    found = {}
    order = []
    title = False
    section = None
    items = None
    for n, line in enumerate(text.split('\n'), 1):
        line = line.rstrip('\r')
        if line.startswith('## '):
            m = LIST_HEADING.match(line)
            if not m or m.group(1) in found:
                raise WordsError(LIST_FILE, 'lists-shape', n)
            section = found[m.group(1)] = {'en': None, 'sv': None}
            order.append(m.group(1))
            items = None
        elif line.startswith('# ') and not title and section is None:
            title = True
        elif line.startswith('#'):
            raise WordsError(LIST_FILE, 'lists-shape', n)
        elif line.startswith('**English**') or line.startswith('**Swedish**'):
            key = 'en' if line.startswith('**English**') else 'sv'
            if section is None or section[key] is not None:
                raise WordsError(LIST_FILE, 'lists-shape', n)
            section[key] = items = []
        elif line.startswith('- '):
            word = line[2:].strip()
            if items is None or not word or has_control(word):
                raise WordsError(LIST_FILE, 'lists-shape', n)
            items.append(word)
        elif item_like(line):
            raise WordsError(LIST_FILE, 'lists-shape', n)  # D38: never dropped
        elif line.strip():
            items = None  # D37: prose closes the list; a later item stops
    if tuple(order) != TECH:
        raise WordsError(LIST_FILE, 'lists-shape', 0)
    for name in TECH:
        if not found[name]['en'] or not found[name]['sv']:
            raise WordsError(LIST_FILE, 'lists-shape', 0)
    return [(name, found[name]['en'], found[name]['sv']) for name in TECH]


def dart_string(s):
    out = []
    for c in s:
        if c == '\\':
            out.append('\\\\')
        elif c == "'":
            out.append("\\'")
        elif c == '$':
            out.append('\\$')
        elif c == '\n':
            out.append('\\n')
        else:
            out.append(c)
    return "'" + ''.join(out) + "'"


def dart_list(parts):
    return 'null' if parts is None else '[' + ', '.join(dart_string(p) for p in parts) + ']'


LINES_HEAD = ''.join(line + '\n' for line in (
    '// GENERATED by tool/checks/wordsgen.py from the places register',
    '// (sha256 @SHA@). Do not edit: import the register again.',
    '// ignore_for_file: constant_identifier_names',
    '// ignore_for_file: non_constant_identifier_names, unused_element',
    '',
    '/// The two languages every line is written in.',
    'enum Lang { en, sv }',
    '',
    '/// One place in the register: its line in both languages,',
    '/// or none yet.',
    'final class Line {',
    '  const Line(this.handle, this._en, this._sv, {this.standIn = false});',
    '',
    "  /// The place's handle in the register.",
    '  final String handle;',
    '',
    '  /// True when this is the stand-in for a line',
    '  /// composed at run time.',
    '  final bool standIn;',
    '',
    '  final List<String>? _en;',
    '  final List<String>? _sv;',
    '',
    '  /// True when the register has a line for this place.',
    '  bool get written => _en != null;',
    '',
    '  /// The parts, split at " / " in the register.',
    '  /// A place with no line yet shows its handle',
    '  /// as a visible placeholder (R1).',
    '  List<String> parts(Lang lang) =>',
    "      (lang == Lang.en ? _en : _sv) ?? ['[$handle]'];",
    '',
    '  /// A line of one part.',
    '  String text(Lang lang) {',
    '    final all = parts(lang);',
    "    assert(all.length == 1, 'text() needs a line of one part');",
    '    return all.single;',
    '  }',
    '',
    '  Line _fill(Map<String, String> slots) =>',
    '      Line(handle, _fillAll(_en, slots), _fillAll(_sv, slots), standIn: standIn);',
    '',
    '  static List<String>? _fillAll(List<String>? parts, Map<String, String> slots) =>',
    '      parts?.map((p) => p.replaceAllMapped(_slot, (m) => slots[m[0]] ?? m[0]!)).toList();',
    '',
    "  static final _slot = RegExp(r'\\{[a-z ]+\\}');",
    '}',
    '',
    '/// Every place with a line, or waiting for one,',
    '/// by handle (D32 Q14).',
    'abstract final class Lines {',
))


def lines_dart(places, digest):
    # The English-only places (D188) come before Lines, the head's last doc comment.
    head = LINES_HEAD.replace('@SHA@', digest)
    cut = head.index('/// Every place with a line, or waiting for one,')
    only = [p for p in places if p.en_only is not None]
    english = ['/// English alone is written for these (D188): Cohort 0 reads\n',
               '/// in English only; Dev and the founder\'s app show them;\n',
               '/// the testers\' build keeps [Lines], where each still waits.\n',
               'abstract final class EnglishOnlyLines {\n']
    for p in only:
        english.append('  static const %s = Line(%s, %s, null);\n' % (ident(p.handle), dart_string(p.handle), dart_list(p.en_only)))
    english.append('\n  /// Every place above, in the register\'s order.\n')
    english.append('  static const all = <Line>[%s];\n}\n\n' % ', '.join(ident(p.handle) for p in only))
    out = [head[:cut]] + english + [head[cut:]]
    names = []
    for p in places:
        name = ident(p.handle)
        const = name if not p.slots else '_' + name
        names.append(const)
        stand_in = ', standIn: true' if p.stand_in else ''
        out.append('  static const %s = Line(%s, %s, %s%s);\n'
                   % (const, dart_string(p.handle), dart_list(p.en), dart_list(p.sv), stand_in))
        if p.slots:
            args = ', '.join('required %s %s' % (t, a) for _, a, t in p.slots)
            fills = ', '.join('%s: %s' % (dart_string(k), "'$%s'" % a if t == 'int' else a)
                              for k, a, t in p.slots)
            out.append('  static Line %s({%s}) => %s._fill({%s});\n' % (name, args, const, fills))
    out.append('\n  /// Every place above, in the register\'s order.\n')
    out.append('  static const all = <Line>[%s];\n}\n' % ', '.join(names))
    return ''.join(out)


def lists_dart(sections, digest):
    # Ten constants: tech1En, tech1Sv, ... tech5Sv (D36 Q3).
    out = ['// GENERATED by tool/checks/wordsgen.py from the founder\'s lists\n',
           '// (sha256 %s). Do not edit: import the lists again.\n\n' % digest,
           '/// The founder\'s list words, by section and language (R1).\n',
           'abstract final class ListWords {\n']
    for name, en, sv in sections:
        number = name[len('TECH·'):]
        for suffix, words in (('En', en), ('Sv', sv)):
            out.append('  static const tech%s%s = <String>[%s];\n'
                       % (number, suffix, ', '.join(dart_string(w) for w in words)))
    out.append('}\n')
    return ''.join(out)


def one_line(places, handle):
    # MP·55 and EM·3 go into Xcode's files: one part, one paragraph, no
    # slot, and nothing an xcconfig value cannot hold (D32 Q16, Q17).
    for p in places:
        if p.handle == handle:
            if p.en is None:
                break
            if len(p.en) != 1 or p.slots:
                raise WordsError(REGISTER, 'ios-line-parts', p.row)
            if '\n' in p.en[0] or '\n' in p.sv[0]:
                raise WordsError(REGISTER, 'ios-line-paragraphs', p.row)
            if '//' in p.en[0] or '$' in p.en[0]:
                raise WordsError(REGISTER, 'xcconfig-unsafe', p.row)
            return p.en[0], p.sv[0], p.row
    raise WordsError(REGISTER, 'ios-line-missing', 0)


def strings_file(text, digest):
    value = text.replace('\\', '\\\\').replace('"', '\\"')
    return ('/* GENERATED by tool/checks/wordsgen.py from the places register\n'
            '   (sha256 %s). Do not edit: import the register again. */\n'
            '"NSMicrophoneUsageDescription" = "%s";\n' % (digest, value))


def generate(csv_bytes, lists_bytes, pending_bytes=None):
    # {repository path: bytes} for every path in guardlib.GENERATED.
    rows = read_register(csv_bytes)
    places = places_of(rows)
    pending = read_pending(pending_bytes, rows)
    sections = read_lists(lists_bytes)
    digest = sha256(csv_bytes)
    name_en, name_sv, row = one_line(places, APP_NAME)
    if name_en != name_sv:
        raise WordsError(REGISTER, 'name-languages-differ', row)
    mic_en, mic_sv, _ = one_line(places, MIC)
    xcconfig = ('// GENERATED by tool/checks/wordsgen.py from the places register\n'
                '// (sha256 %s). Do not edit: import the register again.\n'
                '// The home-screen name, MP·55, and the microphone text, EM·3\n'
                '// (the base value; InfoPlist.strings holds each language).\n'
                'WORDS_APP_NAME = %s\n'
                'WORDS_MIC_USAGE = %s\n' % (digest, name_en, mic_en))
    out = {
        LINES: lines_dart(places, digest),
        LIST_WORDS: lists_dart(sections, sha256(lists_bytes)),
        WORDS_XCCONFIG: xcconfig,
        STRINGS_EN: strings_file(mic_en, digest),
        STRINGS_SV: strings_file(mic_sv, digest),
        PENDING_DART: pending_dart(pending, 'none' if pending_bytes is None
                                   else sha256(pending_bytes)),
    }
    assert tuple(sorted(out)) == tuple(sorted(GENERATED))
    return {path: text.encode('utf-8') for path, text in out.items()}


def summary(csv_bytes, lists_bytes, pending_bytes=None):
    counts = {}
    rows = read_register(csv_bytes)
    for _, _, status, _, _ in rows:
        counts[label(status)] = counts.get(label(status), 0) + 1
    lines = ['wordsgen: rows %d' % sum(counts.values())]
    for name in sorted(counts):
        lines.append('wordsgen: status "%s" %d' % (name, counts[name]))
    words = sum(len(en) + len(sv) for _, en, sv in read_lists(lists_bytes))
    lines.append('wordsgen: list words %d' % words)
    lines.append('wordsgen: pending lines %d' % len(read_pending(pending_bytes, rows)))
    return lines


def read(root, path):
    full = os.path.join(root, path)
    if not os.path.isfile(full) or os.path.islink(full):
        return None
    with open(full, 'rb') as f:
        return f.read()


def write_atomic(root, path, data):
    full = os.path.join(root, path)
    folder = os.path.dirname(full)
    os.makedirs(folder, exist_ok=True)
    fd, tmp = tempfile.mkstemp(dir=folder, prefix='.wordsgen-')
    try:
        with os.fdopen(fd, 'wb') as f:
            f.write(data)
        os.replace(tmp, full)
    except BaseException:
        if os.path.exists(tmp):
            os.unlink(tmp)
        raise


def write_all(root, out):
    # Generates from root's inputs and writes into out. Raises WordsError.
    csv_bytes, lists_bytes = read(root, CSV), read(root, LISTS)
    pending_bytes = read(root, PENDING_CSV)
    outputs = generate(csv_bytes, lists_bytes, pending_bytes)
    for path in GENERATED:
        if read(out, path) != outputs[path]:
            write_atomic(out, path, outputs[path])
            report('wordsgen: wrote ' + path)
    for line in summary(csv_bytes, lists_bytes, pending_bytes):
        report(line)


def main(argv):
    mode, root, out = None, TOP, None
    args = list(argv)
    while args:
        a = args.pop(0)
        if a in ('--write', '--check') and mode is None:
            mode = a
        elif a in ('--root', '--out') and args:
            if a == '--root':
                root = args.pop(0)
            else:
                out = args.pop(0)
        else:
            mode = None
            break
    if mode is None:
        report('wordsgen: usage: --write | --check, with --root DIR, --out DIR')
        return 1
    out = out or root
    try:
        if mode == '--write':
            write_all(root, out)
            return 0
        outputs = generate(read(root, CSV), read(root, LISTS), read(root, PENDING_CSV))
    except WordsError as e:
        report('wordsgen: refused %s %s row %d' % (e.source, e.code, e.row))
        return 1
    differ = [p for p in GENERATED if read(out, p) != outputs[p]]
    for path in differ:
        report('wordsgen: differs ' + path)
    report('wordsgen: %s' % ('different' if differ else 'up to date'))
    return 1 if differ else 0


if __name__ == '__main__':
    try:
        sys.exit(main(sys.argv[1:]))
    except Exception as e:  # never print a message: it could quote a file
        report('wordsgen: internal error ' + type(e).__name__)
        sys.exit(2)
