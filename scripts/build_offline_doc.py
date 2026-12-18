"""오프라인 단일 파일 「AiPMO 디자인 시스템 문서.html」을 저장소 최신 md로 다시 만든다.

    python3 scripts/build_offline_doc.py                 # ~/Downloads/AiPMO 디자인 시스템 문서.html + 저장소 루트 사본
    python3 scripts/build_offline_doc.py <출력.html>

- scripts/build_site.py --preview 로 nav · md · 화면 템플릿(썸네일 포함)을 넣은 페이지를 만들고,
  CDN(Pretendard · marked · DOMPurify)을 인라인으로 바꿔 외부 참조 없이 열리게 한다.
- build_site.py 가 끝날 때, 그리고 git post-commit 훅에서 자동 실행된다 (docs/WORK_RULES.md §7).
"""
import base64, datetime, re, subprocess, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DEFAULT = Path.home() / "Downloads" / "AiPMO 디자인 시스템 문서.html"
REPO_COPY = ROOT / "AiPMO 디자인 시스템 문서.html"   # 저장소에도 같은 최종 문서를 둔다 (pre-commit 훅이 커밋에 함께 넣음)


def main():
    dest = Path(sys.argv[1]).expanduser() if len(sys.argv) > 1 else DEFAULT
    tmp = ROOT / "site" / ".offline_tmp.html"
    subprocess.run([sys.executable, str(ROOT / "scripts" / "build_site.py"), "--preview", str(tmp), "--no-offline"],
                   check=True, cwd=ROOT, stdout=subprocess.DEVNULL)
    s = tmp.read_text(encoding="utf-8"); tmp.unlink()
    font = base64.b64encode((ROOT / "layout/font/PretendardVariable.woff2").read_bytes()).decode()
    s = re.sub(r'<link rel="stylesheet" href="https://cdn\.jsdelivr\.net/npm/pretendard[^"]*">\n?', "", s)
    s = s.replace("url(layout/font/PretendardVariable.woff2)", f"url(data:font/woff2;base64,{font})")
    for url, name in [("https://cdnjs.cloudflare.com/ajax/libs/marked/12.0.2/marked.min.js", "marked.min.js"),
                      ("https://cdnjs.cloudflare.com/ajax/libs/dompurify/3.1.6/purify.min.js", "purify.min.js")]:
        js = (ROOT / "site/vendor" / name).read_text(encoding="utf-8")
        s = s.replace(f'<script src="{url}"></script>', "<script>" + js + "</script>")
    today = datetime.date.today().isoformat()
    branch = subprocess.run(["git", "rev-parse", "--abbrev-ref", "HEAD"], cwd=ROOT, capture_output=True, text=True).stdout.strip() or "?"
    s = re.sub(r'<div id="note">.*?</div>',
               f'<div id="note">오프라인 단일 파일이에요. 저장소({branch} 브랜치)의 md를 {today} 기준으로 담았어요.</div>', s, count=1, flags=re.S)
    left = re.findall(r'(?:src|href)="https?://(?:cdn|fonts|cdnjs)[^"]*"', s)
    if left:
        sys.exit(f"외부 참조가 남았어요: {left}")
    dest.write_text(s, encoding="utf-8")
    print(f"오프라인 문서: {dest} ({len(s)//1024:,} KB)")
    if dest == DEFAULT:
        REPO_COPY.write_text(s, encoding="utf-8")
        print(f"저장소 사본: {REPO_COPY.name}")


if __name__ == "__main__":
    main()
