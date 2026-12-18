"""AiPMO 표준 레이아웃 템플릿 생성
기준: reference/checklist_v13_confirm.html (LNB · Header/Tit · Stepper · Chat)
    + Figma Layout 2:82418 의 Header/Tab (헤더 아래 탭)
Result Container 안은 TBD — 화면별 작업은 이 슬롯만 채운다.

사용: python3 -I build_template.py [출력경로]   (기본: ./aipmo_layout_template.html)
"""
import os, sys
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import port

TOKENS = open(os.path.join(HERE, '..', 'design-system', 'tokens', 'tokens.css'), encoding='utf-8').read()
EXTRA = open(os.path.join(HERE, 'layout_extra.css'), encoding='utf-8').read()

# Icon/Mono/Line/Home (Figma export · fill → currentColor)
HOME = ('<svg width="14" height="15" viewBox="0 0 14 15" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M12.0659 5.9661C12.0089 5.91756 11.9117 5.83946 11.7375 5.70221L6.8 1.80979L1.86251 5.70221C1.68726 5.84028 1.58927 5.91763 1.53244 5.9661C1.52984 6.04077 1.52908 6.16387 1.52908 6.37977V11.909C1.52908 12.348 1.52988 12.5904 1.54255 12.7631C1.54637 12.7635 1.55028 12.7646 1.55434 12.7649C1.73126 12.7795 1.97744 12.781 2.42496 12.781H11.175C11.6226 12.781 11.8687 12.7795 12.0457 12.7649C12.0491 12.7646 12.0525 12.7634 12.0558 12.7631C12.0685 12.5904 12.0709 12.3482 12.0709 11.909V6.37977C12.0709 6.16381 12.0685 6.04076 12.0659 5.9661ZM9.81773 10.1064C10.2399 10.1064 10.5823 10.4688 10.5823 10.9159C10.5821 11.3628 10.2398 11.7254 9.81773 11.7254H3.78227C3.36016 11.7254 3.0179 11.3628 3.01773 10.9159C3.01773 10.4688 3.36005 10.1064 3.78227 10.1064H9.81773ZM13.6 11.909C13.6 12.3351 13.6007 12.6609 13.5798 12.92C13.5589 13.1794 13.5157 13.3788 13.4282 13.553C13.278 13.8518 13.0409 14.0881 12.758 14.2341C12.5977 14.3168 12.4139 14.358 12.1652 14.3786C11.9146 14.3993 11.5974 14.4 11.175 14.4H2.42496C2.00257 14.4 1.68536 14.3993 1.43477 14.3786C1.18613 14.358 1.00225 14.3168 0.842003 14.2341C0.559124 14.0881 0.322042 13.8518 0.171771 13.553C0.0842649 13.3788 0.0411497 13.1794 0.0202107 12.92C-0.000686777 12.6609 2.64133e-06 12.3351 2.64133e-06 11.909V6.37977C2.64133e-06 5.95589 -0.00102355 5.71418 0.0589427 5.49715C0.110847 5.30964 0.196135 5.13531 0.308175 4.98185L0.414267 4.85347C0.534628 4.7276 0.698723 4.59884 0.948095 4.40236L6.06578 0.370856C6.19684 0.267587 6.29748 0.189428 6.38237 0.131926C6.38491 0.130207 6.38794 0.127356 6.3891 0.126577L6.39079 0.124794C6.63991 -0.0416935 6.95832 -0.0415022 7.20753 0.124794L7.2109 0.126577C7.21206 0.127356 7.21505 0.130177 7.21763 0.131926C7.30252 0.189428 7.40316 0.267588 7.53422 0.370856L12.6519 4.40236C12.9013 4.59884 13.0654 4.7276 13.1857 4.85347L13.2918 4.98185L13.44 5.22613C13.4817 5.31241 13.5151 5.40337 13.5411 5.49715C13.601 5.71417 13.6 5.95588 13.6 6.37977V11.909Z" fill="currentColor"/></svg>')

# Stepper(large) — Design Library QdSoU2FW4XqAOUNUerpOLv 12887:246016 (Type=2.0 · Step=4) · 케이스 12923:99898
# 단계(Stepper/Item/Large)를 HTML로 구성: 모양은 SVG path(Figma 형상 실측, inside stroke 1), 글자는 텍스트, 아이콘은 Icon/Mono/Line/Promis
# 단계를 누르면 그 단계가 펼쳐지고(Expand=true · 진행중) 나머지는 접힘 — 너비·위치가 부드럽게 전환됨. 수행 단독 케이스는 제외.
STEPS = [('sales', '영업'), ('bid', '입찰'), ('contract', '계약'), ('exec', '수행')]
PROMIS = ('<svg class="Stepper-item__icon" width="10" height="11" viewBox="0 0 10 11" aria-hidden="true" focusable="false">'
          '<path d="M5.96538 2.94312V4.01855H2.94321L2.93377 10.0513L2.41474 10.05H1.89453L1.90633 2.94312H5.96538ZM8.49801 0V6.53931H5.56903L5.55959 10.0513L4.52035 10.0488L4.53215 5.46509H7.45995V1.07422H1.93936V0H8.49801Z" fill="currentColor"/></svg>')
def step_item(i, k, lab):
    return (f'<button type="button" class="Stepper-item" data-step="{k}" aria-label="{lab} 단계">'
            f'<span class="Stepper-item__tit"><span class="Stepper-item__num"><span class="Stepper-item__numc">{i + 1}</span></span><span class="Stepper-item__label">{lab}</span>'
            f'<span class="Stepper-item__extra"><i class="Stepper-item__line"></i><span class="Stepper-item__status">진행중</span>{PROMIS}</span></span></button>')
STEPPER = ('<div class="Stepper-large" role="group" aria-label="사업 단계" data-stepper="exec"><div class="Stepper-large__in">'
           '<svg class="Stepper-large__bg" width="286" height="36" overflow="visible" aria-hidden="true" focusable="false"><defs>'
           + ''.join(f'<clipPath id="stepClip{i}"><path/></clipPath>' for i in range(len(STEPS))) + '</defs>'
           + ''.join(f'<g class="Stepper-shape" data-step="{k}"><path class="Stepper-shape__fill"/><path class="Stepper-shape__stroke" clip-path="url(#stepClip{i})"/></g>' for i, (k, _) in enumerate(STEPS))
           + '</svg>' + ''.join(step_item(i, k, l) for i, (k, l) in enumerate(STEPS)) + '</div></div>')
