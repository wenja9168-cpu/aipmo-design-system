# Component Contract · DataTable

> 기준: [docs/DESIGN_LIBRARY.md](../../../docs/DESIGN_LIBRARY.md) §3 Component › Views(`Table/Cell` 등) · §4.5 DataDisplay › DataTable · §4.7 AI 비정형 데이터 테이블 (최종 수정 2026-12-04)
> 값이 이 문서와 다르면 `DESIGN_LIBRARY.md`를 따릅니다. `[확인 필요]`는 임의로 채우지 않습니다.

## 1. 어디서 가져오는가

| 구분 | 이름 |
|---|---|
| Figma 컴포넌트 | `Table/Cell` · `CellFloating` · `DragDrop/Table` (내부 조립: `.Base/Table/Item/Status`, `.Base/Table/Item/text`) |
| 함께 쓰는 컴포넌트 | `CheckBox`(Table) · `Radio`(Table) · `Pagination/Item/Number` · `EmptyState` · `Skeleton` · `Tag` · `Badge` |
| HTML 클래스 | `.DataTable--{type}` `[확인 필요: 퍼블리싱 클래스 규칙 확정]` |

`.Base/*`는 내부 조립용이므로 화면에서 직접 쓰지 않습니다.

## 2. 테이블 타입

| 분류 | 타입 | 용도 |
|---|---|---|
| 조회형 | Normal | 기본 텍스트 리스트 |
| | CheckBox | 다중 행 선택 · 일괄 작업 |
| | Radio | 단일 행 선택 |
| 확장형 | Accordion | 계층 · 그룹 데이터 접고 펼치기 |
| | Expandable Row | 행별 상세 설명 + 추가 액션 |
| | Toggle | 숨겨진 보조 정보 노출 |
| 편집형 | Edit | 셀 직접 입력, SelectBox · SearchInput 복합, 실시간 연산 |

구성: Cell · Header(정렬 · 필터 진입점) · Row · Column(너비 조정 · 숨김 · 고정) · Title `[생략가능]` · Trailing Content `[생략가능]` · Footer `[생략가능]` · Pagination `[생략가능]`

## 3. 셀 (`Table/Cell`)

| Figma Property | 허용값 |
|---|---|
| `Type` | `single-line` · `text-dropdown` · `dropdown` · `button` · `text-link` · `icon` · `input` · `check` · `radio` · `bullet` · `data` · `multi-line` · `textfield` · `multi-input` |
| 기타 | Bottom divider · Divider · Header · Icon · Selected · Text |

- 테이블 안 Input · TextField · SelectBox는 **`small`** 만 씁니다 (행 높이 불규칙 방지).
- CheckBox는 `Variant=Table`(Header · Row 전용), Radio는 `Variant=Table`(행 선택 전용, Label 없음)을 씁니다.
- 헤더 라벨 옆 안내 아이콘은 `Icon/Mono/Line/Alert/Info` 10px를 라벨 뒤 `--spacing-2` 간격, 색 `Neutral/600`으로 둡니다. 설명은 Tooltip으로 보여줍니다 (2026-12-18 · 대표 사업기회 「기 사용내역」 D12). **[관찰]**

## 4. 행 상태 (배경 토큰)

| 상태 | 토큰 | 비고 |
|---|---|---|
| Normal | — | |
| Selected | `Bg/Table/Selected` | 선택된 행 |
| Focused | `Bg/Table/Focused` | Fixed, Expand Case |
| Add | `Bg/Table/Add` | 추가 중인 행 |
| Edit | `Bg/Table/Edit` | 편집 중인 행 |
| Danger | `Bg/Table/Danger` | 오류 · 위험 행 |
| Total | `Bg/Table/Total` | 합계 행 · 선 `Stroke/Table/Total` |
| Disabled | `Bg/Table/Disabled` | 선택 · 편집 불가 |
| Detected | `Bg/Table/Detected` | 변경 감지 |

기본 선: `Stroke/Table/Normal`

- **[가이드] 테이블 아코디언(Expandable Row) — 펼쳤을 때 Expand Container 위쪽 구분선은 생략 (2026-12-18)**: 펼친 행 셀의 아래 선(`Stroke/Table/Normal`)을 투명으로 두어 펼친 행과 Expand Container가 한 덩어리로 보이게 한다. 펼친 행 · 컨테이너 배경은 `Transparent/Primary/400/8%`, 펼친 행 글자 SemiBold. 컨테이너 아래 선은 그대로 둔다. 모달 안 표 포함 (대표 사업기회 이력관리 · 단계・점검항목 변경 이력).

