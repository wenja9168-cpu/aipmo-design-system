#!/usr/bin/env python3
"""screens/**/screen.json → screens/index.md 목록 갱신 (Figma 네이밍 기준 정렬)

  python3 scripts/sync_screens.py
"""
import json, os, glob, sys
from urllib.parse import quote

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SCREENS = os.path.join(ROOT, 'screens')
START, END = '<!-- screens-sync:start -->', '<!-- screens-sync:end -->'

items = []
for p in glob.glob(os.path.join(SCREENS, '**', 'screen.json'), recursive=True):
    m = json.load(open(p, encoding='utf-8'))
    rel = os.path.relpath(os.path.dirname(p), SCREENS)
    items.append((m['product'], m['name'], rel, m))
items.sort(key=lambda x: (0 if x[0] == '사전RM' else 1, x[1]))

rows = [START, f'| Figma 이름 | 유형 | 상태 | 고정 | Figma | 폴더 | 갱신 |', '|---|---|---|---|---|---|---|']
for prod, name, rel, m in items:
    link = '/'.join(quote(s) for s in rel.split(os.sep))
    rows.append(f'| `{name}` | {m.get("type", "")} | {m.get("status", "")} | {"🔒" if m.get("frozen") else ""} | '
                f'[{m["figma"]["node"]}]({m["figma"]["url"]}) | [{rel}]({link}/) | {m.get("updated", "")} |')
rows.append(END)
block = '\n'.join(rows)

path = os.path.join(SCREENS, 'index.md')
text = open(path, encoding='utf-8').read() if os.path.exists(path) else '# 저장된 화면 목록\n\n규칙은 [README.md](README.md)를 따릅니다.\n\n' + START + '\n' + END + '\n'
a, b = text.index(START), text.index(END) + len(END)
open(path, 'w', encoding='utf-8').write(text[:a] + block + text[b:])
print('screens', len(items))

# 규칙 4: 모든 화면은 인라인 단일 파일 (외부 참조가 있으면 실패)
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from check_inline import main as check_inline  # noqa: E402
sys.exit(check_inline([os.path.join(SCREENS, it[2], 'index.html') for it in items]))
