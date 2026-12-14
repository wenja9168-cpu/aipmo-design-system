"""2026-12-11 수정 요청 반영 — wash.py 다음에 실행 (screen_part.* 를 고친다)

1. 단계 기준일 DatePicker 입력: 글자 세로 가운데 (1배율 화면에서 글자가 아이콘보다 1.5px 위로 뜸)
2. 단계/기간 설정 > 확정 탭: 프로젝트 유형 SelectBox 표시 · 작동 (Figma 89:499894 — 확정에서도 SelectBox small)
3. 설정 탭 4단계 (Figma 1989:568461 — 대표 사업기회 선정 및 통합 추가)
4. 주요 일정 관리 반영 완료 Notification: 아이콘을 라이브러리 Icon/Mono/Line/Alert/Check 원본으로 (Figma 841:501440 · Notification/Stack Status=complete)
5. Monthly 원본 메일 팝업: 하단 우측 [닫기] 제거 → 우측 상단 X 로만 닫음 (README §5 확정 액션 없으면 X)
"""
import os
W = os.path.dirname(os.path.abspath(__file__)) + '/'
rd = lambda n: open(W + n, encoding='utf-8').read()
css, html, js = rd('screen_part.css'), rd('screen_part.html'), rd('screen_part.js')

def sub(s, a, b, n=1):
    assert s.count(a) == n, (a[:80], s.count(a))
    return s.replace(a, b)

# 1) DatePicker 입력 글자 세로 가운데 — 입력칸을 Input 높이 전체로 두고 그 안에서 가운데
css += ("\n/* [수정 12/11] 단계 기준일 입력 글자 세로 가운데 — 소수점 좌표에서 input 글자만 위로 반올림되던 문제 */\n"
        ".inp.dates{padding-top:0;padding-bottom:0}\n.dates .it{height:100%}\n"
        ".dates .dinp{height:100%;line-height:var(--size-24)}\n"
        "/* 감지 red dot: Figma 34:738127 — Input 위 9(테두리 안쪽 8) · 숫자 윗선 높이 */\n"
        ".dates .it .ndot{margin-top:var(--size-8)}\n")

# 2) 확정 탭: 프로젝트 유형 텍스트 대신 SelectBox 그대로 (변경은 [편집] 후에만 — 잠금 유지)
css = sub(css, '.ptype.ro .mini-select{display:none}', '')
css = sub(css, '.ptype.ro .ro-tx{display:inline-block}', '')
css += ("/* [수정 12/11] 확정 탭도 Figma 89:499894 처럼 SelectBox(small) 표시 · 선택은 잠금 */\n"
        ".ptype.ro button.mini-select:disabled .ico10{opacity:1}\n")

# 2-1) [수정 12/11 추가 요청] 확정 탭에서도 프로젝트 유형 SelectBox 작동 (유형 전환 시 확정 · 조회 모드 유지)
js = sub(js, "pb.disabled = fx; if (fx && $('#ptype').ptypeClose) $('#ptype').ptypeClose();", "pb.disabled = false;   // 확정 탭에서도 유형 선택 가능")
js = sub(js, "// 확정: 프로젝트 유형 변경 불가 → 텍스트 표시", "// 확정: 프로젝트 유형 SelectBox 유지 · 선택 가능")

# 3) 설정 탭 4단계
html = sub(html, '<span>PM Monthly / 직책자 Dashboard 설정</span></div>',
           '<span>PM Monthly / 직책자 Dashboard 설정</span><span>대표 사업기회 선정 및 통합</span></div>')

# 4) 반영 완료 아이콘 → 라이브러리 원본 (Icon/Mono/Line/Alert/Check 14×14, 색은 currentColor = Green/600)
CHECK = ('<svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor" aria-hidden="true"><path d="M5.46115 0.19637C6.92837 -0.135128 8.46387 0.0165662 9.83786 0.628743C10.267 0.819962 10.4597 1.32239 10.2685 1.75155C10.0772 2.1804 9.57473 2.37337 9.14572 2.18221C8.10688 1.71936 6.94646 1.60518 5.83713 1.85579C4.72773 2.10645 3.72893 2.70873 2.98996 3.57332C2.25106 4.43789 1.8104 5.51807 1.73557 6.65291C1.66077 7.78776 1.95566 8.91684 2.57468 9.87093C3.19358 10.8247 4.10415 11.5532 5.17062 11.9473C6.23741 12.3415 7.40399 12.3808 8.4946 12.0584C9.58529 11.7359 10.5428 11.069 11.2238 10.158C11.8198 9.36082 12.1759 8.41349 12.2561 7.42708L12.2732 7.00325V6.43929C12.2735 5.96972 12.6546 5.58992 13.1242 5.58992C13.5939 5.58992 13.975 5.96972 13.9753 6.43929V7.00325C13.9745 8.50751 13.4866 9.97179 12.5859 11.1766C11.6852 12.3813 10.419 13.2623 8.97653 13.6888C7.53412 14.1152 5.99193 14.0648 4.58102 13.5435C3.17047 13.0223 1.96629 12.0586 1.14768 10.7972C0.328942 9.53527 -0.0604309 8.04111 0.0385442 6.54012C0.137656 5.03945 0.719143 3.61089 1.69626 2.46761C2.67341 1.32435 3.99424 0.528002 5.46115 0.19637ZM12.5227 1.50203C12.8547 1.16982 13.3935 1.17004 13.7258 1.50203C14.0578 1.83412 14.0577 2.37292 13.7258 2.70516L7.6008 8.83529C7.44129 8.99495 7.22493 9.08474 6.99924 9.0848C6.77362 9.0848 6.55721 8.99482 6.39768 8.83529L4.56052 6.99813C4.22833 6.66591 4.22831 6.12721 4.56052 5.795C4.89275 5.46317 5.43155 5.46294 5.76364 5.795L6.99924 7.0306L12.5227 1.50203Z"/></svg>')
js = sub(js, '<svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="7" cy="7" r="6.2"/><path d="M4.4 7.1l1.8 1.8 3.4-3.6"/></svg>', CHECK)

# 5) Monthly 원본 메일: 하단 [닫기] 제거
html = sub(html, '\n    <div class="ml-ft"><button type="button" class="btn" data-mclose>닫기</button></div>', '')

for n, v in (('screen_part.css', css), ('screen_part.html', html), ('screen_part.js', js)):
    open(W + n, 'w', encoding='utf-8').write(v)
print('patched')
