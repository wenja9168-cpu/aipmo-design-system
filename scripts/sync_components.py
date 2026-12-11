#!/usr/bin/env python3
"""Figma Design Library(v2.0) 컴포넌트 → design-system/components/*.md 매핑·갱신

입력: design-system/figma/components.json  (scripts/figma_inventory.js 를 Figma MCP use_figma 로 실행한 결과)
출력:
  - design-system/components/<문서>.md 의 자동 생성 구역 (<!-- figma-sync:start --> ~ <!-- figma-sync:end -->)
    · 사람이 쓴 내용(용도 · 규칙 · 예시)은 건드리지 않는다.
    · 문서가 없으면 Figma 사실만 담은 뼈대를 새로 만들고, 판단 항목은 [확인 필요]로 둔다.
  - design-system/components/icons.md (아이콘 목록)
  - design-system/index.md 의 자동 생성 구역 (컴포넌트 → 문서 매핑표)

사용:
  python3 scripts/sync_components.py           # 갱신
  python3 scripts/sync_components.py --check   # 바뀔 내용이 있으면 종료코드 1 (CI·리뷰용)

규칙:
  - 아래 FAMILIES 에 없는 새 Figma 컴포넌트는 '미분류'로 index.md 에 올리고 종료코드 2 로 알린다.
    임의로 문서를 고르지 말고 FAMILIES 에 추가한 뒤 다시 실행한다.
"""
import json, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
INV = os.path.join(ROOT, 'design-system', 'figma', 'components.json')
COMP_DIR = os.path.join(ROOT, 'design-system', 'components')
INDEX = os.path.join(ROOT, 'design-system', 'index.md')
START, END = '<!-- figma-sync:start -->', '<!-- figma-sync:end -->'

# (문서 파일, 문서 제목, 한 줄 설명, [이름 접두어...])  — 가장 긴 접두어가 이긴다
FAMILIES = [
    ('logo.md', 'Logo', '서비스 로고', ['Logo']),
    ('button.md', 'Button', 'Variant · Color · Size 허용값, Primary 1개 규칙, Color별 토큰', ['Button']),
    ('header.md', 'Header (Header/Tit · Header/Tab)', '상단 타이틀 · 열린 사업기회 탭 · 버튼 영역', ['Header']),
    ('tab.md', 'Tab', 'Round · Divider · Square · Underline 탭', ['Tab']),
    ('date-picker.md', 'DatePicker', 'Single · Multi(기간) 날짜 선택', ['DatePicker']),
    ('toggle-switch.md', 'ToggleSwitch', '즉시 적용 스위치', ['ToggleSwitch']),
    ('segment-switch.md', 'SegmentSwitch', '2개 보기 전환', ['SegmentSwitch']),
    ('radio.md', 'Radio', '단일 선택', ['Radio']),
    ('checkbox.md', 'CheckBox', '다중 선택', ['CheckBox']),
    ('stepper.md', 'Stepper', '사업 단계(영업 · 입찰 · 계약 · 수행) 표시', ['Stepper', '.Base/Stepper']),
    ('data-table.md', 'DataTable', '테이블 타입, 셀 Type, 행 상태 토큰, AI 비정형 셀 규칙', ['Table', 'CellFloating', 'DragDrop/Table']),
    ('tooltip.md', 'Tooltip', '보조 설명 말풍선 · 커서 툴팁', ['Tooltip', 'cursor tooltip']),
    ('top-navigation.md', 'TopNavigation', '상단 그래프 범례형 내비게이션', ['TopNavigation']),
    ('depthbar.md', 'Depthbar', '단계(Depth) 경로 표시', ['Item/Depthbar']),
    ('text.md', 'Text · Bullet · List', '타이틀 · 설명 · 날짜 · 이력 텍스트 묶음, Bullet, Treemenu', ['Text', 'Bullet', 'List', 'Treemenu']),
    ('utilities.md', 'Utilities (Divider · Drag · Scroll · Gradient)', '구분선 · 드래그 핸들 · 스크롤 · 그라데이션', ['Divider', 'Drag', 'drag', 'Scroll', 'Gradient']),
    ('empty-state.md', 'EmptyState', '데이터 없음 상태 (Full · Fit)', ['EmptyState']),
    ('pagination.md', 'Pagination', 'Number(테이블) · Dot', ['Pagination']),
    ('card.md', 'Card · Container · Total', '지표 카드 · 컨테이너 카드 · 합계 표기', ['Card', 'Container/', 'Total']),
    ('loading.md', 'DataLoader · Skeleton', '로딩 · 진행 상태', ['DataLoader', 'Skeleton']),
    ('notification.md', 'Notification', 'Inline · AI · Stack 알림', ['Notification']),
    ('toast.md', 'Toast', '580 고정 폭 토스트', ['Toast']),
    ('tag-badge.md', 'Tag · Badge · State · Chip', '상태 · 분류 표시 요소', ['Tag', 'Badge', 'State', 'Chip', 'Label', 'dot']),
    ('check-list.md', 'CheckList', '체크 항목 목록 (완료 · 위험 · 대기)', ['CheckList']),
    ('modal.md', 'Modal (Popup: Modal / Alert)', 'Width 6종, 20R · Shadow 없음, 하단 2버튼 규칙', ['Alert', 'Popup', '.Base/Popup']),
    ('todo.md', 'Todo (LNB Todo)', 'LNB 할 일 카드 · 목록', ['Todo', 'LNB/Todo']),
    ('lnb.md', 'Lnb', '좌측 내비게이션 (접힘 · 펼침 · 브레이크포인트)', ['Lnb', 'LNB']),
    ('input.md', 'Input', '한 줄 입력 · 멀티 · 검색 · 검증 메시지 · 정보 입력', ['Input']),
    ('text-field.md', 'TextField', '여러 줄 입력', ['TextField']),
    ('select-box.md', 'SelectBox', '드롭다운 선택 (Trigger · Menu)', ['SelectBox']),
    ('login.md', 'LoginContainer', '로그인 영역', ['LoginContainer']),
    ('chat.md', 'Chat (ChatContainer)', 'Chat 컨테이너 · 입력 · 답변 · Hedging · 버튼', ['ChatContainer', 'Chat']),
    ('template.md', 'Template (Banner · ContainerArea)', '배너 · 컨테이너 영역 템플릿', ['Banner', 'ContainerArea']),
    ('floating.md', 'Floating · FloatingGuide', 'FloatingBar · 다운로드 · 참고자료 · 가이드 팝업', ['Floating', 'FloatingGuide', '.Base/FloatingGuide']),
    ('info-card.md', 'Info/Card', '안내 카드', ['Info/']),
    ('file-upload.md', 'FileUpload', '파일 첨부 영역 · 파일 목록', ['FileUpload']),
    ('accordion.md', 'Accordion', 'FAQ · 체크 · 비용 정보 아코디언', ['Accordion', 'Card/Accordion']),
]


