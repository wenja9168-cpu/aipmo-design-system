"""같은 날짜 컨펌 폴더의 수행RM 설정 화면 3종(대표 사업기회 · 단계・점검항목 · PM Monthly)을
한 파일(통합 프로토타입)로 묶는다. 각 화면은 iframe srcdoc으로 넣고, 설정 탭 · 뒤로(<) 버튼 이동을
파일 안에서 처리한다. 인라인 단일 파일 (docs/WORK_RULES.md §8).

    python3 scripts/combine_confirm.py 261218
"""
import sys
YMD = sys.argv[1] if len(sys.argv) > 1 else __import__("datetime").date.today().strftime("%y%m%d")
import html, json, os, re, sys
D = f"confirm/{YMD}/[수행RM]"
F = {"rep": f"[수행RM]설정_대표 사업기회 선정 및 통합_confirm_{YMD}.html",
     "phase": f"[수행RM]설정_단계・점검항목 설정_confirm_{YMD}.html",
     "dash": f"[수행RM]설정_PM Monthly · 직책자 Dashboard 설정_confirm_{YMD}.html"}
KEY = {v: k for k, v in F.items()}
OUT = f"[수행RM]설정_통합 프로토타입_confirm_{YMD}.html"
frames = []
OFF = 'class="is-off" '
for k, n in F.items():
    s = open(os.path.join(D, n), encoding="utf-8").read()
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
page = f"""<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>[수행RM]설정_통합 프로토타입_confirm_{YMD}</title>
<style>
html,body{{margin:0;height:100%;overflow:hidden}}
iframe{{position:absolute;inset:0;display:block;width:100%;height:100%;border:0}}
/* 화면 전환: display:none 대신 visibility만 바꿔 다시 그리지 않음 → 깜빡임 · 등장 애니메이션 재생 없음 */
iframe.is-off{{visibility:hidden;pointer-events:none}}
</style>
</head>
<body>
<!-- 통합 프로토타입 ({YMD}): 수행RM 설정 화면 3종을 한 파일에 담음.
     설정 탭 → 해당 화면, 뒤로(<) → 대표 사업기회 화면의 홈. 각 화면 상태는 탭을 옮겨도 유지됩니다.
     ?screen=rep | phase | dash | home 으로 시작 화면을 고를 수 있습니다. -->
{chr(10).join(frames)}
<script>
(() => {{
  const fr = k => document.getElementById('f-' + k);
  const show = (k, home) => {{
    ['rep', 'phase', 'dash'].forEach(x => fr(x).classList.toggle('is-off', x !== k));
    if (home) {{
      const f = fr('rep'), go = () => f.contentWindow.postMessage({{aipmoProtoHome: true}}, '*');
      f.contentDocument && f.contentDocument.readyState === 'complete' ? go() : f.addEventListener('load', go, {{once: true}});
    }}
  }};
  addEventListener('message', e => {{ if (e.data && e.data.aipmoGo) show(e.data.aipmoGo, e.data.home); }});
  const q = new URLSearchParams(location.search).get('screen');
  if (q === 'home') show('rep', true); else if (['rep', 'phase', 'dash'].includes(q)) show(q);
}})();
</script>
</body>
</html>
"""
p = os.path.join(D, OUT); open(p, "w", encoding="utf-8").write(page)
dl = os.path.expanduser(f"~/Downloads/AiPMO_컨펌_{YMD}")
if os.path.isdir(dl):
    open(os.path.join(dl, OUT), "w", encoding="utf-8").write(page)
print(p, len(page) // 1024, "KB")
