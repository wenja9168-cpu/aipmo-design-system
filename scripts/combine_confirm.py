"""같은 날짜 컨펌 폴더의 수행RM 설정 화면 4종(권한 및 메일 · 단계・점검항목 · PM Monthly · 대표 사업기회)을
한 파일(통합 프로토타입)로 묶는다. 각 화면은 iframe srcdoc으로 넣고, 설정 탭 · 뒤로(<) 버튼 이동을
파일 안에서 처리한다. 인라인 단일 파일 (docs/WORK_RULES.md §8).

    python3 scripts/combine_confirm.py 261218            # 컨펌용 (설계검토 표기 포함) → confirm/YYMMDD
    python3 scripts/combine_confirm.py 261218 --final    # 컨펌 완료 후 확정본 → screens/[수행RM]/설정>통합 프로토타입.html
--final: 각 화면의 설계검토 표기([설계 S#] · [설계와 다름] 스크립트)를 빼고 [디자인 추가 필요] 패널은 숨긴다.
설정 탭 · 뒤로(<) 이동은 이 파일의 기능이라 그대로 둔다 (finalize_screen.py와 다른 점).
"""
import sys
FINAL = '--final' in sys.argv
_a = [x for x in sys.argv[1:] if not x.startswith('--')]
YMD = _a[0] if _a else __import__("datetime").date.today().strftime("%y%m%d")
import html, json, os, re, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from finalize_screen import HIDE  # noqa: E402


def strip_marks(s):
    """설계검토 표기만 뺀다 (탭 · 뒤로 연결은 유지)."""
    s = re.sub(r'<script\b[^>]*>(?:(?!</script>).)*?const SPECS(?:(?!</script>).)*?</script>\n?', '', s, flags=re.S)
    if ('Need-Panel' in s or 'Need-Design' in s) and '.Need-Panel,.Need-Design{display:none!important}' not in s:
        s = s.replace('</head>', HIDE + '\n</head>', 1)
    assert 'const SPECS' not in s and 'Spec-Panel__btn' not in s
    return s


D = f"confirm/{YMD}/[수행RM]"
F = {"rep": f"[수행RM]설정_대표 사업기회 선정 및 통합_confirm_{YMD}.html",
     "phase": f"[수행RM]설정_단계・점검항목 설정_confirm_{YMD}.html",
     "dash": f"[수행RM]설정_PM Monthly · 직책자 Dashboard 설정_confirm_{YMD}.html",
     "perm": f"[수행RM]설정_권한 및 메일 설정_confirm_{YMD}.html"}
KEY = {v: k for k, v in F.items()}
OUT = f"[수행RM]설정_통합 프로토타입_confirm_{YMD}.html"
frames = []
OFF = 'class="is-off" '
for k, n in F.items():
    s = open(os.path.join(D, n), encoding="utf-8").read()
    if FINAL:
        s = strip_marks(s)
    s = s.replace("aipmoNavMark(); ", "")   # 낱장 이동용 깜빡임 방지 표시는 통합 파일에서는 쓰지 않음 (iframe 전환)
    a = "location.href = encodeURI(href);"
    assert s.count(a) == 1, n
    s = s.replace(a, "parent.postMessage({aipmoGo: ({%s})[href]}, '*');" % ",".join(f"{json.dumps(v, ensure_ascii=False)}:'{kk}'" for v, kk in KEY.items()))
    b = 'location.href = encodeURI(%s) + \'?view=home\';' % json.dumps(F["rep"], ensure_ascii=False)
    if k != "rep":
        assert s.count(b) == 1, n
        s = s.replace(b, "parent.postMessage({aipmoGo: 'rep', home: true}, '*');")
    else:
        hook = "<script>addEventListener('message', e => { if (e.data && e.data.aipmoProtoHome) { const b = document.querySelector('.Button-Back'); b && b.click(); } });</script>\n"
        i = s.rindex("</body>"); s = s[:i] + hook + s[i:]
    off = '' if k == 'rep' else OFF
    frames.append(f'<iframe id="f-{k}" title="{html.escape(n[:-5])}" {off}srcdoc="{html.escape(s, quote=True)}"></iframe>')
TITLE = f"[수행RM]설정_통합 프로토타입 (확정 {YMD})" if FINAL else f"[수행RM]설정_통합 프로토타입_confirm_{YMD}"
page = f"""<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{TITLE}</title>
<style>
html,body{{margin:0;height:100%;overflow:hidden}}
iframe{{position:absolute;inset:0;display:block;width:100%;height:100%;border:0}}
/* 화면 전환: display:none 대신 visibility만 바꿔 다시 그리지 않음 → 깜빡임 · 등장 애니메이션 재생 없음 */
iframe.is-off{{visibility:hidden;pointer-events:none}}
</style>
</head>
<body>
<!-- 통합 프로토타입 ({YMD}): 수행RM 설정 화면 4종을 한 파일에 담음.
     설정 탭 → 해당 화면, 뒤로(<) → 대표 사업기회 화면의 홈. 각 화면 상태는 탭을 옮겨도 유지됩니다.
     ?screen=rep | phase | dash | perm | home 으로 시작 화면을 고를 수 있습니다. -->
{chr(10).join(frames)}
<script>
(() => {{
  const fr = k => document.getElementById('f-' + k);
  const show = (k, home) => {{
    ['rep', 'phase', 'dash', 'perm'].forEach(x => fr(x).classList.toggle('is-off', x !== k));
    if (home) {{
      const f = fr('rep'), go = () => f.contentWindow.postMessage({{aipmoProtoHome: true}}, '*');
      f.contentDocument && f.contentDocument.readyState === 'complete' ? go() : f.addEventListener('load', go, {{once: true}});
    }}
  }};
  addEventListener('message', e => {{ if (e.data && e.data.aipmoGo) show(e.data.aipmoGo, e.data.home); }});
  // 홈에서 고른 사업기회 제목을 모든 설정 화면 Header/Tit에 전달 (aipmoTitle → aipmoTitleSet)
  addEventListener('message', e => {{ if (e.data && e.data.aipmoTitle) document.querySelectorAll('iframe').forEach(f => f.contentWindow && f.contentWindow.postMessage({{aipmoTitleSet: e.data.aipmoTitle}}, '*')); }});
  const q = new URLSearchParams(location.search).get('screen');
  if (q === 'home') show('rep', true); else if (['rep', 'phase', 'dash', 'perm'].includes(q)) show(q);
}})();
</script>
</body>
</html>
"""
if FINAL:
    p = os.path.join("screens", "[수행RM]", "설정>통합 프로토타입.html")
    open(p, "w", encoding="utf-8").write(page); print(p, len(page) // 1024, "KB (확정본 · 표기 없음)"); sys.exit(0)
p = os.path.join(D, OUT); open(p, "w", encoding="utf-8").write(page)
dl = os.path.expanduser(f"~/Downloads/AiPMO_컨펌_{YMD}")
if os.path.isdir(dl):
    open(os.path.join(dl, OUT), "w", encoding="utf-8").write(page)
print(p, len(page) // 1024, "KB")
