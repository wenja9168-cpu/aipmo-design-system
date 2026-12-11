"""2026-12-11 수정 요청 반영 (5) — 월간보고 현황 Filter 간격 Figma 1975:174365 최신값
- 연도 ↔ 월 탭 14 (기존 12), 연도 버튼 ↔ 연도 글자 8 (기존 6)
- 연도 글자 폭은 글자대로 (Figma Hug · 2026년 55) — patch_1211c 의 최소 폭 60 해제
"""
import os
W = os.path.dirname(os.path.abspath(__file__)) + '/'
p = W + 'screen_part.css'
css = open(p, encoding='utf-8').read()
if 'patch_1211e' in css:
    raise SystemExit('already patched')
css += """
/* patch_1211e — Filter 간격 (Figma 1975:174365 · Filter g14 · Year g8 · 연도 글자 Hug) */
.Filter{gap:var(--spacing-14)}
.Filter .Year{gap:var(--spacing-8)}
.Filter .Year b{min-width:0}
"""
open(p, 'w', encoding='utf-8').write(css)
print('patched')
