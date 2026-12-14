"""2026-12-11 수정 요청 반영 (2) — 월간보고 모달 블록 높이를 Figma 1981:566436 / 1972:149776 와 같게 (Popup 640 × 989)
Figma 는 테두리를 안쪽에 그리므로 HTML 에서 테두리만큼 안쪽 여백을 뺀다. 모달 안에서만 적용.
- 정보 표 144: 행 36 × 4, 맨 위 선 없음
- 첨부 109: 제목 20 · Notification 29 · FileUpload 52 (항목 36)
- 메일 내용 621: 제목 17(줄높이 130%) · TextField 600
"""
import os
W = os.path.dirname(os.path.abspath(__file__)) + '/'
p = W + 'screen_part.css'
css = open(p, encoding='utf-8').read()
if 'patch_1211b' in css:
    raise SystemExit('already patched')
M = '.Popup--modal-medium'
css += f"""
/* patch_1211b — 월간보고 모달 블록 높이 (Figma 1972:149776 · 합계 989) */
{M} .DataTable--kv tr:first-child > .Table-Cell{{border-top:0}}
{M} .DataTable--kv table{{border-collapse:separate;border-spacing:0}}
{M} .DataTable--kv .Table-Cell{{height:var(--size-36);padding-bottom:calc(var(--spacing-8) - var(--stroke-width))}}
{M} #mdFile{{min-height:var(--size-20)}}
{M} .Notification--info{{padding-top:calc(var(--spacing-4) - var(--stroke-width));padding-bottom:calc(var(--spacing-4) - var(--stroke-width))}}
{M} .FileUpload{{padding:calc(var(--spacing-8) - var(--stroke-width)) calc(var(--spacing-12) - var(--stroke-width))}}
{M} .FileUpload .FileUpload-Item-List{{padding-top:calc(var(--spacing-6) - var(--stroke-width));padding-bottom:calc(var(--spacing-6) - var(--stroke-width))}}
{M} #mdBody{{line-height:1.3}}
"""
open(p, 'w', encoding='utf-8').write(css)
print('patched')
