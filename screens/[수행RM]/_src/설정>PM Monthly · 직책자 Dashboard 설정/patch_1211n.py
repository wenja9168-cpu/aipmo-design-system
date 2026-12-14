"""2026-12-11 수정 요청 반영 (13) — 제출 목록 표 짝수 행 배경 Neutral/5 (Figma 1975:174384 · 2번째 행부터 한 줄씩)
"""
import os
W = os.path.dirname(os.path.abspath(__file__)) + '/'
p = W + 'screen_part.css'
css = open(p, encoding='utf-8').read()
if 'patch_1211n' in css:
    raise SystemExit('already patched')
css += """
/* patch_1211n — 제출 목록 짝수 행 배경 Neutral/5 (Figma Table/Cell fill · 2번째 행부터) */
#mrBody tbody tr:nth-child(even) > .Table-Cell{background:var(--neutral-5)}
"""
open(p, 'w', encoding='utf-8').write(css)
print('patched')
