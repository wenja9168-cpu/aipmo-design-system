#!/usr/bin/env python3
"""문서 사이트 데이터(site/nav.json · site/screens.json)를 만든다.

    python3 scripts/build_site.py                      # nav.json · screens.json 갱신
    python3 scripts/build_site.py --thumbs             # + 화면 썸네일(site/screens/*.jpg) 다시 촬영 (playwright 필요)
    python3 scripts/build_site.py --preview out.html   # md · 프리뷰 · 화면 데이터를 모두 넣은 단일 미리보기 HTML

- 메뉴 순서와 그룹은 GROUPS에서 정한다. 컴포넌트 폴더는 폴더째 지정하면 그 안의 md를 모두 넣는다.
- 컴포넌트 프리뷰: Figma 원본 렌더 이미지(site/figma/<노드ID>.png, scripts/figma_previews.py 로 받음)를 문서 상단에 그대로 보여준다.
- Figma 링크: design-system/index.md 매핑 표 + design-system/figma/components.json 에서 만든다.
- 화면 템플릿: screens/[수행RM|사전RM]/_meta/*.json 마다 화면 페이지를 만들고, 화면 HTML 을 읽어
  사용 토큰 · 컴포넌트(자동 감지) · 아이콘을 뽑아 site/screens.json 에 적는다.
"""
import base64, collections, hashlib, html, json, re, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "scripts"))
from screens_lib import all_screens  # noqa: E402
SITE = ROOT / "site"

GROUPS = [
    ("시작하기", ["README.md", "DESIGN.md", "design-system/index.md", "CLAUDE.md", "docs/WORK_RULES.md"]),
    ("기준 문서", ["docs/DESIGN_LIBRARY.md", "docs/AiPMO_Design_Library_v2.0.md"]),
    ("Foundation", ["design-system/components/foundation/"]),
    ("Layout", ["design-system/components/layout/", "layout/README.md"]),
    ("Controls", ["design-system/components/controls/"]),
    ("Navigation", ["design-system/components/navigation/"]),
    ("Data Display", ["design-system/components/data-display/"]),
    ("Feedback", ["design-system/components/feedback/"]),
    ("Chat", ["design-system/components/chat/"]),
    ("Template", ["design-system/components/template/"]),
    ("화면 · 운영", ["screens/README.md", "screens/index.md", "design-system/figma/README.md"]),
]
SKIP = ("confirm/", "site/", ".claude/", ".github/")
ORDER = {
    "controls": ["button", "input", "text-field", "select-box", "date-picker", "checkbox", "radio",
                 "toggle-switch", "segment-switch", "tab", "login"],
    "navigation": ["lnb", "top-navigation", "depthbar", "stepper", "pagination", "todo"],
    "data-display": ["data-table", "card", "tag-badge", "text", "floating"],
    "feedback": ["modal", "toast", "tooltip", "notification", "loading", "check-list"],
    "layout": ["header", "empty-state", "utilities"],
    "foundation": ["icons", "logo"],
}
RENAME = {
    "README.md": "필수 규칙",
    "DESIGN.md": "판단 기준",
    "design-system/index.md": "컴포넌트 목차",
    "CLAUDE.md": "AI 작업 규칙",
    "docs/WORK_RULES.md": "작업 방식 · 설계검토 표기",
    "docs/DESIGN_LIBRARY.md": "Design Library v2.0 (최신)",
    "docs/AiPMO_Design_Library_v2.0.md": "Design Library v2.0 (이전본)",
    "layout/README.md": "표준 레이아웃 템플릿",
}

# 사이트에 싣지 않을 화면 (디자인 미완료 등). screen.json 의 name 기준
SCREEN_EXCLUDE = []  # 2026-12-18: 대표 사업기회 선정 및 통합 디자인 완료 → 제외 해제

