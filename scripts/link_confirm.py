"""같은 날짜 컨펌 폴더의 수행RM 설정 화면(낱장 파일)끼리 설정 탭 · 뒤로 이동을 연결하고,
파일 사이를 옮길 때 깜빡이지 않게 한다 (docs/WORK_RULES.md §8).

    python3 scripts/link_confirm.py 261218

- 설정 탭 MAP: 폴더에 있는 컨펌 파일만 넣는다 (권한 및 메일 · 단계・점검항목 · PM Monthly · 대표 사업기회).
- 깜빡임 방지(aipmoNav): 이동 직전 Chat 열림 상태를 sessionStorage에 남기고, 도착한 파일은
  첫 화면을 등장 애니메이션 · 전환(transition) 없이 그린 뒤 Chat 상태를 그대로 이어 받는다.
  html 배경을 화면 배경색으로 칠해 로딩 중 흰 화면이 번쩍이지 않게 한다.
- 화면 디자인은 바꾸지 않는다. 저장 화면(screens/)에 넣을 때는 finalize_screen.py가 함께 뺀다.
- ~/Downloads/AiPMO_컨펌_YYMMDD/ 가 있으면 같은 파일을 복사한다.
"""
import glob, json, os, shutil, sys

YMD = (sys.argv[1:] or [__import__("datetime").date.today().strftime("%y%m%d")])[0]
D = f"confirm/{YMD}/[수행RM]"
TABS = [("권한 및 메일 설정", f"[수행RM]설정_권한 및 메일 설정_confirm_{YMD}.html"),
        ("단계・점검항목 설정", f"[수행RM]설정_단계・점검항목 설정_confirm_{YMD}.html"),
        ("PM Monthly / 직책자 Dashboard 설정", f"[수행RM]설정_PM Monthly · 직책자 Dashboard 설정_confirm_{YMD}.html"),
        ("대표 사업기회 선정 및 통합", f"[수행RM]설정_대표 사업기회 선정 및 통합_confirm_{YMD}.html")]
