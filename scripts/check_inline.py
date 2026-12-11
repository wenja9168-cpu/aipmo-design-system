#!/usr/bin/env python3
"""화면 HTML이 인라인 단일 파일인지 검사 — 외부 파일 · 네트워크 참조가 있으면 실패 (screens/README.md 규칙 4)

  python3 scripts/check_inline.py                 # screens/**/index.html 전체
  python3 scripts/check_inline.py <html> [...]    # 지정 파일 (워싱 결과 · 다운로드 전달본 등)

허용: data: URI · #앵커 · javascript: · JS 템플릿 문자열(${...}) 안의 값.
금지: 상대·절대 경로나 http(s) 로 불러오는 <script src> · <link href> · <img src> · CSS url() · @import · 웹폰트 CDN.
"""
import glob, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OK = ('data:', '#', 'javascript:', 'mailto:', 'tel:')
# <a href> 는 이동 링크라 검사하지 않는다 (화면 간 이동은 screen.json links)
TAG = re.compile(r'<(script|link|img|iframe|source|video|audio|embed|object|image|use)\b[^>]*?\b(src|href|xlink:href|data)\s*=\s*["\']([^"\']+)["\']', re.I)
URL = re.compile(r'url\(\s*["\']?([^"\')]+)')
IMP = re.compile(r'@import\b[^;]+;')


def check(path):
    h = open(path, encoding='utf-8').read()
    bad = []
    for m in TAG.finditer(h):
        u = m.group(3).strip()
        if not u.startswith(OK) and '${' not in u:
            bad.append(f'<{m.group(1)} {m.group(2)}="{u[:70]}">')
    for m in URL.finditer(h):
        u = m.group(1).strip()
        if not u.startswith(OK) and '${' not in u:
            bad.append(f'url({u[:70]})')
    bad += [m.group(0)[:70] for m in IMP.finditer(h)]
    return bad


def main(args):
    files = args or sorted(glob.glob(os.path.join(ROOT, 'screens', '**', 'index.html'), recursive=True))
    fail = 0
    for f in files:
        bad = check(f)
        name = os.path.relpath(f, ROOT) if f.startswith(ROOT) else f
        if bad:
            fail += 1
            print(f'✗ {name} — 외부 참조 {len(bad)}건')
            for b in bad[:10]:
                print('   ', b)
        else:
            print(f'✓ {name} — 인라인 단일 파일')
    return 1 if fail else 0


if __name__ == '__main__':
    sys.exit(main(sys.argv[1:]))
