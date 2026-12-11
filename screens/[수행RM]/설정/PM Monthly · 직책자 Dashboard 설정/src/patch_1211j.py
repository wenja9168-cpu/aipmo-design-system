"""2026-12-11 수정 요청 반영 (10) — 월간보고 현황 제목 줄 안내 문장 (Figma 1981:563293 · 1981:563145)
- 제목 줄 세로 정렬: 위(Figma cA MIN)
- 안내 문장(1차 보고월 말일 D-7 ~) 영역 아래 여백 1 → 높이 21 (제목과 같음)
"""
import os
W = os.path.dirname(os.path.abspath(__file__)) + '/'
p = W + 'screen_part.css'
css = open(p, encoding='utf-8').read()
if 'patch_1211j' in css:
    raise SystemExit('already patched')
css += """
/* patch_1211j — 월간보고 현황 제목 줄: 위 정렬 · 안내 문장 아래 여백 1 (Figma 1981:563293) */
#mrBox .Container__titrow{align-items:flex-start}
#mrBox .Container__titrow > .List{margin:0;padding-bottom:var(--stroke-width)}
"""
open(p, 'w', encoding='utf-8').write(css)
print('patched')
