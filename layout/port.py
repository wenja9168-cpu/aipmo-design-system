"""checklist_v13_confirm.html 의 LNB · Header(htit/Stepper) · Chat 영역을 그대로 옮겨오고
CSS 색상 hex는 tokens.css 변수로 치환한다. (이미지 에셋 = Figma export data URI 그대로)"""
import re, os

SRC = os.environ.get('AIPMO_LAYOUT_REF', os.path.join(os.path.dirname(os.path.abspath(__file__)), 'reference', 'checklist_v13_confirm.html'))
TOK = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'design-system', 'tokens', 'tokens.css')

src = open(SRC, encoding='utf-8').read()
L = src.split('\n')
tok = open(TOK, encoding='utf-8').read()


def lines(a, b):  # 1-based inclusive file lines
    return '\n'.join(L[a - 1:b])


def block(start, end_tag):
    i = src.index(start)
    j = src.index(end_tag, i) + len(end_tag)
    return src[i:j]


# ---------- markup ----------
NAV = block('<nav class="lnb">', '</nav>')
HTIT = block('<header class="htit">', '</header>')
DRAG = block('<div class="dragbar"', '</div></div>')
CHAT = block('<aside class="chat"', '</aside>')
# 레이아웃 스크립트 3종 (너비 조절 · Chat 접기/펼치기 · LNB 펼치기/접기)
scripts = re.findall(r'<script>(.*?)</script>', src, re.S)
SCRIPTS = scripts[1:4]

# ---------- css ----------
css = '\n'.join([lines(22, 36), lines(39, 111), lines(627, 637), lines(648, 719), lines(438, 441)])
css = css.replace('background:linear-gradient(180deg,#f5f7fb 0%,#eef1f7 100%)', 'background:var(--bg-common-normal)')
css = css.replace('height:100vh;', 'height:100vh;min-width:var(--layout-min-width);')

# 원본 로컬 변수 → tokens.css
VARMAP = {'--n900': '--neutral-900', '--n800': '--neutral-800', '--n700': '--neutral-700', '--n600': '--neutral-600',
          '--n400': '--neutral-400', '--n300': '--neutral-300', '--n250': '--neutral-250', '--n200': '--neutral-200',
          '--n150': '--neutral-150', '--line': '--neutral-100', '--n50': '--neutral-20', '--p50': '--primary-50',
          '--p100': '--primary-100', '--p400': '--primary-400', '--p500': '--primary-500', '--green600': '--green-600',
          '--green50': '--green-50', '--green': '--green-500', '--orange50': '--orange-50', '--orange': '--orange-500',
          '--red50': '--red-50', '--red': '--red-500'}
for k in sorted(VARMAP, key=len, reverse=True):
    css = re.sub(r'var\(' + re.escape(k) + r'([,)])', 'var(' + VARMAP[k] + r'\1', css)

# hex → 같은 값의 Atomic 토큰
hexmap = {}
for name, val in re.findall(r'(--[a-z0-9-]+):\s*(#[0-9A-Fa-f]{6})\s*;', tok):
    hexmap.setdefault(val.lower(), name)
def full(h):
    h = h.lower()
    return '#' + ''.join(c * 2 for c in h[1:]) if len(h) == 4 else h
UNMATCHED = {}
# 정확히 같은 값이 없는 원본 hex → 가장 가까운 Atomic 토큰 (보고 대상)
NEAR = {'#0066ff':'--blue-500','#23acfa':'--cyan-400','#eef1f5':'--neutral-100','#e2e7f4':'--neutral-150','#e9edf6':'--neutral-100'}
APPROX = {}
def rep(m):
    h = full(m.group(0))
    if h in hexmap:
        return f'var({hexmap[h]})'
    if h in NEAR:
        APPROX[h] = NEAR[h]
        return f'var({NEAR[h]})'
    UNMATCHED[h] = UNMATCHED.get(h, 0) + 1
    return m.group(0)
# url(data:...) 안은 건드리지 않음
css = re.sub(r'#[0-9A-Fa-f]{6}\b|#[0-9A-Fa-f]{3}\b', rep, css)

# 1920 고정 px → 레이아웃 Scale 토큰 (1536/1300 브레이크포인트 자동 대응)
css = css.replace('.lnb{width:60px;', '.lnb{width:var(--scale-lnb-fold);')
css = css.replace('.app.lnb-on .lnb{width:256px}', '.app.lnb-on .lnb{width:var(--scale-lnb-expand)}')
css = css.replace('.chat{width:512px;', '.chat{width:var(--scale-chat-small);')
css = css.replace('.ans{display:flex;gap:6px;padding-right:56px}', '.ans{display:flex;gap:6px;padding-right:var(--scale-chat-padding-answer)}')
CSS = css

