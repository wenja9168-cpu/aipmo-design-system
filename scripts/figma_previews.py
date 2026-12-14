#!/usr/bin/env python3
"""Figma Design Library(v2.0) 컴포넌트를 원본 그대로 PNG로 받아 문서 사이트 프리뷰로 쓴다.

    export FIGMA_TOKEN=figd_...                 # Figma > Settings > Security > Personal access tokens (File content: Read)
    python3 scripts/figma_previews.py           # 없는 이미지만 받기
    python3 scripts/figma_previews.py --all     # 전부 다시 받기 (라이브러리가 바뀌었을 때)
    python3 scripts/build_site.py               # 메뉴에 반영

- 대상: design-system/figma/components.json 의 컴포넌트(셋) 전부. 이름이 '.'으로 시작하는 내부 Base 컴포넌트는 뺀다.
- 결과: site/figma/<노드ID>.png  (노드ID의 ':' → '-', 배율 2x)
- Figma가 렌더링한 이미지를 그대로 저장한다. 자르기 · 보정 · 재구성하지 않는다.
"""
import json, os, sys, time, urllib.parse, urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "site" / "figma"
SCALE = 2
BATCH = 20


def api(url, token):
    req = urllib.request.Request(url, headers={"X-Figma-Token": token})
    for i in range(4):
        try:
            with urllib.request.urlopen(req, timeout=120) as r:
                return json.load(r)
        except urllib.error.HTTPError as e:
            if e.code == 429 and i < 3:
                time.sleep(10 * (i + 1)); continue
            raise


def main():
    token = os.environ.get("FIGMA_TOKEN")
    if not token:
        sys.exit("FIGMA_TOKEN 환경변수가 없어요. Figma 개인 액세스 토큰을 넣어 주세요.")
    cj = json.loads((ROOT / "design-system/figma/components.json").read_text(encoding="utf-8"))
    key = cj["file"]
    OUT.mkdir(parents=True, exist_ok=True)
    comps = [c for c in cj["comps"] if not c["name"].startswith(".")]
    todo = [c for c in comps if "--all" in sys.argv or not (OUT / f"{c['id'].replace(':', '-')}.png").exists()]
    print(f"컴포넌트 {len(comps)}개 중 {len(todo)}개 받기")
    for i in range(0, len(todo), BATCH):
        part = todo[i:i + BATCH]
        ids = ",".join(c["id"] for c in part)
        res = api(f"https://api.figma.com/v1/images/{key}?ids={urllib.parse.quote(ids)}&format=png&scale={SCALE}", token)
        for c in part:
            url = (res.get("images") or {}).get(c["id"])
            if not url:
                print("  ✗ 렌더 실패:", c["name"]); continue
            dest = OUT / f"{c['id'].replace(':', '-')}.png"
            urllib.request.urlretrieve(url, dest)
            print(f"  ✓ {c['name']}  →  {dest.relative_to(ROOT)}")
    print("완료. 이어서 python3 scripts/build_site.py 를 실행하세요.")


if __name__ == "__main__":
    main()
