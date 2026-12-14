"""2026-12-11 수정 요청 반영 (12) — 월간보고 모달 Figma 1972:149678 변경분
- 「보고 내용」 → 「월간보고 항목」
- 섹션 순서: 월간보고 항목 → 상세 내용 → 첨부 파일
- 첫 번째 첨부 파일 확장자 .ppt → .docx
"""
import os, re
W = os.path.dirname(os.path.abspath(__file__)) + '/'
p = W + 'screen_part.js'
js = open(p, encoding='utf-8').read()
if '월간보고 항목' in js:
    raise SystemExit('already patched')


def sub(s, a, b):
    assert s.count(a) == 1, (a[:80], s.count(a))
    return s.replace(a, b)


js = sub(js, 'id="mdInfo">보고 내용</h3>', 'id="mdInfo">월간보고 항목</h3>')
js = sub(js, "구축_월간보고서.ppt'", "구축_월간보고서.docx'")
# 첨부 파일 섹션을 상세 내용 섹션 뒤로
a = js.index('        <section class="Popup-Section" aria-labelledby="mdFile">')
b = js.index('        <section class="Popup-Section" aria-labelledby="mdBody">')
e = js.index('</div></section>', b) + len('</div></section>')
file_sec, body_sec = js[a:b], js[b:e]
assert file_sec.rstrip().endswith('</section>'), file_sec[-60:]
js = js[:a] + body_sec + '\n' + file_sec.rstrip('\n') + js[e:]
open(p, 'w', encoding='utf-8').write(js)
print('patched')
