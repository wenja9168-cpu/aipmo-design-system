# Component Contract · SelectBox

> 기준: [docs/DESIGN_LIBRARY.md](../../../docs/DESIGN_LIBRARY.md) · Figma Design Library(v2.0) › 🛠️ Component
> 값이 이 문서와 다르면 `DESIGN_LIBRARY.md`를 따릅니다. `[확인 필요]`는 아직 정해지지 않은 항목이며 임의로 채우지 않습니다.

## 1. 언제 쓰는가

목록에서 하나를 고를 때 — 화면 필터 · 뷰 전환은 Inline, 폼 입력 · 검색 범위는 Block(Medium). **[관찰]** (screens/[수행RM] 확정 화면 기준, 2026-12-18)

## 2. 규칙

### 확정 화면 기준 사용 규칙 (screens/[수행RM] 설정 4화면 · 2026-12-18) [관찰]

- 화면 필터 · 뷰 전환은 Inline, 폼 입력은 Block.
- 선택지 이름이 길거나 비슷하면 보조 정보(번호 · 기간)를 함께 보여 줍니다.
- 화면 전체 기준을 바꾸는 SelectBox(프로젝트 유형 등)는 확정(조회) 상태에서도 SelectBox로 두고 고를 수 있게 합니다. 골라도 조회 상태 유지, 표 편집은 [편집] 후에만 (단계・점검항목).
- Medium 40 · 메뉴 항목 36 · 펼치면 박스가 아래로 늘어나는 구조 (Library 2753:9063 · 1568:9882) — 아래 표.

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
