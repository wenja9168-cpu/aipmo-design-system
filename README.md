# AiPMO Design System — 필수 규칙

AiPMO 2.0 Design Library v2.0으로 화면이나 프로토타입을 만들 때 **반드시 지켜야 하는 규칙**만 모았습니다.

| 항목 | 내용 |
|---|---|
| 기준 문서 | [docs/DESIGN_LIBRARY.md](docs/DESIGN_LIBRARY.md) **(최신 기준)** |
| 최종 수정 | 2026-12-18 |
| Figma 파일 | Design Library(v2.0) |
| 적용 범위 | AiPMO 2.0 리뉴얼 |

모든 규칙과 값은 `DESIGN_LIBRARY.md`를 기준으로 합니다. 다른 문서와 내용이 다르면 `DESIGN_LIBRARY.md`를 따르고, 이 README도 `DESIGN_LIBRARY.md`가 바뀌면 함께 갱신합니다.

---

## 1. 토큰 · [§2 Foundation](docs/DESIGN_LIBRARY.md#2-foundation)

- 색 · 간격 · 반경 · 그림자는 **토큰으로만** 지정합니다. 토큰에 없는 hex나 임의 px를 쓰지 않습니다.
- 색은 역할이 정해진 곳(텍스트 · 배경 · 외곽선 · 버튼 · 테이블 상태)에 **Semantic을 우선** 쓰고, 맞는 Semantic이 없으면 **Atomic**을 씁니다.
- 임의 컬러 · 그라데이션을 만들지 않습니다. 그라데이션은 `Bg/Gradient/*` 스타일만 사용합니다.
- 흰 배경 위 텍스트는 대비 **4.5:1 이상**. `Fg/Status/Success` · `Fg/Status/Warning`은 텍스트로 쓰지 않습니다 (아이콘·배지 전용). Cyan 텍스트는 700 이상.
- 테마는 **Light 단일**입니다. Dark 값을 임의로 만들지 않습니다.
- 글꼴은 **Pretendard Variable**, 텍스트 스타일은 §2.3 Typography 스케일(D1~C3)만 사용합니다.

## 2. 아이콘 · [§3 아이콘 구현 규칙](docs/DESIGN_LIBRARY.md#아이콘-구현-규칙-ai개발-공통)

- 디자인에서 전달한 **SVG 원본만** 사용합니다. lucide · heroicons · material 등 다른 라이브러리로 대체하지 않습니다.
- SVG path를 새로 그리거나 수정하지 않습니다.
- 사이즈 **8 / 10 / 12 / 16 / 24px**만 · 선 두께 **0.76px** · Round cap · Mono는 `currentColor`.
- 필요한 아이콘이 없으면 **작업을 멈추고** 아이콘명과 사용 위치를 디자인에 요청합니다.

## 3. 레이아웃 · [§4.1 Layout](docs/DESIGN_LIBRARY.md#41-layout)

- 기준 해상도 **1920**, 브레이크포인트 **1536 / 1300**. 크기를 줄이지 않고 **여백과 배치**를 바꿉니다 (버튼 · 입력필드 · 카드 크기는 모든 폭에서 동일).
- **1300 미만은 압축하지 않습니다.** 최소 너비 고정 + 가로 스크롤.
- 축소 순서: 좌우 여백 → LNB 축소 → 그리드 재배치 → 테이블 컬럼 정리 → 최소 너비 + 가로 스크롤.
- **[절대 규칙] 스크롤바는 Library `Scroll`만**: bar 4px · radius full · Neutral/250, 4px 여백, 스크롤 영역(track) 선 · 배경 없음. 임의 스크롤 금지 (모달 포함).
- **[절대 규칙] 전체 스크롤 막대는 숨김**: 화면 · Result Container · 모달 전체 스크롤은 막대 미노출(스크롤은 유지), 막대는 표 · 목록 · 입력 등 콘텐츠 상자 스크롤에만, 겹치면 안쪽 1개만.
- **[절대 규칙] 스크롤 내용은 상자 안에서 crop**: 여백 · 테두리 상자는 `overflow:hidden`, 안쪽 감싼 요소만 스크롤 (모달 표 · 목록 포함).
- 컨테이너: Radius `12R` · Padding 16 · Gap 16. 컨테이너 간 16, Divider 상·하 14.
- Chat Open 시 LNB · Result · Drag · Chat 사이 **8px**.
- **LNB는 해상도별 커스텀 컴포넌트**입니다. 1920 · 1536 · 1300마다 디자인이 따로 정의되어 있으니 해당 해상도의 `Lnb` 변형을 그대로 씁니다 (1300은 사업기회 관리가 세로 목록). 패널 배경은 쓰지 않습니다.
- 데이터가 없으면 **반드시 EmptyState**. Result Container · Content 안에서는 높이 **200px 고정**.
- **[절대 규칙] Chevron 화살표**: Figma 원본 Chevron(`Icon/Mono/Line/Chevron` 10×10) 그대로, rotate로만 방향 전환(뒤집기 scale과 섞지 않음), 하위가 있는 항목엔 누락 금지. **Radio selected** 흰 점 지름 14→4 · 16→5 · 18→6 (Library 1661:2164).
- **[절대 규칙] EmptyState 아이콘**: 정보 자체가 없음 → `common`(원 + 점), 검색 · 조건 검색 결과 없음 → `paper`(문서). Figma 원본 SVG만, 아이콘 아래 문구 1줄.