# Chat 상단 타이틀 — Figma 1912:586280 (Top › tit: Chat/Item/Badge 28 + Title/T2-Bold 1줄 말줄임)
CHAT_TITLE = '영업자료 등록을 완료해 주세요.'
assert '<h4>영업자료 등록을 완료해 주세요 영업자료 등록을 완료해 주세요 영업자료 등록을 완료해 주세요</h4>' in port.CHAT
CHAT = port.CHAT.replace('<h4>영업자료 등록을 완료해 주세요 영업자료 등록을 완료해 주세요 영업자료 등록을 완료해 주세요</h4>', f'<h4 title="{CHAT_TITLE}">{CHAT_TITLE}</h4>', 1)
_h = port.HTIT
_i = _h.index('<div class="stepper">'); _k = _h.index('\n      </div>\n      <button type="button" class="chat-open"')
HTIT = _h[:_i] + STEPPER + _h[_k:]

# Header/Tab 항목: (라벨, 홈 여부) — 화면별로 라벨만 바꾼다
TABS = [('홈', True), ('규모 분석', False), ('원가 분석', False), ('Risk 분석', False)]

def tab_item(i, label, home):
    on = i == 0
    inner = f'{HOME}<span class="sr-only">{label}</span>' if home else f'<span class="Header-Item-Tab__text" data-text="{label}">{label}</span>'
    return (f'<button type="button" class="Header-Item-Tab{" Header-Item-Tab--home" if home else ""}{" is-on" if on else ""}" role="tab" '
            f'id="htab{i}" aria-selected="{"true" if on else "false"}" aria-controls="resultContainer" tabindex="{"0" if on else "-1"}">{inner}</button>')

HEADER_TAB = ('<div class="Header-Tab" role="tablist" aria-label="화면 탭">'
              '<span class="Header-Tab__indicator" aria-hidden="true"></span>'
                            + ''.join(tab_item(i, l, h) for i, (l, h) in enumerate(TABS)) + '</div>')

# Pretendard Variable v1.3.9 (전체 글리프 · weight 45~920) — 외부 CDN 없이 단일 파일로 동작하도록 base64 인라인
import base64
FONT_CSS = ("@font-face{font-family:'Pretendard Variable';font-weight:45 920;font-style:normal;font-display:block;"
            "src:url(data:font/woff2;base64," + base64.b64encode(open(os.path.join(HERE, 'font', 'PretendardVariable.woff2'), 'rb').read()).decode() + ") format('woff2-variations'),"
            "url(data:font/woff2;base64,__SAME__) format('woff2')}")
FONT_CSS = FONT_CSS.replace(",url(data:font/woff2;base64,__SAME__) format('woff2')", ",local('Pretendard Variable')")

