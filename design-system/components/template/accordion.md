# Component Contract · Accordion

> 기준: [docs/DESIGN_LIBRARY.md](../../../docs/DESIGN_LIBRARY.md) · Figma Design Library(v2.0) › 🛠️ Component
> 값이 이 문서와 다르면 `DESIGN_LIBRARY.md`를 따릅니다. `[확인 필요]`는 아직 정해지지 않은 항목이며 임의로 채우지 않습니다.

## 1. 언제 쓰는가

상세를 접어 두는 정보(사업기회 정보 · 비용 정보 Accordion/CostInfo)에 씁니다. **[관찰]** (screens/[수행RM] 확정 화면 기준, 2026-12-18)

## 2. 규칙

### 확정 화면 기준 사용 규칙 (screens/[수행RM] 설정 4화면 · 2026-12-18) [관찰]

- `Accordion/CostInfo` [+] 더보기는 `Button/Rounded` — 24 원형 · White · 1 Neutral/150 · Radius 24R · `Icon/Mono/Line/Special/Add` 10 (Figma 2278:268915 · 13897:88427, 대표 사업기회).
- 펼친 내용 안 금액은 우측 정렬, 단위는 영역 단위로 한 번만 표기합니다 (DESIGN.md Typography).
- 테이블 행 아코디언은 펼쳤을 때 Expand Container 위쪽 구분선을 생략합니다 — 펼친 행 셀 아래 선 투명 ([data-table.md](../data-display/data-table.md) §4, 2026-12-18).


## 3. HTML

`[확인 필요: 퍼블리싱 클래스 규칙 확정]` — DESIGN.md 확인 필요 표 「HTML 클래스 규칙」

<!-- figma-sync:start -->
## Figma 컴포넌트 매핑 (자동 생성)

> `scripts/sync_components.py`가 Figma Design Library(v2.0) 추출본(`design-system/figma/components.json`, 2026-12-11)으로 만든 구역입니다. 직접 고치지 말고 Figma를 고친 뒤 다시 추출합니다.
> 🔒 = 단독으로 쓰지 않는 내부 부품(Item · .Base). 화면에는 상위 컴포넌트 인스턴스를 씁니다.

| 컴포넌트 | 변형 | 속성 (Variant · 그 밖의 속성) | Figma |
|---|---|---|---|
| `Card/Accordion` | 3 | `State`: `normal` · `hover` · `active`<br>`Tit`(문구) | [12887:235908](https://www.figma.com/design/QdSoU2FW4XqAOUNUerpOLv/?node-id=12887-235908) |
| `Accordion/Faq` | 2 | `Active`: `true` · `false` | [12887:238577](https://www.figma.com/design/QdSoU2FW4XqAOUNUerpOLv/?node-id=12887-238577) |
| `Accordion/CheckBox` | 2 | `Active`: `true` · `false` | [12887:238938](https://www.figma.com/design/QdSoU2FW4XqAOUNUerpOLv/?node-id=12887-238938) |
| `Accordion/CostInfo` | 2 | `Expand`: `true` · `false`<br>`Show tag-set`(표시), `Expand icon`(아이콘 교체), `Close icon`(아이콘 교체), `Title icon`(아이콘 교체), `Title`(문구) | [12887:239865](https://www.figma.com/design/QdSoU2FW4XqAOUNUerpOLv/?node-id=12887-239865) |
<!-- figma-sync:end -->
