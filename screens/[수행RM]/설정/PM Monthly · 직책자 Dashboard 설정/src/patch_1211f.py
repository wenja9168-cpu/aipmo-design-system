"""2026-12-11 수정 요청 반영 (6) — 연도 글자(2026년) 세로 가운데 (높이 28 기준)
Pretendard 글자가 줄 상자 안에서 0.3~0.5px 위로 그려져 버튼 아이콘보다 살짝 높아 보임 →
글자 위에 1px 여백을 둬 (가운데 정렬이라 실제 0.5px 내려감) 글자 중심을 28 높이 중앙(아이콘과 같은 높이)에 맞춘다.
"""
import os
W = os.path.dirname(os.path.abspath(__file__)) + '/'
p = W + 'screen_part.css'
css = open(p, encoding='utf-8').read()
if 'patch_1211f' in css:
    raise SystemExit('already patched')
css += """
/* patch_1211f — 연도 글자 28 높이 기준 세로 가운데 (글자 중심 = 아이콘 중심) */
.Filter .Year b{padding-top:var(--stroke-width)}
"""
open(p, 'w', encoding='utf-8').write(css)
print('patched')
