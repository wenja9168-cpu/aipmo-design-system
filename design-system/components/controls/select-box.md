# Component Contract · SelectBox

> 기준: [docs/DESIGN_LIBRARY.md](../../../docs/DESIGN_LIBRARY.md) · Figma Design Library(v2.0) › 🛠️ Component
> 값이 이 문서와 다르면 `DESIGN_LIBRARY.md`를 따릅니다. `[확인 필요]`는 아직 정해지지 않은 항목이며 임의로 채우지 않습니다.

## 1. 언제 쓰는가

`[확인 필요]` — `DESIGN_LIBRARY.md` 해당 절과 디자인 검토 후 작성합니다.

## 2. 규칙

`[확인 필요]`

### [관찰] 펼침(Expand) 구조 — Size=medium (2026-12-18 · 권한 및 메일 설정 구성원 모달)

| 항목 | 기준 (Design Library 2753:9063 · Item/TriggerMedium · Item/MenuMedium) |
|---|---|
| 펼침 | 메뉴를 따로 띄우지 않고 **트리거와 메뉴가 한 박스로 늘어난다** — `Common/100` 배경 · `Neutral/150` 선 · 8R. 떠 있는 상태라 그림자 `sha01`(§2.5 SelectBox) |
| 트리거 | 40 높이 · 8/14 · B3-Medium `Neutral/700` · `Icon/Mono/Line/Chevron-down` 12 (펼치면 위로 회전) |
| 메뉴 | 최대 높이 164 · 아래 여백 4 · 항목 36 = 8/14 · B3-Regular `Neutral/700` |
| 선택 항목 (Active) | 항목 안쪽 좌우 4 · 위아래 2 여백의 `Primary/50` 4R 배경 + SemiBold. hover · 키보드 포커스도 같은 배경 (라이브러리에 hover 변형이 없어 Active 배경을 씀) |
| Input/Search 안 필터 | `Input/Search`의 필터(148)는 접힌 상태에선 선 없이 검색창 안에 있고, 펼치면 검색창 선 위에 같은 위치로 박스가 겹쳐 열린다 |

## 3. HTML

`[확인 필요: 퍼블리싱 클래스 규칙 확정]` — DESIGN.md 확인 필요 표 「HTML 클래스 규칙」

<!-- figma-sync:start -->
## Figma 컴포넌트 매핑 (자동 생성)

> `scripts/sync_components.py`가 Figma Design Library(v2.0) 추출본(`design-system/figma/components.json`, 2026-12-11)으로 만든 구역입니다. 직접 고치지 말고 Figma를 고친 뒤 다시 추출합니다.
> 🔒 = 단독으로 쓰지 않는 내부 부품(Item · .Base). 화면에는 상위 컴포넌트 인스턴스를 씁니다.

| 컴포넌트 | 변형 | 속성 (Variant · 그 밖의 속성) | Figma |
|---|---|---|---|
| `SelectBox` | 12 | `Size`: `xsmall` · `small` · `medium`<br>`Filled`: `true` · `false`<br>`Expand`: `false` · `true`<br>`Show Scroll`(표시) | [2753:9063](https://www.figma.com/design/QdSoU2FW4XqAOUNUerpOLv/?node-id=2753-9063) |
| 🔒 `SelectBox/Item/TriggerSmall` | 2 | `Filled`: `false` · `true`<br>`Placeholder`(문구), `Value`(문구), `Prefix-icon`(표시), `Prefix`(아이콘 교체) | [2753:8126](https://www.figma.com/design/QdSoU2FW4XqAOUNUerpOLv/?node-id=2753-8126) |
| 🔒 `SelectBox/Item/TriggerMedium` | 2 | `Filled`: `false` · `true`<br>`Placeholder`(문구), `Value`(문구) | [2753:10553](https://www.figma.com/design/QdSoU2FW4XqAOUNUerpOLv/?node-id=2753-10553) |
| 🔒 `SelectBox/Item/MenuSmall` | 2 | `Active`: `false` · `true`<br>`Value`(문구), `SuffixIcon`(표시) | [2753:10294](https://www.figma.com/design/QdSoU2FW4XqAOUNUerpOLv/?node-id=2753-10294) |
| 🔒 `SelectBox/Item/MenuXSmall` | 2 | `Active`: `false` · `true`<br>`Value`(문구), `SuffixIcon`(표시) | [6640:11984](https://www.figma.com/design/QdSoU2FW4XqAOUNUerpOLv/?node-id=6640-11984) |
| 🔒 `SelectBox/Item/MenuMedium` | 2 | `Active`: `false` · `true`<br>`Value`(문구), `Instance`(아이콘 교체), `SuffixIcon`(표시) | [2753:10564](https://www.figma.com/design/QdSoU2FW4XqAOUNUerpOLv/?node-id=2753-10564) |
| 🔒 `SelectBox/Item/TriggerXSmall` | 2 | `Filled`: `false` · `true`<br>`Placeholder`(문구), `Value`(문구) | [6640:12008](https://www.figma.com/design/QdSoU2FW4XqAOUNUerpOLv/?node-id=6640-12008) |
<!-- figma-sync:end -->