CSS = r'''
/* ===== Header/Tab (Figma Layout 2:82418 · Header/Tab Count=1 / Header/Item/Tab Status true·false) ===== */
.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}
/* Container (Header/Tab + Result Container) — Shadow sha05 (그림자는 이 바깥 박스에만)
   반경 Scale/radius/container 24 · 16 · 16 (2026-12-12): 해상도가 줄면 컨테이너가 작아져 같은 24R이 상대적으로 더 둥글게 보이므로, 1920과 같은 모양으로 보이게 1536 · 1300은 16R로 줄임 */
.result-con{flex:1;min-height:0;margin-top:var(--spacing-10);display:flex;flex-direction:column;border-radius:var(--scale-radius-container);box-shadow:var(--sha05)}
.Header-Tab{position:relative;flex:none;height:var(--size-36);display:flex;align-items:stretch;z-index:1;overflow:hidden;
  border-radius:var(--scale-radius-container) var(--scale-radius-container) 0 0;
  background:linear-gradient(rgba(178,122,255,.01),rgba(178,122,255,.01)),rgba(240,243,255,.2)}   /* Figma: 자체 Shadow 숨김 · 클립 */
/* 2.5px 그라데이션 테두리 (흰색 → 40%) · 하단 없음 — Figma: 바깥 stroke가 Divider·탭 위에 그려짐 (z-index 최상단) */
.Header-Tab::before{content:"";position:absolute;inset:0;z-index:3;border-radius:inherit;padding:2.5px 2.5px 0;pointer-events:none;
  background:linear-gradient(180deg,var(--common-100),var(--transparent-white-40));
  -webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude}

/* 활성 탭 배경 (Header/Item/Tab Status=true) — 선택한 탭 위치로 바로 이동 (이동 모션 없음)
   바깥: Neutral/40 · Shadow 0 0 4 rgba(95,102,117,.04) + 0 0 12 rgba(102,132,255,.2) · 24R 상단
   안쪽 HeaderTab: White · 2.5 White inside stroke · Inner Shadow 0 4 8 rgba(102,132,255,.08)
   하단 양쪽 10px 역라운드(Vector) — 첫 탭 왼쪽은 바 클립으로 가려짐 */
.Header-Tab__indicator{position:absolute;left:0;top:0;bottom:0;z-index:0;width:var(--size-56);pointer-events:none;
  border-radius:var(--radius-24) var(--radius-24) 0 0;background:var(--neutral-40);
  box-shadow:0 0 4px rgba(95,102,117,.04),0 0 12px rgba(102,132,255,.2);
  transform:translateX(var(--ind-x,0px));will-change:transform,width}
.Header-Tab__indicator::before{content:"";position:absolute;inset:0;border-radius:inherit;background:var(--common-100);
  box-shadow:inset 0 0 0 2.5px var(--common-100),inset 0 4px 8px rgba(102,132,255,.08)}
.Header-Tab__indicator::after{content:"";position:absolute;bottom:0;left:calc(var(--size-10) * -1);right:calc(var(--size-10) * -1);height:var(--size-10);
  background:radial-gradient(circle at 0 0,transparent 9.5px,var(--common-100) 10px) left bottom/var(--size-10) var(--size-10) no-repeat,
             radial-gradient(circle at 100% 0,transparent 9.5px,var(--common-100) 10px) right bottom/var(--size-10) var(--size-10) no-repeat}

.Header-Item-Tab{position:relative;z-index:1;display:flex;align-items:center;justify-content:center;gap:var(--spacing-6);padding:0 var(--spacing-16);min-width:calc(var(--size-80) + var(--size-12));   /* Figma: 탭 92 · Header/Item/Tab 비활성은 stroke 없음 */
  border:0;background:transparent;cursor:pointer;white-space:nowrap;-webkit-tap-highlight-color:transparent;
  font-family:inherit;font-size:var(--font-size-t4);line-height:var(--line-height-t4);font-weight:600;color:var(--fg-label-assistive01);
  transition:color .2s ease}
/* 활성(Bold) 글자 폭을 미리 확보해 탭 전환 시 폭이 흔들리지 않게 */
.Header-Item-Tab__text{display:inline-grid}
.Header-Item-Tab__text::after{content:attr(data-text);font-weight:700;height:0;visibility:hidden;overflow:hidden}
/* Right Divider (Divider vertical gray 1×36): 비활성 탭 사이에만 — 탭 전환 시 즉시 표시/숨김 */
.Header-Item-Tab::after{content:"";position:absolute;right:0;top:0;bottom:0;width:var(--stroke-width);background:var(--stroke-neutral-normal);opacity:0}
.Header-Item-Tab:not(.is-on):has(+ .Header-Item-Tab:not(.is-on))::after{opacity:1}
.Header-Item-Tab:not(.is-on):hover{color:var(--fg-label-alternative)}
.Header-Item-Tab--home{padding:0;min-width:0;width:var(--size-56);flex:none;color:var(--fg-label-alternative)}
.Header-Item-Tab.is-on{font-weight:700;color:var(--fg-primary-normal);cursor:default}
.Header-Item-Tab svg{display:block;flex:none}
.Header-Item-Tab:focus-visible{outline:none;box-shadow:var(--shadow-focus);border-radius:var(--radius-24) var(--radius-24) 0 0}
@media (prefers-reduced-motion:reduce){.Header-Item-Tab{transition:none}}

/* ===== Result Container (Figma 2:82425 · padding 16/24/24/24 · gap 16 · 하단 24R · Shadow sha03) ===== */
.ResultContainer{position:relative;z-index:1;flex:1;min-height:0;overflow:auto;display:flex;flex-direction:column;gap:var(--spacing-16);
  padding:calc(var(--spacing-16) - 2.5px) calc(var(--spacing-24) - 2.5px) calc(var(--spacing-24) - 2.5px);
  border:2.5px solid transparent;border-radius:0 0 var(--scale-radius-container) var(--scale-radius-container);
  background:linear-gradient(var(--common-100),var(--common-100)) padding-box,linear-gradient(180deg,var(--common-100),var(--transparent-white-40)) border-box}   /* Figma: 2.5 그라데이션 stroke · 자체 Shadow 숨김 */

/* ===== Layout (Figma 2:82418 · 2:85012 · 2:83684) — 배경 #F7F9FF + Neutral 4% · padding 8 · gap 8 ===== */
body,.app{background:linear-gradient(rgba(154,161,173,.04),rgba(154,161,173,.04)),var(--primary-20)}
.app.chat-off .htit{gap:var(--spacing-6)}   /* Collapse: Header/Tit gap 6 */
/* Sticky: 화면 높이 고정 · Result Container 내부 스크롤 · Chat 고정 (기본 동작) */
/* Full: Result Container가 내용 높이만큼 늘어나고 페이지 전체가 스크롤 · LNB/Drag/Chat은 화면 높이(1080 기준) */
.app[data-layout="full"]{height:auto;min-height:100vh;align-items:flex-start}
/* Full (2026-12-12): Result Container만 내용 높이만큼 늘어나 페이지가 스크롤됨
   LNB · Drag · Chat은 화면에 고정 (화면 높이 · sticky). LNB 하단은 화면 끝에 맞춤, Chat 대화는 Chat 안에서 직접 스크롤 */
.app[data-layout="full"] .lnb,.app[data-layout="full"] .dragbar,.app[data-layout="full"] .chat{position:sticky;top:var(--spacing-8);height:calc(100vh - var(--spacing-16))}
.app[data-layout="full"] .result{min-height:calc(100vh - var(--spacing-16))}
.app[data-layout="full"] .result-con{flex:1 0 auto;overflow:hidden}
.app[data-layout="full"] .ResultContainer{flex:1 0 auto;overflow:visible}
.app[data-layout="sticky"] .result-con{overflow:hidden}
/* Header/Tab 미노출 케이스 — Stepper 단계 = 수행 (README · 2026-12-11) · Chat 버튼·Drag·Chat은 유지 */
.app[data-htab="off"] .Header-Tab{display:none}
.app[data-htab="off"] .ResultContainer{border-radius:var(--scale-radius-container)}
.chat{border-radius:var(--scale-radius-container)}   /* Chat Container도 같은 반경 (Scale/radius/container) */
/* Chat Collapse — 닫힌 bar area (Figma 1971:148218 Drag Container · Drag 6×120 · Common/100 · Stroke 1 · 24R · sha06) */
.app.chat-off .dragbar{display:flex;cursor:pointer}
.app.chat-off .result{margin-right:0}
/* Drag bar — Chat 펼침·접힘 공통 (Figma 1912:586278 · 1971:148218 Drag 6×120 · Common/100 · Stroke 1 · 24R · sha06) */
.app .dragbar i{box-sizing:border-box;background:var(--common-100);border:var(--stroke-width) solid var(--common-100);border-radius:var(--radius-24);box-shadow:var(--sha06)}
.app .dragbar:hover i,.app .dragbar.on i{background:var(--common-100);border-color:var(--primary-200)}
.app .dragbar:focus-visible i{background:var(--common-100);border-color:var(--common-100);outline:var(--stroke-width) solid var(--primary-200);outline-offset:0;box-shadow:var(--sha06)}   /* 포커스: 아웃라인 바깥쪽 */
.app.chat-off .dragbar .bp-tip{display:none}
/* Chat 아이콘(Chat/ActionBtn · Design Library 7657:163774) — Active=false: Neutral/5 · 안쪽 그림자 0 4 8 + 바깥 0 10 20 / Active=true(hover·focus·누름): Common/100 · sha06 */
.chat-top .act,.chat-open{background:var(--neutral-5);box-shadow:inset 0 var(--size-4) var(--size-8) rgba(15,23,42,.02),0 var(--size-10) var(--size-20) rgba(15,23,42,.04)}   /* Active=false 그림자: 대응 토큰 없음(README 예외) */
.chat-top .act:hover,.chat-open:hover,.chat-top .act:focus-visible,.chat-open:focus-visible,.chat-top .act:active,.chat-open:active{outline:none;background:var(--common-100);box-shadow:var(--sha06)}
/* Chat 입력 — Chat/Inputfield (Figma 1989:567455): 패딩 16·16·8·16, 입력칸 아래 Badge/AI/Text */
.chat-in{padding:var(--size-16) var(--size-16) var(--size-8)}
.chat-ai{display:flex;align-items:center;gap:var(--size-2);padding-left:var(--size-12);font-size:var(--font-size-c3);line-height:var(--line-height-c3);font-weight:500;color:var(--primary-400)}
.chat-ai__icon{flex:none;width:var(--size-8);height:var(--size-8)}
/* Chat 스크롤 — Scroll (Figma 1989:567455): 막대 4 · Neutral/150 · 완전 둥글게, 트랙(라인) 없음, Chat 오른쪽 끝에서 8 안쪽 */
.chat-body::-webkit-scrollbar{width:calc(var(--size-4) + var(--size-8))}
.chat-body::-webkit-scrollbar-track,.chat-body::-webkit-scrollbar-corner{background:transparent;border:0;box-shadow:none}
.chat-body::-webkit-scrollbar-thumb{background:var(--neutral-150);background-clip:padding-box;border:0 solid transparent;border-right-width:var(--size-8);border-radius:var(--radius-full, var(--size-64))}
.chat-body::-webkit-scrollbar-button{display:none}
/* Result Container 스크롤바 미노출 (2026-12-18, 사용자 결정): 높이가 길어지면 스크롤은 되지만 우측 스크롤바는 보이지 않음.
   (이전 2026-12-12: Chat 스크롤바와 같은 Thumb Neutral/150 · 4 · Full R — 아래 thumb 규칙은 숨김 상태라 적용되지 않음) */
.ResultContainer{scrollbar-width:none}
.ResultContainer::-webkit-scrollbar{display:none;width:0;height:0}
.ResultContainer::-webkit-scrollbar-track,.ResultContainer::-webkit-scrollbar-corner{background:transparent;border:0;box-shadow:none}
.ResultContainer::-webkit-scrollbar-thumb{background:var(--neutral-150);background-clip:padding-box;border:0 solid transparent;border-right-width:var(--size-8);border-radius:var(--radius-full, var(--size-64))}
.ResultContainer::-webkit-scrollbar-button{display:none}

/* ===== Chat 답변 표 (Figma 1912:587662 · Table/Cell text-only) — 헤더 행 24 · 바디 행 28 · 셀 좌우 8 ===== */
.ctbl .r:not(.h) > div,.ctbl .r:not(.h) > div:nth-child(2){min-height:var(--size-28);padding-top:0;padding-bottom:0}

/* ===== Chat 상단 타이틀 (Figma 1912:586280) — 배지·타이틀 세로 가운데 · T2-Bold 1줄 말줄임 · 우측 32는 Chat/ActionBtn 자리 ===== */
.chat-top .row{align-items:center}
.chat-top h4{flex:1;min-width:0;font-size:var(--font-size-t2);line-height:var(--line-height-t2);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}

/* ===== Stepper(large) — 영업 · 입찰 · 계약 · 수행 (Design Library 12887:246016) =====
   폭 286 고정(컴포넌트 규격) · 1920 36 / 1536·1300 32 (같은 모양을 32/36로 축소) · Shadow 0 10 20 rgba(15,23,42,.04) */
.Stepper-large{position:relative;flex:none;width:286px;height:var(--size-36);--st-dur:.36s;--st-ease:cubic-bezier(.4,0,.2,1)}   /* 모양(JS)·글자·색 전환을 같은 시간·곡선으로 */
.Stepper-large__in{position:absolute;left:0;top:0;width:286px;height:var(--size-36);transform-origin:0 0}
@media (max-width:1919px){.Stepper-large{width:calc(286px * 32 / 36);height:var(--size-32)}.Stepper-large__in{transform:scale(calc(32 / 36))}}
/* 헤더 우측 컨트롤 높이 자동 맞춤 (2026-12-18): Stepper · FloatingGuide 아이콘 버튼 · Chat 펼치기 버튼은 같은 높이
   --scale-header-control = 1920 36 / 1536 · 1300 32 (Stepper 높이와 같은 구간). 버튼은 정사각형, 안 아이콘 크기는 그대로 */
:root{--scale-header-control:var(--size-36)}
@media (max-width:1919px){:root{--scale-header-control:var(--size-32)}}
.guide-btn,.chat-open{width:var(--scale-header-control);height:var(--scale-header-control)}
/* FloatingGuide 아이콘 버튼: 수행(exec) 단계가 활성화되어 있으면 미노출 (2026-12-18) */
.guide-btn[hidden]{display:none}
.Stepper-large__bg{position:absolute;left:0;top:0;overflow:visible;filter:drop-shadow(0 10px 20px rgba(15,23,42,.04))}
/* 단계별 색 (Label · Expand bg · stroke · NumCircle · 구분선/아이콘) */
.Stepper-large [data-step="sales"]{--st-label:var(--blue-500);--st-bg:var(--primary-100);--st-stroke:var(--primary-400);--st-num:var(--primary-500);--st-sub:var(--blue-300)}
.Stepper-large [data-step="bid"]{--st-label:var(--purple-500);--st-bg:var(--purple-100);--st-stroke:var(--purple-400);--st-num:var(--purple-500);--st-sub:var(--purple-300)}
.Stepper-large [data-step="contract"]{--st-label:var(--yellow-600);--st-bg:var(--yellow-100);--st-stroke:var(--yellow-400);--st-num:var(--yellow-500);--st-sub:var(--yellow-300)}
.Stepper-large [data-step="exec"]{--st-label:var(--orange-500);--st-bg:var(--orange-100);--st-stroke:var(--orange-400);--st-num:var(--orange-500);--st-sub:var(--orange-300)}
/* 모양: 비활성 White + Neutral/150 · 활성 단계색 100 + 400 (stroke 1 inside = 2px stroke를 같은 모양으로 클립) */
.Stepper-shape__fill{fill:var(--common-100);transition:fill var(--st-dur) var(--st-ease)}
.Stepper-shape__stroke{fill:none;stroke:var(--neutral-150);stroke-width:2;transition:stroke var(--st-dur) var(--st-ease)}
.Stepper-shape[data-state="active"] .Stepper-shape__fill{fill:var(--st-bg)}
.Stepper-shape[data-state="active"] .Stepper-shape__stroke{stroke:var(--st-stroke)}
/* 단계 버튼(클릭 영역 = 단계 모양) · 글자 */
.Stepper-item{position:absolute;top:0;height:var(--size-36);display:flex;align-items:center;justify-content:center;padding:0;border:0;background:transparent;cursor:pointer;
  font-family:inherit;white-space:nowrap;border-radius:var(--radius-full);-webkit-tap-highlight-color:transparent}
.Stepper-item[data-state="active"]{cursor:default}
/* 수행RM 화면: Stepper 전체 disabled (모양·색은 그대로) — 2026-12-11 */
.Stepper-item:disabled{cursor:default}
.Stepper-item:focus-visible{outline:none;box-shadow:var(--shadow-focus)}
.Stepper-item__tit{display:inline-flex;align-items:center}
.Stepper-item__label{font-size:var(--font-size-t4);line-height:var(--line-height-t4);font-weight:700;color:var(--st-label);transition:color var(--st-dur) var(--st-ease)}
.Stepper-item[data-state="pending"] .Stepper-item__label{color:var(--neutral-400)}
.Stepper-item__num{display:inline-flex;align-items:center;justify-content:flex-end;flex:none;max-width:0;margin-right:0;opacity:0;overflow:hidden;
  transition:max-width var(--st-dur) var(--st-ease),margin var(--st-dur) var(--st-ease),opacity .12s ease}
/* NumCircle은 항상 16×16 원 — 펼침 중에도 눌리지 않음(바깥 슬롯 폭만 변함) */
.Stepper-item__numc{display:inline-flex;align-items:center;justify-content:center;flex:none;width:var(--size-16);min-width:var(--size-16);height:var(--size-16);border-radius:var(--radius-full);
  background:var(--st-num);color:var(--common-100);font-size:var(--font-size-c2);line-height:1;font-weight:600;transform:scale(.6);transition:transform var(--st-dur) var(--st-ease)}
.Stepper-item[data-state="active"] .Stepper-item__numc{transform:scale(1)}
.Stepper-item__extra{display:inline-flex;align-items:center;gap:var(--spacing-4);max-width:0;margin-left:0;opacity:0;overflow:hidden;
  transition:max-width var(--st-dur) var(--st-ease),margin var(--st-dur) var(--st-ease),opacity .12s ease}
.Stepper-item[data-state="active"] .Stepper-item__num{max-width:var(--size-16);margin-right:var(--spacing-4);opacity:1;transition:max-width var(--st-dur) var(--st-ease),margin var(--st-dur) var(--st-ease),opacity .2s ease .1s}
.Stepper-item[data-state="active"] .Stepper-item__extra{max-width:calc(var(--size-64) + var(--size-4));margin-left:var(--spacing-4);opacity:1;transition:max-width var(--st-dur) var(--st-ease),margin var(--st-dur) var(--st-ease),opacity .2s ease .14s}
.Stepper-item__line{display:block;flex:none;width:var(--size-10);height:var(--stroke-width);background:var(--st-sub)}
.Stepper-item__status{font-size:var(--font-size-t5);line-height:var(--line-height-t5);font-weight:600;color:var(--st-label)}
.Stepper-item__icon{display:block;flex:none;width:var(--size-10);height:auto;color:var(--st-sub)}
@media (prefers-reduced-motion:reduce){.Stepper-large *{transition:none !important}}

/* ===== TBD 슬롯 표시 (화면 작업 시 이 블록을 지우고 화면 내용을 넣는다) ===== */
.ResultContainer__tbd{flex:1;min-height:calc(var(--size-80) * 2 + var(--size-40));display:flex;flex-direction:column;align-items:center;justify-content:center;gap:var(--spacing-4);
  border:var(--stroke-width) dashed var(--stroke-neutral-normal);border-radius:var(--radius-12);background:var(--bg-common-neutral);text-align:center}
.ResultContainer__tbd b{font-size:var(--font-size-t3);line-height:var(--line-height-t3);font-weight:700;color:var(--fg-label-neutral)}
.ResultContainer__tbd span{font-size:var(--font-size-b4);line-height:var(--line-height-b4);color:var(--fg-label-alternative)}
'''

