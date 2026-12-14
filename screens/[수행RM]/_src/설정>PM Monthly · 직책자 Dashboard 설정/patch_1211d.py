"""2026-12-11 수정 요청 반영 (4)
1. 제출 목록 표 너비를 Figma(18:491015)와 같게 — 보고월·수신여부·수신일시 160 · 메일 제목 1025 · 리마인드 230 (표 1735)
   Figma 이 화면의 Result Container 는 stroke(2.5)를 레이아웃에 포함 → 안쪽 여백이 패딩 16/24/24 + stroke.
   레이아웃 템플릿은 stroke 를 패딩 안으로 넣으므로(16/24/24 - 2.5) 이 화면만 패딩을 16/24/24 로 둔다.
   행 높이 36 (divider 포함) — border-collapse 로 1px 커지던 것 수정
2. 월간보고 모달 상단 표 첫 행 top-divider (Figma 1972:149776 divider-top) — 셀 높이 36 유지
"""
import os
W = os.path.dirname(os.path.abspath(__file__)) + '/'
p = W + 'screen_part.css'
css = open(p, encoding='utf-8').read()
if 'patch_1211d' in css:
    raise SystemExit('already patched')
css += """
/* patch_1211d — Result Container 안쪽 여백 Figma 18:491015 (stroke 포함 레이아웃) */
#resultContainer.ResultContainer{padding:var(--spacing-16) var(--spacing-24) var(--spacing-24)}
/* patch_1211d — 제출 목록 행 높이 36 (Figma: divider 포함) */
#mrBody table{border-collapse:separate;border-spacing:0}
#mrBody tbody .Table-Cell{height:var(--size-36);padding-bottom:calc(var(--spacing-8) - var(--stroke-width))}
/* patch_1211d — 월간보고 모달 상단 표 첫 행 top-divider (Figma 1972:149776) */
.Popup--modal-medium .DataTable--kv tr:first-child > .Table-Cell{border-top:var(--stroke-width) solid var(--neutral-100);padding-top:calc(var(--spacing-8) - var(--stroke-width))}
"""
open(p, 'w', encoding='utf-8').write(css)
print('patched')
