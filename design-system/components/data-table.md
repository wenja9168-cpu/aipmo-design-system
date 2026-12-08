# Component Contract · DataTable

> 기준: [docs/DESIGN_LIBRARY.md](../../docs/DESIGN_LIBRARY.md) §3 Component › Views(`Table/Cell` 등) · §4.5 DataDisplay › DataTable · §4.7 AI 비정형 데이터 테이블 (최종 수정 2026-12-04)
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
- [ ] 하단 Pagination이 Number인가
- [ ] AI 서술형 셀에 고정 높이가 없고 4가지 상태 UI가 있는가
