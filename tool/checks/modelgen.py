# What the model is given that the build makes from the checked copies
# (D182; the orchestration plan's Task 6), never written: each one copied
# word for word.
#
# 1. The twelve admitted lens files (C155-I item 2), each as
#    server/instructions/lenses/<name>.md: a title line with its label
#    (W13's part, C155-I item 3), then sections 3, 4, 5 and 6 and 11, as
#    they stand in docs/source/lens-<name>.md; never section 7, no
#    passages (C155-I item 8). G10 refuses any other `## ` heading there.
# 2. server/instructions/inserts/inserts.json: for every build-time mark
#    the step files carry that a copy can fill, its text (`marks`), and
#    the twelve lenses in W13's order (`lenses`): each one's label, its
#    file, and whether its section 10 opens by saying it has an account of
#    a night (`night`, once the arc's speakers, Lens Practice §9), and which
#    waking answer may add its purchase (`waking`, below). Lens Practice
#    §3.2's depth-score budget left with the depth score (head's message 73).
# 3. `waking`: from the Waking-Material Pass's "The table" (head's message
#    50, item 1), each admitted lens's row, by its file. Its last cell
#    ("What waking material could ADD") opens with the answer: "The stance
#    answer", "The asking answer" or "The bridge answer" give `stance`,
#    `asking` or `bridge`, and "Nothing" gives null; any other opening, a
#    row not of six cells, an answer on a row whose VALUE is not NAMES, or
#    a lens with no row or two refuses. None of its words is copied.
# 4. `nothing`, in the same file: the words of the founder's list TECH·6
#    (head's message 52, question 30), both languages, which mark an answer
#    to the asking as none. TECH·6 is not filed yet, so it is empty. It
#    fills once the section is filed and `wordsgen.read_lists` reads it
#    (today that reader refuses any list but TECH·1 to TECH·5).
#
# 5. `pending`, in the same file (head's message 54, item 6; D192): the list
#    words the owner wrote in app/assets/words/pending-lists.csv (list,
#    group, word, language), kept by list and group in their two languages.
#    Absent file, none. The server uses them only under its Cohort 0 flag
#    (instructions.ts PENDING_LISTS); a word the filed list already holds
#    refuses, so filing retires it. None of its words is written here (R1).
#
# The marks it fills: `TECH·n English` (the founder's list, items joined
# by ", "); `TECH·3 English, less its in-the-night time words` (the same list
# without the five time words the table's floors name: steps.json, `floors`,
# TECH3, read only where a step carries the mark; head's message 73);
# `<handle> Must` and `<handle> Never` (the register's columns);
# `D8 item n Must` and `D8 item n Fails if` (The Opening Draft 8, "Copy
# the founder must write"); `Close item n Must` and `Close item n Fails
# if` (The Close Draft 5, the same section). Any other mark is left out,
# so the server refuses the step that carries it (steps-table.ts systemOf).
# A wrapped line is joined to the one before it by one space.
#
# G1 proves both outputs are exactly what this makes (g1_words.py).
# Usage: modelgen.py --write | --check (exit 0 done or equal, 1 differs
# or refused).
import csv
import io
import json
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
TOP = os.path.dirname(os.path.dirname(HERE))
sys.path.insert(0, HERE)

import wordsgen  # noqa: E402
from guardlib import CSV, INSERTS, INSTRUCTIONS, LENSES, LISTS, PENDING_LISTS_CSV, report  # noqa: E402

OPENING = 'docs/source/the-opening.md'
CLOSE = 'docs/source/the-close.md'
# The table's floors, where the five in-the-night time words are named (Interpretation's decision, message 37 item 2).
TABLE_FILE = INSTRUCTIONS + 'steps.json'
TIME_WORDS = re.compile(r'less its five in-the-night time words: (.+?) \(and their Swedish forms')
WAKING = 'docs/source/lens-register-waking-material-pass.md'
WAKING_HEADING = '## The table'
WAKING_ROW = re.compile(r'^\| (lens-[a-z-]+\.md) \(')
WAKING_ANSWERS = (('The stance answer', 'stance'), ('The asking answer', 'asking'), ('The bridge answer', 'bridge'),
                  ('Nothing', None))
