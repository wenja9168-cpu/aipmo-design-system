#!/usr/bin/env python3
"""저장 화면 경로 규칙 (screens/README.md · 이름 · 파일)

폴더는 [수행RM] · [사전RM]까지만 만들고, 아래 단계는 '>' 기호로만 표시한다.

  Figma 이름  [수행RM]1depth>2depth>3depth
  화면 파일   screens/[수행RM]/1depth>2depth>3depth.html
  화면 정보   screens/[수행RM]/_meta/1depth>2depth>3depth.json   (screen.json)
  화면 소스   screens/[수행RM]/_src/1depth>2depth>3depth/

'/'처럼 파일 이름에 쓸 수 없는 문자는 ' · '로 바꾼다. 정확한 Figma 이름은 _meta 의 name 에 둔다.
"""
import glob, json, os, re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SCREENS = os.path.join(ROOT, 'screens')


def split_name(name):
    """'[수행RM]설정>A / B' → ('[수행RM]', '설정>A · B')"""
    m = re.match(r'^\s*(\[[^\]]+\])\s*(.*)$', name)
    if not m:
        raise ValueError(f'화면 이름이 [수행RM] · [사전RM]으로 시작하지 않습니다: {name}')
    rest = re.sub(r'\s*[/\\:*?"<|]\s*', ' · ', m.group(2)).strip()  # '>'는 단계 기호라 그대로 둔다
    return m.group(1), rest


def paths(name):
    """Figma 이름 → (html, meta, src) 절대 경로"""
    prod, rest = split_name(name)
    base = os.path.join(SCREENS, prod)
    return (os.path.join(base, rest + '.html'),
            os.path.join(base, '_meta', rest + '.json'),
            os.path.join(base, '_src', rest))


def load(meta_path):
    m = json.load(open(meta_path, encoding='utf-8'))
    html, meta, src = paths(m['name'])
    m['_html'], m['_meta'], m['_src'] = html, meta_path, src
    return m


def all_screens():
    """저장된 화면 전부 (사전RM 먼저, 그다음 Figma 이름순)"""
    items = [load(p) for p in glob.glob(os.path.join(SCREENS, '*', '_meta', '*.json'))]
    items.sort(key=lambda m: (0 if m['name'].startswith('[사전RM]') else 1, m['name']))
    return items


def find(arg):
    """화면 파일 경로 · _meta 경로 · Figma 이름(일부)으로 화면 찾기"""
    a = os.path.abspath(arg)
    hits = [m for m in all_screens() if a in (m['_html'], m['_meta'], m['_src']) or arg in m['name'] or arg in m['_html']]
    if len(hits) != 1:
        raise SystemExit(f'화면을 하나로 찾지 못했습니다 ({len(hits)}개): {arg}')
    return hits[0]


def rel(path):
    return os.path.relpath(path, ROOT)
