# G10 the lens guard (head's messages 33 and 35; C155-I item 8): the model
# is given sections 3, 4, 5, 6 and 11 of each lens file and never section
# 7, so a file under server/instructions/lenses/ may hold no other `## `
# heading. A file that is not UTF-8 text is refused (fail closed). It
# reports paths and line numbers only, never a line.
import re

from guardlib import LENSES, Finding

CODE = 'G10'
NAME = 'lens sections'
ALLOWED = re.compile(r'^## (3|4|5|6|11)[.\s]')


def check(src):
    findings = []
    for path in src.paths:
        if not path.startswith(LENSES):
            continue
        text = src.text(path)
        if text is None:
            findings.append(Finding(path, 0, 'lens-not-text'))
            continue
        for n, line in enumerate(text.split('\n'), 1):
            if line.startswith('## ') and not ALLOWED.match(line):
                findings.append(Finding(path, n, 'lens-section'))
    return findings, []