INSERTS_FILE = INSERTS + 'inserts.json'
# W13's parts, in its order (C155-I items 2 and 3), and the file of each.
LENS_NAMES = ('jungian', 'adlerian', 'existential-phenomenological', 'artemidorus', 'islamic-tabir', 'sufi',
              'talmudic', 'biblical', 'asclepian', 'tibetan-dream-yoga', 'advaita', 'zhuangzi-liezi')
LABELS = 'W13'
SECTIONS = ('3', '4', '5', '6', '11')
NIGHT = '10'
COPY_HEADING = '## Copy the founder must write'
MARK = re.compile('⟨([^⟩]*)⟩')
ITEM = re.compile(r'^(\d+)\. ')
TECH = re.compile(r'^(TECH·[1-5]) English$')
TECH_LESS = 'TECH·3 English, less its in-the-night time words'
NOTHING = 'TECH·6'
PENDING_LISTS_HEADER = ('list', 'group', 'word', 'language')
PENDING_LISTS = tuple('TECH·%d' % n for n in range(5, 10))
# TECH·5 holds one group; TECH·6's three are the opening's fillers, its
# thanks and the words that answer the asking with nothing (head's message
# 54, item 6); TECH·7, 8 and 9 hold a blank group or a short lowercase name.
PENDING_GROUPS = {'TECH·5': ('',), 'TECH·6': ('fillers', 'thanks', 'nothing')}
GROUP = re.compile(r'^[a-z][a-z0-9-]{0,23}$')
REGISTER_MARK = re.compile(r'^(\S+) (Must|Never)$')
DOC_MARK = re.compile(r'^(D8|Close) item (\d+) (Must|Fails if)$')


class ModelError(Exception):
    def __init__(self, code):
        Exception.__init__(self, code)
        self.code = code


def lens_source(name):
    return 'docs/source/lens-%s.md' % name


def copies():
    # The checked copies only this generator reads.
    return [OPENING, CLOSE, WAKING] + [lens_source(n) for n in LENS_NAMES]


def sources():
    # Every path the outputs are made from, besides the step files.
    return [CSV, LISTS] + copies()


def text_of(data, code):
    try:
        return data.decode('utf-8')
    except (UnicodeDecodeError, AttributeError):
        raise ModelError(code)


def sections_of(text):
    # Each `## n. ` section's lines, its heading first, keyed by n.
    found = {}
    current = None
    for line in text.split('\n'):
        if line.startswith('## '):
            m = re.match(r'^## (\d+)\.\s', line)
            current = m.group(1) if m else None
            if current is not None:
                if current in found:
                    raise ModelError('lens-section-twice')
                found[current] = [line]
            continue
        if current is not None:
            found[current].append(line)
    return found


def lens_file(label, text):
    found = sections_of(text)
    parts = []
    for n in SECTIONS:
        if n not in found:
            raise ModelError('lens-section-missing')
        parts.append('\n'.join(found[n]).rstrip('\n') + '\n')
    return ('# %s\n\n' % label + '\n'.join(parts)).encode('utf-8')


# Section 10's known openings (head's message 57): the arc's flag is yes only
# where the first bold sentence begins "Yes"; every other opening the files
# hold is no. An opening none of these begins refuses, so a new file is
# never guessed.
NIGHT_OPENINGS = (('**Yes', True), ('**Not established', False), ('**Of the parts of one dream, yes', False),
                  ('**Partly established', False), ('**Across nights, yes', False),
                  ('**No account of the night', False))


def night_of(text):
    # Section 10 opens by saying, in bold, whether the tradition has an
    # account of a night (Lens Practice §9).
    body = [l for l in sections_of(text).get(NIGHT, [])[1:] if l.strip()]
    if not body:
        raise ModelError('lens-section-missing')
    found = [flag for opening, flag in NIGHT_OPENINGS if body[0].startswith(opening)]
    if len(found) != 1:
        raise ModelError('lens-night-unknown')
    return found[0]


def time_words_of(data):
    # The five in-the-night time words the table's TECH3 floor names, English: from steps.json's top-level `floors`.
    try:
        table = json.loads(text_of(data, 'time-words-not-text'))
        words = table['floors']['TECH3']['words']
    except (ValueError, KeyError, TypeError):
        raise ModelError('time-words-missing')
    m = TIME_WORDS.search(words) if isinstance(words, str) else None
    found = [w.strip() for w in m.group(1).split(', ')] if m else []
    if len(found) != 5 or any(not w for w in found):
        raise ModelError('time-words-shape')
    return found


