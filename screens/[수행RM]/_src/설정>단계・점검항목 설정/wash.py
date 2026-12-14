"""checklist_v13_confirm 「설정 › 단계・점검항목 설정」 워싱 — raw_screen.* → screen_part.*

- 마크업 · 데이터 · 기능(JS)은 그대로 두고, 화면 CSS 값을 tokens.css 토큰으로 바꾼다.
- 정확히 같은 값의 토큰이 없으면 바꾸지 않고 report.txt 에 남긴다 (임의 근사 금지).
- 가이드 위반 수정은 아래 GUIDE_FIX 에 근거와 함께 적는다.
"""
import re, os, json

W = os.path.dirname(os.path.abspath(__file__)) + '/'
ROOT = os.path.abspath(os.path.join(W, '..', '..', '..', '..'))  # screens/[수행RM]/_src/<이름>/ → 저장소 루트
TOK = open(os.path.join(ROOT, 'design-system', 'tokens', 'tokens.css'), encoding='utf-8').read()
css = open(W + 'raw_screen.css', encoding='utf-8').read()
js = open(W + 'raw_screen.js', encoding='utf-8').read()
html = open(W + 'raw_screen.html', encoding='utf-8').read()
report = {}

# 1) 템플릿이 이미 가진 전역 규칙 제거 (폰트 · 원본 로컬 변수 · 리셋 · 전역 스크롤바)
DROP = [r"@font-face\{[^}]*\}", r":root\{[^}]*\}", r"\*\{box-sizing:border-box\}", r"html,body\{[^}]*\}", r"(?m)^\s*body\{[^}]*\}",
        r"button\{font-family:inherit;cursor:pointer\}", r"(?m)^\s*p\{margin:0\}", r"(?m)^\s*img\{display:block\}",
        r"::-webkit-scrollbar\{[^}]*\}", r"::-webkit-scrollbar-track,[^{]*\{[^}]*\}", r"::-webkit-scrollbar-button\{[^}]*\}",
        r"::-webkit-scrollbar-thumb\{[^}]*\}", r"::-webkit-scrollbar-thumb:hover\{[^}]*\}", r"@supports \(-moz-appearance:none\)\{\*\{[^}]*\}\}"]
for p in DROP:
    css, n = re.subn(p, '', css)
    assert n >= 1, p
# Result Container 바탕은 템플릿 .ResultContainer 가 담당 → .body 는 배치만
css = css.replace(".body{flex:1;min-height:0;margin-top:10px;background:#fff;border-radius:24px;box-shadow:0 4px 20px rgba(15,23,42,.04);position:relative;display:flex;flex-direction:column;overflow:hidden}",
                  ".body{flex:1;min-height:0;position:relative;display:flex;flex-direction:column}")

# 2) 원본 로컬 변수 → 토큰 (layout/port.py 와 같은 표)
VARMAP = {'--n900': '--neutral-900', '--n800': '--neutral-800', '--n700': '--neutral-700', '--n600': '--neutral-600',
          '--n400': '--neutral-400', '--n300': '--neutral-300', '--n250': '--neutral-250', '--n200': '--neutral-200',
          '--n150': '--neutral-150', '--line': '--neutral-100', '--n50': '--neutral-20', '--p50': '--primary-50',
          '--p100': '--primary-100', '--p400': '--primary-400', '--p500': '--primary-500', '--green600': '--green-600',
          '--green50': '--green-50', '--green': '--green-500', '--orange50': '--orange-50', '--orange': '--orange-500',
          '--red50': '--red-50', '--red': '--red-500', '--font': '--font-family'}
for k in sorted(VARMAP, key=len, reverse=True):
    css = re.sub(r'var\(' + re.escape(k) + r'([,)])', 'var(' + VARMAP[k] + r'\1', css)
    js = re.sub(r'var\(' + re.escape(k) + r'([,)])', 'var(' + VARMAP[k] + r'\1', js)

# 3) hex → 같은 값의 Atomic 토큰
hexmap = {}
for name, val in re.findall(r'(--[a-z][a-z0-9-]+):\s*(#[0-9A-Fa-f]{6})\s*;', TOK):
    if re.match(r'--(common|neutral|primary|blue|cyan|purple|fuchsia|green|yellow|orange|red)-', name):
        hexmap.setdefault(val.lower(), name)
full = lambda h: ('#' + ''.join(c * 2 for c in h[1:])) if len(h) == 4 else h
unmatched = {}
def hrep(m):
    h = full(m.group(0).lower())
    if h in hexmap:
        return f'var({hexmap[h]})'
    unmatched[h] = unmatched.get(h, 0) + 1
    return m.group(0)
parts = re.split(r'(url\(data:[^)]*\))', css)
css = ''.join(p if p.startswith('url(data:') else re.sub(r'#[0-9A-Fa-f]{6}\b|#[0-9A-Fa-f]{3}\b', hrep, p) for p in parts)
report['hex_unmatched_css'] = unmatched

# 4) rgba → 같은 값의 Transparent 토큰
rgbmap = {}
for name, val in re.findall(r'(--transparent-[a-z0-9-]+):\s*(rgba\([^)]*\))', TOK):
    r_, g_, b_, a_ = [x.strip() for x in val[5:-1].split(',')]
    rgbmap[(r_, g_, b_, str(float(a_)))] = name
rgba_left = {}
def rrep(m):
    r_, g_, b_, a_ = [x.strip() for x in m.group(1).split(',')]
    k = (r_, g_, b_, str(float(a_)))
    if k in rgbmap:
        return f'var({rgbmap[k]})'
    rgba_left[m.group(0)] = rgba_left.get(m.group(0), 0) + 1
    return m.group(0)
