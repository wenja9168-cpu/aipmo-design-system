#!/usr/bin/env python3
"""저장된 화면 하나를 다시 빌드한다 — screens/<…>/screen.json 기준

  python3 scripts/build_screen.py "screens/[수행RM]/설정/PM Monthly · 직책자 Dashboard 설정"          # 결과를 확인용 경로에 씀
  python3 scripts/build_screen.py <화면 폴더> --write                                             # index.html 덮어쓰기 (사용자 확인 후에만)

- 레이아웃 템플릿은 screen.json 의 layout_commit 시점 파일을 git 에서 꺼내 쓴다 → 레이아웃 키트가 바뀌어도 이 화면은 변하지 않는다.
- frozen=true 화면은 --write 에 --confirmed 를 함께 줘야 한다 (README 규칙: 수정 전 사용자에게 다시 묻는다).
"""
import json, os, re, subprocess, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def build(folder):
    meta = json.load(open(os.path.join(folder, 'screen.json'), encoding='utf-8'))
    src_dir = os.path.join(folder, 'src')
    sys.path.insert(0, src_dir)
    ICONS = {}
    if os.path.exists(os.path.join(src_dir, 'icons.py')):
        from icons import ICONS  # noqa: E402  (화면별 아이콘 사본)
    src = subprocess.run(['git', '-C', ROOT, 'show', f'{meta["layout_commit"]}:layout/aipmo_layout_template.html'],
                         check=True, capture_output=True).stdout.decode('utf-8')
    rd = lambda n: open(os.path.join(src_dir, n), encoding='utf-8').read()
    css, html, js = rd('screen_part.css'), rd('screen_part.html'), rd('screen_part.js')
    for k, v in ICONS.items():
        html = html.replace('{{%s}}' % k, v)
    assert '{{' not in html
    m = '/* ===== [작업 슬롯] 화면 스타일은 이 아래에 추가 ===== */'
    assert src.count(m) == 1
    i = src.index(m) + len(m); j = src.index('</style>', i)
    src = src[:j] + '\n' + css + '\n' + src[j:]
    a = src.index('<!-- ===== [작업 슬롯] Result Container'); b = src.index('<!-- ===== [작업 슬롯 끝] ===== -->')
    if meta['build'].get('wrap_result_container'):
        html = f'<section class="ResultContainer" id="resultContainer" aria-label="{meta["build"]["header_tab"]}">\n' + html + '\n</section>\n'
    src = src[:a] + f'<!-- ===== [작업 슬롯] Result Container — {meta["build"]["slot_label"]} ===== -->\n' + html + src[b:]
    badge = meta['build'].get('htit_badge')
    if badge:
        t = '<span class="tx">포스코ICT 스마트팩토리 AI 통합 플랫폼</span>'
        assert src.count(t) == 1
        src = src.replace(t, t + f'\n        <span class="badge-or">{badge}</span>')
    tab_label = meta['build'].get('header_tab')
    if tab_label:
        ht0 = re.search(r'<div class="Header-Tab" role="tablist".*?</div>', src, re.S).group(0)
        home = re.search(r'<button[^>]*id="htab0".*?</button>', ht0, re.S).group(0)
        home2 = home.replace(' is-on', '').replace('aria-selected="true"', 'aria-selected="false"').replace('tabindex="0"', 'tabindex="-1"')
        tab = (f'<button type="button" class="Header-Item-Tab is-on" role="tab" id="htab1" aria-selected="true" aria-controls="resultContainer" tabindex="0">'
               f'<span class="Header-Item-Tab__text" data-text="{tab_label}">{tab_label}</span></button>')
        src = src.replace(ht0, '<div class="Header-Tab" role="tablist" aria-label="화면 탭"><span class="Header-Tab__indicator" aria-hidden="true"></span>' + home2 + tab + '</div>')
    k = src.rindex('</body>')
    icons_js = ('window.WASH_ICON = ' + json.dumps(ICONS, ensure_ascii=False) + ';\n') if ICONS else ''
    src = src[:k] + '<script>\n' + icons_js + js + '\n</script>\n' + src[k:]
    src = re.sub(r'<title>.*?</title>', f'<title>{meta["build"]["title"]}</title>', src, count=1)
    return meta, src


if __name__ == '__main__':
    folder = sys.argv[1].rstrip('/')
    _m = json.load(open(os.path.join(folder, 'screen.json'), encoding='utf-8'))
    if _m.get('build', {}).get('mode') == 'standalone':
        sys.exit('standalone 화면입니다 (src 소스 없이 완성 HTML로 저장). 다시 빌드하지 않습니다. index.html 을 직접 고치고 check_inline.py 로 검사하세요.')
    meta, out = build(folder)
    if '--write' in sys.argv:
        if meta.get('frozen') and '--confirmed' not in sys.argv:
            sys.exit('frozen 화면입니다. 사용자에게 수정 여부를 다시 확인한 뒤 --confirmed 를 붙이세요.')
        path = os.path.join(folder, 'index.html')
    else:
        path = os.path.join(os.environ.get('TMPDIR', '/tmp'), 'screen_build_check.html')
    open(path, 'w', encoding='utf-8').write(out)
    same = os.path.exists(os.path.join(folder, 'index.html')) and open(os.path.join(folder, 'index.html'), encoding='utf-8').read() == out
    print('written', path, len(out), '· index.html과 동일' if same else '· index.html과 다름')
    # 규칙 4: 인라인 단일 파일 검사
    sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
    from check_inline import check  # noqa: E402
    bad = check(path)
    if bad:
        sys.exit('✗ 외부 참조 %d건 — 인라인 단일 파일이 아닙니다: %s' % (len(bad), ', '.join(bad[:5])))