def waking_of(text):
    # The table's rows, from its heading to the next `## `: {file: answer}.
    lines = text.split('\n')
    try:
        at = lines.index(WAKING_HEADING)
    except ValueError:
        raise ModelError('waking-table-missing')
    found = {}
    for line in lines[at + 1:]:
        if line.startswith('## '):
            break
        m = WAKING_ROW.match(line)
        if not m:
            continue
        cells = [c.strip() for c in line.strip().strip('|').split(' | ')]
        if len(cells) != 6:
            raise ModelError('waking-table-shape')
        cell = cells[5].lstrip('*')
        answers = [code for opening, code in WAKING_ANSWERS if cell.startswith(opening)]
        if len(answers) != 1:
            raise ModelError('waking-answer-unknown')
        if answers[0] is not None and cells[1] != '**NAMES**':
            raise ModelError('waking-table-shape')
        if m.group(1) in found:
            raise ModelError('waking-row-twice')
        found[m.group(1)] = answers[0]
    return found


def read_pending_lists(data, filed):
    # The owner's pending-lists.csv (head's message 54, item 6; D192): header
    # list,group,word,language; one word to a row. None is no file. [filed]
    # is {list: {'en': [...], 'sv': [...]}} as the founder's lists hold them:
    # a pending word the filed list holds is refused, so filing retires it.
    # Returns {key: {'en': [...], 'sv': [...]}}, key = list, or list and
    # group; rows in file order within each.
    if data is None:
        return {}
    text = text_of(data, 'pending-lists-not-text')
    reader = csv.reader(io.StringIO(text, newline=''), strict=True)
    try:
        rows = list(reader)
    except csv.Error:
        raise ModelError('pending-lists-csv')
    if not rows or tuple(rows[0]) != PENDING_LISTS_HEADER:
        raise ModelError('pending-lists-header')
    out = {}
    seen = set()
    for row in rows[1:]:
        if len(row) != len(PENDING_LISTS_HEADER):
            raise ModelError('pending-lists-row')
        lst, group, word, language = row
        if lst not in PENDING_LISTS:
            raise ModelError('pending-lists-list')
        allowed = PENDING_GROUPS.get(lst)
        if (group not in allowed) if allowed is not None else (group != '' and not GROUP.match(group)):
            raise ModelError('pending-lists-group')
        if language not in ('en', 'sv'):
            raise ModelError('pending-lists-language')
        if word != word.strip() or word == '' or any(ord(c) < 32 or ord(c) == 127 for c in word):
            raise ModelError('pending-lists-word')
        key = lst + (' ' + group if group else '')
        if (key, language, word.casefold()) in seen:
            raise ModelError('pending-lists-repeat')
        if word.casefold() in [w.casefold() for w in filed.get(lst, {}).get(language, [])]:
            raise ModelError('pending-lists-filed')
        seen.add((key, language, word.casefold()))
        out.setdefault(key, {'en': [], 'sv': []})[language].append(word)
    return out


def register_rows(data):
    rows = list(csv.DictReader(io.StringIO(text_of(data, 'register-not-text'))))
    return {r['handle']: r for r in rows}


def copy_items(text):
    # "Copy the founder must write": each numbered item's text, its
    # wrapped lines joined by one space, up to the next item, a blank
    # line, a `---` or the next `## `.
    lines = text.split('\n')
    try:
        start = lines.index(COPY_HEADING)
    except ValueError:
        raise ModelError('copy-section-missing')
    items = {}
    current = None
    for line in lines[start + 1:]:
        if line.startswith('## ') or line.strip() == '---':
            break
        m = ITEM.match(line)
        if m:
            current = m.group(1)
            items[current] = [line[m.end():].strip()]
        elif current is not None and line.strip():
            items[current].append(line.strip())
        elif not line.strip():
            current = None
    return {n: ' '.join(parts) for n, parts in items.items()}


def must_and_fails(item):
    # The text after "*Must:*" up to "*Fails if:*", and after it to the end.
    must = item.find('*Must:*')
    fails = item.find('*Fails if:*')
    if must == -1 or fails == -1 or fails < must:
        raise ModelError('copy-item-shape')
    return item[must + len('*Must:*'):fails].strip(), item[fails + len('*Fails if:*'):].strip()


def marks_in(step_files):
    found = set()
    for data in step_files.values():
        found.update(MARK.findall(text_of(data, 'step-not-text')))
    return sorted(found)


