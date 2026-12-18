# Component Contract · Input

> 기준: [docs/DESIGN_LIBRARY.md](../../../docs/DESIGN_LIBRARY.md) · Figma Design Library(v2.0) › 🛠️ Component
> 값이 이 문서와 다르면 `DESIGN_LIBRARY.md`를 따릅니다. `[확인 필요]`는 아직 정해지지 않은 항목이며 임의로 채우지 않습니다.

## 1. 언제 쓰는가

값 입력 · 검색 · 구성원 지정(검색 Input → 모달)에 씁니다. 입력이 여러 개면 상단 Label 필수. **[관찰]** (screens/[수행RM] 확정 화면 기준, 2026-12-18)

## 2. 규칙

- **변경 감지 칸**: 외부 보고(Monthly 등)로 값이 바뀐 칸은 Stroke `Red/400` + 값 옆 red dot(5×5, `Red/400`)으로 표시합니다. 점은 값 텍스트 끝에서 2, 윗선은 아이콘 윗선에 맞춥니다 (Figma 34:738127). **[관찰]**
- 사용자가 감지 칸을 **직접 수정하면 반영 상태**가 되고, 원래 감지 값으로 되돌리면 다시 감지 상태로 돌아갑니다. 상태는 칸 위 Notification 배너(감지 `warning` ↔ 반영 `complete`)와 함께 바뀝니다 → [notification.md](../feedback/notification.md) (2026-12-18, Figma 1667:549500 · 1667:549630). **[관찰]**
- HTML: 입력 글자는 Input 높이 전체 기준으로 세로 가운데 정렬합니다 (줄 높이 상자를 가운데 두면 1배율에서 1~2px 떠 보임). **[관찰]**
- 그 밖의 규칙 `[확인 필요]`

### 구성원 검색 Input — 선택 결과 · Chip 표현 2가지 (2026-12-18 · 수행RM 설정 › 권한 및 메일 설정) **[관찰]**

검색 Input(`Input` + suffix `Icon/Mono/Line/Search`)으로 사람을 고르는 칸은 **Input 전체가 누르는 영역**입니다. 플레이스홀더 · 값 · 배지 어디를 눌러도 바로 구성원 선택 모달이 열리고, 키보드는 검색어 입력 후 Enter로 엽니다. 모달 적용 결과는 1명만 고르는 칸과 여러 명을 고르는 칸이 다르게 보여 줍니다.

| 구분 | ① Search Input (1명 지정) | ② Multi Input (여러 명 지정) |
|---|---|---|
| 예 | PM · PM 수신처 | PMO · 수신처 · 참조처 |
| 모달 | 「구성원 설정」 Radio · 선택된 구성원 패널 없음 | 「구성원 선택」 CheckBox + 오른쪽 「선택된 구성원」 패널 |
| Input 안 (filled) | 이름 1개 (B3-Medium `Fg/Label/Neutral`) + 값을 바꿨으면 `Badge/Changed`(「변경됨」) | 첫 번째 항목 「부서 > 이름」 + 2명 이상이면 「외 **N**명」 (B3-Medium `Fg/Label/Neutral`, N만 SemiBold `Neutral/800`) · 넘치면 말줄임 |
| Input 아래 | **Chip 없음**. 값을 바꿨으면 완료 메시지 「이전→새 이름으로 변경되었습니다.」 | 1명: 이름 Chip 1개 · 2명 이상: 카드 안 Chip 1줄 + 「N명 더보기」 (아래) |
| 지우기 | 빈 Input에서 Backspace 또는 모달에서 다시 선택 | Chip × (한 명씩) · 모달에서 해제 |
| Figma | 18:490812 | 1552:529821 (Input) · 1556:740344 (Chip 1줄) |

② Multi Input 2명 이상 — Input 아래 Chip 카드
- 카드: `Neutral/10` 배경 · **stroke 없음** · 8R · padding 8. 타이틀(「선택된 구성원 (총 N명)」)과 [전체 삭제]는 두지 않습니다.
- Chip(`Chip`, Clear 표시): 「부서 > 이름」 C2-Semibold `Primary/500` · `Primary/50` 배경 · `Primary/300` stroke · 6R · padding 4/8 · 높이 26 · 간격 세로 2 / 가로 4.
- **항상 1줄**: 화면 폭에 들어가는 만큼만 보이고 마지막에 「+ N명 더보기」 Chip(`Primary/50` · stroke 없음 · `Icon/Mono/Line/Special/Add` 10)을 둡니다. N은 숨겨진 인원입니다.
- 「N명 더보기」를 누르면 카드를 펼치지 않고 **구성원 모달**을 엽니다 (모달에서 전체 확인 · 수정).

모달 「선택된 구성원」 패널 (② 전용, Figma 1552:566099)
- 0명: 「선택된 구성원이 없습니다.」 안내 · 1명: Chip(「부서 > 이름」 + ×) 1개.
- 2명 이상: 위에 CheckBox 16 「전체 선택 (총 N명)」(N = 체크한 칩 수, `Primary/500`) + 오른쪽 Button outline assistive xsmall [선택 제외], 구분선 `Stroke/Neutral/Assistive`, 그 아래 Chip 세로 목록(CheckBox small 14 + 「부서 > 이름」 + ×, 넘치면 말줄임). [선택 제외]는 체크한 칩을 선택에서 뺍니다.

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