- **선택 행 글자 굵기**: 테이블에서 Radio · CheckBox로 **행 전체가 선택(Selected)되면** 배경 `Bg/Table/Selected`와 함께 그 행 셀 안 글자의 **weight를 한 단계씩 올립니다** (Regular 400 → Medium 500 → SemiBold 600 → Bold 700). 글자마다 원래 굵기에서 한 단계이므로 Regular 셀은 Medium이 됩니다. Tag · Badge · Chip · 버튼 · 입력 컨트롤은 컴포넌트 규격 그대로 둡니다. 모달 안 표도 같습니다 (2026-12-15 요청 · 2026-12-18 전 화면 적용). **[관찰]**

## 5. 스크롤 · 페이지

- 세로 스크롤바는 **Body 셀 영역** 우측 상단, padding 4px.
- 가로 스크롤바는 테이블 하단에 테이블과 한 프레임으로 묶고 상하 padding 4px.
- 축소 시 우선순위 낮은 컬럼부터 말줄임, 필요하면 컬럼 영역 가로 스크롤 (§4.1 Reflow 4단계).
- 하단 Pagination은 **Number** (`Pagination/Item/Number`). Dot은 쓰지 않습니다.

## 6. AI 비정형 데이터 셀 (§4.7)

| 규칙 | 기준 |
|---|---|
| 높이 | **고정 높이 금지.** Min: 헤더 28px · 바디 36px (ChatContainer 안 28px 가능). Max: 120px 또는 3줄 → 말줄임 + Tooltip/Popover |
| 정렬 | 모든 셀 세로 정렬 **Top** |
| 컬럼 폭 | 고정 데이터(ID · 날짜 · 상태) 고정 폭(예: 100 · 120px), AI 서술형 `flex: 1` + `min-width: 300px` |
| 상세 | Row 클릭 → 우측 Slide Drawer (권장) 또는 셀 내 [더보기] → Row 확장 |
| 상태 UI | Empty/Null · Partial(Skeleton) · Error/Fallback(+[재시도]) · Streaming(Typing/Skeleton) **필수** |

## 7. 올바른 사용

```html
<section class="DataTable DataTable--checkbox">
  <table>
    <thead><tr>
      <th><input type="checkbox" aria-label="전체 선택"></th>
      <th>사업기회명</th>
      <th class="is-num">계약 금액</th>
    </tr></thead>
    <tbody>
      <tr class="is-selected">  <!-- Bg/Table/Selected -->
        <td><input type="checkbox" checked aria-label="교보생명 디지털 채널 재구축 선택"></td>
        <td>교보생명 디지털 채널 재구축</td>
        <td class="is-num">10,120,000,000</td>
      </tr>
    </tbody>
  </table>
  <nav class="Pagination--number" aria-label="페이지">…</nav>
</section>
```

### 확정 화면 기준 사용 규칙 (screens/[수행RM] 설정 4화면 · 2026-12-18) [관찰]

- 행의 **속성**(대표)은 선택 컨트롤로 표현하지 않습니다 — 핀 버튼 열 + 이름 앞 「대표」 Tag. 체크박스는 여러 건 작업(편집 · 삭제)에만.
- 한 셀 Badge는 1개 원칙. 출처 뱃지(PROMIS · AiPMO)는 셀 좌측 · 금액은 우측 (Figma 1912:558430).
- 금액은 천 단위 콤마 · 우측 정렬, 이력 상세 표의 모든 금액도 우측 정렬. 단위는 영역 단위로 한 번.
- 합계 행 `bg-table-total` + 기본 텍스트 색 (Primary 텍스트 금지).
- 선택 행: `Bg/Table/Selected` + 셀 글자 weight 한 단계 ↑ (§4, 모달 표 포함).
- 대표 지정 핀 Disabled: 바탕 없이 Filled 아이콘 `Neutral/250` (권한 없음 · 편집 불가). 선택 가능 Line `Neutral/700`, 현재 대표 Filled `Primary/500`.
- 편집 모드에서 이름 열이 잘리지 않게 고정 폭(400) + 넘치면 체크 · 대표 · 이름 열 sticky + 가로 스크롤 (Figma 2071:3062).
- 모든 셀 세로 정렬 Top (§6).
- 페이지네이션이 붙은 표는 마지막 행 bottom-divider를 생략합니다 (페이지네이션 윗선과 겹치지 않게).
- 모달 안 목록 표는 높이를 고정합니다 — 남는 높이는 표 영역이 채우고 페이지네이션 위치 · 결과 없음 EmptyState 높이도 같게.
- 총 건수 「총 {n}건」: n = `Primary/500` · 13 SemiBold.
- 열 폭은 Figma 셀 너비를 그대로 쓰고, 사용자 요청으로 바꾼 폭은 화면 주석에 근거를 남깁니다 (단계・점검항목 기준일 224 → 316).

## 8. 이렇게 쓰지 않는다

