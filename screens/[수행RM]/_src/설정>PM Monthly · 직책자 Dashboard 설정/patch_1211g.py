"""2026-12-11 수정 요청 반영 (7) — Figma 18:491015 변경분
- 경고 Notification 을 「PM Monthly / 직책자 Dashboard 설정」 Container 안, 제목 줄 아래로 이동 (On · Off · 빈 연도 공통)
  Container: 세로 · gap 8 · padding 10/16 (제목 줄은 기존대로 가로 · gap 24), 높이 80
  Notification 29 (Figma 테두리 안쪽 → HTML padding 4 - 테두리)
- 문구 강조: 「해당 PM에게 Monthly 작성 안내 메일이 발송」 SemiBold · Orange/600 (나머지 Medium · Orange/800) — 문구는 그대로
"""
import os
W = os.path.dirname(os.path.abspath(__file__)) + '/'
rd = lambda n: open(W + n, encoding='utf-8').read()
css, html = rd('screen_part.css'), rd('screen_part.html')
if 'patch_1211g' in css:
    raise SystemExit('already patched')


def sub(s, a, b):
    assert s.count(a) == 1, (a[:80], s.count(a))
    return s.replace(a, b)


NOTI_OLD = '<div class="Notification Notification--warning" role="note"><span class="Notification__icon" aria-hidden="true">{{warning}}</span><p>설정을 활성화 하면 매월 해당 PM에게 Monthly 작성 안내 메일이 발송되며, 작성된 보고 내용은 AI가 분석해 직책자에게 사업 현황으로 공유 됩니다.</p></div>\n'
NOTI_NEW = '<div class="Notification Notification--warning" role="note"><span class="Notification__icon" aria-hidden="true">{{warning}}</span><p>설정을 활성화 하면 매월 <strong class="Notification__em">해당 PM에게 Monthly 작성 안내 메일이 발송</strong>되며, 작성된 보고 내용은 AI가 분석해 직책자에게 사업 현황으로 공유 됩니다.</p></div>'
html = sub(html, '      ' + NOTI_OLD, '')
html = sub(html, '''      <div class="Container Container--setting">
        <h2 class="Container__tit Container__tit--T3" id="pmSetTit">PM Monthly / 직책자 Dashboard 설정</h2>''',
           '''      <div class="Container Container--setting">
        <div class="Container__setrow">
        <h2 class="Container__tit Container__tit--T3" id="pmSetTit">PM Monthly / 직책자 Dashboard 설정</h2>''')
html = sub(html, '''aria-labelledby="pmSetTit pmSetLbl"></button></span>
      </div>''', '''aria-labelledby="pmSetTit pmSetLbl"></button></span>
        </div>
        ''' + NOTI_NEW + '''
      </div>''')
css += """
/* patch_1211g — 설정 Container 안 Notification (Figma 18:491015 · content V g8 p10/16 · 80) */
.Container--setting{flex-direction:column;align-items:stretch;gap:var(--spacing-8)}
.Container__setrow{display:flex;align-items:center;gap:var(--spacing-24)}
.Container--setting .Notification{padding-top:calc(var(--spacing-4) - var(--stroke-width));padding-bottom:calc(var(--spacing-4) - var(--stroke-width))}
.Notification__em{font-weight:600;color:var(--orange-600)}
"""
for n, v in (('screen_part.css', css), ('screen_part.html', html)):
    open(W + n, 'w', encoding='utf-8').write(v)
print('patched')