HEAD = """<script>/* 컨펌 낱장 연결 · 탭 이동 깜빡임 방지 (aipmoNav) — 이동 직후 첫 화면은 등장 애니메이션 · 전환 없이 그리고 Chat 상태를 이어 받음 */
window.aipmoNavMark = () => { try { sessionStorage.setItem('aipmoNav', JSON.stringify({chat: !!document.querySelector('.chat') && !document.querySelector('.chat-off')})); } catch (e) {} };
(() => {
  let nav = null; try { nav = JSON.parse(sessionStorage.getItem('aipmoNav') || 'null'); sessionStorage.removeItem('aipmoNav'); } catch (e) {}
  const st = document.createElement('style');
  st.textContent = '@view-transition{navigation:auto}html{background:var(--bg-common-normal)}' + (nav ? 'html.nav-in *,html.nav-in *::before,html.nav-in *::after{animation-duration:0s!important;animation-delay:0s!important;transition:none!important}' : '');
  document.head.appendChild(st);
  if (!nav) return;
  const r = document.documentElement; r.classList.add('nav-in');
  addEventListener('DOMContentLoaded', () => { if (nav.chat && window.AiPMOLayout) window.AiPMOLayout.setChat(true); });
  addEventListener('load', () => setTimeout(() => r.classList.remove('nav-in'), 600));
})();
</script>
"""
# 홈에서 고른 사업기회 → 설정 화면 Header/Tit 번호 · 이름 맞춤 (aipmoTitle, 2026-12-18)
#   대표 사업기회 파일이 홈 → 설정 때 aipmoSetTitle(title)을 부름 → sessionStorage에 남겨 다른 낱장 파일이 열릴 때 적용,
#   통합 파일에서는 부모(셸)에 알려 모든 화면에 전달 (aipmoTitleSet)
TITLE_JS = """<script>/* (aipmoTitle) 홈에서 고른 사업기회 → 설정 Header/Tit 맞춤 */
(() => {
  const K = 'aipmoTitle';
  const apply = t => { if (!t) return; const tt = document.querySelector('.htit .tt'); if (!tt) return;
    const nu = tt.querySelector('.num'), nm = [...tt.querySelectorAll(':scope > .tx')].pop();
    if (nu) { nu.style.display = t.no ? '' : 'none'; if (t.no) nu.querySelector('.tx').textContent = t.no; } if (nm) nm.textContent = t.name; };
  window.aipmoSetTitle = t => { try { sessionStorage.setItem(K, JSON.stringify(t)); } catch (e) {} apply(t); if (parent !== window) parent.postMessage({aipmoTitle: t}, '*'); };
  addEventListener('message', e => { if (e.data && e.data.aipmoTitleSet) apply(e.data.aipmoTitleSet); });
  addEventListener('DOMContentLoaded', () => { let t = null; try { t = JSON.parse(sessionStorage.getItem(K) || 'null'); } catch (e) {} apply(t); });
})();
</script>
"""
NAV_A = "location.href = encodeURI("
# 헤더 우측 컨트롤 규칙 (레이아웃 템플릿 2026-12-18과 같게): Stepper · FloatingGuide 아이콘 버튼 · Chat 펼치기 버튼 높이 1920 36 / 1536 · 1300 32,
# FloatingGuide 아이콘 버튼은 수행(exec) 단계에서 미노출 · 영업 · 입찰 · 계약에서 노출. 화면 안 srcdoc 문자열에도 들어가므로 줄바꿈 · 큰따옴표 없이 넣는다
HC_A = "@media (max-width:1919px){.Stepper-large{width:calc(286px * 32 / 36);height:var(--size-32)}.Stepper-large__in{transform:scale(calc(32 / 36))}}"
HC_CSS = ":root{--scale-header-control:var(--size-36)}@media (max-width:1919px){:root{--scale-header-control:var(--size-32)}}.guide-btn,.chat-open{width:var(--scale-header-control);height:var(--scale-header-control)}.guide-btn[hidden]{display:none}"
HC_B = "setHeaderTab(HTAB || (c === 'exec' ? 'off' : 'on'));"
HC_JS = " document.querySelectorAll('.guide-btn').forEach(g => { g.hidden = c === 'exec'; });"
SELW = '<style>' + '/* 선택 행 글자 굵기 (selWeight) — 테이블에서 Radio · CheckBox로 행 전체가 선택되면 셀 안 글자 weight 한 단계 ↑ (Regular 400 → Medium 500 → SemiBold 600 → Bold 700). Tag · Badge · Chip · 버튼 · 입력 제외 (DESIGN.md · data-table.md, 2026-12-15 요청 · 2026-12-18 전 화면 적용) */.Tbl tbody tr.is-on td{font-weight:500}.tr.chk .c{font-weight:600}.tr.chk .c.no{font-weight:500}.tr.chk .c.count span{font-weight:500}.tr.chk .c.count b{font-weight:600}.mtr.chk .c{font-weight:600}.mtr.chk .c.no{font-weight:500}tbody tr.is-checked.is-rep .Table-Cell,tbody tr.is-checked.is-rep .Table-Cell__text{font-weight:700}tbody tr.is-checked.is-rep .Table-Cell__desc{font-weight:600}' + '</style>'
SCROLL = '<style>/* (scrollStd) ScrollBar — [가이드 · 절대 규칙] Library Scroll (Figma QdSoU2FW4XqAOUNUerpOLv 676:8539). 모달 · 팝업 · 표 · 목록 스크롤은 이 모양만 쓴다 (임의 스크롤 금지, 2026-12-18): bar 4px · radius full · Transparent/Primary/400/6% 위 Neutral/250 · track(스크롤 영역) 선 · 배경 없음 · 주변 4px 여백. scrollbar-width · scrollbar-color(Chrome에서 쓰면 webkit 모양이 무시됨)는 Firefox 대체로만 */@supports not selector(::-webkit-scrollbar){*{scrollbar-width:thin;scrollbar-color:var(--neutral-250) transparent}}::-webkit-scrollbar{width:calc(var(--size-4) * 3);height:calc(var(--size-4) * 3)}::-webkit-scrollbar-track,::-webkit-scrollbar-corner{background:transparent;border:0;box-shadow:none}::-webkit-scrollbar-button{display:none}::-webkit-scrollbar-thumb{border:var(--size-4) solid transparent;border-radius:var(--radius-full);background:linear-gradient(var(--transparent-primary-400-6),var(--transparent-primary-400-6)),var(--neutral-250);background-clip:padding-box}/* [가이드 · 절대 규칙] 전체 스크롤 미노출 (2026-12-18): 화면 · 컨테이너 · 모달 전체를 넘기는 스크롤은 막대를 숨긴다(스크롤은 유지). 막대는 표 · 목록 · 입력 · 메뉴처럼 콘텐츠 상자 안 스크롤에만 보인다. 상자가 겹치면 안쪽 1개만 */html,body,.lx-main,.hm-bd,.ResultContainer,.Popup,.Popup__body,.Popup__content,.Popup-Table__wrap{scrollbar-width:none}html::-webkit-scrollbar,body::-webkit-scrollbar,.lx-main::-webkit-scrollbar,.hm-bd::-webkit-scrollbar,.ResultContainer::-webkit-scrollbar,.Popup::-webkit-scrollbar,.Popup__body::-webkit-scrollbar,.Popup__content::-webkit-scrollbar,.Popup-Table__wrap::-webkit-scrollbar{display:none}</style>'
def scroll_std(s):
    """가이드 스크롤(scrollStd)을 <head> 안 맨 앞 스타일로 1번만 넣는다 — 화면의 더 구체적인 규칙(숨김 · Chat 위치)은 그대로 이김"""
    import re as _re
    s = _re.sub(r'<style>/\* \(scrollStd\).*?</style>', '', s, flags=_re.S)
    h = s.index('</head>')
    return s[:h] + SCROLL + s[h:]