# 디자인 시스템 가이드(DESIGN_LIBRARY.md §3 · §4) 기준 묶음 → components/<폴더>/
GROUPS = [
    ('foundation', 'Foundation · Logo · Icon', '§3 Component › Logo · Icon'),
    ('layout', '4.1 Layout', '§4.1 Layout (Header & Tab · ScrollBar · Container · EmptyState)'),
    ('chat', '4.2 ChatContainer', '§4.2 ChatContainer'),
    ('controls', '4.3 Controls', '§4.3 Controls (Button · CheckBox · Radio · Input · TextField · SelectBox · DatePicker · Switch · Tab)'),
    ('navigation', '4.4 Navigation', '§4.4 Navigation (Stepper · Pagination) · §3 Navigation (LNB · Todo)'),
    ('data-display', '4.5 DataDisplay', '§4.5 DataDisplay (DataTable · Card · Label · Chip · Tag & Badge · FloatingBar)'),
    ('feedback', '4.6 Feedback', '§4.6 Feedback (Popup · Tooltip · Toast · Notification · DataLoader · Skeleton)'),
    ('template', 'Template', '§3 Component › Template'),
]
GROUP_OF = {
    'logo.md': 'foundation', 'icons.md': 'foundation',
    'header.md': 'layout', 'utilities.md': 'layout', 'empty-state.md': 'layout',
    'chat.md': 'chat',
    'button.md': 'controls', 'checkbox.md': 'controls', 'radio.md': 'controls', 'input.md': 'controls', 'text-field.md': 'controls',
    'select-box.md': 'controls', 'date-picker.md': 'controls', 'toggle-switch.md': 'controls', 'segment-switch.md': 'controls',
    'tab.md': 'controls', 'login.md': 'controls',
    'stepper.md': 'navigation', 'pagination.md': 'navigation', 'top-navigation.md': 'navigation', 'depthbar.md': 'navigation',
    'lnb.md': 'navigation', 'todo.md': 'navigation',
    'data-table.md': 'data-display', 'card.md': 'data-display', 'tag-badge.md': 'data-display', 'text.md': 'data-display', 'floating.md': 'data-display',
    'modal.md': 'feedback', 'tooltip.md': 'feedback', 'toast.md': 'feedback', 'notification.md': 'feedback', 'loading.md': 'feedback', 'check-list.md': 'feedback',
    'template.md': 'template', 'info-card.md': 'template', 'file-upload.md': 'template', 'accordion.md': 'template',
}


