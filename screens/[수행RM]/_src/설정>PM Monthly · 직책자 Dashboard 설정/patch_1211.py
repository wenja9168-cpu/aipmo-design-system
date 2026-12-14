"""2026-12-11 수정 요청 반영 — PM Monthly / 직책자 Dashboard 설정 (src/screen_part.* 를 고친다 · 한 번만 실행)

1. 월간보고 현황 Filter — Figma 1975:174365
   - 연도 이전/다음: Button icon · small · assistive (28 · Radius/6R · 아이콘 12)  (기존 xsmall 24 · 4R · 아이콘 10)
   - 연도 ↔ 월 탭 간격 12 (기존 8)
2. 제출 목록 보고월 · 수신여부 · 수신일시 열 너비 각 160
3. 월간보고 모달 상단 표 우측 바디 셀 배경 Common/100(#ffffff)
4. 월간보고 모달 — Figma 1981:566436 (Popup 640 · 989)
   - 메일 내용 TextField 높이 600 (내부 스크롤)
   - Popup/Content 안쪽 여백 16 / 20 / 24 / 20 (기존 좌우 24)
"""
import os
W = os.path.dirname(os.path.abspath(__file__)) + '/'
rd = lambda n: open(W + n, encoding='utf-8').read()
css, html, js = rd('screen_part.css'), rd('screen_part.html'), rd('screen_part.js')


def sub(s, a, b, n=1):
    assert s.count(a) == n, (a[:80], s.count(a))
    return s.replace(a, b)


if 'patch_1211' in css:
    raise SystemExit('already patched')

# 1) Filter
html = sub(html, '<button type="button" class="Button--icon-assistive-xsmall" id="mrPrev"', '<button type="button" class="Button--icon-assistive-small" id="mrPrev"')
html = sub(html, '<button type="button" class="Button--icon-assistive-xsmall" id="mrNext"', '<button type="button" class="Button--icon-assistive-small" id="mrNext"')
css = sub(css, '.Filter{display:flex;align-items:center;flex-wrap:wrap;gap:var(--spacing-8)}', '.Filter{display:flex;align-items:center;flex-wrap:wrap;gap:var(--spacing-12)}')
css += """
/* patch_1211 — 월간보고 현황 Filter (Figma 1975:174365): 연도 버튼 Button icon · small · assistive */
.Button--icon-assistive-small{display:inline-flex;align-items:center;justify-content:center;flex:none;width:var(--size-28);height:var(--size-28);padding:0;
  border:var(--stroke-width) solid var(--stroke-button-assistive);border-radius:var(--radius-6);background:var(--common-100);color:var(--neutral-600);cursor:pointer}
.Button--icon-assistive-small svg{width:var(--size-12);height:var(--size-12)}
.Button--icon-assistive-small:hover:not(:disabled){background:var(--bg-button-assistive-hover)}
.Button--icon-assistive-small:disabled{border-color:var(--stroke-button-disabled);color:var(--fg-label-assistive03);cursor:default}
"""
# 2) 제출 목록 열 너비 160
css = sub(css, '--col-80:var(--size-80);', '--col-80:var(--size-80);--col-160:calc(var(--size-80) * 2);')
js = sub(js, '<colgroup><col style="width:var(--col-90)"><col style="width:var(--col-90)"><col style="width:var(--col-80)"><col>',
         '<colgroup><col style="width:var(--col-160)"><col style="width:var(--col-160)"><col style="width:var(--col-160)"><col>')
# 3) 모달 상단 표 바디 셀 배경 흰색
css += "/* patch_1211 — 월간보고 모달 상단 표 바디 셀 배경 Common/100 */\n.DataTable--kv td.Table-Cell{background:var(--common-100)}\n"
# 4) 모달: 메일 내용 600 · Content 좌우 20
css = sub(css, '.Mail-Body{white-space:pre-wrap;height:calc(var(--size-80) * 6 - var(--size-20));', '.Mail-Body{white-space:pre-wrap;height:calc(var(--size-80) * 7 + var(--size-40));')
css += "/* patch_1211 — 월간보고 모달 Popup/Content 여백 (Figma 1981:566436 · p16/20/24/20) */\n.Popup--modal-medium .Popup__content{padding:var(--spacing-16) var(--spacing-20) var(--spacing-24)}\n"

for n, v in (('screen_part.css', css), ('screen_part.html', html), ('screen_part.js', js)):
    open(W + n, 'w', encoding='utf-8').write(v)
print('patched')
