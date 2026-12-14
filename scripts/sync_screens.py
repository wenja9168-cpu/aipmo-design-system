#!/usr/bin/env python3
"""screens/[수행RM|사전RM]/_meta/*.json → screens/index.md 목록 갱신 (Figma 네이밍 기준 정렬)

  python3 scripts/sync_screens.py
"""
import os, sys
from urllib.parse import quote

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from screens_lib import SCREENS, all_screens  # noqa: E402

START, END = '<!-- screens-sync:start -->', '<!-- screens-sync:end -->'
items = all_screens()

rows = [START, '| Figma 이름 | 유형 | 상태 | 고정 | Figma | 파일 | 갱신 |', '|---|---|---|---|---|---|---|']
for m in items:
    rel = os.path.relpath(m['_html'], SCREENS)
    link = '/'.join(quote(s) for s in rel.split(os.sep))
    rows.append(f'| `{m["name"]}` | {m.get("type", "")} | {m.get("status", "")} | {"🔒" if m.get("frozen") else ""} | '
                f'[{m["figma"]["node"]}]({m["figma"]["url"]}) | [{rel}]({link}) | {m.get("updated", "")} |')
rows.append(END)
block = '\n'.join(rows)

path = os.path.join(SCREENS, 'index.md')
text = open(path, encoding='utf-8').read() if os.path.exists(path) else '# 저장된 화면 목록\n\n규칙은 [README.md](README.md)를 따릅니다.\n\n' + START + '\n' + END + '\n'
a, b = text.index(START), text.index(END) + len(END)
open(path, 'w', encoding='utf-8').write(text[:a] + block + text[b:])
print('screens', len(items))

missing = [m['_html'] for m in items if not os.path.exists(m['_html'])]
if missing:
    sys.exit('✗ _meta 는 있는데 화면 파일이 없습니다: ' + ', '.join(missing))

# 규칙 4: 모든 화면은 인라인 단일 파일 (외부 참조가 있으면 실패)
from check_inline import main as check_inline  # noqa: E402
sys.exit(check_inline([m['_html'] for m in items]))
