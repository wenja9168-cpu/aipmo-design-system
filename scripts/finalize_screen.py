#!/usr/bin/env python3
"""최종 확정 → 저장 화면: 설계검토 표기를 뺀 디자인 html만 screens/ 에 넣는다 (docs/WORK_RULES.md §1 · §2).

  python3 scripts/finalize_screen.py <작업본 또는 컨펌 html> "<저장 화면 이름 일부>"          # 미리 확인 (쓰지 않음)
  python3 scripts/finalize_screen.py <작업본 또는 컨펌 html> "<저장 화면 이름 일부>" --write  # screens/ 에 저장

빼는 것
- 설계검토 표기 스크립트: [설계 S#] 칩 · [설계와 다름 N] 목록 (`const SPECS` 가 든 <script>)
- 컨펌 파일 간 프로토타입 연결 스크립트 (설정 탭 · 뒤로 → 홈) — 저장 화면에는 넣지 않음
- [디자인 추가 필요 N] 패널 · 점선 표시는 CSS로 숨김 (.Need-Panel · .Need-Design)
그 밖의 디자인 · 동작은 그대로 둔다. 저장 화면을 덮어쓰기 전에 사용자 확인을 받는다 (screens/README.md).
"""
import os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from check_inline import check  # noqa: E402
from screens_lib import all_screens  # noqa: E402

HIDE = '<style>/* 컨펌본: 검토용 표기(디자인 추가 필요 · 프로토타입 이동 패널) 숨김 — 디자인 아님 */.Need-Panel,.Need-Design{display:none!important}</style>'
DROP = ('const SPECS', '컨펌 파일 간 설정 탭 이동', 'aipmoProtoHome', '(aipmoNav)', '(aipmoTitle)')   # aipmoTitle: 낱장 간 헤더 제목 이어 받기(컨펌 연결용)


def clean(s):
    out, i, n = [], 0, 0
    for m in re.finditer(r'<script\b[^>]*>(.*?)</script>', s, flags=re.S):
        if any(k in m.group(1) for k in DROP) and 'window.__HOME_TPL' not in m.group(1):
            out.append(s[i:m.start()]); i = m.end(); n += 1
    out.append(s[i:]); s = ''.join(out)
    s = re.sub(r'\n{3,}(</body>)', r'\n\n\1', s)   # 뺀 스크립트 자리의 빈 줄 정리
    if ('Need-Panel' in s or 'Need-Design' in s) and '.Need-Panel,.Need-Design{display:none!important}' not in s:
        s = s.replace('</head>', HIDE + '\n</head>', 1)
    return s, n


def same(a, b):
    """빈 줄만 다르면 같은 디자인으로 본다."""
    norm = lambda x: [l for l in x.splitlines() if l.strip()]
    return norm(a) == norm(b)


def main():
    args = [a for a in sys.argv[1:] if a != '--write']
    if len(args) != 2:
        sys.exit(__doc__)
    src, key = os.path.expanduser(args[0]), args[1]
    metas = [m for m in all_screens() if key in m['name'] or key in m['_html']]
    if len(metas) != 1:
        sys.exit(f'저장 화면을 하나로 정하지 못했어요 ({len(metas)}개): {[m["name"] for m in metas]}')
    dst = metas[0]['_html']
    s, n = clean(open(src, encoding='utf-8').read())
    left = [k for k in ('const SPECS', 'Spec-Panel__btn', '컨펌 파일 간 설정 탭 이동') if k in s]
    if left:
        sys.exit(f'표기가 남았어요: {left}')
    tmp = os.path.join(ROOT, 'site', '.finalize_tmp.html')
    open(tmp, 'w', encoding='utf-8').write(s)
    bad = check(tmp); os.remove(tmp)
    if bad:
        sys.exit(f'외부 참조 {len(bad)}건: {bad[:3]}')
    old = open(dst, encoding='utf-8').read() if os.path.exists(dst) else ''
    t = re.search(r'<title>.*?</title>', old)
    if t:   # 저장 화면의 <title>은 유지
        s = re.sub(r'<title>.*?</title>', lambda m: t.group(0), s, count=1)
    print(f'표기 스크립트 {n}개 제거 · {len(s)//1024:,} KB · 저장 화면과 {"같음" if s == old else ("같음 (빈 줄만 다름)" if same(s, old) else "다름")} → {os.path.relpath(dst, ROOT)}')
    if '--write' in sys.argv:
        open(dst, 'w', encoding='utf-8').write(s)
        print('✓ 저장했어요. 다음을 이어서 하세요 (docs/WORK_RULES.md §7 · 자동):')
        print('  1. _meta history · 갱신일')
        print('  2. 이번 작업에서 정한 · 바뀐 규칙을 가이드에 반영 — 컴포넌트 계약(design-system/components) 「확정 화면 기준 사용 규칙」, 절대 규칙은 README · DESIGN.md · WORK_RULES §5, DESIGN_LIBRARY 해당 절 + §6 변경 이력, confirm/<날짜>/_컨펌목록.md')
        print('  3. sync_screens.py · build_site.py (오프라인 문서 ~/Downloads + 저장소 사본 갱신) → 커밋 · push')
    else:
        print('미리 확인만 했어요. 저장하려면 --write (사용자 확인 후).')


if __name__ == '__main__':
    main()
