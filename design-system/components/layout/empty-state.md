# Component Contract · EmptyState

> 기준: [docs/DESIGN_LIBRARY.md](../../../docs/DESIGN_LIBRARY.md) · Figma Design Library(v2.0) › 🛠️ Component
> 값이 이 문서와 다르면 `DESIGN_LIBRARY.md`를 따릅니다. `[확인 필요]`는 아직 정해지지 않은 항목이며 임의로 채우지 않습니다.

## 1. 언제 쓰는가

데이터가 없는 표 · 목록 · 검색 결과에 씁니다. 빈 표만 남기지 않습니다. **[관찰]**

## 2. 규칙

### 확정 화면 기준 사용 규칙 (screens/[수행RM] 설정 4화면 · 2026-12-18) [관찰]

- Result Container · Content 안에서는 높이 **200px 고정** (README §3).
- 모달 검색 결과 없음에도 EmptyState를 씁니다 (Figma 2138:595388, 대표 사업기회 사업기회 검색 모달). 잠긴 목록 높이를 그대로 채워 모달 높이 · 페이지네이션 위치가 바뀌지 않게 합니다.
- 빈 연도 · 미설정 상태도 EmptyState로 원인을 알려 줍니다 (PM Monthly 「빈 연도」 Figma 1971:149393).
- **[절대 규칙] EmptyState 아이콘 구분 (2026-12-18)**: 정보 자체가 없을 때(등록된 이력 0건 · 구분 탭에 해당 정보 없음 · 빈 연도 등)는 `Icon/Color/Filled/EmptyState` **`Type=common`**(Figma 6721:93646, 원 + 점 3개)을, 검색 · 조건 검색 결과가 없을 때는 **`Type=paper`**(Figma 5800:38893, 문서 모양)를 쓴다. 아이콘은 Figma 원본 SVG만 쓰고 직접 그리지 않는다. 문구는 아이콘 아래 1줄 — 예: 이력관리 「반영정보」 탭 0건 → common + 「반영정보가 없습니다.」, 구성원 검색 0건 → paper + 「검색 결과가 없습니다.」. 표 안 빈 상태도 아이콘 + 문구로 목록 높이 가운데에 둔다(글자만 두지 않음).

| 상황 | 아이콘 | 문구 예 |
|---|---|---|
| 정보 자체가 없음 (이력 0건 · 구분 탭 0건 · 빈 연도 · 변경 내용 없음) | `common` 6721:93646 | 「등록된 변경 이력이 없습니다.」 「반영정보가 없습니다.」 「이 연도에 보고 기간이 없습니다.」 |
| 검색 · 조건 검색 결과 없음 | `paper` 5800:38893 | 「사업기회 검색 결과가 없습니다.」 「검색 결과가 없습니다.」 |


## 3. HTML

`[확인 필요: 퍼블리싱 클래스 규칙 확정]` — DESIGN.md 확인 필요 표 「HTML 클래스 규칙」

<!-- figma-sync:start -->
## Figma 컴포넌트 매핑 (자동 생성)

> `scripts/sync_components.py`가 Figma Design Library(v2.0) 추출본(`design-system/figma/components.json`, 2026-12-11)으로 만든 구역입니다. 직접 고치지 말고 Figma를 고친 뒤 다시 추출합니다.
> 🔒 = 단독으로 쓰지 않는 내부 부품(Item · .Base). 화면에는 상위 컴포넌트 인스턴스를 씁니다.

| 컴포넌트 | 변형 | 속성 (Variant · 그 밖의 속성) | Figma |
|---|---|---|---|
| `EmptyState` | 2 | `Type`: `full` · `fit`<br>`Description`(문구), `Title`(문구), `Show Title`(표시), `Show Button`(표시), `Show Description`(표시), `Show Sub Button`(표시), `Show Main Button`(표시) | [6446:22521](https://www.figma.com/design/QdSoU2FW4XqAOUNUerpOLv/?node-id=6446-22521) |
<!-- figma-sync:end -->
