# Component Contract · Pagination

> 기준: [docs/DESIGN_LIBRARY.md](../../../docs/DESIGN_LIBRARY.md) · Figma Design Library(v2.0) › 🛠️ Component
> 값이 이 문서와 다르면 `DESIGN_LIBRARY.md`를 따릅니다. `[확인 필요]`는 아직 정해지지 않은 항목이며 임의로 채우지 않습니다.

## 1. 언제 쓰는가

표 · 모달 목록이 한 화면을 넘을 때 표 아래에 씁니다. **[관찰]** (screens/[수행RM] 확정 화면 기준, 2026-12-18)

## 2. 규칙

### 확정 화면 기준 사용 규칙 (screens/[수행RM] 설정 4화면 · 2026-12-18) [관찰]

- 표 하단은 **Number** 타입만 (Dot 금지, README §4). `Pagination/Number` Figma 2069:169279 (대표 사업기회 사업기회 검색 모달).
- 구성: 왼쪽 총 건수(C1 · Neutral/700) + 오른쪽 이전 · 페이지 번호(24 · 4R) · 다음. 윗선 `Stroke/Table/Normal`, 위아래 8.
- 페이지네이션이 붙은 표는 마지막 행 bottom-divider를 생략합니다 (윗선과 겹치지 않게).
- 모달 목록에서는 결과 수와 관계없이 페이지네이션 위치를 고정합니다 (남는 높이는 표 영역이 채움).

## 3. HTML

`[확인 필요: 퍼블리싱 클래스 규칙 확정]` — DESIGN.md 확인 필요 표 「HTML 클래스 규칙」

<!-- figma-sync:start -->
## Figma 컴포넌트 매핑 (자동 생성)

> `scripts/sync_components.py`가 Figma Design Library(v2.0) 추출본(`design-system/figma/components.json`, 2026-12-11)으로 만든 구역입니다. 직접 고치지 말고 Figma를 고친 뒤 다시 추출합니다.
> 🔒 = 단독으로 쓰지 않는 내부 부품(Item · .Base). 화면에는 상위 컴포넌트 인스턴스를 씁니다.

| 컴포넌트 | 변형 | 속성 (Variant · 그 밖의 속성) | Figma |
|---|---|---|---|
| `Pagination/Number` | 1 | — | [1673:2214](https://www.figma.com/design/QdSoU2FW4XqAOUNUerpOLv/?node-id=1673-2214) |
| 🔒 `Pagination/Item/Number` | 3 | `Active`: `true` · `false`<br>`Disabled`: `true` · `false`<br>`Num`(문구) | [1673:2221](https://www.figma.com/design/QdSoU2FW4XqAOUNUerpOLv/?node-id=1673-2221) |
| `Pagination/Dot` | 4 | `Index`: `1` · `2` · `3` · `4` | [667:4879](https://www.figma.com/design/QdSoU2FW4XqAOUNUerpOLv/?node-id=667-4879) |
| 🔒 `Pagination/Item/Dot` | 2 | `Active`: `true` · `false` | [667:4468](https://www.figma.com/design/QdSoU2FW4XqAOUNUerpOLv/?node-id=667-4468) |
<!-- figma-sync:end -->
