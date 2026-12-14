#!/usr/bin/env python3
"""이전 폴더 구조로 저장된 화면을 새 이름 규칙으로 옮긴다 (내용은 바꾸지 않음, git mv)

  이전  screens/[수행RM]/1depth/2depth/index.html · screen.json · src/
  새    screens/[수행RM]/1depth>2depth.html · _meta/1depth>2depth.json · _src/1depth>2depth/

  python3 scripts/migrate_screens.py          # 옮길 목록만 보여줌
  python3 scripts/migrate_screens.py --apply  # git mv 로 옮김
"""
import glob, json, os, subprocess, sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from screens_lib import ROOT, SCREENS, paths, rel  # noqa: E402

apply = '--apply' in sys.argv
olds = [p for p in glob.glob(os.path.join(SCREENS, '**', 'screen.json'), recursive=True)]
if not olds:
    print('옮길 화면이 없습니다 (이미 새 규칙).'); sys.exit(0)


def mv(a, b):
    print(f'  {rel(a)}  →  {rel(b)}')
    if apply:
        os.makedirs(os.path.dirname(b), exist_ok=True)
        subprocess.run(['git', '-C', ROOT, 'mv', a, b], check=True)


for p in sorted(olds):
    d = os.path.dirname(p)
    m = json.load(open(p, encoding='utf-8'))
    html, meta, src = paths(m['name'])
    print(m['name'])
    for a, b in ((os.path.join(d, 'index.html'), html), (p, meta), (os.path.join(d, 'src'), src)):
        if os.path.exists(a):
            if os.path.exists(b):
                sys.exit(f'이미 있습니다: {rel(b)}')
            mv(a, b)
    if apply:
        # 비게 된 이전 폴더 정리 ([수행RM] · [사전RM] 폴더는 남긴다)
        while d != SCREENS and os.path.dirname(d) != SCREENS and os.path.isdir(d) and not os.listdir(d):
            os.rmdir(d); d = os.path.dirname(d)
print('완료' if apply else '\n확인 후 --apply 로 옮기세요.')
