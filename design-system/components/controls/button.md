# Component Contract · Button

> 기준: [docs/DESIGN_LIBRARY.md](../../../docs/DESIGN_LIBRARY.md) §3 Component › Button · §4.3 Controls › Button (최종 수정 2026-12-04)
> 값이 이 문서와 다르면 `DESIGN_LIBRARY.md`를 따릅니다. `[확인 필요]`는 아직 정해지지 않은 항목이며 임의로 채우지 않습니다.

## 1. 어디서 가져오는가

| 구분 | 이름 |
|---|---|
| Figma 컴포넌트 | `Button` (Design Library(v2.0) › 🛠️ Component › Button) |
| 관련 컴포넌트 | `Button/Actions` · `Button/Rounded` · `Button/Header` · `Button/Outlink` · `Button/ArrowCircle` · `Header/buttonArea` |
| HTML 클래스 | `.Button--{variant}-{color}-{size}` (예: `.Button--solid-primary-medium`) `[확인 필요: 퍼블리싱 클래스 규칙 확정]` |

## 2. 속성

| Figma Property | 허용값 | HTML / 코드 | 기본값 |
|---|---|---|---|
| `Variant` | `solid` · `outline` · `icon` · `text-link` · `text` | 클래스 `{variant}` | `solid` `[확인 필요]` |
| `Color` | `primary` · `submit` · `danger` · `alternative` · `assistive` | 클래스 `{color}` | — |
| `Size` | `large`(48) · `medium`(40) · `small`(28) · `xsmall`(24) | 클래스 `{size}` | `medium` `[확인 필요]` |
| `Disabled` | `false` · `true` | `disabled` 속성 | `false` |
| `Hover` | `false` · `true` | `:hover` 상태 (속성 아님) | — |
| `Prefix` · `Prefix-Icon` | 표시 여부 · 아이콘 | 앞 아이콘 슬롯 | 숨김 |
| `Suffix` · `Suffix-Icon` | 표시 여부 · 아이콘 | 뒤 아이콘 슬롯 | 숨김 |
| `Text` | 문자열 | 버튼 라벨 | — |

- 변형 수: 104
- Radius (Size별 · 한 버튼 안에서 섞지 않음)

| Size | 높이 | Radius | CSS 변수 |
|---|---|---|---|
| `large` | 48 | `Radius/8R` | `--radius-8` |
| `medium` | 40 | `Radius/8R` | `--radius-8` |
| `small` | 28 | `Radius/6R` | `--radius-6` |
| `xsmall` | 24 | `Radius/4R` | `--radius-4` |

