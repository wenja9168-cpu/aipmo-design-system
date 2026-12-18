# Component Contract · Tag · Badge · State · Chip

> 기준: [docs/DESIGN_LIBRARY.md](../../../docs/DESIGN_LIBRARY.md) · Figma Design Library(v2.0) › 🛠️ Component
> 값이 이 문서와 다르면 `DESIGN_LIBRARY.md`를 따릅니다. `[확인 필요]`는 아직 정해지지 않은 항목이며 임의로 채우지 않습니다.

## 1. 언제 쓰는가

Tag: 분류 · 단계 · 수치 요약(대표 · 수행RM · N개 사업기회). Badge: 상태 변화 표시(변경됨). Chip: 고른 항목 표시(선택된 구성원 · 전체 사업기회). **[관찰]** (screens/[수행RM] 확정 화면 기준, 2026-12-18)

## 2. 규칙

### 확정 화면 기준 사용 규칙 (screens/[수행RM] 설정 4화면 · 2026-12-18) [관찰]

- 태그 · 배지는 메인 타이틀보다 작게.
- 한 셀 Badge 1개. 선택 컨트롤과 뜻이 겹치는 Badge는 넣지 않습니다.
- 「대표」 Tag = `Tag--primary-400-solid` — 대표 행 이름 앞 · 홈 헤더탭 대표 탭 · 전체 사업기회 칩. 종속 사업기회에는 Tag를 붙이지 않습니다.
- 단계 Tag(「수행RM」 등)는 Orange 50 바탕 · 이름 앞.
- 상태 수치 Tag: 「N개 사업기회」 blue-50 solid · 「미반영 변경 N건」 red-50 solid (통합 정보 제목 옆).

### [관찰] Badge/Changed — 「변경됨」 (2026-12-18 등록)