def doc_path(fname):
    return os.path.join(COMP_DIR, GROUP_OF[fname], fname)


def family_of(name):
    best, blen = None, -1
    for fam in FAMILIES:
        for p in fam[3]:
            ok = name == p or (name.startswith(p) and (p.endswith('/') or name[len(p)] in '/( '))
            if ok and len(p) > blen:
                best, blen = fam, len(p)
    return best


def node_url(fid, nid):
    return f'https://www.figma.com/design/{fid}/?node-id={nid.replace(":", "-")}' if nid else ''


def fmt_props(props):
    var, other = [], []
    for p in props:
        if '=' in p:
            k, v = p.split('=', 1)
            var.append(f'`{k.strip()}`: ' + ' · '.join(f'`{x}`' for x in v.split('|')))
        else:
            k, t = p.rsplit(':', 1)
            other.append(f'`{k.strip()}`({ {"bool": "표시", "text": "문구", "swap": "아이콘 교체"}.get(t, t) })')
    return '<br>'.join(var + ([', '.join(other)] if other else [])) or '—'


def auto_block(fam, comps, inv):
    lines = [START,
             '## Figma 컴포넌트 매핑 (자동 생성)',
             '',
             f'> `scripts/sync_components.py`가 Figma Design Library(v2.0) 추출본(`design-system/figma/components.json`, {inv["extracted"]})으로 만든 구역입니다. 직접 고치지 말고 Figma를 고친 뒤 다시 추출합니다.',
             '> 🔒 = 단독으로 쓰지 않는 내부 부품(Item · .Base). 화면에는 상위 컴포넌트 인스턴스를 씁니다.',
             '',
             '| 컴포넌트 | 변형 | 속성 (Variant · 그 밖의 속성) | Figma |',
             '|---|---|---|---|']
    for c in comps:
        internal = c['section'] == '🔒Item' or c['name'].startswith('.Base') or '/Item/' in c['name']
        nm = ('🔒 ' if internal else '') + f'`{c["name"]}`'
        url = node_url(inv['file'], c['id'])
        lines.append(f'| {nm} | {c["variants"]} | {fmt_props(c["props"])} | [{c["id"]}]({url}) |')
    descs = [c for c in comps if c.get('description')]
    if descs:
        lines += ['', '**Figma 설명**', '']
        lines += [f'- `{c["name"]}`: {c["description"]}' for c in descs]
    lines.append(END)
    return '\n'.join(lines)


def skeleton(fam):
    return (f'# Component Contract · {fam[1]}\n\n'
            f'> 기준: [docs/DESIGN_LIBRARY.md](../../../docs/DESIGN_LIBRARY.md) {dict((g[0], g[2]) for g in GROUPS)[GROUP_OF[fam[0]]]} · Figma Design Library(v2.0) › 🛠️ Component\n'
            '> 값이 이 문서와 다르면 `DESIGN_LIBRARY.md`를 따릅니다. `[확인 필요]`는 아직 정해지지 않은 항목이며 임의로 채우지 않습니다.\n\n'
            '## 1. 언제 쓰는가\n\n`[확인 필요]` — `DESIGN_LIBRARY.md` 해당 절과 디자인 검토 후 작성합니다.\n\n'
            '## 2. 규칙\n\n`[확인 필요]`\n\n'
            '## 3. HTML\n\n`[확인 필요: 퍼블리싱 클래스 규칙 확정]` — DESIGN.md 확인 필요 표 「HTML 클래스 규칙」\n\n'
            f'{START}\n{END}\n')


def put_block(text, block):
    if START in text and END in text:
        return re.sub(re.escape(START) + r'.*?' + re.escape(END), lambda m: block, text, flags=re.S)
    return text.rstrip('\n') + '\n\n' + block + '\n'


