# The intake of the model's instructions (head's messages 35 and 36). The
# owner runs it, through tool/import_instructions.sh, on the zip the head
# sends, with the sha256 the head's message gives: Claude Code never reads
# the zip (R6; R7). The zip holds three folders (Draft 2's layout; one
# wrapping folder around them is allowed): instructions/, whose step files
# (`A.md`, `U-read.md`, `_limits.md` and so on, any plain .md name) and
# settings table (`steps.json`, named by --settings) are copied into
# server/instructions/ under their own names, which becomes exactly that
# (with `schemas.json`, the structured-output schemas, and `check-rule-ids.json`, N-check's clause ids, where the
# zip holds them: each a JSON object, copied as it is, and no other .json);
# docs/, the seven documents (five in Draft 2), fingerprinted and not copied (a draft is not
# a filed copy); and review/, which is left out: never read, copied or
# fingerprinted, and counted only (C159-I item 10: not run until
# Interpretation has reviewed it); and docs/retired/ (head's message 72), one
# level of files of any name, set aside the same way. FINGERPRINTS.txt records the zip, every
# file and every document, and says DRAFT until the approved filing
# replaces it; G2 proves the folder against it. On any doubt it refuses
# and writes nothing. It prints codes and counts, never a file's content
# or name.
# Usage: instructions_import.py --zip PATH --sha HEX --label LABEL --settings NAME
# Exit 0 done, 1 refused, 2 internal error.
import io
import json
import os
import re
import sys
import unicodedata
import zipfile

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)

from guardlib import INSTRUCTION_PLACEHOLDER, INSTRUCTION_PRINTS, INSTRUCTIONS, report, sha256  # noqa: E402
from importer import TOP, Refused, git, on_main, write_atomic  # noqa: E402

FILE_NAME = re.compile(r'[A-Za-z0-9_][A-Za-z0-9._-]*\.md')
TABLE_NAME = re.compile(r'[A-Za-z0-9_][A-Za-z0-9._-]*\.(md|json)')
HEX = re.compile(r'[0-9a-f]{64}')
PLACEHOLDER = os.path.basename(INSTRUCTION_PLACEHOLDER).casefold()
SCHEMAS = 'schemas.json'  # the structured-output schemas (head's message 54): a second table, optional
RULE_IDS = 'check-rule-ids.json'  # N-check's clause ids (head's message 63): a third table, optional
# The JSON objects the zip may hold beside the settings table, each copied as it is, with its refusal code.
OBJECT_TABLES = {SCHEMAS: 'bad-schemas', RULE_IDS: 'bad-rule-ids'}
TO_COPY = 'instructions'
TO_RECORD = 'docs'
TO_LEAVE = 'review'
SECTIONS = (TO_COPY, TO_RECORD, TO_LEAVE)
# What the zip retired (head's message 72): docs/retired/, one level of files of any name, set aside like review/:
# counted, never read, copied or fingerprinted, and none of the seven documents.
RETIRED = 'retired'
DOCUMENTS = 7
MEMBER_LIMIT = 1024 * 1024
TOTAL_LIMIT = 8 * 1024 * 1024
COUNT_LIMIT = 256
ZIP_LIMIT = 16 * 1024 * 1024
HEADER = ("# The model's instructions, as the owner's intake copied them"
          ' (tool/import_instructions.sh).\n')
DRAFT = ('# DRAFT: %s (not approved; the approved filing replaces it).'
         + ' Never edited by hand.\n')
KEYS = ('--zip', '--sha', '--label', '--settings')
# What a zip made by macOS's Finder adds beside the files: skipped by name,
# never read, copied or fingerprinted.
FINDER_FOLDER = '__MACOSX'
FINDER_FILE = '.DS_Store'


def document_name_ok(name):
    # The documents are prose from another team, so their names may hold
    # spaces, dashes and any letters; what must never reach FINGERPRINTS.txt
    # is a control, format or line-separator character, a leading dot or
    # space, or a space before the extension.
    stem = name[:-3]
    return (name.endswith('.md') and stem != '' and stem[0] != '.' and not stem[0].isspace()
            and not stem[-1].isspace()
            and not any(unicodedata.category(c)[0] == 'C' or unicodedata.category(c) in ('Zl', 'Zp')
                        for c in name))


def check_args(digest, label, settings):
    if not HEX.fullmatch(digest):
        raise Refused('bad-hash')
    if (not label or label != label.strip()
            or any(unicodedata.category(c) in ('Cc', 'Zl', 'Zp') for c in label)):
        raise Refused('bad-label')
    if not TABLE_NAME.fullmatch(settings):
        raise Refused('bad-settings-name')
    if settings.casefold() == PLACEHOLDER or settings.casefold() in {n.casefold() for n in OBJECT_TABLES}:
        raise Refused('bad-settings-name')


def read_zip(path, digest):
    if not os.path.isfile(path):
        raise Refused('no-zip')
    if os.path.getsize(path) > ZIP_LIMIT:
        raise Refused('too-large')
    with open(path, 'rb') as f:
        data = f.read()
    if sha256(data) != digest:
        raise Refused('hash-mismatch')
    return data