| 항목 | 내용 |
|---|---|
| Figma | Design Library `Badge/Changed` [13903:104342](https://www.figma.com/design/QdSoU2FW4XqAOUNUerpOLv/?node-id=13903-104342) · key `b713337d3faf09bd61f466f01cf8278289f4070e` |
| 구성 | `Badge` small · solid · blue 인스턴스 + Prefix `Icon/Mono/Filled/Complete`(8) + 문구 「변경됨」 (Detach 없음) |
| 언제 | 1명만 지정하는 담당자 칸(PM · 수신처 등)에서 저장된 값과 다른 사람으로 바꿨을 때, 바뀐 값 옆에 1개만 붙인다. 완료 메시지(「A→B으로 변경되었습니다.」)와 함께 쓴다 |
| 쓰지 않는 곳 | 여러 명을 지정하는 칸(추가 · 삭제는 칩으로 보임) · 테이블 셀 상태 표시(Tag/Status 사용) |
| HTML | `.Badge-Changed` = 4/8 · `radius-full` · 배경 `--blue-50` · 글자 · 아이콘 `--blue-600` · C1-Medium. 라이브러리 Badge blue 배경은 원본이 변수 미연결(#E0EDFF)이라 가장 가까운 `--blue-50`을 씀 |
| 화면 | 수행RM 설정 › 권한 및 메일 설정 (Figma 18:490398) |

- **Chip — 구성원 선택 결과**: 1명 지정 칸은 Chip 없이 Input 안에 값, 여러 명 지정 칸은 Input 안 「부서 > 이름 외 N명」 + 아래 Chip 1줄 + 「N명 더보기」(→ 모달). 자세한 규칙은 [input.md](../controls/input.md) 「구성원 검색 Input」 (2026-12-18). **[관찰]**

## 3. HTML

`[확인 필요: 퍼블리싱 클래스 규칙 확정]` — DESIGN.md 확인 필요 표 「HTML 클래스 규칙」

<!-- figma-sync:start -->
## Figma 컴포넌트 매핑 (자동 생성)

> `scripts/sync_components.py`가 Figma Design Library(v2.0) 추출본(`design-system/figma/components.json`, 2026-12-11)으로 만든 구역입니다. 직접 고치지 말고 Figma를 고친 뒤 다시 추출합니다.
> 🔒 = 단독으로 쓰지 않는 내부 부품(Item · .Base). 화면에는 상위 컴포넌트 인스턴스를 씁니다.

| 컴포넌트 | 변형 | 속성 (Variant · 그 밖의 속성) | Figma |
|---|---|---|---|
| `Badge/Status` | 5 | `Color`: `red` · `blue` · `green` · `normal` · `purple`<br>`Icon`(아이콘 교체) | [12887:244219](https://www.figma.com/design/QdSoU2FW4XqAOUNUerpOLv/?node-id=12887-244219) |
| `Tag` | 28 | `Color`: `green-50` · `green-400` · `red-50` · `orange-50` · `orange-400` · `yellow-100` · `yellow-300` · `red-400` · `neutral-100` · `blue-200` · `red-200` · `purple-50` · `purple-400` · `neutral-80` · `neutral-150` · `neutral-350` · `neutral-600` · `primary-500` · `primary-50` · `primary-100` · `primary-400` · `green-200` · `neutral-250` · `blue-400` · `blue-50` · `primary-800` · `cyan-50` · `cyan-500`<br>`Style`: `outline` · `solid`<br>`Text`(문구), `Prefix-icon`(표시), `Suffix-icon`(표시), `Suffix`(아이콘 교체), `Prefix`(아이콘 교체) | [694:4472](https://www.figma.com/design/QdSoU2FW4XqAOUNUerpOLv/?node-id=694-4472) |
| `Badge` | 10 | `Size`: `large` · `small`<br>`Style`: `solid`<br>`Color`: `blue` · `purple` · `orange` · `red` · `yellow`<br>`Prefix-Icon`(표시), `Suffix-Icon`(표시), `Text`(문구), `Prefix`(아이콘 교체), `Suffix`(아이콘 교체) | [744:495](https://www.figma.com/design/QdSoU2FW4XqAOUNUerpOLv/?node-id=744-495) |
| `Badge/AI` | 2 | `Size`: `large` · `small` | [2933:7556](https://www.figma.com/design/QdSoU2FW4XqAOUNUerpOLv/?node-id=2933-7556) |
| `State` | 6 | `Type`: `red` · `yellow` · `green` · `gray` · `orange` · `indigo` | [694:4498](https://www.figma.com/design/QdSoU2FW4XqAOUNUerpOLv/?node-id=694-4498) |
| `Chip` | 1 | `Text`(문구), `Icon`(아이콘 교체), `Prefix-Icon`(표시), `Clear`(표시), `Checkbox`(표시) | [1185:1160](https://www.figma.com/design/QdSoU2FW4XqAOUNUerpOLv/?node-id=1185-1160) |
| `State/Navi` | 2 | `Status`: `incomplete` · `complete`<br>`Text`(문구) | [12217:91353](https://www.figma.com/design/QdSoU2FW4XqAOUNUerpOLv/?node-id=12217-91353) |
| `Tag/Description` | 1 | — | [12887:243687](https://www.figma.com/design/QdSoU2FW4XqAOUNUerpOLv/?node-id=12887-243687) |
| `Tag/Percentage` | 1 | — | [12887:243692](https://www.figma.com/design/QdSoU2FW4XqAOUNUerpOLv/?node-id=12887-243692) |
| `Label/Promis` | 1 | — | [12887:250340](https://www.figma.com/design/QdSoU2FW4XqAOUNUerpOLv/?node-id=12887-250340) |
| `Chip/Annotation` | 1 | `Icon`(아이콘 교체), `Number`(표시), `Text`(문구) | [12887:243783](https://www.figma.com/design/QdSoU2FW4XqAOUNUerpOLv/?node-id=12887-243783) |
| `Chip/Email` | 2 | `Type`: `manage` · `member`<br>`Name`(문구), `Email`(문구) | [12887:243809](https://www.figma.com/design/QdSoU2FW4XqAOUNUerpOLv/?node-id=12887-243809) |
| `dot` | 1 | — | [12887:243893](https://www.figma.com/design/QdSoU2FW4XqAOUNUerpOLv/?node-id=12887-243893) |
| `Badge/Small` | 2 | `Status`: `active` · `disabled`<br>`Number`(문구), `Text`(문구) | [12887:243874](https://www.figma.com/design/QdSoU2FW4XqAOUNUerpOLv/?node-id=12887-243874) |
| `Tag/Status` | 5 | `Type`: `success` · `error` · `info` · `data` · `ai`<br>`Text`(문구) | [12887:244187](https://www.figma.com/design/QdSoU2FW4XqAOUNUerpOLv/?node-id=12887-244187) |
| `Tag/Date` | 1 | `Text`(문구), `Date`(문구), `ㄴIcon`(아이콘 교체), `Show Icon`(표시) | [12887:243894](https://www.figma.com/design/QdSoU2FW4XqAOUNUerpOLv/?node-id=12887-243894) |
| `Badge/AiSummary` | 3 | `Color`: `purple` · `orange` · `primary`<br>`Text`(문구), `Prefix-Icon`(아이콘 교체) | [12912:82144](https://www.figma.com/design/QdSoU2FW4XqAOUNUerpOLv/?node-id=12912-82144) |
| `Badge/AI/Text` | 1 | — | [13444:84232](https://www.figma.com/design/QdSoU2FW4XqAOUNUerpOLv/?node-id=13444-84232) |
<!-- figma-sync:end -->