## 4. 컴포넌트 · [§3 Component](docs/DESIGN_LIBRARY.md#3-component) · [§4.3 Controls](docs/DESIGN_LIBRARY.md#43-controls) · [§4.4 Navigation](docs/DESIGN_LIBRARY.md#44-navigation) · [§4.5 DataDisplay](docs/DESIGN_LIBRARY.md#45-datadisplay)

**공통**
- 있는 컴포넌트를 먼저 씁니다. 같은 역할의 컴포넌트를 새로 만들거나 **Detach하지 않습니다.**
- Size 값은 `xsmall` · `small` · `medium` · `large` (소문자), 상태 값은 `success`로 씁니다.
- 태그 · 배지는 메인 타이틀보다 작게. 하위 타이틀을 상위 타이틀보다 크게 만들지 않습니다.

**Button**
- 한 영역에 **Primary 버튼은 1개**.
- **[절대 규칙] 텍스트 정가운데**: 글자 잉크 상하 · 좌우 차이 0.5px 이하. 위 · 아래 padding 같게, 화면별로 밀어 맞추기 금지 (1배율 보정만 미디어쿼리).
- Radius는 Size별로 고정: large · medium **8R** · small **6R** · xsmall **4R**.
- 색은 용도대로만: Primary 주요 액션 · Submit 긍정적 확정 · Danger 되돌릴 수 없는 액션 · Alternative 동등한 선택지 · Assistive/Text 보조.

**선택 컨트롤**
- 단일 선택은 **Radio**, 다중 선택은 **CheckBox**. 단일 선택에 CheckBox를 쓰지 않습니다.
- **한 테이블에 CheckBox와 Radio를 함께 쓰지 않습니다.**
- Tab · Segment는 선택 항목 **하나만** 활성. 한 그룹 안에서 형태를 섞지 않고, Segment와 Tab을 같은 위계에 두지 않습니다.
- Switch(Toggle)는 즉시 적용합니다. **별도 저장 버튼과 함께 쓰지 않습니다.**

**입력**
- 입력 필드가 여러 개면 **Label 필수**. Placeholder만으로 구성하지 않습니다. Label은 입력창 **상단**에 일관 배치.
- **테이블 안 Input · TextField · SelectBox는 small**로 통일합니다.
- 화면 필터 · 뷰 전환 SelectBox는 **Inline**.
- 기간 입력은 Multi DatePicker를 씁니다 (Single 두 개 나열 금지).

**DataTable**
- 데이터가 없으면 EmptyState를 함께 둡니다 (빈 테이블만 남기지 않음).
- 행 상태는 `Bg/Table/*` 토큰으로 표현합니다.
- Radio · CheckBox로 행이 선택되면 배경 `Bg/Table/Selected` + 셀 글자 weight **한 단계 ↑** (Regular → Medium → SemiBold → Bold, Tag · Badge · 버튼 제외).
- 테이블 하단 Pagination은 **Number** 타입 (Dot 사용 금지).

**Stepper**
- Active는 **한 단계에만**. 지나간 단계를 Pending으로 두지 않습니다.

**Card · FloatingBar**
- 카드 하나에 **지표 하나**.
- FloatingBar는 **Result Container 하단에 고정**. 강조 수치만 Primary, 기준 수치는 Assistive.

## 5. 피드백 · [§4.6 Feedback](docs/DESIGN_LIBRARY.md#46-feedback)

**Popup (Modal / Alert)**
- Alert는 문구 **2줄 이내**, 그보다 복잡하면 Modal.
- Radius `20R` · **Shadow 없음** (딤 `Bg/Common/Dimmed`로 구분) · Header 배경 `Bg/Popup/Header`.
- **Modal** 하단 Action은 **2버튼만** (`Button/Actions`). 1버튼은 쓰지 않고, 조회 전용은 우측 상단 X로만 닫습니다.
- **Alert**는 하단 CTA **필수**. 결정은 2버튼, 안내만이면 [확인] 1개. X만 있는 Alert는 쓰지 않습니다.
- 본문은 **좌측 정렬**. 내용이 길면 콘텐츠 높이를 제한하고 헤더 · 하단 버튼을 고정합니다.
- Width는 378 · 480 · 640 · 800 · 1200 · 1600 중에서만 선택합니다.