def main():
    check = '--check' in sys.argv
    inv = json.load(open(INV, encoding='utf-8'))
    groups, unmapped = {f[0]: [] for f in FAMILIES}, []
    for c in inv['comps']:
        fam = family_of(c['name'])
        (groups[fam[0]] if fam else unmapped).append(c)
    changed, status = [], {}

    def write(path, new):
        old = open(path, encoding='utf-8').read() if os.path.exists(path) else None
        if old != new:
            changed.append(os.path.relpath(path, ROOT))
            if not check:
                open(path, 'w', encoding='utf-8').write(new)

    for fam in FAMILIES:
        comps = groups[fam[0]]
        if not comps:
            continue
        path = doc_path(fam[0])
        os.makedirs(os.path.dirname(path), exist_ok=True)
        base = open(path, encoding='utf-8').read() if os.path.exists(path) else skeleton(fam)
        status[fam[0]] = '`[확인 필요]`' if '## 1. 언제 쓰는가\n\n`[확인 필요]`' in base.split(START)[0] else '작성됨'
        write(path, put_block(base, auto_block(fam, comps, inv)))

    # icons.md
    ic = inv['icons']
    cats = {}
    for n, i in ic:
        k = '/'.join(n.split('/')[:3]) if n.count('/') >= 3 else n.rsplit('/', 1)[0]
        cats.setdefault(k, []).append(n.split('/')[-1] if n.count('/') >= 3 else n.rsplit('/', 1)[-1])
    ib = [START, '## 아이콘 목록 (자동 생성)', '',
          f'> Figma Design Library(v2.0) 🛠️ Component 페이지의 아이콘 {len(ic)}개 ({inv["extracted"]} 추출). 여기에 없는 아이콘은 만들지 말고 디자인에 요청합니다.', '',
          '| 묶음 | 개수 | 이름 |', '|---|---|---|']
    for k, v in cats.items():
        ib.append(f'| `{k}` | {len(v)} | ' + ' · '.join(f'`{x}`' for x in v) + ' |')
    ib.append(END)
    ipath = doc_path('icons.md')
    ibase = open(ipath, encoding='utf-8').read() if os.path.exists(ipath) else (
        '# Component Contract · Icon\n\n> 기준: README §2 아이콘 · [docs/DESIGN_LIBRARY.md](../../../docs/DESIGN_LIBRARY.md) §3 아이콘 구현 규칙\n\n'
        '- 디자인에서 전달한 SVG 원본만 씁니다. 다른 아이콘 라이브러리로 대체하거나 path를 수정하지 않습니다.\n'
        '- 사이즈 8 / 10 / 12 / 16 / 24 · 선 두께 0.76 · Round cap · Mono는 `currentColor`.\n\n' + START + '\n' + END + '\n')
    write(ipath, put_block(ibase, '\n'.join(ib)))

    # index.md 매핑표
    rows = [START, '### 전체 컴포넌트 매핑 (자동 생성)', '',
            f'> Figma Design Library(v2.0) 컴포넌트 {len(inv["comps"])}개 · 아이콘 {len(ic)}개 → 디자인 시스템 가이드별 계약 문서 ({inv["extracted"]} 추출 · `python3 scripts/sync_components.py`). 「사용 규칙」이 `[확인 필요]`인 문서는 Figma 속성만 확정이고 사용 규칙은 아직 정해지지 않았습니다.']
    for gid, gtitle, gref in GROUPS:
        rows += ['', f'#### {gtitle} — `components/{gid}/`', '', f'기준: `DESIGN_LIBRARY.md` {gref}', '',
                 '| 문서 | 컴포넌트 | Figma 컴포넌트 | 개수 | 사용 규칙 |', '|---|---|---|---|---|']
        for fam in FAMILIES:
            comps = groups[fam[0]]
            if not comps or GROUP_OF[fam[0]] != gid:
                continue
            names = ' · '.join(f'`{c["name"]}`' for c in comps if not (c['section'] == '🔒Item' or c['name'].startswith('.Base') or '/Item/' in c['name']))
            rows.append(f'| [{fam[0]}](components/{gid}/{fam[0]}) | {fam[1]} | {names or "—"} | {len(comps)} | {status[fam[0]]} |')
        if gid == 'foundation':
            rows.append(f'| [icons.md](components/foundation/icons.md) | Icon | 아이콘 {len(ic)}개 | {len(ic)} | 작성됨 (README §2) |')
    if unmapped:
        rows += ['', '**미분류 (FAMILIES에 추가 필요)**: ' + ' · '.join(f'`{c["name"]}`' for c in unmapped)]
    rows.append(END)
    write(INDEX, put_block(open(INDEX, encoding='utf-8').read(), '\n'.join(rows)))

    print(('바뀔 파일' if check else '갱신한 파일') + f' {len(changed)}개')
    for p in changed:
        print('  ', p)
    if unmapped:
        print('미분류 컴포넌트:', ', '.join(c['name'] for c in unmapped))
        sys.exit(2)
    if check and changed:
        sys.exit(1)


if __name__ == '__main__':
    main()