def generate(read, step_files, pending_lists=None):
    # [read] gives a source's bytes by its path; [step_files] are the
    # instruction files by name; [pending_lists] is the owner's
    # pending-lists.csv, or None. Returns {path: bytes}.
    register = register_rows(read(CSV))
    labels = (register.get(LABELS) or {}).get('english', '').split(' / ')
    if len(labels) != len(LENS_NAMES) or any(not l.strip() for l in labels):
        raise ModelError('labels-shape')
    try:
        filed = wordsgen.read_lists(read(LISTS))
        lists = {name: en for name, en, _ in filed}
        words = {name: en + sv for name, en, sv in filed}
    except wordsgen.WordsError:
        raise ModelError('lists-shape')
    docs = {'D8': copy_items(text_of(read(OPENING), 'opening-not-text')),
            'Close': copy_items(text_of(read(CLOSE), 'close-not-text'))}
    waking = waking_of(text_of(read(WAKING), 'waking-not-text'))
    outputs = {}
    lenses = []
    for name, label in zip(LENS_NAMES, labels):
        text = text_of(read(lens_source(name)), 'lens-not-text')
        path = LENSES + name + '.md'
        outputs[path] = lens_file(label, text)
        if 'lens-%s.md' % name not in waking:
            raise ModelError('waking-row-missing')
        lenses.append({'label': label, 'file': name + '.md', 'night': night_of(text),
                       'waking': waking['lens-%s.md' % name]})
    marks = {}
    for mark in marks_in(step_files):
        tech = TECH.match(mark)
        doc = DOC_MARK.match(mark)
        reg = REGISTER_MARK.match(mark)
        if tech:
            marks[mark] = ', '.join(lists[tech.group(1)])
        elif mark == TECH_LESS:
            try:
                table = read(TABLE_FILE)
            except (KeyError, OSError):
                raise ModelError('time-words-missing')
            time_words = [w.casefold() for w in time_words_of(table)]
            marks[mark] = ', '.join(w for w in lists['TECH·3'] if w.casefold() not in time_words)
        elif doc:
            item = docs[doc.group(1)].get(doc.group(2))
            if item is None:
                raise ModelError('copy-item-missing')
            must, fails = must_and_fails(item)
            marks[mark] = must if doc.group(3) == 'Must' else fails
        elif reg and reg.group(1) in register:
            text = register[reg.group(1)]['must' if reg.group(2) == 'Must' else 'never'].strip()
            if not text:
                raise ModelError('register-cell-empty')
            marks[mark] = text
    pending = read_pending_lists(pending_lists, {name: {'en': en, 'sv': sv} for name, en, sv in filed})
    body = json.dumps({'marks': marks, 'lenses': lenses, 'nothing': words.get(NOTHING, []),
                       'pending': pending}, ensure_ascii=False, indent=1, sort_keys=True)
    outputs[INSERTS_FILE] = (body + '\n').encode('utf-8')
    return outputs


def step_files_in(top):
    folder = os.path.join(top, INSTRUCTIONS)
    return {n: open(os.path.join(folder, n), 'rb').read() for n in sorted(os.listdir(folder))
            if n.endswith('.md') and os.path.isfile(os.path.join(folder, n))}


def main(argv):
    if argv not in (['--write'], ['--check']):
        report('modelgen: refused usage')
        return 1

    def read(path):
        with open(os.path.join(TOP, path), 'rb') as f:
            return f.read()

    try:
        outputs = generate(read, step_files_in(TOP), read(PENDING_LISTS_CSV) if os.path.isfile(
            os.path.join(TOP, PENDING_LISTS_CSV)) else None)
    except (ModelError, OSError) as e:
        report('modelgen: refused ' + getattr(e, 'code', 'missing'))
        return 1
    if argv == ['--check']:
        same = all(os.path.isfile(os.path.join(TOP, p)) and read(p) == b for p, b in outputs.items())
        report('modelgen: ' + ('equal' if same else 'differs'))
        return 0 if same else 1
    for path, data in outputs.items():
        full = os.path.join(TOP, path)
        os.makedirs(os.path.dirname(full), exist_ok=True)
        with open(full, 'wb') as f:
            f.write(data)
    report('modelgen: wrote %d files' % len(outputs))
    return 0


if __name__ == '__main__':
    sys.exit(main(sys.argv[1:]))