CASE_JS = r'''<script>
/* ---------- 레이아웃 케이스 ----------
   ?layout=sticky(기본)|full  · ?chat=open  · ?stepper=sales|bid|contract|exec  · ?tab=0~3
   window.AiPMOLayout.setLayout('full') / setStepper('bid') / setChat(true) / setHeaderTab('on'|'off')
   수행(exec) 단계는 Header/Tab 자동 미노출 · ?htab=on|off 로 강제
   수행RM 화면(처음 연 단계 = 수행)은 Stepper 전체(영업·입찰·계약·수행) disabled — 눌리지 않음 */
(() => {
  const app = document.querySelector('.app'), st = document.querySelector('.Stepper-large');
  const CASES = ['sales','bid','contract','exec'];
  /* Stepper/Item/Large 형상 (h 36 · 접힘 first 54 / middle·end 58 · 겹침 12 · 전체 286) */
  const items = [...st.querySelectorAll('.Stepper-item')], shapes = [...st.querySelectorAll('.Stepper-shape')], clips = [...st.querySelectorAll('clipPath path')];
  const N = items.length, OV = 12, TOTAL = 286, cw = i => i === 0 ? 54 : 58;
  const f = v => +v.toFixed(3);
  const tip = W => `C${f(W-11.152)} 0 ${f(W-9.848)} .739 ${f(W-9.126)} 1.947L${f(W-.751)} 15.947C${f(W+.005)} 17.211 ${f(W+.005)} 18.789 ${f(W-.751)} 20.053L${f(W-9.126)} 34.053C${f(W-9.848)} 35.261 ${f(W-11.152)} 36 ${f(W-12.559)} 36`;
  const NOTCH = 'H2.324C1.04 36 0 34.96 0 33.676C0 33.235 .126 32.802 .363 32.429L8.173 20.146C9.006 18.837 9.006 17.163 8.173 15.854L.363 3.57C.126 3.197 0 2.765 0 2.323C0 1.04 1.04 0 2.323 0Z';
  const shapeD = (i, W) => i === 0 ? `M${f(W-12.559)} 0${tip(W)}H18A18 18 0 0 1 18 0Z`
    : i === N - 1 ? `M2.323 0H${f(W-18)}A18 18 0 0 1 ${f(W-18)} 36${NOTCH}` : `M${f(W-12.559)} 0${tip(W)}${NOTCH}`;
  const layout = a => { const w = items.map((_, i) => cw(i)); w[a] = TOTAL - (w.reduce((s, v) => s + v, 0) - w[a]) + OV * (N - 1);
    const x = [0]; for (let i = 1; i < N; i++) x[i] = x[i-1] + w[i-1] - OV; return {x, w}; };
  const draw = g => items.forEach((b, i) => { const d = shapeD(i, g.w[i]);
    shapes[i].setAttribute('transform', `translate(${f(g.x[i])} 0)`); shapes[i].children[0].setAttribute('d', d); shapes[i].children[1].setAttribute('d', d); clips[i].setAttribute('d', d);
    b.style.left = g.x[i] + 'px'; b.style.width = g.w[i] + 'px';
    /* 글자 가로 중심 (Figma 실측): first 54 → 26.5 · middle/end 58 → 30.5 (왼쪽 홈만큼 +1.5) · end 펼침 152 → 79.5 */
    const k = i === N - 1 ? Math.max(0, Math.min(1, (g.w[i] - 58) / (152 - 58))) : 0, off = i === 0 ? -1 : 3 + 4 * k;
    b.style.padding = off >= 0 ? `0 0 0 ${f(off)}px` : `0 ${f(-off)}px 0 0`; });
  /* CSS cubic-bezier와 같은 곡선 (글자·색 transition과 동기화) */
  const bezier = (x1, y1, x2, y2) => { const B = (t, a, b) => 3*a*t*(1-t)*(1-t) + 3*b*t*t*(1-t) + t*t*t;
    return x => { if (x <= 0 || x >= 1) return x; let lo = 0, hi = 1, t = x; for (let k = 0; k < 24; k++) { t = (lo + hi) / 2; if (B(t, x1, x2) < x) lo = t; else hi = t; } return B(t, y1, y2); }; };
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  let cur = null, raf = 0;
  const animateTo = to => { cancelAnimationFrame(raf); if (!cur || reduce.matches) { cur = to; draw(cur); return; }
    const from = cur, t0 = performance.now(), D = 360, ease = bezier(.4, 0, .2, 1);
    const step = now => { const t = Math.min(1, (now - t0) / D), e = ease(t);
      cur = {x: from.x.map((v, i) => v + (to.x[i] - v) * e), w: from.w.map((v, i) => v + (to.w[i] - v) * e)}; draw(cur);
      if (t < 1) raf = requestAnimationFrame(step); };
    raf = requestAnimationFrame(step); };
  /* Header/Tab 표시 여부: 'off'면 숨기고 Result Container는 탭 패널 연결을 끊는다 (?htab=on|off로 강제) */
  const HTAB = new URLSearchParams(location.search).get('htab');
  const setHeaderTab = v => { const off = v === 'off', rc = document.getElementById('resultContainer'); app.dataset.htab = off ? 'off' : 'on';
    if (off) { rc.removeAttribute('role'); rc.removeAttribute('aria-labelledby'); if (!rc.hasAttribute('aria-label')) rc.setAttribute('aria-label', rc.dataset.label || '화면'); }
    else { const t = document.querySelector('.Header-Item-Tab.is-on'); rc.setAttribute('role', 'tabpanel'); if (t) rc.setAttribute('aria-labelledby', t.id); }
    window.dispatchEvent(new Event('resize')); };
  const setLayout = m => { app.dataset.layout = (m === 'full') ? 'full' : 'sticky'; window.dispatchEvent(new Event('resize')); };
  /* 수행RM 화면(처음 연 단계가 수행)이면 Stepper 고정 · 사전RM 케이스(?stepper=sales|bid|contract)는 단계 전환 가능 */
  const LOCK = (new URLSearchParams(location.search).get('stepper') || 'exec') === 'exec';
  const setStepper = c => { const a = CASES.indexOf(c); if (a < 0) return; st.dataset.stepper = c;
    setHeaderTab(HTAB || (c === 'exec' ? 'off' : 'on'));   /* 수행 단계는 Header/Tab 미노출 */
    document.querySelectorAll('.guide-btn').forEach(g => { g.hidden = c === 'exec'; });   /* 수행 단계 활성 시 FloatingGuide 아이콘 버튼 미노출 */
    /* 쌓임 순서: 펼쳐진 단계가 맨 위(고유 컬러 stroke가 가려지지 않게) · 나머지는 앞 단계가 위(영업 › 입찰 › 계약 › 수행) */
    const layer = shapes[a].parentNode; for (let i = N - 1; i >= 0; i--) if (i !== a) layer.appendChild(shapes[i]); layer.appendChild(shapes[a]);
    items.forEach((b, i) => { const s = i < a ? 'done' : i === a ? 'active' : 'pending'; b.dataset.state = s; shapes[i].dataset.state = s;
      if (i === a) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current');
      b.disabled = LOCK; });   /* 수행RM 화면: Stepper 전체 눌리지 않음 (수행 포함) */
    if (LOCK) st.setAttribute('aria-disabled', 'true');
    st.setAttribute('aria-label', '사업 단계: ' + items[a].textContent.replace(/\s+/g, ' ').trim());
    animateTo(layout(a)); };
  const setChat = open => { const off = app.classList.contains('chat-off'); if (open === off) document.getElementById(open ? 'chatOpen' : 'chatClose').click(); };
  st.addEventListener('click', e => { const b = e.target.closest('.Stepper-item'); if (b && !b.disabled && b.dataset.state !== 'active') setStepper(b.dataset.step); });
  window.AiPMOLayout = {setLayout, setStepper, setChat, setHeaderTab};
  const q = new URLSearchParams(location.search);
  setLayout(q.get('layout') || 'sticky');   /* 기본 Sticky (2026-12-12): 헤더 고정 · Result Container 안만 스크롤 */
  setStepper(q.get('stepper') || 'exec');
  if (q.get('chat') === 'open') setChat(true);
  const t = document.getElementById('htab' + q.get('tab')); if (t) t.click();
})();
</script>'''
BAR_JS = r'''<script>/* Chat Collapse bar: 클릭·Enter·Space·← 로 Chat 펼치기 */
(() => { const h = document.getElementById('chatHandle'), app = h && h.closest('.app'), open = document.getElementById('chatOpen'); if (!h || !app || !open) return;
  const isOff = () => app.classList.contains('chat-off');
  h.dataset.label = h.getAttribute('aria-label'); h.dataset.title = h.getAttribute('title') || '';
  const sync = () => { h.setAttribute('aria-label', isOff() ? 'Chat 펼치기' : h.dataset.label); h.setAttribute('title', isOff() ? 'Chat 펼치기' : h.dataset.title); };
  h.addEventListener('pointerdown', e => { if (!isOff()) return; e.stopImmediatePropagation(); e.preventDefault(); open.click(); }, true);
  h.addEventListener('keydown', e => { if (!isOff() || !['Enter', ' ', 'ArrowLeft'].includes(e.key)) return; e.stopImmediatePropagation(); e.preventDefault(); open.click(); }, true);
  new MutationObserver(sync).observe(app, {attributes: true, attributeFilter: ['class']}); sync();
})();</script>'''

