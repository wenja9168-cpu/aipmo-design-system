"""2026-12-11 수정 요청 반영 (8) — 월간보고 모달 Figma 1972:149678 (Popup 640 × 1003)
- 첨부파일 FileUpload: Direction=vertical — 항목 세로 나열(576 × 36 · 간격 4), 목록 높이 90 고정 · 넘치면 스크롤 (FileUpload 106)
- 메일 내용 TextField 높이 560 (기존 600) · 텍스트 폭 572 유지
- Scroll: 막대 4 · Neutral/250 · 완전 둥글게 · 트랙 없음 · 바깥 테두리에서 4 안쪽 (FileUpload · TextField)
- 모달 높이 제한 100vh - 64 (1080 화면에서 1003 이 스크롤 없이 표시)
- 파일명 · 메일 본문(데이터)은 그대로 — Figma 는 스크롤 표현용 긴 예시 문구
"""
import os
W = os.path.dirname(os.path.abspath(__file__)) + '/'
p = W + 'screen_part.css'
css = open(p, encoding='utf-8').read()
if 'patch_1211h' in css:
    raise SystemExit('already patched')
css = css.replace('.Mail-Body{white-space:pre-wrap;height:calc(var(--size-80) * 7 + var(--size-40));',
                  '.Mail-Body{white-space:pre-wrap;height:calc(var(--size-80) * 7);', 1) if css.count('.Mail-Body{white-space:pre-wrap;height:calc(var(--size-80) * 7 + var(--size-40));') == 1 else exit('Mail-Body rule not found')
M = '.Popup--modal-medium'
css += f"""
/* patch_1211h — 월간보고 모달 (Figma 1972:149678) */
/* FileUpload vertical: 목록 90 + 위아래 4(스크롤 막대 자리) · 오른쪽 여백 안에 스크롤 막대 */
{M} .FileUpload{{padding:calc(var(--spacing-8) - var(--stroke-width) - var(--spacing-4)) calc(var(--spacing-12) - var(--stroke-width))}}
{M} .FileUpload-Group{{flex-direction:column;gap:var(--spacing-4);height:calc(var(--size-80) + var(--size-10) + var(--size-8));padding:var(--spacing-4) 0;
  margin-right:calc((var(--spacing-12) - var(--stroke-width)) * -1);overflow-y:auto;scrollbar-gutter:stable}}
{M} .FileUpload .FileUpload-Item-List{{flex:none;width:100%;height:var(--size-36)}}
{M} .FileUpload-Group::-webkit-scrollbar{{width:calc(var(--spacing-12) - var(--stroke-width))}}
{M} .FileUpload-Group::-webkit-scrollbar-thumb{{background:var(--neutral-250);background-clip:padding-box;border:0 solid transparent;border-left-width:var(--size-4);border-right-width:calc(var(--size-4) - var(--stroke-width));border-radius:var(--radius-full)}}
/* 메일 내용 TextField: Figma 테두리 안쪽 → 여백에서 테두리 1을 빼고, 스크롤 막대 자리(7)만큼 오른쪽 여백을 줄여 텍스트 x14 · 폭 572 */
{M} .Mail-Body{{padding:calc(var(--spacing-8) - var(--stroke-width)) calc(var(--spacing-14) - var(--stroke-width) - var(--size-8) + var(--stroke-width)) calc(var(--spacing-8) - var(--stroke-width)) calc(var(--spacing-14) - var(--stroke-width));scrollbar-gutter:stable}}
{M} .Mail-Body::-webkit-scrollbar{{width:calc(var(--size-8) - var(--stroke-width))}}
{M} .Mail-Body::-webkit-scrollbar-track{{margin:calc(var(--size-4) - var(--stroke-width)) 0}}
{M} .Mail-Body::-webkit-scrollbar-thumb{{background:var(--neutral-250);background-clip:padding-box;border:0 solid transparent;border-right-width:calc(var(--size-4) - var(--stroke-width));border-radius:var(--radius-full)}}
{M} .FileUpload-Group::-webkit-scrollbar-track,{M} .Mail-Body::-webkit-scrollbar-track{{background:transparent}}
/* 모달 1003 이 1080 화면에 다 들어가도록 위아래 여백 32 (높이 제한 100vh - 64) */
.Popup{{max-height:calc(100vh - var(--size-64))}}
{M} .FileUpload-Group::-webkit-scrollbar-button,{M} .Mail-Body::-webkit-scrollbar-button{{display:none}}
"""
open(p, 'w', encoding='utf-8').write(css)
print('patched')