# Chat 너비 breakpoint: 고정 512/616/718 → 현재 해상도의 --scale-chat-* 값
SCRIPTS[0] = SCRIPTS[0].replace(
    "const BP = [{k:'S', n:'Small', w:512}, {k:'M', n:'Medium', w:616}, {k:'L', n:'Large', w:718}];\n  const MIN = BP[0].w, MAX = BP[BP.length-1].w, KEY = 'aipmo.chatWidth';",
    "const cssPx = n => parseFloat(getComputedStyle(document.documentElement).getPropertyValue(n)) || 0;\n"
    "  const BP = [{k:'S', n:'Small'}, {k:'M', n:'Medium'}, {k:'L', n:'Large'}];\n"
    "  const readBP = () => { BP[0].w = cssPx('--scale-chat-small'); BP[1].w = cssPx('--scale-chat-medium'); BP[2].w = cssPx('--scale-chat-large'); MIN = BP[0].w; MAX = BP[2].w; };\n"
    "  let MIN, MAX; const KEY = 'aipmo.chatStep'; readBP();")
assert "cssPx('--scale-chat-small')" in SCRIPTS[0], 'chat BP patch failed'

s = SCRIPTS[0]
s = s.replace("if (save) { try { localStorage.setItem(KEY, String(w)); } catch(_){} }",
              "h.setAttribute('aria-valuemin', MIN); h.setAttribute('aria-valuemax', MAX);\n    if (save) { try { localStorage.setItem(KEY, String(BP.indexOf(nearest(w)))); } catch(_){} }")
s = s.replace("let saved = MIN; try { const v = +localStorage.getItem(KEY); if (BP.some(b => b.w === v)) saved = v; } catch(_){}\n  apply(saved, false);",
              "let saved = MIN; try { const v = localStorage.getItem(KEY); if (v !== null && BP[+v]) saved = BP[+v].w; } catch(_){}\n  apply(saved, false);\n"
              "  // 해상도 브레이크포인트(1536/1300)가 바뀌면 같은 단계(S/M/L)의 새 너비로 다시 맞춤\n"
              "  ['(max-width:1919px)','(max-width:1535px)'].forEach(q => matchMedia(q).addEventListener('change', () => { const i = BP.indexOf(nearest(cur)); readBP(); apply(BP[i].w, false); }));")
assert 'matchMedia' in s and "BP.indexOf(nearest(w))" in s, 'chat persist patch failed'
SCRIPTS[0] = s

CSS = CSS.replace('width:256px;display:flex;flex-direction:column;opacity:0', 'width:var(--scale-lnb-expand);display:flex;flex-direction:column;opacity:0')
for a, b in {'font-size:13px':'font-size:var(--font-size-b4)','font-size:11px':'font-size:var(--font-size-c2)','font-size:9px':'font-size:var(--font-size-c3)','999px':'var(--radius-full)','solid 1px':'solid var(--stroke-width)'}.items():
    CSS = CSS.replace(a, b)
CSS = re.sub(r'(?<![\w.-])1px solid', 'var(--stroke-width) solid', CSS)

# 정의된 Size 단계(2~80)와 같은 px 값은 Library Size 변수로 (값 동일 · 기계 치환)
SIZES = {2,4,6,8,10,12,14,16,18,20,24,28,32,36,40,48,56,64,72,80}
def pxrep(m):
    n = m.group(1)
    return f'var(--size-{n})' if n.isdigit() and int(n) in SIZES else m.group(0)
_parts = re.split(r'(url\(data:[^)]*\))', CSS)
CSS = ''.join(p if p.startswith('url(data:') else re.sub(r'(?<![\w.-])(\d+(?:\.\d+)?)px\b', pxrep, p) for p in _parts)
PX_LEFT = re.findall(r'(?<![\w.-])\d+(?:\.\d+)?px\b', re.sub(r'url\(data:[^)]*\)', '', CSS))

# Header: 이 화면 데이터에 없는 O/R 배지는 제외, Stepper 인라인 hex → 토큰
HTIT = HTIT.replace('<span class="badge-or">O/R 프로젝트</span>', '')
for a, b in {'#005cff': 'var(--blue-500)', '#7f22fe': 'var(--purple-500)', '#dd9f28': 'var(--yellow-600)'}.items():
    HTIT = HTIT.replace(a, b)
INLINE_HEX = re.findall(r'color:(#[0-9a-fA-F]{6})', HTIT)