TAB_JS = r'''<script>
/* ---------- Header/Tab 선택 (클릭 · ←/→/Home/End) ---------- */
(() => {
  const bar = document.querySelector('.Header-Tab'), ind = bar.querySelector('.Header-Tab__indicator');
  const tabs = [...bar.querySelectorAll('[role="tab"]')];
  const place = () => { const t = bar.querySelector('.is-on'); if (!t) return;
    ind.style.setProperty('--ind-x', t.offsetLeft + 'px'); ind.style.width = t.offsetWidth + 'px'; };
  place();
  new ResizeObserver(place).observe(bar); if (document.fonts) document.fonts.ready.then(place);
  const select = (t, focus) => {
    if (t.classList.contains('is-on')) { if (focus) t.focus(); return; }
    tabs.forEach(x => { const on = x === t; x.classList.toggle('is-on', on); x.setAttribute('aria-selected', on); x.tabIndex = on ? 0 : -1; });
    place();
    document.getElementById('resultContainer').setAttribute('aria-labelledby', t.id);
    if (focus) t.focus();
  };
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => select(t, false));
    t.addEventListener('keydown', e => {
      const j = {ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1}[e.key];
      if (j === undefined) return;
      e.preventDefault(); select(tabs[(j + tabs.length) % tabs.length], true);
    });
  });
})();
</script>'''

