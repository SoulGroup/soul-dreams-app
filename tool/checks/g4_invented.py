# G4 invented only: no string literal of twelve words or more outside
# fixtures/invented-nights.json, app/lib/words/ and the generated words,
# which G1 proves are the generator's output (D32 Q18), and the model's
# instructions, which G2 proves are the owner's intake (head's message 35),
# and the Draft 2 fixtures and known-bad tables, which G2 proves the same
# way (head's message 43, item 60).
from guardlib import DRAFT2, GENERATED, INSTRUCTIONS, Finding, config_strings, words

CODE = 'G4'
NAME = 'invented only'
LIMIT = 12


def exempt(path):
    return (path == 'fixtures/invented-nights.json' or path.startswith('app/lib/words/')
            or path in GENERATED or path.startswith(DRAFT2) or path.startswith(INSTRUCTIONS))


def check(src):
    findings = []
    for path in src.paths:
        kind = src.kind(path)
        if kind is None or exempt(path):
            continue
        if kind == 'config':
            pairs = config_strings(path, src.text(path) or '')
        else:
            lx = src.lexed(path)
            if lx is None:
                findings.append(Finding(path, 0, 'unlexable'))
                continue
            pairs = [(lit.line, lit.text) for lit in lx.lits]
        for line, text in pairs:
            if words(text) >= LIMIT:
                findings.append(Finding(path, line, 'long-literal'))
    return findings, []
