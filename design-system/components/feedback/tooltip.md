# Component Contract · Tooltip

> 기준: [docs/DESIGN_LIBRARY.md](../../../docs/DESIGN_LIBRARY.md) · Figma Design Library(v2.0) › 🛠️ Component
> 값이 이 문서와 다르면 `DESIGN_LIBRARY.md`를 따릅니다. `[확인 필요]`는 아직 정해지지 않은 항목이며 임의로 채우지 않습니다.

## 1. 언제 쓰는가

버튼 · 아이콘 · 비활성 컨트롤의 이유나 보충 설명을 짧게 보여 줄 때 씁니다. **[관찰]** (screens/[수행RM] 확정 화면 기준, 2026-12-18)

## 2. 규칙

### 확정 화면 기준 사용 규칙 (screens/[수행RM] 설정 4화면 · 2026-12-18) [관찰]

- 트리거와 **4px** 간격, 꼬리가 대상을 정확히 가리킵니다 (README §5).
- White · Top 타입: Common/100 · 6R · 6/10 · 그림자 `sha02`, 최대 폭 480 (PM Monthly 「Tooltip — white · top · 4px」).
- 비활성 Switch · 버튼은 툴팁으로 이유를 알려 줍니다 — 「통합 활성화는 PMO만 설정할 수 있습니다.」 (대표 사업기회).

## 3. HTML

`[확인 필요: 퍼블리싱 클래스 규칙 확정]` — DESIGN.md 확인 필요 표 「HTML 클래스 규칙」

<!-- figma-sync:start -->
## Figma 컴포넌트 매핑 (자동 생성)

> `scripts/sync_components.py`가 Figma Design Library(v2.0) 추출본(`design-system/figma/components.json`, 2026-12-11)으로 만든 구역입니다. 직접 고치지 말고 Figma를 고친 뒤 다시 추출합니다.
> 🔒 = 단독으로 쓰지 않는 내부 부품(Item · .Base). 화면에는 상위 컴포넌트 인스턴스를 씁니다.

| 컴포넌트 | 변형 | 속성 (Variant · 그 밖의 속성) | Figma |
|---|---|---|---|
| `Tooltip` | 12 | `Color`: `white` · `blue` · `black`<br>`Direction`: `top` · `bottom` · `left` · `right`<br>`Text`(문구) | [1674:3314](https://www.figma.com/design/QdSoU2FW4XqAOUNUerpOLv/?node-id=1674-3314) |
| 🔒 `Tooltip/Item/Polygon/Left` | 3 | `ㄴalign`: `bottom` · `top` · `middle` | [1642:2362](https://www.figma.com/design/QdSoU2FW4XqAOUNUerpOLv/?node-id=1642-2362) |
| 🔒 `Tooltip/Item/Polygon/Bottom` | 3 | `ㄴalign`: `left` · `center` · `right` | [1660:2124](https://www.figma.com/design/QdSoU2FW4XqAOUNUerpOLv/?node-id=1660-2124) |
| 🔒 `Tooltip/Item/Polygon/Top` | 3 | `ㄴalign`: `center` · `left` · `right` | [1674:2749](https://www.figma.com/design/QdSoU2FW4XqAOUNUerpOLv/?node-id=1674-2749) |
| 🔒 `Tooltip/Item/Polygon/Right` | 3 | `ㄴalign`: `bottom` · `middle` · `top` | [1674:2750](https://www.figma.com/design/QdSoU2FW4XqAOUNUerpOLv/?node-id=1674-2750) |
| `cursor tooltip` | 1 | `Show tooltip`(표시), `Text`(문구) | [898:487](https://www.figma.com/design/QdSoU2FW4XqAOUNUerpOLv/?node-id=898-487) |
<!-- figma-sync:end -->
