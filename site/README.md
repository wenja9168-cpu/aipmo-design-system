# 문서 사이트 (GitHub Pages)

저장소의 md 가이드를 그대로 읽어서 보여주는 문서 사이트예요. 빌드 없이 루트의 `index.html` 하나로 동작해요.

## 구성

| 파일 | 역할 |
|---|---|
| `index.html` | 사이트 본체 (메뉴 · 검색 · 목차 · 코드 복사 · 컬러 칩) |
| `site/nav.json` | 왼쪽 메뉴. `scripts/build_site.py`가 만들어요 |
| `scripts/build_site.py` | 메뉴 그룹 · 순서 설정과 nav.json 생성 |
| `site/figma/*.png` | 컴포넌트 프리뷰 — Figma 원본 렌더 (`scripts/figma_previews.py`) |
| `site/screens.json` · `site/screens/*.jpg` | 화면 템플릿 페이지 데이터(사용 토큰 · 컴포넌트 · 아이콘)와 썸네일 |
| `.nojekyll` | GitHub Pages가 md를 변환하지 않고 원본 그대로 두게 해요 |

## 처음 한 번: Pages 켜기

저장소 **Settings → Pages → Build and deployment**에서 Source `Deploy from a branch`, 브랜치 `main` / `/ (root)`로 저장해요. 1~2분 뒤 `https://wenja9168-cpu.github.io/aipmo-design-system/`에서 열려요.

## 문서를 추가 · 수정할 때

- **기존 md 수정**: 그냥 푸시하면 끝이에요. 사이트가 항상 최신 md를 읽어요.
- **새 md 추가**: 컴포넌트 폴더(`design-system/components/<가이드>/`)에 넣었다면 아래 한 줄만 실행하고 `site/nav.json`을 함께 커밋해요.

```bash
python3 scripts/build_site.py
```

- 다른 위치에 넣었다면 `scripts/build_site.py`의 `GROUPS`에 경로를 추가해요. 메뉴에 빠진 md가 있으면 실행할 때 경고로 알려줘요.

## 링크 동작

- md끼리의 링크와 `#제목` 앵커는 사이트 안에서 이동해요.
- `screens/` 화면 폴더 · html 링크는 Pages에서 실제 화면을 새 탭으로 열어요.
- `tokens.css` 같은 그 밖의 파일은 GitHub 파일 화면으로 열어요.

## 컴포넌트 프리뷰 (Figma 원본 그대로)

- 컴포넌트 문서 위에 Figma Design Library(v2.0) 🛠️Component 페이지(`463:4306`)의 컴포넌트를 **Figma가 렌더링한 이미지 그대로** 보여줘요. 자르거나 다시 그리지 않아요.
- 이미지는 `site/figma/<노드ID>.png` (2x). 라이브러리가 바뀌면 다시 받아요.

```bash
export FIGMA_TOKEN=figd_...      # Figma 개인 액세스 토큰 (File content: Read)
python3 scripts/figma_previews.py --all
python3 scripts/build_site.py
```

## 화면 템플릿 페이지

- `screens/[수행RM|사전RM]/_meta/*.json`이 있는 화면마다 페이지가 생겨요. 썸네일 · Figma 상태 링크 · 이동 관계 · 변경 이력과 함께 화면 HTML에서 뽑은 **사용 컴포넌트(자동 감지) · 사용 토큰 · 아이콘**을 보여줘요.
- 화면을 새로 저장하거나 갱신했다면 썸네일까지 다시 만들어요 (playwright 필요).

```bash
python3 scripts/build_site.py --thumbs
```
