# Component Contract · Chat (ChatContainer)

> 기준: [docs/DESIGN_LIBRARY.md](../../../docs/DESIGN_LIBRARY.md) · Figma Design Library(v2.0) › 🛠️ Component
> 값이 이 문서와 다르면 `DESIGN_LIBRARY.md`를 따릅니다. `[확인 필요]`는 아직 정해지지 않은 항목이며 임의로 채우지 않습니다.

## 1. 언제 쓰는가

`[확인 필요]` — `DESIGN_LIBRARY.md` 해당 절과 디자인 검토 후 작성합니다.

## 2. 규칙

`[확인 필요]`

## 3. HTML

`[확인 필요: 퍼블리싱 클래스 규칙 확정]` — DESIGN.md 확인 필요 표 「HTML 클래스 규칙」

<!-- figma-sync:start -->
## Figma 컴포넌트 매핑 (자동 생성)

> `scripts/sync_components.py`가 Figma Design Library(v2.0) 추출본(`design-system/figma/components.json`, 2026-12-11)으로 만든 구역입니다. 직접 고치지 말고 Figma를 고친 뒤 다시 추출합니다.
> 🔒 = 단독으로 쓰지 않는 내부 부품(Item · .Base). 화면에는 상위 컴포넌트 인스턴스를 씁니다.

| 컴포넌트 | 변형 | 속성 (Variant · 그 밖의 속성) | Figma |
|---|---|---|---|
| `ChatContainer(new)` | 2 | `Sticky`: `false` · `true` | [7716:108722](https://www.figma.com/design/QdSoU2FW4XqAOUNUerpOLv/?node-id=7716-108722) |
| `Chat/GlassBox` | 2 | `Expand`: `false` · `true` | [7705:93922](https://www.figma.com/design/QdSoU2FW4XqAOUNUerpOLv/?node-id=7705-93922) |
| `Chat/GlassBox/Item` | 3 | `Active`: `true` · `false`<br>`Error`: `true` · `false` | [7705:104073](https://www.figma.com/design/QdSoU2FW4XqAOUNUerpOLv/?node-id=7705-104073) |
| `Chat/Ai/Text` | 1 | — | [7705:94394](https://www.figma.com/design/QdSoU2FW4XqAOUNUerpOLv/?node-id=7705-94394) |
| `Chat/Inputfield` | 3 | `Expand`: `false` · `true`<br>`Hedging`: `true` · `false` | [8421:65432](https://www.figma.com/design/QdSoU2FW4XqAOUNUerpOLv/?node-id=8421-65432) |
| 🔒 `Chat/Inputfield/Item` | 6 | `Hedging`: `false` · `true`<br>`Filled`: `true` · `false`<br>`Active`: `true` · `false`<br>`Placeholder`(문구), `TextValue`(문구), `TextValue2`(문구), `Show Scroll`(표시) | [11069:224028](https://www.figma.com/design/QdSoU2FW4XqAOUNUerpOLv/?node-id=11069-224028) |
| 🔒 `Chat/Icon/Color/Filled/Chat` | 3 | `Status`: `normal` · `filled` · `active`<br>`Type`: `pause` · `send` | [6871:46270](https://www.figma.com/design/QdSoU2FW4XqAOUNUerpOLv/?node-id=6871-46270) |
| `Chat/Answer` | 3 | `Type`: `card` · `table` · `file` | [7691:90553](https://www.figma.com/design/QdSoU2FW4XqAOUNUerpOLv/?node-id=7691-90553) |
| 🔒 `Chat/Answer/File` | 2 | `Type`: `loading` · `success` | [7705:94861](https://www.figma.com/design/QdSoU2FW4XqAOUNUerpOLv/?node-id=7705-94861) |
| 🔒 `Chat/Answer/Card` | 1 | — | [7926:28137](https://www.figma.com/design/QdSoU2FW4XqAOUNUerpOLv/?node-id=7926-28137) |
| 🔒 `Chat/Bubble` | 1 | `Chat text`(문구) | [7617:118735](https://www.figma.com/design/QdSoU2FW4XqAOUNUerpOLv/?node-id=7617-118735) |
| 🔒 `Chat/Item/Badge` | 1 | `Prefix`(아이콘 교체), `Prefix-icon`(표시), `Suffix-icon`(표시), `Suffix`(아이콘 교체) | [8379:53228](https://www.figma.com/design/QdSoU2FW4XqAOUNUerpOLv/?node-id=8379-53228) |
| 🔒 `Chat/ActionBtn` | 2 | `Active`: `true` · `false` | [7657:163774](https://www.figma.com/design/QdSoU2FW4XqAOUNUerpOLv/?node-id=7657-163774) |
| `Chat/Hedging/History` | 2 | `Answers`: `false` · `true` | [12882:225566](https://www.figma.com/design/QdSoU2FW4XqAOUNUerpOLv/?node-id=12882-225566) |
| `Chat/Hedging/List` | 2 | `Selected`: `false` · `true`<br>`Text`(문구) | [8421:31611](https://www.figma.com/design/QdSoU2FW4XqAOUNUerpOLv/?node-id=8421-31611) |
| `Chat/Hedging/Button` | 6 | `Size`: `xsmall`<br>`Color`: `assistive` · `fuchsia`<br>`Disabled`: `true` · `false`<br>`Hover`: `true` · `false`<br>`Text`(문구), `Prefix-Icon`(표시), `Suffix-Icon`(표시), `Prefix`(아이콘 교체), `Suffix`(아이콘 교체) | [694:4502](https://www.figma.com/design/QdSoU2FW4XqAOUNUerpOLv/?node-id=694-4502) |
| `Chat/Hedging/Icon/Chevron` | 2 | `active`: `up` · `down` | [7655:17218](https://www.figma.com/design/QdSoU2FW4XqAOUNUerpOLv/?node-id=7655-17218) |
<!-- figma-sync:end -->
