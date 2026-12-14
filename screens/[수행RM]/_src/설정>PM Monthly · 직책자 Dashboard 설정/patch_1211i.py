"""2026-12-11 수정 요청 반영 (9) — 월간보고 모달 Figma 1972:149678 변경분 (Popup 640 × 947)
- 섹션 제목: Bullet 없음 · 14 SemiBold(Title/T4) · Neutral/800, 제목 ↔ 내용 6, 섹션 사이 16
- 「보고 내용」 제목 추가 (정보 표 위)
- 「첨부파일 (3건)」 → 「첨부 파일 (3개)」 · 개수 13 Medium, 안내 Notification 삭제
- 「메일 내용」 → 「상세 내용」, TextField 높이 500
"""
import os
W = os.path.dirname(os.path.abspath(__file__)) + '/'
rd = lambda n: open(W + n, encoding='utf-8').read()
css, js = rd('screen_part.css'), rd('screen_part.js')
if 'patch_1211i' in css:
    raise SystemExit('already patched')


def sub(s, a, b):
    assert s.count(a) == 1, (a[:80], s.count(a))
    return s.replace(a, b)


js = sub(js, '''        <div class="DataTable DataTable--normal DataTable--kv"><table>''',
         '''        <section class="Popup-Section" aria-labelledby="mdInfo"><h3 class="Popup-Section__tit" id="mdInfo">보고 내용</h3>
        <div class="DataTable DataTable--normal DataTable--kv"><table>''')
js = sub(js, '''        </table></div>
        <section class="Popup-Section" aria-labelledby="mdFile">''', '''        </table></div></section>
        <section class="Popup-Section" aria-labelledby="mdFile">''')
js = sub(js, 'id="mdFile">첨부파일<span class="Popup-Section__cnt">(<b>${files.length}</b>건)</span></h3>',
         'id="mdFile">첨부 파일<span class="Popup-Section__cnt">(<b>${files.length}</b>개)</span></h3>')
js = sub(js, '''          <div class="Notification Notification--info" role="note"><span class="Notification__icon" aria-hidden="true">${ICON.info}</span><p>현장 분석 파일중 음성 파일은 분석 후 보안규정에 따라 서버에 저장되지 않습니다.</p></div>
''', '')
js = sub(js, 'id="mdBody">메일 내용</h3>', 'id="mdBody">상세 내용</h3>')
css = sub(css, '.Mail-Body{white-space:pre-wrap;height:calc(var(--size-80) * 7);', '.Mail-Body{white-space:pre-wrap;height:calc(var(--size-80) * 6 + var(--size-20));')
M = '.Popup--modal-medium'
css += f"""
/* patch_1211i — 월간보고 모달 섹션 (Figma 1972:149678 · Content g16 · 섹션 g6 · 제목 T4 SemiBold · Bullet 없음) */
{M} .Popup__content{{gap:var(--spacing-16)}}
{M} .Popup-Section{{gap:var(--spacing-6)}}
{M} .Popup-Section__tit{{font-size:var(--font-size-t4);line-height:var(--line-height-t4)}}
{M} .Popup-Section__tit::before{{content:none}}
{M} .Popup-Section__cnt{{font-size:var(--font-size-b4);line-height:var(--line-height-b4)}}
"""
for n, v in (('screen_part.css', css), ('screen_part.js', js)):
    open(W + n, 'w', encoding='utf-8').write(v)
print('patched')