def entries_of(data):
    # Every member that is not the Finder's, its path checked: nothing
    # that could land outside the folder, and no symbolic link.
    try:
        z = zipfile.ZipFile(io.BytesIO(data))
        infos = z.infolist()
    except (zipfile.BadZipFile, ValueError):
        raise Refused('not-a-zip')
    entries = []
    for info in infos:
        name = info.filename
        if name.startswith('/') or '\\' in name or '\0' in name:
            raise Refused('bad-member-path')
        folder = name.endswith('/')
        parts = name[:-1].split('/') if folder else name.split('/')
        if any(p in ('', '.', '..') for p in parts):
            raise Refused('bad-member-path')
        if parts[0] == FINDER_FOLDER or parts[-1] == FINDER_FILE:
            continue  # what macOS's Finder adds: skipped by name, never read
        if (info.external_attr >> 16) & 0o170000 == 0o120000:
            raise Refused('symlink')
        entries.append((info, parts, folder))
    return z, entries


def retired_member(parts, folder):
    # docs/retired/ itself, or one file directly in it. Anything deeper, or another folder, is not set aside.
    return ((len(parts) == 2 and folder or len(parts) == 3 and not folder)
            and parts[:2] == [TO_RECORD, RETIRED])


def members_of(data):
    # The files of the folders to copy and to record, by folder and base
    # name, and the count of those left out, which are never read. One
    # wrapping folder at most, and each file one level below a folder.
    z, entries = entries_of(data)
    if len(entries) > COUNT_LIMIT:
        raise Refused('too-large')
    firsts = {parts[0] for _, parts, _ in entries}
    wrapped = (len(firsts) == 1 and not firsts & set(SECTIONS)
               and all(len(parts) > 1 or folder for _, parts, folder in entries))
    out = {TO_COPY: {}, TO_RECORD: {}}
    seen = set()
    total = 0
    left_out = 0
    retired = 0
    for info, parts, folder in entries:
        if wrapped:
            parts = parts[1:]
            if not parts:
                continue
        if retired_member(parts, folder):
            if not folder:
                key = (RETIRED, unicodedata.normalize('NFC', parts[2]).casefold())
                if key in seen:
                    raise Refused('duplicate-member')
                seen.add(key)
                retired += 1
            continue
        if (not folder and len(parts) == 1) or len(parts) > 2 or (folder and len(parts) > 1):
            raise Refused('nested')
        if folder:
            continue
        section, base = parts
        if section not in SECTIONS:
            raise Refused('unexpected-member')
        # The Mac's file system ignores case, and a name may be composed
        # or decomposed: names that differ only by those are one file, so
        # they are a duplicate.
        key = (section, unicodedata.normalize('NFC', base).casefold())
        if key in seen:
            raise Refused('duplicate-member')
        seen.add(key)
        if section == TO_LEAVE:
            left_out += 1
            continue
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
        out[section][base] = body
    return out, left_out, retired


def sort_out(members, settings):
    files, documents, table = {}, {}, None
    for base, body in members[TO_COPY].items():
        if base == settings:
            table = body
        elif base in OBJECT_TABLES:
            try:
                parsed = json.loads(body.decode('utf-8'))
            except ValueError:
                raise Refused(OBJECT_TABLES[base])
            if not isinstance(parsed, dict):
                raise Refused(OBJECT_TABLES[base])
            files[base] = body
        elif base.casefold() == PLACEHOLDER:
            raise Refused('unexpected-member')
        elif FILE_NAME.fullmatch(base):
            files[base] = body
        else:
            raise Refused('unexpected-member')
    for base, body in members[TO_RECORD].items():
        if document_name_ok(base):
            documents[base] = body
        else:
            raise Refused('unexpected-member')
    if not files:
        raise Refused('no-instructions')
    if table is None:
        raise Refused('no-settings')
    if len(documents) != DOCUMENTS:
        raise Refused('documents-not-seven')
    files[settings] = table
    return files, documents


def prints_text(label, digest, files, documents):
    lines = [HEADER, DRAFT % label, 'zip %s\n' % digest]
    lines += ['%s  %s\n' % (sha256(files[n]), n) for n in sorted(files)]
    lines += ['document %s  %s\n' % (sha256(documents[n]), n) for n in sorted(documents)]
    return ''.join(lines).encode('utf-8')


def run(path, digest, label, settings):
    check_args(digest, label, settings)
    if git(TOP, 'rev-parse', '--git-dir') is None:
        raise Refused('app-not-a-repository')
    if on_main():
        raise Refused('on-main')
    data = read_zip(path, digest)
    members, left_out, retired = members_of(data)
    files, documents = sort_out(members, settings)
    folder = os.path.join(TOP, INSTRUCTIONS)
    for name in sorted(files):
        write_atomic(INSTRUCTIONS + name, files[name])
    write_atomic(INSTRUCTION_PRINTS, prints_text(label, digest, files, documents))
    keep = set(files) | {os.path.basename(INSTRUCTION_PRINTS)}
    for name in os.listdir(folder):
        full = os.path.join(folder, name)
        if name not in keep and os.path.isfile(full) and not os.path.islink(full):
            os.unlink(full)
    report('instructions: copied %d files, recorded %d documents, skipped %d review files'
           % (len(files), len(documents), left_out))
    if retired:
        report('instructions: set aside %d retired files' % retired)
    return 0


def main(argv):
    if len(argv) != 8 or tuple(argv[0::2]) != KEYS:
        report('instructions: refused usage')
        return 1
    try:
        run(argv[1], argv[3], argv[5], argv[7])
    except Refused as e:
        report('instructions: refused ' + e.code)
        return 1
    report('instructions: review git status, then commit')
    return 0


if __name__ == '__main__':
    try:
        sys.exit(main(sys.argv[1:]))
    except Exception as e:  # never print a message: it could quote a file
        report('instructions: internal error ' + type(e).__name__)
        sys.exit(2)