# 화면에서 컴포넌트를 찾는 규칙: (주석·Figma 이름 정규식, 클래스 정규식)
COMP_RULES = {
    "button": (r"\bButton\b|button\.md", r"^(btn|Button)"),
    "input": (r"\bInput\b", r"^(inp|input)"),
    "text-field": (r"TextField", r"^(textfield)"),
    "select-box": (r"SelectBox", r"^(sel|select)$"),
    "date-picker": (r"DatePicker", r"^dp-"),
    "checkbox": (r"CheckBox", r"^(chk|checkbox)"),
    "radio": (r"\bRadio\b", r"^radio"),
    "toggle-switch": (r"ToggleSwitch", r"^toggle"),
    "segment-switch": (r"SegmentSwitch", r"^seg"),
    "tab": (r"\bTab\b(?!/)", r"^(tabs?|rtabs)$"),
    "header": (r"Header/(Tab|Tit|Item)|\bhtit\b", r"^(Header-|htab|htit)"),
    "lnb": (r"\bLNB\b|\bLnb\b", r"^lnb"),
    "stepper": (r"Stepper", r"^Stepper"),
    "pagination": (r"Pagination", r"^(pagination|page-btn)$"),
    "data-table": (r"DataTable|data-table|Table/Cell", r"^(tbl|table)$"),
    "card": (r"Card/(Outline|Item)|\bCard\b", r"^(card|ccard)$"),
    "tag-badge": (r"\bTag\b|\bBadge\b|\bChip\b", r"^(tag|badge|chip)$"),
    "floating": (r"Floating", r"^floating"),
    "modal": (r"\bModal\b|Popup|팝업", r"^(modal|popup)"),
    "toast": (r"\bToast\b", r"^toast"),
    "tooltip": (r"Tooltip", r"^tooltip"),
    "notification": (r"Notification", r"^(noti|notification)"),
    "loading": (r"Skeleton|DataLoader", r"^(skeleton|spinner|loader)"),
    "empty-state": (r"EmptyState", r"^empty"),
    "chat": (r"\bChat\b|Chat/", r"^chat"),
    "utilities": (r"\bDivider\b|\bDrag\b", r"^(divider|drag)$"),
    "info-card": (r"Card/Info|Info/Card", None),
    "accordion": (r"Accordion", r"^acc"),
    "file-upload": (r"FileUpload", None),
    "depthbar": (r"Depthbar", None),
    "todo": (r"\bTodo\b", None),
}


FIGMA_SLUG = {"QdSoU2FW4XqAOUNUerpOLv": "Design-Library--v2.0-"}


def figma_url(key, node):
    """파일 이름 자리가 빈 링크(/design/KEY/?node-id=)는 열리지 않아 이름을 넣는다"""
    return f"https://www.figma.com/design/{key}/{FIGMA_SLUG.get(key, 'AiPMO')}?node-id={str(node).replace(':', '-')}"


def fix_figma(url):
    return re.sub(r"(figma\.com/(?:design|file)/([A-Za-z0-9]+))/\?", lambda m: f"{m.group(1)}/{FIGMA_SLUG.get(m.group(2), 'AiPMO')}?", url or "")


def rel(p: Path) -> str:
    return p.relative_to(ROOT).as_posix()


def title_of(p: Path, r: str) -> str:
    if r in RENAME:
        return RENAME[r]
    for line in p.read_text(encoding="utf-8").splitlines():
        if line.startswith("# "):
            return re.sub(r"^Component Contract\s*·\s*", "", line[2:].strip())
    return p.stem


def expand(entry: str):
    p = ROOT / entry
    if entry.endswith("/"):
        files = sorted(p.glob("*.md"))
        order = ORDER.get(p.name, [])
        files.sort(key=lambda f: (order.index(f.stem) if f.stem in order else len(order), f.stem))
        return files
    return [p] if p.exists() else []


def figma_map():
    """문서 경로 → [{name, variants, url}] (index.md 매핑 표 + components.json)"""
    cj = json.loads((ROOT / "design-system/figma/components.json").read_text(encoding="utf-8"))
    key = cj["file"]
    by_name = {c["name"]: c for c in cj["comps"]}
    out = {}
    idx = (ROOT / "design-system/index.md").read_text(encoding="utf-8")
    for m in re.finditer(r"^\| \[[^\]]+\]\((components/[^)]+\.md)\) \|[^|]*\|([^|]*)\|", idx, re.M):
        doc = "design-system/" + m.group(1)
        items = []
        for n in re.findall(r"`([^`]+)`", m.group(2)):
            c = by_name.get(n)
            if c:
                nid = c["id"].replace(":", "-")
                it = {"name": n, "variants": c.get("variants") or 1,
                      "url": figma_url(key, nid)}
                if (SITE / "figma" / f"{nid}.png").exists():
                    it["img"] = f"site/figma/{nid}.png"
                items.append(it)
        if items:
            out[doc] = items
    return out