# ===== LNB 해상도별 (Design Library QdSoU2FW4XqAOUNUerpOLv · Lnb 672:5540 · Expand=true/false × Breakpoint=1920/1536/1300) =====
# 2026-12-12 · 폭은 --scale-lnb-* 토큰, 그 밖의 패딩 · 간격 · 배경 · 사업기회 관리 배치를 Figma 실측값으로 맞춤
LNB_BP_CSS = '''
/* ===== LNB 해상도별 (Figma Lnb 672:5540) ===== */
/* 1920 접힘(5800:30389): Bottom = BtnArea(28 · 간격 4) → 16 → 프로필(위 24 · 아래 16) */
.lnb .bottom{gap:0}
.lnb .bottom .ico + .ico{margin-top:var(--spacing-4)}
.lnb .bottom .profile{margin-top:var(--spacing-16)}
.lnb .profile{box-sizing:border-box;height:auto}

/* 1536 (11374:521352 접힘 · 11374:479791 펼침): 위아래 12 · 패널 배경 없음 (2026-12-12 요청: Figma의 Primary/20 · 12R 배경 제외) */
@media (max-width:1919px){
  .lnb{padding:var(--spacing-12) var(--spacing-6)}
  .lnbx{top:var(--spacing-12);bottom:var(--spacing-12)}
  .lnb .bottom{padding:0 var(--spacing-6)}
  .lnb .bottom .ico + .ico{margin-top:var(--spacing-2)}
  .lnb .bottom .profile{margin-top:var(--spacing-12);padding:var(--spacing-16) 0}
  .lx-main{gap:var(--spacing-24)}
  .lx-con{gap:var(--spacing-16)}
  .lx-sec{gap:var(--spacing-6)}
  .lx-tit,.lx-tit .tl{gap:var(--spacing-2)}
  .lx-tit .rt{padding-right:var(--spacing-8)}
  .lx-card.lx-tiles{padding:var(--spacing-8);gap:var(--spacing-4)}
  .lx-list{gap:0}
  .lx-pj{padding:var(--spacing-4) var(--spacing-8)}
  .lx-card.lx-guide{padding:var(--spacing-10);gap:var(--spacing-4)}
  .lx-guide p br{display:none}   /* 고정 줄바꿈 해제 · 뒤 공백으로 자연 줄바꿈 (Figma 1536/1300 텍스트 폭 기준) */
  .lx-tile{white-space:nowrap}   /* Figma 1536: 타일 56 · 글자 48 — 한 줄 유지 */
  .lx-bottom{gap:var(--spacing-12)}
  .lx-btns{gap:var(--spacing-2)}
  .lx-mg{gap:var(--spacing-4)}
  .lx-prof{padding:var(--spacing-16) 0 var(--spacing-16) var(--spacing-2);gap:var(--spacing-6)}
}
/* 1300 (11374:531958 접힘 · 11374:532058 펼침, 2026-12-12 갱신): 위아래 8 · 섹션 간격 16 · 사업기회 관리는 세로 목록(행 25 · 6R · 아이콘 12) */
@media (max-width:1535px){
  .lnb{padding:var(--spacing-8) var(--spacing-6)}
  .lnbx{top:var(--spacing-8);bottom:var(--spacing-8)}
  .lnb .bottom .ico + .ico{margin-top:0}
  .lnb .bottom .profile{margin-top:var(--spacing-10);padding:var(--spacing-10) 0 var(--spacing-12)}
  .lx-main{gap:var(--spacing-16)}
  .lx-sec{gap:var(--spacing-4)}
  .lx-tit .rt{padding-right:var(--spacing-10)}
  .lx-tit,.lx-tit .tl{gap:0}   /* Figma 2026-12-12 갱신: 타이틀 아이콘–글자 간격 0 */
  .lx-tit .li{width:13px!important;height:13px!important}   /* 타이틀 아이콘 14 → 13 (20 상자 안 · Figma 원본 값, 허용 사이즈 밖 — README 예외) */
  .lx-card.lx-tiles{flex-direction:column;padding:var(--spacing-8);gap:var(--spacing-4)}
  .lx-tile{flex:none;flex-direction:row;justify-content:flex-start;gap:var(--spacing-2);padding:var(--spacing-4) var(--spacing-8);text-align:left;border-radius:var(--radius-6)}
  .lx-tile .ib{width:var(--size-16);height:var(--size-16)}
  .lx-tile .li{width:var(--size-12)!important;height:var(--size-12)!important}   /* 인라인 14 → Figma 12 */
  .lx-card.lx-guide{padding:var(--spacing-8)}
  .lx-bottom{gap:var(--spacing-10)}
  .lx-btns{gap:0}
  .lx-prof{padding:var(--spacing-10) 0 var(--spacing-12) var(--spacing-2)}
}

/* Chat 카드 (사업명 · 고객사 · 현재 단계 …): 왼쪽 항목명은 값 첫 줄에 맞춰 위쪽 정렬 (2026-12-12 요청) */
.ccard .k{align-self:flex-start;min-height:var(--size-18)}

/* Chat 답변 첫 줄 그라데이션 (Figma Chat/Answer 7691:91237): 바탕 Fg/Label/Strong + Linear (50% #101828 50% → 75% #0066FF → 100% #23ACFA)
   위치 · 각도는 기존과 같고(텍스트 상자 폭 기준), 색만 Figma 원본 값으로 (2026-12-12 요청 · 대응 토큰 없음 — README 예외) */
.grad{--g:linear-gradient(98.21deg,rgba(16,24,40,.5) 6.96%,#0066FF 19.94%,#23ACFA 32.92%)}
.grad.g2{--g:linear-gradient(98.21deg,rgba(16,24,40,.5) 7.59%,#0066FF 45.64%,#23ACFA 69.63%);
  background-image:var(--g),linear-gradient(90deg,var(--blue-600),var(--blue-600))}   /* Figma: 이 줄만 바탕 Blue/600 */
.grad.g3{--g:linear-gradient(93.5deg,rgba(16,24,40,.5) 11.03%,#0066FF 64.02%,#23ACFA 99.6%)}

/* Chat 여백 (Figma ChatContainer(new) · 변수 Scale/chat/padding/*, 2026-12-12 갱신): AI 답변 오른쪽 56·16·16 = --scale-chat-padding-answer (port.py에서 적용)
   사용자 메시지 왼쪽 80·32·32 = --scale-chat-padding-question */
.user{padding-left:var(--scale-chat-padding-question)}

/* Chat 답변 표 1300: 순서(No) 열은 내용 폭(hug) — 모든 행이 같은 열 폭을 쓰도록 subgrid (2026-12-12 요청) */
@media (max-width:1535px){
  .ctbl{display:grid;grid-template-columns:max-content minmax(0,1fr) 60px}
  .ctbl .r{grid-column:1 / -1;grid-template-columns:subgrid}
}
'''