- 상태: Normal · Hover · Disabled
- Size 값은 소문자만 씁니다 (`Large`, `XSmall` 등 사용 금지).
- Figma의 `Hover`는 화면 상태를 그리기 위한 Variant이고, HTML에서는 `:hover`로 처리합니다 (1:1 대응 아님).
- `Prefix-Icon`은 Figma 원본 SVG를 `currentColor`로 넣고, 아이콘과 라벨 간격은 `--spacing-4`입니다. 예: [분석자료 추가등록] 앞 `Icon/Mono/Line/Special/Upload` 10px (2026-12-18 · 대표 사업기회 D12). **[관찰]**
- 편집 모드처럼 **그 상태에서 쓸 수 없는 Primary 처리 버튼은 비활성 대신 숨깁니다.** 한 영역에 Primary는 확정 버튼([저장]) 하나만 남깁니다. 예: 대표 사업기회 편집 중 [재통합] 숨김 (설계 매트릭스 ⑥은 비활성 표시였으나 2026-12-18 결정). **[관찰]**
- `Button/Back`(<)은 화면의 상위(홈)로 돌아갑니다. 프로토타입(컨펌 파일)에서는 홈 화면으로 연결합니다 → [WORK_RULES §8](../../../docs/WORK_RULES.md#8-컨펌-파일--프로토타입-연결).

## 3. 언제 쓰는가 (Color)

| Color | 용도 | 배경 · 외곽선 토큰 |
|---|---|---|
| `primary` | 페이지(영역) 내 가장 중요한 주요 액션 | `Bg/Button/Primary` · Hover `Bg/Button/PrimaryHover` · Outline `Bg/Button/PrimaryOut` + `Stroke/Button/PrimaryOut` |
| `submit` | 저장 · 제출 등 긍정적 확정 액션 | `Bg/Button/Submit` · Hover `Bg/Button/SubmitHover` |
| `danger` | 삭제 · 초기화 등 되돌릴 수 없는 위험 액션 | `Bg/Button/Danger` · Hover `Bg/Button/DangerHover` · Outline `Bg/Button/DangerOut` + `Stroke/Button/DangerOut` |
| `alternative` | 주요 액션과 대비되는 동등한 선택지 | `Bg/Button/Alternative` + `Stroke/Button/Alternative` |
| `assistive` | 주요 액션을 보완하는 보조 액션 | `Bg/Button/Assistive` + `Stroke/Button/Assistive` |
| (Disabled) | 비활성 | `Bg/Button/Disabled` + `Stroke/Button/Disabled` · 텍스트 `Fg/Label/Assistive03` |

| Variant | 쓰는 경우 |
|---|---|
| `solid` · `outline` | 일반 액션 |
| `icon` | 텍스트 없이도 의미가 명확할 때만 |
| `text-link` | 링크 성격의 이동 (Text 버튼과 별개) |
| `text` | 보조 액션 |

- 팝업 하단 버튼 묶음은 `Button/Actions` (`Type=normal|alternative|compact`, `Split=true|false`)를 씁니다. → [modal.md](../feedback/modal.md)

## 4. 올바른 사용

```html
<div class="Toolbar">
  <button class="Button--text-assistive-small">이력관리</button>
  <button class="Button--outline-alternative-small">사업기회 추가</button>
  <button class="Button--solid-primary-small">통합</button>
</div>
```

- **[절대 규칙] 텍스트 정가운데 (2026-12-18)**: 버튼 글자는 박스 정가운데에 둔다. 글자 잉크의 위 · 아래 여백과 좌 · 우 여백 차이가 **0.5px 이하**여야 한다 (모든 버튼 · 모든 화면).
  - 세로: `display:inline-flex; align-items:center; justify-content:center`, Size 높이 토큰, **위 · 아래 padding 같게(0)**. 화면마다 padding-top · margin · transform으로 글자를 밀어 맞추지 않는다.
  - 1배율 화면만 Pretendard 한글이 위로 뜨므로 `@media (max-resolution:1.49dppx)` 안에서만 텍스트를 1px(`--spacing-2` padding-top) 내리고 아이콘은 제자리. 2배율 이상(Retina)에는 보정을 넣지 않는다 — 한 값으로 두 배율을 맞추려 하면 수정할 때마다 한쪽이 흔들린다.
  - 수정한 뒤에는 반드시 `scripts/qa/button_center/run.sh`(K=1 · 2)로 잉크 위치를 재서 확인한다. 1배율은 부모 위치가 소수점(px)이면 ±1px 오차가 남을 수 있어 2배율 결과를 기준으로 한다.

### 확정 화면 기준 사용 규칙 (screens/[수행RM] 설정 4화면 · 2026-12-18) [관찰]

- 한 영역에 Primary 1개. 조회 성격(이력관리 등)은 Text/Outline Assistive로 낮춥니다 (대표 사업기회 툴바).
- 선택한 행이 있어야 하는 행동(사업기회 삭제 · 편집)은 선택 시에만 활성화합니다.
- 편집 모드에서 쓸 수 없는 Primary 처리 버튼(재통합)은 비활성으로 두지 않고 **숨겨** [저장] 하나만 Primary로 둡니다.
- 툴바에서 그룹이 다르면 `ButtonGroup__div`(세로 Divider)로 나눕니다 — [이력관리] | [사업기회 추가 · 추가금액 입력 · 삭제 · 편집 · 재통합].
- 같은 영역 버튼은 같은 Size (툴바 xsmall 24 · 4R).
- `Button/Rounded`(24 원형 · White · Neutral/150 선 · Add 10)는 Accordion/CostInfo 더보기 [+]에만 씁니다.
- 대표 지정 핀(`Button-Pin`): 선택 가능 Line `Neutral/700` · 현재 대표 Filled `Primary/500` · Disabled는 바탕 없이 Filled `Neutral/250` ([data-table.md](../data-display/data-table.md)).
- 헤더 탭 `Button/ArrowCircle`(+): 닫힘 `Neutral/600` · 열림(×) `Neutral/700` = 왼쪽 ‹ › 활성 색 ([header.md](../layout/header.md)).
- 되돌릴 수 없는 확정 버튼은 「확인」이 아니라 **행동 이름**(통합 · 삭제 · 재통합)으로 씁니다 ([modal.md](../feedback/modal.md)).

## 5. 이렇게 쓰지 않는다

| 반례 | 이유 | 대신 |
|---|---|---|
| 한 영역에 `primary` 버튼 2개 이상 | 주요 액션이 흐려짐 (§4.3 Don't) | 하나만 `primary`, 나머지는 `alternative` · `assistive` |
| `style="background:#5B7CFF"` 등 임의 색 · 그라데이션 | 시스템 컬러 우회 (§4.3 Don't) | `Bg/Button/*` 토큰 |
| 삭제 버튼에 `primary` | 위험 액션 구분 불가 | `danger` |
| `Size=Large`, `XSmall` 표기 | 네이밍 규칙 위반 (§5.2) | `large`, `xsmall` |
| 아이콘을 lucide 등으로 대체 | 아이콘 임의 변경 금지 (§3 아이콘 구현 규칙) | 디자인 전달 SVG 원본 |
| 의미가 불분명한데 `icon` 버튼만 사용 | 용도를 알 수 없음 | 텍스트 버튼 또는 Tooltip 병행 |

## 6. 접근성

- `<button>` 요소를 씁니다. `div` · `span`에 클릭을 걸지 않습니다.
- `icon` 버튼은 `aria-label`을 반드시 넣습니다.
- 비활성은 `disabled` 속성으로 처리하고, 이유가 필요하면 Tooltip으로 안내합니다.
- 포커스 링은 `shadow-focus`. Hover와 구분돼야 합니다.
- 라벨이 길어지면 버튼 크기를 늘리지 말고 문구를 줄입니다 `[확인 필요: 말줄임 허용 여부]`.

## 7. 확인 체크리스트

- [ ] 버튼 글자 잉크 상하 · 좌우 차이 0.5px 이하 (`scripts/qa/button_center/run.sh`, K=2) — 절대 규칙

- [ ] 영역마다 `primary`는 1개 이하인가
- [ ] Color가 용도(§3 표)와 맞는가
- [ ] 색 · 외곽선이 `Bg/Button/*` · `Stroke/Button/*` 토큰인가
- [ ] Size가 4종 소문자 값 중 하나인가
- [ ] 아이콘이 원본 SVG이고 8/10/12/16/24px인가
- [ ] `icon` 버튼에 `aria-label`이 있는가

<!-- figma-sync:start -->
## Figma 컴포넌트 매핑 (자동 생성)

> `scripts/sync_components.py`가 Figma Design Library(v2.0) 추출본(`design-system/figma/components.json`, 2026-12-11)으로 만든 구역입니다. 직접 고치지 말고 Figma를 고친 뒤 다시 추출합니다.
> 🔒 = 단독으로 쓰지 않는 내부 부품(Item · .Base). 화면에는 상위 컴포넌트 인스턴스를 씁니다.

| 컴포넌트 | 변형 | 속성 (Variant · 그 밖의 속성) | Figma |
|---|---|---|---|
| `Button` | 104 | `Variant`: `outline` · `solid` · `icon` · `text-link` · `text`<br>`Size`: `large` · `medium` · `small` · `xsmall`<br>`Color`: `primary` · `assistive` · `alternative` · `submit` · `danger`<br>`Disabled`: `true` · `false`<br>`Hover`: `true` · `false`<br>`Prefix-Icon`(표시), `Suffix-Icon`(표시), `Text`(문구), `Prefix`(아이콘 교체), `Suffix`(아이콘 교체), `Prefix-icon`(표시), `Suffix-icon`(표시) | [564:2231](https://www.figma.com/design/QdSoU2FW4XqAOUNUerpOLv/?node-id=564-2231) |
| `Button/Header` | 24 | `Variation`: `outline` · `solid`<br>`Size`: `small` · `xsmall`<br>`Color`: `owner` · `admin`<br>`Disabled`: `false` · `true`<br>`Hover`: `false` · `true` | [2215:2818](https://www.figma.com/design/QdSoU2FW4XqAOUNUerpOLv/?node-id=2215-2818) |
| `Button/Actions` | 4 | `Type`: `normal` · `alternative` · `compact`<br>`Split`: `true` · `false`<br>`ㄴSub button`(표시) | [949:1106](https://www.figma.com/design/QdSoU2FW4XqAOUNUerpOLv/?node-id=949-1106) |
| `Button/Rounded` | 4 | `Size`: `large` · `medium` · `small` · `xsmall`<br>`Text`(문구), `Prefix-icon`(표시) | [11514:224326](https://www.figma.com/design/QdSoU2FW4XqAOUNUerpOLv/?node-id=11514-224326) |
| `Button/ArrowCircle` | 4 | `State`: `normal` · `hover`<br>`Arrow`: `left` · `right` | [667:5263](https://www.figma.com/design/QdSoU2FW4XqAOUNUerpOLv/?node-id=667-5263) |
| `Button/Outlink` | 3 | `Hover`: `true` · `false`<br>`Active`: `true` · `false` | [12942:236702](https://www.figma.com/design/QdSoU2FW4XqAOUNUerpOLv/?node-id=12942-236702) |
| `Button/Back` | 1 | — | [13763:85425](https://www.figma.com/design/QdSoU2FW4XqAOUNUerpOLv/?node-id=13763-85425) |
<!-- figma-sync:end -->