def tokens_table():
    css = (ROOT / "design-system/tokens/tokens.css").read_text(encoding="utf-8")
    vals = {}
    for n, v in re.findall(r"(--[\w-]+)\s*:\s*([^;]+);", css):
        vals.setdefault(n, v.strip())
    return vals


def token_kind(name, val):
    if name.startswith(("--radius", "--scale-radius")):
        return "Radius"
    if name.startswith("--spacing"):
        return "Spacing"
    if name.startswith(("--font", "--line")):
        return "Typography"
    if name.startswith(("--sha", "--shadow")):
        return "Shadow"
    if name.startswith(("--gradient", "--bg-gradient")):
        return "Gradient"
    if name.startswith("--scale"):
        return "Layout Scale"
    if re.match(r"#|rgba?\(", val or ""):
        return "Color"
    return "기타"


def analyze_screen(html_path: Path, tok):
    raw = html_path.read_text(encoding="utf-8")
    t = re.sub(r"data:[\w/+.-]+;base64,[A-Za-z0-9+/=]+", "", raw)
    comments = " ".join(re.findall(r"/\*(.*?)\*/", t, re.S)) + " " + " ".join(re.findall(r"<!--(.*?)-->", t, re.S))
    classes = collections.Counter(c for m in re.findall(r'class="([^"]+)"', t) for c in m.split() if re.match(r"^[A-Za-z][\w-]*$", c))
    # 토큰
    used = collections.Counter(re.findall(r"var\((--[\w-]+)", t))
    groups = collections.defaultdict(list)
    extra = []
    for n, k in used.most_common():
        if n in tok:
            groups[token_kind(n, tok[n])].append({"name": n, "value": tok[n], "count": k})
        else:
            extra.append({"name": n, "count": k})
    # 컴포넌트 (자동 감지)
    comps = []
    for doc, (cre, clre) in COMP_RULES.items():
        ev = []
        hits = sorted(set(m.group(0) for m in re.finditer(cre, comments))) if cre else []
        if hits:
            ev.append("주석 " + " · ".join(hits[:3]))
        if clre:
            cl = [(c, n) for c, n in classes.items() if re.search(clre, c)]
            if cl:
                cl.sort(key=lambda x: -x[1])
                ev.append("클래스 " + " · ".join(f".{c}×{n}" for c, n in cl[:3]))
        if doc == "data-table" and "<table" in t and not ev:
            ev.append("<table> 요소")
        if ev:
            comps.append({"doc": doc, "evidence": ev})
    icons = collections.Counter(re.findall(r"Icon/(?:Mono|Color)/[A-Za-z]+/[A-Za-z0-9/_-]+", t))
    return {
        "tokens": {k: v for k, v in groups.items()},
        "tokensExtra": extra[:40],
        "tokenCount": len(used),
        "components": comps,
        "icons": [{"name": n, "count": k} for n, k in icons.most_common()],
        "size": len(raw),
    }


def drop_excluded(md):
    """미리보기용: 제외 화면이 나오는 표 행을 뺀다."""
    keys = [n.split(">")[-1] for n in SCREEN_EXCLUDE]
    return "\n".join(l for l in md.split("\n") if not (l.startswith("|") and any(k in l for k in keys)))


def build_screens(take_thumbs=False):
    tok = tokens_table()
    out = []
    for meta in all_screens():
        html_path = Path(meta["_html"])
        if not html_path.exists():
            continue
        if meta.get("name") in SCREEN_EXCLUDE:
            continue
        fid = rel(html_path)[:-len(".html")]  # 사이트 주소용 id: screens/[수행RM]/설정>…
        slug = hashlib.sha1(meta["name"].encode()).hexdigest()[:10]
        fg = meta.get("figma") or {}
        states = [{"name": k, "url": figma_url(fg.get('file'), v)}
                  for k, v in (fg.get("states") or {}).items()]
        item = {
            "id": fid, "slug": slug, "name": meta.get("name"), "product": meta.get("product"),
            "depth": meta.get("depth"), "type": meta.get("type"), "status": meta.get("status"),
            "frozen": meta.get("frozen"), "figma": fix_figma(fg.get("url")), "states": states,
            "source": meta.get("source"), "layout_commit": meta.get("layout_commit"),
            "links": [l for l in (meta.get("links") or []) if l.get("to") not in SCREEN_EXCLUDE], "history": meta.get("history") or [],
            "created": meta.get("created"), "updated": meta.get("updated"),
            "params": meta.get("test_params") or [],
            "thumb": f"site/screens/{slug}.jpg",
            "file": rel(html_path),
        }
        item.update(analyze_screen(html_path, tok))
        out.append(item)
    if take_thumbs:
        shoot(out)
    for s in out:
        if not (ROOT / s["thumb"]).exists():
            s["thumb"] = ""
    return out