BODY = f'''<div class="app chat-off">
<!-- ===== [고정] LNB ===== -->
{port.NAV.replace('Risk를<br>검토', 'Risk를<br class="lx-br"> 검토')}
<section class="result">
<!-- ===== [고정] Header/Tit · Stepper · Chat 열기 ===== -->
{HTIT}
<div class="result-con">
<!-- ===== [고정] Header/Tab (라벨만 화면 데이터로 교체) ===== -->
{HEADER_TAB}
<!-- ===== [작업 슬롯] Result Container — TBD ===== -->
<section class="ResultContainer" id="resultContainer" role="tabpanel" aria-labelledby="htab0">
  <div class="ResultContainer__tbd"><b>Result Container · TBD</b><span>화면별 작업 영역 — 이 블록만 교체한다</span></div>
</section>
<!-- ===== [작업 슬롯 끝] ===== -->
</div>
</section>
<!-- ===== [고정] Drag Container · ChatContainer ===== -->
{port.DRAG}
{CHAT}
</div>'''

html = f'''<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>AiPMO 표준 레이아웃 템플릿</title>
<style>{FONT_CSS}</style>
<style>
/* ===== design-system/tokens/tokens.css (aipmo-design-system, 무수정 포함) ===== */
{TOKENS}
/* ===== 레이아웃 보조 값 (layout_extra.css) ===== */
{EXTRA}
/* ===== [고정] LNB · Header(htit·Stepper) · Chat — checklist_v13_confirm.html 이식 (port.py) ===== */
{port.CSS}
{CSS}
{LNB_BP_CSS}
/* ===== [작업 슬롯] 화면 스타일은 이 아래에 추가 ===== */
</style>
</head>
<body>
{BODY}
{''.join(f'<script>{s}</script>' for s in port.SCRIPTS)}
{TAB_JS}
{CASE_JS}
{BAR_JS}
</body>
</html>'''

