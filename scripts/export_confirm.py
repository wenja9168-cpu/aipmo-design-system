#!/usr/bin/env python3
"""고객 컨펌용 내보내기 — 저장 화면(screens/[수행RM|사전RM]/*.html)을 인라인 단일 파일로 내보낸다 (screens/README.md 규칙 5)

  python3 scripts/export_confirm.py                      # 모든 저장 화면
  python3 scripts/export_confirm.py "<화면 파일 또는 Figma 이름 일부>" [...]
  python3 scripts/export_confirm.py "<화면 이름 일부>" --from <작업본.html>   # 설계검토 표기가 있는 작업본으로 내보내기 (2026-12-18~ 기본)
  옵션: --out <폴더>  (기본 ~/Downloads/AiPMO_컨펌_YYMMDD) · --no-repo (저장소에 넣지 않음) · --no-open (Finder 창 안 띄움)

- 저장소: confirm/YYMMDD/[수행RM|사전RM]/<파일> + confirm/YYMMDD/_컨펌목록.md → 커밋 · 푸시해 공유 (폴더는 [수행RM] · [사전RM]까지만)

- 파일 이름: [수행RM]설정_{화면명}_confirm_YYMMDD.html (Figma 이름 기준, 파일에 못 쓰는 문자는 ' · ')
- 내보내기 전에 check_inline 으로 외부 참조 0건을 확인한다. 실패하면 내보내지 않는다.
- 컨펌 파일에는 설계검토 표기([디자인 추가 필요] · [설계 S#] · [설계와 다름])를 붙인다 → --from 으로 작업본을 준다.
  --from 이 없으면 저장된 화면 파일(표기 없음)을 그대로 복사한다. 목록은 같은 폴더의 _컨펌목록.md
- 최종 확정 후 screens/ 저장은 scripts/finalize_screen.py (표기 제거) — docs/WORK_RULES.md §1
"""
import datetime, os, re, shutil, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from check_inline import check  # noqa: E402
from screens_lib import all_screens, split_name  # noqa: E402

args = sys.argv[1:]
out = None
src_from = None
if '--from' in args:
    i = args.index('--from'); src_from = os.path.expanduser(args[i + 1]); del args[i:i + 2]
if '--out' in args:
    i = args.index('--out'); out = os.path.expanduser(args[i + 1]); del args[i:i + 2]
today = datetime.date.today().strftime('%y%m%d')
out = out or os.path.expanduser(f'~/Downloads/AiPMO_컨펌_{today}')
to_repo = '--no-repo' not in args
args = [a for a in args if a not in ('--no-repo', '--no-open')]
repo_out = os.path.join(ROOT, 'confirm', today)

metas = all_screens()
if args:
    metas = [m for m in metas if any(a in m['name'] or a in m['_html'] for a in args)]
if not metas:
    sys.exit('내보낼 화면이 없습니다.')
if src_from and len(metas) != 1:
    sys.exit(f'--from 은 화면 하나에만 쓸 수 있어요 ({len(metas)}개 선택됨)')

safe = lambda s: re.sub(r'\s*[/\\:*?"<>|]\s*', ' · ', s).strip()
os.makedirs(out, exist_ok=True)
rows, fail = [], 0
for m in metas:
    src = src_from or m['_html']
    bad = check(src)
    if bad:
        fail += 1; print(f'✗ {m["name"]} — 외부 참조 {len(bad)}건, 내보내지 않음: {bad[:3]}'); continue
    prod, rest = m['name'].split(']', 1)
    name = f'{prod}]' + '_'.join(safe(x) for x in rest.split('>')) + f'_confirm_{today}.html'
    dst = os.path.join(out, name)
    shutil.copyfile(src, dst)
    if to_repo:
        rdir = os.path.join(repo_out, split_name(m['name'])[0])
        os.makedirs(rdir, exist_ok=True); shutil.copyfile(src, os.path.join(rdir, name))
    kb = os.path.getsize(dst) // 1024
    rows.append(f'| {m["name"]} | {name} | {kb:,} KB | {m.get("updated", "")} | {", ".join(m.get("test_params", [])) or "-"} | [{m["figma"]["node"]}]({m["figma"]["url"]}) |')
    print(f'✓ {name} ({kb:,} KB · 인라인 단일 파일)')
# 일부 화면만 내보낸 경우: 같은 날 목록에 있던 다른 화면 행은 유지 (파일 이름 열 기준으로 교체)
prev = os.path.join(repo_out if to_repo else out, '_컨펌목록.md')
notes = ''   # 표 아래 안내 문구(- …)는 다시 내보내도 유지
if os.path.exists(prev):
    body = open(prev, encoding='utf-8').read()
    tail = body.split('\n')
    k = max((i for i, l in enumerate(tail) if l.startswith('|')), default=-1)
    notes = '\n'.join(tail[k + 1:]).strip('\n')
if args and os.path.exists(prev):
    new_files = {r.split(' | ')[1] for r in rows}
    old = [l for l in open(prev, encoding='utf-8').read().splitlines() if l.startswith('| [') and l.split(' | ')[1] not in new_files]
    rows = sorted(old + rows, key=lambda r: r.split(' | ')[1])
LIST = (
    f'# AiPMO 고객 컨펌 화면 ({today})\n\n모든 파일은 인라인 단일 파일입니다 (폰트 · 아이콘 · 이미지 · CSS · JS 포함, 인터넷 없이 브라우저로 바로 열림).\n\n'
    '| Figma 이름 | 파일 | 크기 | 갱신 | 상태 확인 (주소 뒤에 붙이기) | Figma |\n|---|---|---|---|---|---|\n' + '\n'.join(rows) + '\n'
    + (f'\n{notes}\n' if notes else ''))
open(os.path.join(out, '_컨펌목록.md'), 'w', encoding='utf-8').write(LIST)
print('→', out)
if to_repo:
    os.makedirs(repo_out, exist_ok=True)
    open(os.path.join(repo_out, '_컨펌목록.md'), 'w', encoding='utf-8').write(LIST)
    print('→', os.path.relpath(repo_out, ROOT), '(저장소 · 커밋 후 푸시)')
# Finder 로 결과 폴더 열기 (--no-open 으로 끔)
if '--no-open' not in sys.argv and sys.platform == 'darwin':
    import subprocess
    for d in ([repo_out] if to_repo else []) + [out]:
        subprocess.run(['open', d])
sys.exit(1 if fail else 0)