def shoot(screens):
    from playwright.sync_api import sync_playwright
    (SITE / "screens").mkdir(exist_ok=True)
    with sync_playwright() as p:
        b = p.chromium.launch()
        pg = b.new_page(viewport={"width": 1920, "height": 1080})
        pg.route(re.compile(r"^https?://"), lambda r: r.abort())  # 인라인 단일 파일이라 외부 요청 없음
        for s in screens:
            pg.goto((ROOT / (s["id"] + ".html")).as_uri())
            pg.wait_for_timeout(1200)
            pg.screenshot(path=str(ROOT / s["thumb"]), type="jpeg", quality=72)
            print("  썸네일:", s["thumb"], s["name"])
        b.close()


def build():
    figs = figma_map()
    nav, used = [], set()
    for group, entries in GROUPS:
        items = []
        for e in entries:
            for f in expand(e):
                r = rel(f)
                used.add(r)
                it = {"id": r[:-3], "title": title_of(f, r)}
                if r in figs:
                    it["figma"] = figs[r]
                if r.startswith("design-system/components/"):
                    it["comp"] = f.stem
                items.append(it)
        if items:
            nav.append({"group": group, "items": items})
    missing = sorted(r for r in (rel(f) for f in ROOT.rglob("*.md")) if not r.startswith(SKIP) and r not in used)
    return nav, missing


def main():
    nav, missing = build()
    screens = build_screens("--thumbs" in sys.argv)
    if screens:
        nav.append({"group": "화면 템플릿", "items": [
            {"id": s["id"], "title": s["name"], "kind": "screen"} for s in screens]})
    SITE.mkdir(exist_ok=True)
    (SITE / "nav.json").write_text(json.dumps(nav, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    (SITE / "screens.json").write_text(json.dumps(screens, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    n = sum(len(g["items"]) for g in nav)
    pv = sum(1 for g in nav for i in g["items"] for f in i.get("figma", []) if f.get("img"))
    print(f"site/nav.json: {len(nav)}개 그룹 · 항목 {n}개 · Figma 프리뷰 이미지 {pv}개")
    print(f"site/screens.json: 화면 {len(screens)}개")
    if missing:
        print("⚠ 메뉴에 없는 md (GROUPS에 추가하거나 SKIP에 넣으세요):")
        for m in missing:
            print("  -", m)

    if "--preview" in sys.argv:
        dest = Path(sys.argv[sys.argv.index("--preview") + 1])
        esc = lambda s: re.sub(r"</(script)", r"<\\/\1", s, flags=re.I)
        parts = [f'<script type="application/json" id="embed-nav">{esc(json.dumps(nav, ensure_ascii=False))}</script>']
        for g in nav:
            for it in g["items"]:
                if it.get("kind") == "screen":
                    continue
                md = (ROOT / (it["id"] + ".md")).read_text(encoding="utf-8")
                md = drop_excluded(md)
                parts.append(f'<script type="text/plain" data-file="{html.escape(it["id"])}.md">\n{esc(md)}</script>')
        scr = []
        for s in screens:
            s = dict(s)
            if s["thumb"]:
                s["thumb"] = "data:image/jpeg;base64," + base64.b64encode((ROOT / s["thumb"]).read_bytes()).decode()
            scr.append(s)
        parts.append(f'<script type="text/plain" data-file="site/screens.json">{esc(json.dumps(scr, ensure_ascii=False))}</script>')
        page = (ROOT / "index.html").read_text(encoding="utf-8")
        dest.write_text(page.replace("<!--EMBED-->", "\n".join(parts)), encoding="utf-8")
        print(f"미리보기: {dest}")

    # 가이드가 바뀌면 오프라인 문서(~/Downloads/AiPMO 디자인 시스템 문서.html)도 항상 다시 만든다
    if "--preview" not in sys.argv and "--no-offline" not in sys.argv:
        import subprocess
        subprocess.run([sys.executable, str(ROOT / "scripts" / "build_offline_doc.py")], cwd=ROOT)


if __name__ == "__main__":
    main()
