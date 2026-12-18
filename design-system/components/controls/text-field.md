# Component Contract · TextField

> 기준: [docs/DESIGN_LIBRARY.md](../../../docs/DESIGN_LIBRARY.md) · Figma Design Library(v2.0) › 🛠️ Component
> 값이 이 문서와 다르면 `DESIGN_LIBRARY.md`를 따릅니다. `[확인 필요]`는 아직 정해지지 않은 항목이며 임의로 채우지 않습니다.

## 1. 언제 쓰는가

여러 줄 텍스트(메일 내용 · 사유)를 입력하거나 보여 줄 때 씁니다. **[관찰]** (screens/[수행RM] 확정 화면 기준, 2026-12-18)

## 2. 규칙

### 확정 화면 기준 사용 규칙 (screens/[수행RM] 설정 4화면 · 2026-12-18) [관찰]

- 메일 내용 TextField(월간보고 메일 모달): 높이 고정 500 · 내부 세로 스크롤 · 8/14 · Common/100 · Neutral/150 선 (PM Monthly, Figma 1972:149678).
- 스크롤바는 Library `Scroll` 모양 (Neutral/250 + Primary/400 6%), 위치만 Figma 값 (테두리 안쪽 4px).

## 3. HTML

`[확인 필요: 퍼블리싱 클래스 규칙 확정]` — DESIGN.md 확인 필요 표 「HTML 클래스 규칙」

<!-- figma-sync:start -->
## Figma 컴포넌트 매핑 (자동 생성)

> `scripts/sync_components.py`가 Figma Design Library(v2.0) 추출본(`design-system/figma/components.json`, 2026-12-11)으로 만든 구역입니다. 직접 고치지 말고 Figma를 고친 뒤 다시 추출합니다.
> 🔒 = 단독으로 쓰지 않는 내부 부품(Item · .Base). 화면에는 상위 컴포넌트 인스턴스를 씁니다.

| 컴포넌트 | 변형 | 속성 (Variant · 그 밖의 속성) | Figma |
|---|---|---|---|
| `TextField` | 12 | `Status`: `normal` · `active` · `filled` · `read-only` · `error` · `disabled`<br>`Size`: `medium` · `small`<br>`Scroll`(표시), `Resize`(표시), `Placeholder`(문구), `TextValue`(문구), `Number`(표시) | [6459:11238](https://www.figma.com/design/QdSoU2FW4XqAOUNUerpOLv/?node-id=6459-11238) |
| 🔒 `TextField/Icon/Mono/Line/Resize` | 1 | — | [6459:11229](https://www.figma.com/design/QdSoU2FW4XqAOUNUerpOLv/?node-id=6459-11229) |
| 🔒 `TextField/Item/Num` | 3 | `Status`: `normal` · `active` · `error` | [6459:11231](https://www.figma.com/design/QdSoU2FW4XqAOUNUerpOLv/?node-id=6459-11231) |
<!-- figma-sync:end -->