| 반례 | 이유 | 대신 |
|---|---|---|
| 한 테이블에 CheckBox와 Radio 동시 사용 | 선택 방식 혼란 (§4.5 Don't) | 다중은 CheckBox, 단일은 Radio 중 하나만 |
| 데이터 없이 빈 테이블만 남김 | 오류로 오인 (§4.5 Don't) | `EmptyState` (Content 안 높이 200px) |
| 테이블 안 입력 필드 Size 혼용 | 행 높이 불규칙 (§4.3 Don't) | `small` 통일 |
| 행 배경을 hex로 직접 지정 | 토큰 우회 | `Bg/Table/*` |
| AI 서술형 셀에 고정 높이 | 내용 잘림 (§4.7) | Min/Max + 말줄임 + Tooltip |
| 테이블 하단에 Dot 페이지네이션 | 용도 불일치 (§4.4) | Number |

## 9. 접근성

- 선택 컨트롤은 `aria-label`에 행 식별값(예: 사업기회명)을 포함합니다.
- 키보드: Tab으로 헤더 컨트롤 → 행 컨트롤 이동, Space로 선택 토글.
- 말줄임된 셀은 전체 텍스트를 Tooltip으로 제공합니다.
- 상태를 색만으로 표현하지 않습니다 (Tag · 아이콘 병행).

## 10. 확인 체크리스트

- [ ] 선택 방식이 테이블당 하나인가 (CheckBox 또는 Radio)
- [ ] 데이터가 없을 때 EmptyState가 있는가
- [ ] 테이블 안 입력 필드가 모두 `small`인가
- [ ] 행 상태 배경이 `Bg/Table/*` 토큰인가
- [ ] 선택된 행의 셀 글자가 한 단계 굵어지는가 (Regular → Medium · Medium → SemiBold, Tag · Badge · 버튼 제외)
- [ ] 하단 Pagination이 Number인가
- [ ] AI 서술형 셀에 고정 높이가 없고 4가지 상태 UI가 있는가

<!-- figma-sync:start -->
## Figma 컴포넌트 매핑 (자동 생성)

> `scripts/sync_components.py`가 Figma Design Library(v2.0) 추출본(`design-system/figma/components.json`, 2026-12-11)으로 만든 구역입니다. 직접 고치지 말고 Figma를 고친 뒤 다시 추출합니다.
> 🔒 = 단독으로 쓰지 않는 내부 부품(Item · .Base). 화면에는 상위 컴포넌트 인스턴스를 씁니다.

| 컴포넌트 | 변형 | 속성 (Variant · 그 밖의 속성) | Figma |
|---|---|---|---|
| `DragDrop/Table` | 2 | `Active`: `true` · `false`<br>`Show Selected`(표시) | [12943:92845](https://www.figma.com/design/QdSoU2FW4XqAOUNUerpOLv/?node-id=12943-92845) |
| `Table/Cell` | 14 | `Type`: `dropdown` · `icon` · `button` · `check` · `text-dropdown` · `input` · `text-link` · `radio` · `bullet` · `single-line` · `data` · `multi-line` · `textfield` · `multi-input`<br>`Divider`(표시), `ㄴ Left`(표시), `ㄴ Right`(표시), `Header`(표시), `Icon`(아이콘 교체), `Bottom divider`(표시), `Text`(표시), `Selected`(표시), `Disabled`(표시) | [767:6567](https://www.figma.com/design/QdSoU2FW4XqAOUNUerpOLv/?node-id=767-6567) |
| 🔒 `Table/Item/Status` | 4 | `Status`: `normal` · `danger` · `disabled`<br>`Header`: `true` · `false`<br>`Divider`(표시), `Text`(문구), `Description`(표시), `Tag`(표시), `Selected`(표시), `ㄴ Right`(표시), `ㄴ Left`(표시), `ㄴ Top`(표시), `Tag Set`(표시), `Bottom divider`(표시) | [767:6253](https://www.figma.com/design/QdSoU2FW4XqAOUNUerpOLv/?node-id=767-6253) |
| 🔒 `Table/Item/text` | 10 | `Type`: `regular` · `medium` · `semibold`<br>`Focus`: `true` · `false`<br>`Header`: `true` · `false`<br>`Show Suffix`(표시), `Text`(문구), `Suffix-icon`(아이콘 교체), `Show Prefix`(표시), `Prefix-icon`(아이콘 교체) | [767:6274](https://www.figma.com/design/QdSoU2FW4XqAOUNUerpOLv/?node-id=767-6274) |
| `CellFloating` | 2 | `Active`: `false` · `true`<br>`Show divider`(표시), `ㄴleft`(표시), `ㄴright`(표시), `Selected`(표시) | [12718:180391](https://www.figma.com/design/QdSoU2FW4XqAOUNUerpOLv/?node-id=12718-180391) |
<!-- figma-sync:end -->
