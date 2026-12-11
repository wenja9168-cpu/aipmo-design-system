#!/usr/bin/env python3
"""고객 컨펌용 내보내기 — 저장 화면(screens/**/index.html)을 인라인 단일 파일로 내보낸다 (screens/README.md 규칙 5)

  python3 scripts/export_confirm.py                      # 모든 저장 화면
  python3 scripts/export_confirm.py "<화면 폴더 또는 Figma 이름 일부>" [...]
  옵션: --out <폴더>  (기본 ~/Downloads/AiPMO_컨펌_YYMMDD) · --no-repo (저장소에 넣지 않음) · --no-open (Finder 창 안 띄움)

- 저장소: confirm/YYMMDD/{screens 와 같은 폴더 구조}/<파일> + confirm/YYMMDD/_컨펌목록.md → 커밋 · 푸시해 공유

- 파일 이름: [수행RM]설정_{화면명}_confirm_YYMMDD.html (Figma 이름 기준, 파일에 못 쓰는 문자는 ' · ')
- 내보내기 전에 check_inline 으로 외부 참조 0건을 확인한다. 실패하면 내보내지 않는다.
- index.html 을 그대로 복사한다 (따로 만들지 않음). 목록은 같은 폴더의 _컨펌목록.md
"""
import datetime, glob, json, os, re, shutil, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from check_inline import check  # noqa: E402

args = sys.argv[1:]
out = None
if '--out' in args:
    i = args.index('--out'); out = os.path.expanduser(args[i + 1]); del args[i:i + 2]
today = datetime.date.today().strftime('%y%m%d')
out = out or os.path.expanduser(f'~/Downloads/AiPMO_컨펌_{today}')
to_repo = '--no-repo' not in args
args = [a for a in args if a not in ('--no-repo', '--no-open')]
repo_out = os.path.join(ROOT, 'confirm', today)

metas = []
for p in sorted(glob.glob(os.path.join(ROOT, 'screens', '**', 'screen.json'), recursive=True)):
    m = json.load(open(p, encoding='utf-8')); m['_dir'] = os.path.dirname(p); metas.append(m)
if args:
    metas = [m for m in metas if any(a in m['name'] or a in m['_dir'] for a in args)]
if not metas:
    sys.exit('내보낼 화면이 없습니다.')

safe = lambda s: re.sub(r'\s*[/\\:*?"<>|]\s*', ' · ', s).strip()
os.makedirs(out, exist_ok=True)
rows, fail = [], 0
for m in metas:
    src = os.path.join(m['_dir'], 'index.html')
    bad = check(src)
    if bad:
        fail += 1; print(f'✗ {m["name"]} — 외부 참조 {len(bad)}건, 내보내지 않음: {bad[:3]}'); continue
    prod, rest = m['name'].split(']', 1)
    name = f'{prod}]' + '_'.join(safe(x) for x in rest.split('>')) + f'_confirm_{today}.html'
    dst = os.path.join(out, name)
    shutil.copyfile(src, dst)
    if to_repo:
        rdir = os.path.join(repo_out, os.path.relpath(m['_dir'], os.path.join(ROOT, 'screens')))
        os.makedirs(rdir, exist_ok=True); shutil.copyfile(src, os.path.join(rdir, name))
    kb = os.path.getsize(dst) // 1024
    rows.append(f'| {m["name"]} | {name} | {kb:,} KB | {m.get("updated", "")} | {", ".join(m.get("test_params", [])) or "-"} | [{m["figma"]["node"]}]({m["figma"]["url"]}) |')
    print(f'✓ {name} ({kb:,} KB · 인라인 단일 파일)')
# 일부 화면만 내보낸 경우: 같은 날 목록에 있던 다른 화면 행은 유지 (파일 이름 열 기준으로 교체)
prev = os.path.join(repo_out if to_repo else out, '_컨펌목록.md')
if args and os.path.exists(prev):
    new_files = {r.split(' | ')[1] for r in rows}
    old = [l for l in open(prev, encoding='utf-8').read().splitlines() if l.startswith('| [') and l.split(' | ')[1] not in new_files]
    rows = sorted(old + rows, key=lambda r: r.split(' | ')[1])
LIST = (
    f'# AiPMO 고객 컨펌 화면 ({today})\n\n모든 파일은 인라인 단일 파일입니다 (폰트 · 아이콘 · 이미지 · CSS · JS 포함, 인터넷 없이 브라우저로 바로 열림).\n\n'
    '| Figma 이름 | 파일 | 크기 | 갱신 | 상태 확인 (주소 뒤에 붙이기) | Figma |\n|---|---|---|---|---|---|\n' + '\n'.join(rows) + '\n')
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
