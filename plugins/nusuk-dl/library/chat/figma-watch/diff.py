#!/usr/bin/env python3
"""Figma watch · compare a new fingerprint run with the baseline.

Usage:
  python3 diff.py baseline.json new.json            # prints the change report (Markdown); exit 0 = no change, 1 = changes
  python3 diff.py baseline.json new.json --update   # also writes new.json's files into baseline.json

new.json has the same shape as baseline.json ({"files": {"chat-ui": {...}, "companion": {...}}}), built from the
fingerprint.js returns: for each file, "components" = the 'components' part's items, "frames" = the 'frames' part's items,
"pages" and "log" from either part.
"""
import json, sys

def split(v):
    h, _, name = v.partition(' ')
    return h, name

def diff_map(old, new):
    added = [(k, split(v)[1]) for k, v in new.items() if k not in old]
    removed = [(k, split(v)[1]) for k, v in old.items() if k not in new]
    changed, renamed = [], []
    for k, v in new.items():
        if k in old:
            (oh, on), (nh, nn) = split(old[k]), split(v)
            if on != nn:
                renamed.append((k, on, nn))
            if oh != nh:
                changed.append((k, nn))
    return added, removed, changed, renamed

def main():
    base, new = json.load(open(sys.argv[1])), json.load(open(sys.argv[2]))
    lines, total = [], 0
    for key, nf in new['files'].items():
        of = base['files'].get(key, {'components': {}, 'frames': {}, 'pages': [], 'log': ''})
        lines.append(f"## {nf.get('name', key)} ({nf.get('key', '')})")
        if of.get('pages') != nf.get('pages'):
            total += 1
            lines.append('- Pages or top-level layout changed:')
            lines += [f'  - now: {p}' for p in nf.get('pages', [])]
        for part in ('components', 'frames'):
            a, r, c, rn = diff_map(of.get(part, {}), nf.get(part, {}))
            for label, rows in (('Added', a), ('Removed', r), ('Changed', c)):
                for k, n in rows:
                    total += 1
                    lines.append(f'- {label} {part[:-1]}: {n} ({k}) https://www.figma.com/design/{nf.get("key")}/?node-id={k.replace(":", "-")}')
            for k, o, n in rn:
                total += 1
                lines.append(f'- Renamed {part[:-1]}: {o} → {n} ({k})')
        if (of.get('log') or '') != (nf.get('log') or ''):
            total += 1
            lines.append('- Change Log section text changed (read it in Figma).')
    print(f'# Figma watch: {total} change(s)\n')
    print('\n'.join(lines) if total else 'No changes since the baseline.')
    if '--update' in sys.argv and total:
        base['files'].update(new['files'])
        base['taken'] = new.get('taken', base.get('taken'))
        json.dump(base, open(sys.argv[1], 'w'), ensure_ascii=False, indent=1)
    sys.exit(1 if total else 0)

if __name__ == '__main__':
    main()