def sel_weight(s):
    """선택 행 글자 굵기 규칙(selWeight)을 </head> 앞에 1번만 넣는다"""
    import re as _re
    s = _re.sub(r'<style>/\* 선택 행 글자 굵기 \(selWeight\).*?</style>', '', s, flags=_re.S)
    h = s.index('</head>')
    return s[:h] + SELW + s[h:]

def header_controls(s):
    s = s.replace(HC_A + HC_CSS, HC_A).replace(HC_A, HC_A + HC_CSS)
    return s.replace(HC_B + HC_JS, HC_B).replace(HC_B, HC_B + HC_JS)

files = [f for f in glob.glob(os.path.join(glob.escape(D), "*_confirm_*.html")) if "통합 프로토타입" not in f]
have = {os.path.basename(f) for f in files}
MAP = "const MAP = {" + ", ".join(f"'{t}': {json.dumps(n, ensure_ascii=False)}" for t, n in TABS if n in have) + "};"
dl = os.path.expanduser(f"~/Downloads/AiPMO_컨펌_{YMD}")
for f in sorted(files):
    s = open(f, encoding="utf-8").read()
    a = s.index("/* 컨펌 파일 간 설정 탭 이동"); b = s.index("</script>", a)
    blk = s[a:b]
    i = blk.index("const MAP = {"); j = blk.index("};", i) + 2
    blk = blk[:i] + MAP + blk[j:]
    blk = blk.replace("aipmoNavMark(); " + NAV_A, NAV_A).replace(NAV_A, "aipmoNavMark(); " + NAV_A)
    s = s[:a] + blk + s[b:]
    s = header_controls(s)
    s = sel_weight(s)
    s = scroll_std(s)
    if "(aipmoTitle)" not in s:
        h = s.index("<head>") + len("<head>")
        s = s[:h] + "\n" + TITLE_JS + s[h:]
    if "(aipmoNav)" not in s:
        h = s.index("<head>") + len("<head>")
        s = s[:h] + "\n" + HEAD + s[h:]
    open(f, "w", encoding="utf-8").write(s)
    if os.path.isdir(dl):
        shutil.copyfile(f, os.path.join(dl, os.path.basename(f)))
    print("연결", os.path.basename(f), "· 탭", blk.count("': "), "· 이동", blk.count("aipmoNavMark();"))
