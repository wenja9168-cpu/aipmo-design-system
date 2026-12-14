"""2026-12-11 사용자 요청 — 월간보고 모달 섹션 순서: 월간보고 항목 > 첨부 파일 > 상세 내용
(Figma 1972:149678 은 상세 내용이 위 — 사용자 지시로 첨부 파일을 위에 둠. 제목 「월간보고 항목」 · 첫 파일 .docx 는 유지)
"""
import os
W = os.path.dirname(os.path.abspath(__file__)) + '/'
p = W + 'screen_part.js'
js = open(p, encoding='utf-8').read()
a = js.index('        <section class="Popup-Section" aria-labelledby="mdBody">')
b = js.index('        <section class="Popup-Section" aria-labelledby="mdFile">')
if b < a:
    raise SystemExit('already patched')
e = js.index('</section>', b) + len('</section>')
body_sec, file_sec = js[a:b], js[b:e]
js = js[:a] + file_sec + '\n' + body_sec.rstrip('\n') + js[e:]
open(p, 'w', encoding='utf-8').write(js)
print('patched')