**Toast · Notification · Tooltip**
- Toast는 **580px 고정**, Container 상단 10px 가로 중앙. 여러 개면 같은 위치에 순차 중첩. 문구는 **1줄 30자 이내**(공백 포함), 넘으면 Alert + [확인].
- Notification은 관련 영역 **바로 위**, 아이콘과 메시지를 함께 (텍스트 단독 금지). **단일 배너**만 쓰고 배너 안에 버튼 · 링크 · 체크박스를 넣지 않습니다 (`Notification/Stack` 미사용).
- Tooltip은 트리거와 **4px** 간격, 꼬리가 대상을 정확히 가리키게.

**Skeleton · DataLoader**
- Skeleton은 로딩 대기가 있는 영역에만, 실제 정보 구조를 반영해서. 정적 요소에는 쓰지 않습니다.
- Full Screen DataLoader는 헤더를 제외한 Result Container 전체를 덮습니다 (레이아웃 일부를 남기지 않음).

## 6. AI 비정형 데이터 테이블 · [§4.7](docs/DESIGN_LIBRARY.md#47-ai-비정형-데이터-대응-테이블-레이아웃-설계-표준)

- **고정 높이 금지.** 바디 최소 36px (Chat 안은 28px), 최대 120px 또는 3줄 → 말줄임 + Tooltip.
- 모든 셀 세로 정렬 **Top**.
- 고정 데이터(ID · 날짜 · 상태)는 고정 폭, AI 서술형은 `flex: 1` + `min-width: 300px`.
- Empty · Partial · Error(+재시도) · Streaming 상태 UI를 **반드시** 정의합니다.

## 7. 작업 원칙 (AI · 바이브 코딩) · [§5 업데이트 필요 항목](docs/DESIGN_LIBRARY.md#5-업데이트-필요-항목)

- 정의에 없는 토큰 · 컴포넌트 · 아이콘이 필요하면 **만들지 말고 먼저 보고**합니다.
- `Internal Only Canvas`의 스타일 · 변수 원본은 편집하지 않습니다. 쓰지 않는 컴포넌트는 삭제하지 않고 `❎ old`로 옮깁니다.
- 구현이 끝나면 사용한 토큰 · 컴포넌트 · 아이콘 목록을 정리해 공유합니다.
- 원본 · 작업본 · 최종본 구분, 설계검토 표기(`[설계 S#]` · `[설계와 다름]` · `[디자인 추가 필요]`), Figma 확인 · 검증 순서는 [docs/WORK_RULES.md](docs/WORK_RULES.md)를 따릅니다.
- Result Container 모서리에 붙는 요소(헤더 탭 왼쪽 영역 등)는 고정 반경 대신 `--scale-radius-container`(24 · 16 · 16)를 씁니다.

## 8. 알림 메일 예외 규칙

알림 메일은 메일 클라이언트의 렌더링 제약 때문에 화면 규칙과 다르게 구현합니다. 한 통의 메일 안에서 조건부 주석(`<!--[if mso]>`)으로 **클래식 Outlook만 대체 코드**를 읽게 하고, 그 외 클라이언트는 **Figma 1:1**로 구현합니다.

| 영역 | 최신 Outlook (Figma 1:1) | 클래식 Outlook (대체 구현) |
|---|---|---|
| 아이콘 · 로고 | SVG | Figma 원본 → **PNG(4x)**, `width` · `height` 속성은 1x 값 |
| 둥근 모서리 | `border-radius` 그대로 | 각진 모서리 허용, 꼭 필요하면 VML |
| 그림자 · 그라데이션 | CSS 그대로 | 생략하거나 단색 배경, 필요하면 PNG |
| 버튼 | HTML · CSS 버튼 | VML 버튼 또는 표 셀 버튼 |
| 레이아웃 | HTML 표(table) + 인라인 스타일 (공통) | 동일 |
| 텍스트 · 핵심 정보 | HTML 텍스트 (공통, 이미지에 넣지 않음) | 동일 |
| 색상 · 간격 | 토큰 값을 hex로 인라인 지정 (공통, CSS 변수 미지원) | 동일 |

- PNG는 새로 그리지 않고 **Figma 원본에서 내보냅니다** (아이콘 임의 생성 금지 규칙 유지).
- 모든 이미지에 `alt` 텍스트를 넣습니다. 이미지가 차단돼도 정보가 전달돼야 합니다.
- 핸드오프 시 영역별 "1:1 / 대체" 구분표와, 클래식 Outlook에서 보여야 할 모습의 캡처를 함께 전달합니다.
- 클래식 Outlook에서 각진 모서리 · 그림자 생략은 **의도된 차이**입니다. QA 결함으로 처리하지 않습니다.
- 최신 Outlook의 SVG 표시는 실제 발송 테스트로 확인합니다. 깨지는 영역은 PNG로 대체합니다.

---

문의: 원정아 · 기준: `docs/DESIGN_LIBRARY.md` 최종 수정 2026-12-18 · 변경 내역은 [§6 변경 이력](docs/DESIGN_LIBRARY.md#6-변경-이력)
