"""2026-12-11 수정 요청 반영 (11)
1. 월간보고 현황 안내 문장 줄높이 20 (Figma Text 20 · Bullet y9) — patch_1211j 보완
2. 월간보고 모달 샘플 문구 Figma 1972:149678 과 동일
   - 첨부 파일명: 차세대 포스코ICT 스마트팩토리 AI 통합 플랫폼 구축_월간보고서.ppt · …_공정현황.ppt · … 구축.docx
   - 상세 내용: 메일 본문 2회 반복 (스크롤 확인용 예시)
"""
import os
W = os.path.dirname(os.path.abspath(__file__)) + '/'
rd = lambda n: open(W + n, encoding='utf-8').read()
css, js = rd('screen_part.css'), rd('screen_part.js')
if 'patch_1211k' in css:
    raise SystemExit('already patched')


def sub(s, a, b):
    assert s.count(a) == 1, (a[:80], s.count(a))
    return s.replace(a, b)


js = sub(js, "const files = ['월간보고서.pptx', '공정현황.docx', '공정현황.xlsx'];",
         "const files = ['차세대 포스코ICT 스마트팩토리 AI 통합 플랫폼 구축_월간보고서.ppt', '차세대 포스코ICT 스마트팩토리 AI 통합 플랫폼 구축_공정현황.ppt', '차세대 포스코ICT 스마트팩토리 AI 통합 플랫폼 구축.docx'];   // Figma 1972:149678 샘플")
OLD = '''        <div class="Mail-Body" tabindex="0">안녕하세요, ${esc(PJ.name)} PM ${esc(PJ.pm)}입니다.

${m.replace('.', '년 ')}월 월간보고 송부드립니다.

1. 공정률: ${40 + mo * 4}% (계획 ${42 + mo * 4}%)
2. 주요 이슈: ${mo % 2 ? '고객 요구사항 변경 검토 중' : '특이사항 없음'}
3. 다음 달 계획: ${mo === 12 ? 1 : mo + 1}월 계획 공정 진행

자세한 내용은 첨부한 월간보고서와 공정현황을 확인 부탁드립니다.

감사합니다.</div></section>'''
NEW = '''        <div class="Mail-Body" tabindex="0">${[0, 1].map(() => `안녕하세요, ${esc(PJ.name)} PM ${esc(PJ.pm)}입니다.

${m.replace('.', '년 ')}월 월간보고 송부드립니다.

1. 공정률: ${40 + mo * 4}% (계획 ${42 + mo * 4}%)
2. 주요 이슈: ${mo % 2 ? '고객 요구사항 변경 검토 중' : '특이사항 없음'}
3. 다음 달 계획: ${mo === 12 ? 1 : mo + 1}월 계획 공정 진행

자세한 내용은 첨부한 월간보고서와 공정현황을 확인 부탁드립니다.

감사합니다.`).join('\\n\\n')}</div></section>'''
js = sub(js, OLD, NEW)
css += """
/* patch_1211k — 안내 문장 줄높이 20 (Figma Text 20 · Bullet y9) */
#mrBox .Container__titrow > .List .List__li{min-height:var(--size-20)}
"""
for n, v in (('screen_part.css', css), ('screen_part.js', js)):
    open(W + n, 'w', encoding='utf-8').write(v)
print('patched')
