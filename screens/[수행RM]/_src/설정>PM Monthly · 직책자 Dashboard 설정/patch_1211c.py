"""2026-12-11 수정 요청 반영 (3) — 월간보고 현황 Filter padding (Figma 1975:174365 · 전체 700)
Figma 는 테두리를 안쪽에 그린다 → HTML 은 테두리만큼 padding 을 뺀다.
- 월 탭 Tab/Item/Square: padding 4/10 (테두리 포함) → 전체 41 · 1월 36 · 3월 38 …
- 연도 글자 폭 60 → 연도 영역 128 (버튼 28 · 6 · 60 · 6 · 28)
"""
import os
W = os.path.dirname(os.path.abspath(__file__)) + '/'
p = W + 'screen_part.css'
css = open(p, encoding='utf-8').read()
if 'patch_1211c' in css:
    raise SystemExit('already patched')
css += """
/* patch_1211c — 월간보고 현황 Filter padding (Figma 1975:174365) */
#mrMonths .Tab-Item-Square{padding:calc(var(--spacing-4) - var(--stroke-width)) calc(var(--spacing-10) - var(--stroke-width))}
.Filter .Year b{min-width:calc(var(--size-48) + var(--size-12))}
"""
open(p, 'w', encoding='utf-8').write(css)
print('patched')
