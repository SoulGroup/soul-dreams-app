// Draft 2's known-bad tables, read from the checked copy of the documents'
// tests sections in scripts/draft2/ (head's message 45): a table under a
// "Known-bad" label whose header is `| Check | Known-bad ... |`, one row for
// each output, and the inline form `**Known-bad (X-check).** text`. Each
// output is returned verbatim, by the check it must be caught by. Nothing
// here is a check's tail or its fail marker: those are Interpretation's and
// stay unwritten (R7); this only reads what the documents give.
import { readdirSync, readFileSync } from 'node:fs';

const CHECK = /^([A-Z]-check)\b/;
const INLINE = /^\*\*Known-bad \(([A-Z]-check)\)\.\*\*\s*(.*)$/;
const LABEL = /^\*\*Known-bad\b/;
const HEADER = /^\|\s*Check\s*\|\s*Known-bad\b/i;
const SEPARATOR = /^\|[\s|:-]+\|?$/;

/** The id of the check a table's first cell names (`D-check (close lines)` is `D-check`), or null. */
export function checkOf(cell: string): string | null {
  return CHECK.exec(cell.trim())?.[1] ?? null;
}

function cells(line: string): string[] {
  return line.replace(/^\|/, '').replace(/\|\s*$/, '').split(' | ').map((c) => c.trim());
}

/** The known-bad outputs of [text], by check id, in the order written. */
export function parseKnownBad(text: string): Map<string, string[]> {
  const found = new Map<string, string[]>();
  const add = (id: string, output: string): void => {
    found.set(id, [...(found.get(id) ?? []), output]);
  };
  const lines = text.split('\n');
  const at = (i: number): string => lines[i] ?? '';
  for (let i = 0; i < lines.length; i++) {
    const inline = INLINE.exec(at(i));
    if (inline !== null) {
      const parts = [inline[2] ?? ''];
      while (at(i + 1).trim() !== '') parts.push(at(++i).trim());
      add(inline[1] ?? '', parts.join(' ').trim());
    } else if (LABEL.test(at(i))) {
      // The label's paragraph may run on before its table begins.
      let head = i + 1;
      while (at(head).trim() !== '' && !at(head).startsWith('|')) head++;
      if (!HEADER.test(at(head)) || !SEPARATOR.test(at(head + 1))) continue;
      for (let row = head + 2; at(row).startsWith('|'); row++) {
        const [first, output] = cells(at(row));
        const id = checkOf(first ?? '');
        if (id !== null && output !== undefined && output !== '') add(id, output);
      }
    }
  }
  return found;
}

/** Every known-bad output in the copy's `*.fixtures.md` files in [dir], by check id. */
export function knownBadTables(dir: URL): Map<string, string[]> {
  const all = new Map<string, string[]>();
  for (const name of readdirSync(dir).filter((n) => n.endsWith('.fixtures.md')).sort()) {
    for (const [id, outputs] of parseKnownBad(readFileSync(new URL(name, dir), 'utf8'))) {
      all.set(id, [...(all.get(id) ?? []), ...outputs]);
    }
  }
  return all;
}