out = sys.argv[1] if len(sys.argv) > 1 else os.path.join(HERE, 'aipmo_layout_template.html')
BADGE = '\n    <div class="chat-ai"><svg class="chat-ai__icon" width="8" height="8" viewBox="0 0 8 8" aria-hidden="true" fill="currentColor"><path fill-rule="evenodd" clip-rule="evenodd" d="M4.97897 1.32464C5.28472 1.22839 5.52738 0.993911 5.63407 0.69164L5.79287 0.241706C5.84154 0.103811 5.97187 0.0115957 6.11811 0.0115957C6.26434 0.0115957 6.39467 0.103811 6.44334 0.241706L6.60214 0.69164C6.70883 0.993911 6.95149 1.22839 7.25724 1.32464L7.78017 1.48927C7.91101 1.53046 8 1.65177 8 1.78894C8 1.92611 7.91101 2.04742 7.78017 2.08861L7.25724 2.25324C6.95149 2.34949 6.70883 2.58397 6.60214 2.88624L6.44334 3.33618C6.39467 3.47407 6.26434 3.56629 6.11811 3.56629C5.97187 3.56629 5.84154 3.47407 5.79287 3.33618L5.63407 2.88624C5.52738 2.58397 5.28472 2.34949 4.97897 2.25324L4.45604 2.08861C4.3252 2.04742 4.23621 1.92611 4.23621 1.78894C4.23621 1.65177 4.3252 1.53046 4.45604 1.48927L4.97897 1.32464Z"/><path fill-rule="evenodd" clip-rule="evenodd" d="M1.18767 4.34586C1.71258 4.16402 2.12131 3.74573 2.29097 3.21675L2.63215 2.15301C2.66978 2.03571 2.77886 1.95614 2.90205 1.95614C3.02523 1.95614 3.13432 2.03571 3.17194 2.15301L3.51312 3.21675C3.68278 3.74573 4.09151 4.16402 4.61642 4.34586L5.60106 4.68696C5.72259 4.72906 5.80409 4.84355 5.80409 4.97217C5.80409 5.10078 5.72259 5.21527 5.60106 5.25737L4.61642 5.59848C4.09151 5.78032 3.68278 6.19861 3.51312 6.72759L3.17194 7.79132C3.13432 7.90863 3.02523 7.98819 2.90205 7.98819C2.77886 7.98819 2.66978 7.90863 2.63215 7.79132L2.29097 6.72759C2.12131 6.19861 1.71258 5.78032 1.18767 5.59848L0.203032 5.25737C0.0815019 5.21527 0 5.10078 0 4.97217C0 4.84355 0.0815019 4.72906 0.203032 4.68696L1.18767 4.34586Z"/></svg><span>AI가 작성한 내용은 채팅으로 수정할 수 있습니다.</span></div>'
assert html.count('    </div></div>\n  </aside>')==1
html = html.replace('    </div></div>\n  </aside>', '    </div>\n    <div class="chat-ai"><svg class="chat-ai__icon" width="8" height="8" viewBox="0 0 8 8" aria-hidden="true" fill="currentColor"><path fill-rule="evenodd" clip-rule="evenodd" d="M4.97897 1.32464C5.28472 1.22839 5.52738 0.993911 5.63407 0.69164L5.79287 0.241706C5.84154 0.103811 5.97187 0.0115957 6.11811 0.0115957C6.26434 0.0115957 6.39467 0.103811 6.44334 0.241706L6.60214 0.69164C6.70883 0.993911 6.95149 1.22839 7.25724 1.32464L7.78017 1.48927C7.91101 1.53046 8 1.65177 8 1.78894C8 1.92611 7.91101 2.04742 7.78017 2.08861L7.25724 2.25324C6.95149 2.34949 6.70883 2.58397 6.60214 2.88624L6.44334 3.33618C6.39467 3.47407 6.26434 3.56629 6.11811 3.56629C5.97187 3.56629 5.84154 3.47407 5.79287 3.33618L5.63407 2.88624C5.52738 2.58397 5.28472 2.34949 4.97897 2.25324L4.45604 2.08861C4.3252 2.04742 4.23621 1.92611 4.23621 1.78894C4.23621 1.65177 4.3252 1.53046 4.45604 1.48927L4.97897 1.32464Z"/><path fill-rule="evenodd" clip-rule="evenodd" d="M1.18767 4.34586C1.71258 4.16402 2.12131 3.74573 2.29097 3.21675L2.63215 2.15301C2.66978 2.03571 2.77886 1.95614 2.90205 1.95614C3.02523 1.95614 3.13432 2.03571 3.17194 2.15301L3.51312 3.21675C3.68278 3.74573 4.09151 4.16402 4.61642 4.34586L5.60106 4.68696C5.72259 4.72906 5.80409 4.84355 5.80409 4.97217C5.80409 5.10078 5.72259 5.21527 5.60106 5.25737L4.61642 5.59848C4.09151 5.78032 3.68278 6.19861 3.51312 6.72759L3.17194 7.79132C3.13432 7.90863 3.02523 7.98819 2.90205 7.98819C2.77886 7.98819 2.66978 7.90863 2.63215 7.79132L2.29097 6.72759C2.12131 6.19861 1.71258 5.78032 1.18767 5.59848L0.203032 5.25737C0.0815019 5.21527 0 5.10078 0 4.97217C0 4.84355 0.0815019 4.72906 0.203032 4.68696L1.18767 4.34586Z"/></svg><span>AI가 작성한 내용은 채팅으로 수정할 수 있습니다.</span></div></div>\n  </aside>')   # Chat 입력 아래 Badge/AI/Text
open(out, 'w', encoding='utf-8').write(html)
print('written', out, len(html))
