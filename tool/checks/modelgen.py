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
#    a night (`night`, the arc's speakers, Lens Practice §9), and which
#    waking answer may add its purchase (`waking`, below); and Lens
#    Practice §3.2's table, the lenses and the length each depth score
#    buys (`budget`, its Length cells word for word).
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
# The marks it fills: `TECH·n English` (the founder's list, items joined
# by ", "); `<handle> Must` and `<handle> Never` (the register's columns);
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
from guardlib import CSV, INSERTS, INSTRUCTIONS, LENSES, LISTS, report  # noqa: E402

OPENING = 'docs/source/the-opening.md'
LENS_PRACTICE = 'docs/source/lens-practice.md'
BUDGET_HEAD = '| Score | Lenses for the night | Length |'
BUDGET_ROW = re.compile(r'^\| ([1-5]) \| ([1-3]) \| (\S.*\S) \|$')
CLOSE = 'docs/source/the-close.md'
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
NOTHING = 'TECH·6'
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
    return [OPENING, CLOSE, LENS_PRACTICE, WAKING] + [lens_source(n) for n in LENS_NAMES]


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


def night_of(text):
    # Section 10 opens by saying, in bold, whether the tradition has an
    # account of a night; only an opening "**Yes" is one (Lens Practice §9).
    body = [l for l in sections_of(text).get(NIGHT, [])[1:] if l.strip()]
    if not body:
        raise ModelError('lens-section-missing')
    return body[0].startswith('**Yes')


def budget_of(text):
    # §3.2's table: the five rows under its header, score 1 to 5 in order.
    lines = text.split('\n')
    try:
        at = lines.index(BUDGET_HEAD)
    except ValueError:
        raise ModelError('budget-table-missing')
    budget = {}
    for line in lines[at + 2:at + 7]:
        m = BUDGET_ROW.match(line)
        if not m or m.group(1) != str(len(budget) + 1):
            raise ModelError('budget-table-shape')
        budget[m.group(1)] = {'lenses': int(m.group(2)), 'length': m.group(3)}
    if len(budget) != 5:
        raise ModelError('budget-table-shape')
    return budget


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


def generate(read, step_files):
    # [read] gives a source's bytes by its path; [step_files] are the
    # instruction files by name. Returns {path: bytes}.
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
    budget = budget_of(text_of(read(LENS_PRACTICE), 'lens-practice-not-text'))
    body = json.dumps({'marks': marks, 'lenses': lenses, 'budget': budget, 'nothing': words.get(NOTHING, [])},
                      ensure_ascii=False, indent=1, sort_keys=True)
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
        outputs = generate(read, step_files_in(TOP))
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