css = re.sub(r'rgba\(([^)]*)\)', rrep, css)
report['rgba_left'] = rgba_left

# 5) px → Library 변수 (같은 값만)
FS = {'18': 't2', '16': 't3', '14': 'b3', '13': 'b4', '12': 'c1', '11': 'c2', '10': 'c3'}
css = re.sub(r'font-size:(\d+)px', lambda m: f'font-size:var(--font-size-{FS[m.group(1)]})' if m.group(1) in FS else m.group(0), css)
RAD = {'4', '6', '8', '12', '16', '20', '24'}
css = re.sub(r'border-radius:(\d+)px(?=[;}])', lambda m: f'border-radius:var(--radius-{m.group(1)})' if m.group(1) in RAD else m.group(0), css)
css = re.sub(r'border-radius:(100|999|9999)px', 'border-radius:var(--radius-full)', css)
css = re.sub(r'(?<![\w.-])1px solid', 'var(--stroke-width) solid', css)
SIZES = {2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 24, 28, 32, 36, 40, 48, 56, 64, 72, 80}
def prep(m):
    n = m.group(1)
    return f'var(--size-{n})' if n.isdigit() and int(n) in SIZES else m.group(0)
parts = re.split(r'(url\(data:[^)]*\))', css)
css = ''.join(p if p.startswith('url(data:') else re.sub(r'(?<![\w.-])(\d+(?:\.\d+)?)px\b', prep, p) for p in parts)
px_left = re.findall(r'(?<![\w.-])\d+(?:\.\d+)?px\b', re.sub(r'url\(data:[^)]*\)', '', css))
report['px_left_count'] = len(px_left)
report['px_left_values'] = {v: px_left.count(v) for v in sorted(set(px_left), key=lambda x: float(x[:-2]))}

# 6) JS 안 인라인 hex (SVG stroke/fill · style) → 토큰
js_unmatched = {}
def jrep_attr(m):
    attr, h = m.group(1), full(m.group(2).lower())
    if h in hexmap:
        return f'style="{attr}:var({hexmap[h]})"'
    js_unmatched[h] = js_unmatched.get(h, 0) + 1
    return m.group(0)
js = re.sub(r'(stroke|fill)="(#[0-9A-Fa-f]{6})"', jrep_attr, js)
def jrep(m):
    h = full(m.group(0).lower())
    if h in hexmap:
        return f'var({hexmap[h]})'
    js_unmatched[h] = js_unmatched.get(h, 0) + 1
    return m.group(0)
js = re.sub(r'(?<=[:\s(])#[0-9A-Fa-f]{6}\b', jrep, js)
report['hex_unmatched_js'] = js_unmatched

# 7) 가이드 위반 수정 (근거)
GUIDE_FIX = []
# 7-1) DataTable: 셀 세로 정렬 Top (README §6 · DESIGN_LIBRARY §4.7)
css += "\n/* [가이드] DataTable 셀 세로 정렬 Top — README §6 · DESIGN_LIBRARY §4.7 */\n.tr2:not(.head) > .c{align-items:flex-start}\n"
GUIDE_FIX.append('단계별 점검항목 표 셀 세로 정렬 가운데 → Top (README §6)')
# 7-2) Button Radius — Size별 (DESIGN_LIBRARY §4.3, 2026-12-11 확정): 이 화면 .btn 은 xsmall(24) → Radius/4R (원본 4 유지)
css += "/* [가이드] Button xsmall Radius/4R — DESIGN_LIBRARY §4.3 Button */\n.btn{border-radius:var(--radius-4)}\n"
# 7-3) Result Container 안쪽 여백은 템플릿이 담당 → 화면 스크롤 영역 여백 중복 제거
css = css.replace('.scroll{flex:1;overflow:auto;padding:var(--size-16) var(--size-24) var(--size-24)}', '.scroll{flex:1;min-height:0}')
GUIDE_FIX.append('Result Container 안쪽 여백 중복(템플릿 + 화면) 제거 → 표준 레이아웃과 같은 위치')
# 7-4) Toast 580 고정 폭 (README §5 · DESIGN_LIBRARY §4.6 Toast)
css += "/* [가이드] Toast 580 고정 · Container 상단 10 가운데 — README §5 */\n.toast{width:calc(var(--size-80) * 7 + var(--size-20));min-width:0}\n"
GUIDE_FIX.append('Toast 폭 내용 맞춤(최소 580) → 580 고정 (README §5)')
# 7-5) Popup: Shadow 없음 · 딤 Bg/Common/Dimmed (README §5 · DESIGN_LIBRARY §4.6 Popup)
css = css.replace(';box-shadow:0 var(--size-12) var(--size-32) rgba(16,24,40,.16)}', '}')
css = css.replace('background:var(--transparent-black-40)}', 'background:var(--bg-common-dimmed)}', 1)
GUIDE_FIX.append('변경 이력 팝업 그림자 제거 · 딤을 Bg/Common/Dimmed 토큰으로 (README §5)')
report['guide_fix'] = GUIDE_FIX

open(W + 'screen_part.css', 'w', encoding='utf-8').write(css)
open(W + 'screen_part.js', 'w', encoding='utf-8').write(js)
open(W + 'screen_part.html', 'w', encoding='utf-8').write(html)
json.dump(report, open(W + 'report.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print(json.dumps({k: (len(v) if isinstance(v, dict) else v) for k, v in report.items()}, ensure_ascii=False))
