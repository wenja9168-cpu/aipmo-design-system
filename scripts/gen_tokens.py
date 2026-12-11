import re, sys
src = open(sys.argv[1], encoding='utf-8').read()
def section(start, end):
    a = src.index(start); b = src.index(end, a); return src[a:b]
def kebab(s):
    s = re.sub(r'([a-z0-9])([A-Z])', r'\1-\2', s)
    return re.sub(r'[\s/_]+', '-', s).lower()
def val(v):
    v = v.strip().strip('`')
    m = re.match(r'#([0-9A-Fa-f]{6})\s*/\s*(\d+)%', v)
    if m:
        h = m.group(1); r, g, b = (int(h[i:i+2], 16) for i in (0, 2, 4))
        a = int(m.group(2)) / 100
        return f'rgba({r},{g},{b},{a:g})'
    return v
out = []
P = out.append
P('/* AiPMO Design System tokens — 기준: docs/DESIGN_LIBRARY.md (최종 수정 2026-12-04)')
P(' * 자동 생성: scripts/gen_tokens.py. 직접 수정하지 말고 DESIGN_LIBRARY.md를 고친 뒤 다시 생성합니다.')
P(' * 이름 규칙: Figma 이름의 / 와 대문자 경계를 - 로 바꾸고 소문자로 씁니다.')
P(' *   Primary/500 → --primary-500 · Fg/Label/Normal → --fg-label-normal · Bg/Button/AlternativeHover → --bg-button-alternative-hover')
P(' * 사용: Semantic 우선, 맞는 Semantic이 없을 때 Atomic. 이 파일에 없는 값은 쓰지 않습니다. */')
P(':root {')
# Atomic
atom = section('### 2.1 Color Atomic', '### 2.2 Color Semantic')
P('  /* ── Color · Atomic (§2.1) ── */')
for fam, body in re.findall(r'#### (\w+)\n(.*?)(?=\n#### |\Z)', atom, re.S):
    if fam in ('Transparent', 'Opacity'): continue
    for step, hexv in re.findall(r'^\| (\d+)[^|]*\| `(#[0-9A-Fa-f]{6})` \|', body, re.M):
        P(f'  --{fam.lower()}-{step}: {hexv};')
for name, v in re.findall(r'^\| `(Transparent/[^`]+)` \| `([^`]+)` \|', atom, re.M):
    P(f'  --{kebab(name)}: {val(v)};')
# Semantic
sem = section('### 2.2 Color Semantic', '#### Gradient')
P('\n  /* ── Color · Semantic (§2.2) ── */')
grad_map = {'Stroke/Brand/AI': 'var(--gradient-stroke-ai)', 'Stroke/Button/Primary': 'var(--gradient-stroke-btn-primary)',
            'Bg/Button/Primary': 'var(--gradient-btn-primary)', 'Bg/Button/PrimaryHover': 'var(--gradient-btn-primary-hover)'}
for name, v in re.findall(r'^\| `((?:Fg|Bg|Stroke)/[^`]+)` \| ([^|]+)\|', sem, re.M):
    v = v.strip()
    if name in grad_map: v = grad_map[name]
    elif name.startswith('Bg/Gradient/'): v = f'var(--gradient-{kebab(name.split("/")[-1])})'
    elif 'Gradient' in v: continue
    else: v = val(v.split('+')[0])
    P(f'  --{kebab(name)}: {v};')
# Gradient (CSS block already in doc)
g = re.search(r'```css\n:root \{\n(.*?)\n\}\n```', section('#### Gradient', '### 2.3 Typography'), re.S).group(1)
P('\n  /* ── Gradient (§2.2 Gradient) ── */')
P(g)
# Typography
P('\n  /* ── Typography (§2.3) ── */')
P("  --font-family: 'Pretendard Variable', Pretendard, -apple-system, sans-serif;")
typo = section('### 2.3 Typography', '### 2.4 Shape')
for grp, lvl, size, lh in re.findall(r'^\| (\w+) \| (\w\d) \| (\d+)px \| (\d+)% \|', typo, re.M):
    P(f'  --font-size-{lvl.lower()}: {size}px;  --line-height-{lvl.lower()}: {int(lh)/100:g};')
# Radius
P('\n  /* ── Radius (§2.4) ── */')
for n, v in re.findall(r'^\| `Radius/(\w+)` \| (\d+) \|', section('### 2.4 Shape', '### 2.5 Shadow'), re.M):
    P(f'  --radius-{n.lower().rstrip("r") if n!="full" else "full"}: {v}px;')
# Shadow
P('\n  /* ── Shadow (§2.5) · Modal(Popup)에는 사용하지 않음 ── */')
def shadow(spec):
    parts = []
    for p in spec.split('+'):
        p = p.strip().strip('`')
        inset = p.startswith('inset'); p = p.replace('inset', '').strip()
        m = re.match(r'(-?\d+) (-?\d+) (\d+) (\d+) #([0-9A-Fa-f]{6}) (\d+)%', p)
        x, y, b, s, h, a = m.groups()
        r, gg, bb = (int(h[i:i+2], 16) for i in (0, 2, 4))
        parts.append(f"{'inset ' if inset else ''}{x}px {y}px {b}px {s}px rgba({r},{gg},{bb},{int(a)/100:g})")
    return ', '.join(parts)
for n, spec in re.findall(r'^\| `(sha\d+)` \| (.+?) \| [^|]+ \|$', section('### 2.5 Shadow', '### 2.6 Spacing'), re.M):
    P(f'  --{n}: {shadow(spec)};')
P('  --shadow-focus: 0 0 0 4px #6DAAFB, 0 0 0 2px #FFFFFF;')
# Spacing
sp = section('### 2.6 Spacing', '### 2.7 Layout Scale')
P('\n  /* ── Spacing (§2.6) ── */')
nums = re.search(r'`Spacing/\{값\}`: ([\d, ]+)', sp).group(1)
for n in [x.strip() for x in nums.split(',')]:
    P(f'  --spacing-{n}: {n}px;')
P('\n  /* ── Layout Scale (§2.7) · 기본 1920 ── */')
scale = section('### 2.7 Layout Scale', '## 3. Component')
rows = re.findall(r'^\| `Scale/([^`]+)` \| ([^|]+) \| ([^|]+) \| ([^|]+) \|', scale, re.M)
def sv(x):
    x = x.strip(); m = re.search(r'Spacing/(\d+)', x)
    if m: return f'var(--spacing-{m.group(1)})'
    m = re.search(r'Radius/(\d+)R', x)
    return f'var(--radius-{m.group(1)})' if m else f'{x}px'
for n, a, b, c in rows:
    P(f'  --scale-{kebab(n)}: {sv(a)};')
P('}')
for bp, idx in (('1919px', 2), ('1535px', 3)):
    P(f'\n/* {"1536" if idx==2 else "1300"} 구간 */')
    P(f'@media (max-width: {bp}) {{\n  :root {{')
    for r in rows:
        P(f'    --scale-{kebab(r[0])}: {sv(r[idx])};')
    P('  }\n}')
print('\n'.join(out))
