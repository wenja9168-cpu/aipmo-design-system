# Component Contract · Input

> 기준: [docs/DESIGN_LIBRARY.md](../../../docs/DESIGN_LIBRARY.md) · Figma Design Library(v2.0) › 🛠️ Component
> 값이 이 문서와 다르면 `DESIGN_LIBRARY.md`를 따릅니다. `[확인 필요]`는 아직 정해지지 않은 항목이며 임의로 채우지 않습니다.

## 1. 언제 쓰는가

`[확인 필요]` — `DESIGN_LIBRARY.md` 해당 절과 디자인 검토 후 작성합니다.

## 2. 규칙

- **변경 감지 칸**: 외부 보고(Monthly 등)로 값이 바뀐 칸은 Stroke `Red/400` + 값 옆 red dot(5×5, `Red/400`)으로 표시합니다. 점은 값 텍스트 끝에서 2, 윗선은 아이콘 윗선에 맞춥니다 (Figma 34:738127). **[관찰]**
- 사용자가 감지 칸을 **직접 수정하면 반영 상태**가 되고, 원래 감지 값으로 되돌리면 다시 감지 상태로 돌아갑니다. 상태는 칸 위 Notification 배너(감지 `warning` ↔ 반영 `complete`)와 함께 바뀝니다 → [notification.md](../feedback/notification.md) (2026-12-18, Figma 1667:549500 · 1667:549630). **[관찰]**
- HTML: 입력 글자는 Input 높이 전체 기준으로 세로 가운데 정렬합니다 (줄 높이 상자를 가운데 두면 1배율에서 1~2px 떠 보임). **[관찰]**
- 그 밖의 규칙 `[확인 필요]`

## 3. HTML

`[확인 필요: 퍼블리싱 클래스 규칙 확정]` — DESIGN.md 확인 필요 표 「HTML 클래스 규칙」

<!-- figma-sync:start -->
## Figma 컴포넌트 매핑 (자동 생성)

> `scripts/sync_components.py`가 Figma Design Library(v2.0) 추출본(`design-system/figma/components.json`, 2026-12-11)으로 만든 구역입니다. 직접 고치지 말고 Figma를 고친 뒤 다시 추출합니다.
> 🔒 = 단독으로 쓰지 않는 내부 부품(Item · .Base). 화면에는 상위 컴포넌트 인스턴스를 씁니다.

| 컴포넌트 | 변형 | 속성 (Variant · 그 밖의 속성) | Figma |
|---|---|---|---|
| `Input` | 24 | `Status`: `normal` · `active` · `filled` · `read-only` · `error` · `disabled`<br>`Size`: `large` · `medium` · `small` · `xsmall`<br>`Prefix-icon`(표시), `Prefix`(아이콘 교체), `SelectBox`(표시), `Placeholder`(문구), `TextValue`(문구), `Suffix-icon`(표시), `Suffix`(아이콘 교체) | [1407:1233](https://www.figma.com/design/QdSoU2FW4XqAOUNUerpOLv/?node-id=1407-1233) |
| `Input/Multi` | 11 | `Status`: `normal` · `filled` · `active` · `read-only` · `disabled` · `detected`<br>`Size`: `large` · `small` | [1664:2399](https://www.figma.com/design/QdSoU2FW4XqAOUNUerpOLv/?node-id=1664-2399) |
| `Input/Search` | 12 | `Status`: `normal` · `active` · `filled`<br>`Filtering`: `false` · `true`<br>`FilterExpand`: `true` · `false`<br>`TextValue`(문구), `FilterText`(문구), `FilterValue`(문구), `Placeholder`(문구), `Value`(문구), `Show Filter`(표시) | [1568:9882](https://www.figma.com/design/QdSoU2FW4XqAOUNUerpOLv/?node-id=1568-9882) |
| `Input/Multi/Item` | 4 | `Status`: `true` · `false`<br>`Size`: `small` · `large`<br>`Value`(문구), `Placeholder`(문구), `Instance`(아이콘 교체), `Show bullet`(표시) | [1614:2268](https://www.figma.com/design/QdSoU2FW4XqAOUNUerpOLv/?node-id=1614-2268) |
| `Input/ValidationMessage` | 2 | `Size`: `small` · `medium`<br>`↪️ error text`(표시), `↪️ helptext`(표시), `↪️ completetext`(표시), `CompleteText`(문구), `ErrorText`(문구), `HelpText`(문구), `↪️ prefixIcon`(표시) | [12615:168553](https://www.figma.com/design/QdSoU2FW4XqAOUNUerpOLv/?node-id=12615-168553) |
| `Input/Info/Risk` | 1 | — | [12882:228617](https://www.figma.com/design/QdSoU2FW4XqAOUNUerpOLv/?node-id=12882-228617) |
| `Input/Info/InputPlan` | 1 | — | [12882:228733](https://www.figma.com/design/QdSoU2FW4XqAOUNUerpOLv/?node-id=12882-228733) |
| 🔒 `Input/Item/Info` | 4 | `Status`: `normal` · `disabled` · `filled` · `read-only`<br>`Placeholder`(문구), `Button`(표시), `Text`(문구), `Suffix`(아이콘 교체), `Suffix-icon`(표시) | [12882:225317](https://www.figma.com/design/QdSoU2FW4XqAOUNUerpOLv/?node-id=12882-225317) |
<!-- figma-sync:end -->
