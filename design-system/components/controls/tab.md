# Component Contract · Tab

> 기준: [docs/DESIGN_LIBRARY.md](../../../docs/DESIGN_LIBRARY.md) · Figma Design Library(v2.0) › 🛠️ Component
> 값이 이 문서와 다르면 `DESIGN_LIBRARY.md`를 따릅니다. `[확인 필요]`는 아직 정해지지 않은 항목이며 임의로 채우지 않습니다.

## 1. 언제 쓰는가

같은 위계의 화면 · 영역을 오갈 때(설정 탭 · 이력 유형 탭) 씁니다. **[관찰]** (screens/[수행RM] 확정 화면 기준, 2026-12-18)

## 2. 규칙

- 한 탭 그룹에서 활성 탭은 **하나만** (`is-on` · `aria-selected="true"`). 화면 상단 설정 탭은 `Tab--underline-M`을 씁니다 (수행RM 설정 화면 3종).
- 프로토타입(컨펌 파일)에서는 설정 탭을 눌러 같은 폴더의 해당 화면 파일로 이동시킵니다. 화면이 없는 탭은 연결하지 않습니다 → [WORK_RULES §8](../../../docs/WORK_RULES.md#8-컨펌-파일--프로토타입-연결). 저장 화면(`screens/`)에는 넣지 않습니다.
- 그 밖의 규칙 `[확인 필요]`


### 확정 화면 기준 사용 규칙 (screens/[수행RM] 설정 4화면 · 2026-12-18) [관찰]

- Tab · Segment는 선택 항목 **하나만** 활성. 한 그룹 안에서 형태를 섞지 않고, Segment와 Tab을 같은 위계에 두지 않습니다 (README §4).
- 설정 탭(권한 및 메일 · 단계・점검항목 · PM Monthly · 대표 사업기회)은 화면이 바뀌어도 「설정」 제목 · 뒤로 버튼 · 탭 위치와 크기가 1920 · 1536 · 1300에서 같아야 합니다 (탭 이동 시 헤더가 흔들리지 않게, 4화면 공통).
- 탭 전환 시 깜빡이지 않게 도착 화면의 등장 애니메이션을 끕니다 (WORK_RULES §8).

## 3. HTML

`[확인 필요: 퍼블리싱 클래스 규칙 확정]` — DESIGN.md 확인 필요 표 「HTML 클래스 규칙」

<!-- figma-sync:start -->
## Figma 컴포넌트 매핑 (자동 생성)

> `scripts/sync_components.py`가 Figma Design Library(v2.0) 추출본(`design-system/figma/components.json`, 2026-12-11)으로 만든 구역입니다. 직접 고치지 말고 Figma를 고친 뒤 다시 추출합니다.
> 🔒 = 단독으로 쓰지 않는 내부 부품(Item · .Base). 화면에는 상위 컴포넌트 인스턴스를 씁니다.

| 컴포넌트 | 변형 | 속성 (Variant · 그 밖의 속성) | Figma |
|---|---|---|---|
| `Tab` | 5 | `Type`: `round` · `divider` · `square` · `underline-S` · `underline-M` | [667:4479](https://www.figma.com/design/QdSoU2FW4XqAOUNUerpOLv/?node-id=667-4479) |
| 🔒 `Tab/Item/Round` | 2 | `Status`: `false` · `true`<br>`Text`(문구), `Number`(표시), `Num`(문구), `Show prefix`(표시), `Show suffix`(표시), `Prefix-icon`(아이콘 교체), `Suffix-icon`(아이콘 교체), `Show Bullet`(표시) | [667:4389](https://www.figma.com/design/QdSoU2FW4XqAOUNUerpOLv/?node-id=667-4389) |
| 🔒 `Tab/Item/Underline` | 4 | `Status`: `true` · `false`<br>`Size`: `medium` · `small`<br>`Tag`(표시), `Text`(문구) | [667:4394](https://www.figma.com/design/QdSoU2FW4XqAOUNUerpOLv/?node-id=667-4394) |
| 🔒 `Tab/Item/Square` | 4 | `Selected`: `true` · `false`<br>`Disabled`: `true` · `false`<br>`Icon-check`(표시), `Text`(문구), `Prefix-Icon`(표시), `Suffix-Icon`(표시), `ㄴPrefix-icon`(아이콘 교체), `ㄴSuffix-Icon`(아이콘 교체) | [2076:6036](https://www.figma.com/design/QdSoU2FW4XqAOUNUerpOLv/?node-id=2076-6036) |
| 🔒 `Tab/Item/Divider` | 2 | `Status`: `true` · `false`<br>`Divider`(표시), `Show number`(표시), `Text`(문구), `Num`(문구) | [2732:13433](https://www.figma.com/design/QdSoU2FW4XqAOUNUerpOLv/?node-id=2732-13433) |
<!-- figma-sync:end -->
