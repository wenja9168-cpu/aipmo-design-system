---
name: AiPMO Design
version: 2.0
description: SKAX AiPMO 2.0 — B2B 엔터프라이즈 AI 프로젝트 관리 플랫폼의 디자인 판단 기준
source: docs/DESIGN_LIBRARY.md (최종 수정 2026-12-18)
tokens: design-system/tokens/tokens.css
colors:
  fg-label-strong: "#101828"
  fg-label-normal: "#2B313D"
  fg-label-neutral: "#444B59"
  fg-label-alternative: "#5F6675"
  fg-label-assistive01: "#7C8390"
  fg-label-assistive03: "#9AA1AD"
  fg-label-inverse: "#FFFFFF"
  fg-primary-normal: "#3D63FF"
  fg-primary-strong: "#2136BF"
  fg-status-error: "#F22F2F"
  fg-status-success: "#05B088"
  fg-status-warning: "#FFB72D"
  bg-common-normal: "#F9FAFC"
  bg-common-neutral: "#F7F8FA"
  bg-common-dimmed: "rgba(0,0,0,0.4)"
  bg-popup-header: "#F0F3FF"
  bg-button-submit: "#0B135E"
  bg-button-danger: "#F22F2F"
  bg-button-disabled: "#EDF0F3"
  bg-control-normal: "#FFFFFF"
  bg-control-disabled: "#F5F7F9"
  bg-table-selected: "rgba(102,132,255,0.08)"
  bg-table-total: "#E6F1FF"
  stroke-brand-primary: "#E0E7FF"
  stroke-neutral-normal: "#DCE0E5"
  stroke-control-normal: "#E4E7EB"
  stroke-control-active: "#6684FF"
  stroke-control-danger: "#F55959"
  stroke-table-normal: "#EDF0F3"
typography:
  font-family: "Pretendard Variable"
  T1: { size: 20px, line-height: 1.3 }
  T3: { size: 16px, line-height: 1.3 }
  T4: { size: 14px, line-height: 1.3 }
  B3: { size: 14px, line-height: 1.5 }
  B4: { size: 13px, line-height: 1.5 }
  C1: { size: 12px, line-height: 1.5 }
spacing: [2, 4, 6, 8, 10, 12, 14, 16, 20, 24, 32, 40, 48, 56, 64, 72, 80]
rounded:
  radius-4: 4px     # 태그, 체크박스, 인풋, 버튼 xsmall
  radius-6: 6px     # 버튼 small, 툴팁
  radius-8: 8px     # 컨테이너, 인풋 Large, 버튼 large · medium
  radius-12: 12px   # 컨테이너 (Large)
  radius-20: 20px   # Modal 팝업
  radius-24: 24px   # Result Container
  radius-full: 9999px
---

# DESIGN.md · AiPMO 판단 기준

> 이 문서는 **언제 · 왜** 쓰는지를 적는 판단 기준입니다. 전체 토큰 값은 `design-system/tokens/tokens.css`, 원본은 `docs/DESIGN_LIBRARY.md`, 컴포넌트 속성은 `design-system/components/*.md`를 따릅니다.
>
> 근거 표기: 표시 없음 = `DESIGN_LIBRARY.md` 확정 규칙 · **[관찰]** = 화면 리뷰에서 합의한 규칙 (다른 화면에 확산 전 검증) · **[확인 필요]** = 사람이 결정할 항목 (AI가 임의로 채우지 않음)

## Overview

AiPMO는 PM · PMO · RM이 여러 사업기회의 금액 · 일정 · 리스크를 판단하는 업무 도구입니다. 화면의 주인공은 **데이터**이며, 디자인은 데이터를 왜곡 없이 빠르게 읽히게 하는 데 씁니다.

- 인상: 정돈되고 밀도 높은, 신뢰할 수 있는 엔터프라이즈 도구. 장식보다 위계와 정렬로 말합니다.
- 바탕은 `bg-common-normal`과 흰 컨테이너. Primary는 **주요 액션 · 선택 · 진행 상태에만** 씁니다.
- AI가 만든 내용은 AI 표현(`Bg/Gradient/Brand` · `Chat` · `Ai`, ChatContainer)으로 구분하고, 일반 업무 UI에는 그라데이션을 쓰지 않습니다.

## Colors

- 역할이 정해진 곳(텍스트 · 배경 · 외곽선 · 버튼 · 테이블 상태)은 **Semantic 우선**, 맞는 Semantic이 없으면 **Atomic**(예: Tag `green-50`, 차트). 토큰에 없는 hex는 쓰지 않습니다.
- 텍스트 위계: 제목 `fg-label-strong` → 본문 `fg-label-normal` → 보조 `fg-label-alternative` → 비활성 `fg-label-assistive03`.
- `fg-status-success` · `fg-status-warning`은 흰 배경 대비가 부족해 **아이콘 · 배지 전용**입니다. Cyan 텍스트는 700 이상, Yellow는 40 단계부터 운영합니다.
- 위험 · 초과 금액은 `fg-status-error`, 강조 수치(합계 등)는 `fg-primary-normal`. **[관찰]**
- Light 단일 테마입니다.

## Typography

- 업무 화면 본문은 B3(14) · B4(13), 표 셀은 B4가 기본입니다.
- 컨테이너 타이틀: Out `Title/T1-Bold` · In `Title/T3-Bold` · Item/Table `Title/T4-Bold`.
- 상위 타이틀일수록 크게 (Page > Contents > Popup). 하위 타이틀을 상위보다 크게 만들지 않습니다.
- 금액은 천 단위 콤마, 우측 정렬. 헤더도 같은 방향으로 맞춥니다. 단위(원 · VAT 별도)는 헤더마다 반복하지 않고 영역 단위로 한 번 표기합니다. **[관찰]**

## Layout & Spacing

- 해상도가 줄면 크기가 아니라 **여백과 배치**를 바꿉니다. 1300 미만은 최소 너비 + 가로 스크롤.
- 패널마다 개별 그리드. 컨테이너 간 16, 내부 밀접 12 / 구분 16, Divider 14.
- 데이터가 없는 영역은 비워두지 않고 EmptyState로 원인과 다음 행동을 알려줍니다.
- **Chevron · Radio [절대 규칙]**: 펼침 · 접힘 Chevron은 Figma 원본(`Icon/Mono/Line/Chevron` 10×10)을 대체 없이 쓰고 `rotate`로만 돌리고(scale 뒤집기와 섞지 않음) 하위가 있는 항목엔 빠뜨리지 않습니다. Radio selected는 Library 그대로 — 흰 점 지름 14→4 · 16→5 · 18→6 (2026-12-18).
- **EmptyState 아이콘 [절대 규칙]**: 정보 자체가 없으면 `common`(Figma 6721:93646), 검색 · 조건 검색 결과가 없으면 `paper`(Figma 5800:38893). 원본 SVG만 쓰고, 아이콘 아래 문구 1줄 (2026-12-18).

## Elevation & Depth

- 그림자는 떠 있는 요소에만: `sha01` 콘텐츠 UI(Card · SelectBox · DatePicker), `sha02` Tooltip, `sha05` PMO Result Container, `sha06` Drag Container.
- **Modal에는 그림자를 쓰지 않고** `bg-common-dimmed` 딤으로 구분합니다.
- 단순 구분은 그림자 대신 Stroke.

## Shapes

- 한 컴포넌트 안에서 반경을 섞지 않습니다. 용도는 frontmatter `rounded` 주석을 따릅니다.

## Components

정확한 속성은 계약 문서를 따르고, 여기서는 **고르는 기준**만 적습니다.

- **Button** ([button.md](design-system/components/controls/button.md))
  - 한 영역에 Primary 1개. 확정은 Submit, 되돌릴 수 없는 행동은 Danger, 동등한 선택지는 Alternative, 보조는 Assistive/Text.
  - 조회 성격(이력 보기 등)은 Text 버튼으로 낮춥니다. **[관찰]**
  - 선택한 행이 있어야 하는 행동(편집 · 삭제)은 선택 시에만 노출하거나 활성화합니다. **[관찰]**
  - 편집 모드에서 쓸 수 없는 Primary 처리 버튼(재통합 등)은 비활성으로 두지 않고 숨겨, 한 영역의 Primary를 [저장] 하나로 유지합니다 (2026-12-18 · 대표 사업기회). **[관찰]**
  - **[절대 규칙]** 버튼 글자는 박스 정가운데(잉크 상하 · 좌우 차이 0.5px 이하). 위 · 아래 padding을 같게 두고 화면별로 글자를 밀어 맞추지 않으며, 1배율 보정은 `@media (max-resolution:1.49dppx)` 안에서만 합니다 ([button.md](design-system/components/controls/button.md), 2026-12-18).
  - Radius는 Size로 정해집니다: large · medium `8R` · small `6R` · xsmall `4R`. 같은 영역의 버튼은 같은 Size로 맞춥니다.
- **DataTable** ([data-table.md](design-system/components/data-display/data-table.md))
  - 다중 선택은 CheckBox, 단일 선택은 Radio. **한 테이블에 둘을 함께 쓰지 않습니다.**
  - 행의 **속성**(대표 · 기본값 등)은 선택 컨트롤로 표현하지 않습니다. 테이블 밖 SelectBox로 고르고 행에는 Badge로 표시합니다. **[관찰]**
  - 체크박스는 여러 건을 대상으로 하는 작업(편집 · 삭제)에만 씁니다. 1건만 가능한 행동을 체크 선택에 연결하지 않습니다. **[관찰]**
  - 합계 행은 `bg-table-total` 배경과 기본 텍스트 색. 링크처럼 보이는 Primary 텍스트를 쓰지 않습니다. **[관찰]**
  - 한 셀의 Badge는 1개 원칙. 선택 컨트롤과 뜻이 겹치는 Badge는 넣지 않습니다. **[관찰]**
  - Radio · CheckBox로 행 전체가 선택되면 `Bg/Table/Selected` 배경과 함께 셀 글자 weight를 한 단계씩 올립니다 (Regular → Medium → SemiBold → Bold, Tag · Badge · 버튼 · 입력 제외, 모달 표 포함). **[관찰]**
  - 대표 지정 핀(`Button-Pin`) Disabled: 바탕 없이 **Filled 아이콘을 `Neutral/250`**으로 연하게 둡니다. 선택 가능은 Line `Neutral/700`, 현재 대표는 Filled `Primary/500` (2026-12-18). **[관찰]**
- **Modal** ([modal.md](design-system/components/feedback/modal.md))
  - 2줄 이내 확인은 Alert, 그 이상은 Modal. Modal 하단은 2버튼(1버튼 금지)입니다.
  - Alert는 하단 CTA가 필수입니다. 결정이 필요하면 2버튼, 안내만 하면 [확인] 1개(Alert Single)를 둡니다. X만 있는 Alert는 쓰지 않습니다.
- **Toast** ([toast.md](design-system/components/feedback/toast.md)): 한 문장 안내 · 완료 알림. 1줄 30자 이내(공백 포함)로 쓰고, 30자를 넘으면 Toast 대신 Alert(하단 [확인])로 띄웁니다.
  - 되돌릴 수 없는 행동의 확정 버튼은 "확인"이 아니라 **행동 이름**(통합 · 삭제)으로 쓰고, 경고 문구를 본문 첫 줄에 둡니다. 실행 전 대상과 결과(건수 · 합계)를 요약해 보여줍니다. **[관찰]**
  - 조회 전용 팝업(변경 이력 조회 등)은 확정 액션이 없으므로 하단 [닫기]를 두지 않고 우측 상단 X로만 닫습니다. **[관찰]**
- **SelectBox**: 필터 · 뷰 전환은 Inline, 폼 입력은 Block. 선택지 이름이 길거나 비슷하면 보조 정보(번호 · 기간)를 함께 보여줍니다. **[관찰]**
  - 화면 전체의 기준을 바꾸는 SelectBox(프로젝트 유형 등)는 확정(조회) 상태에서도 텍스트로 바꾸지 않고 SelectBox로 두며 선택할 수 있습니다. 선택해도 조회 상태를 유지하고, 표 편집은 [편집] 후에만 합니다. **[관찰]**
- **Input · DatePicker**: 기간은 Multi DatePicker(Input/Multi). 표 안은 small.
  - 외부 보고(Monthly 등)로 값 변경이 감지된 칸은 Stroke `Red/400` + 값 옆 red dot(5×5, `Red/400`)으로 표시합니다. 점은 값 텍스트 끝에서 2, 윗선은 달력 아이콘 윗선에 맞춥니다 (Figma 34:738127). **[관찰]**
  - HTML: 입력 글자는 Input 높이 전체를 기준으로 세로 가운데 정렬합니다. 글자 줄 높이만큼의 상자를 가운데 두면 1배율 화면에서 글자가 아이콘보다 1~2px 떠 보입니다. **[관찰]**
  - 감지 칸을 사용자가 직접 수정하면 반영 상태(배너 `complete`), 원래 감지 값으로 되돌리면 감지 상태(`warning`)로 돌아갑니다 ([input.md](design-system/components/controls/input.md)). **[관찰]**
  - 구성원 검색 Input은 Input 전체를 누르면 모달이 열립니다. **1명 지정 칸**은 Input 안에 이름(+ 바꿨으면 「변경됨」 배지)만 두고 Chip을 쓰지 않습니다. **여러 명 지정 칸**은 Input 안에 「부서 > 이름 외 N명」, 아래에 Chip 1줄 + 「N명 더보기」(누르면 모달)를 둡니다 ([input.md](design-system/components/controls/input.md) 「구성원 검색 Input」). **[관찰]**
- **Notification** ([notification.md](design-system/components/feedback/notification.md)): 관련 영역 바로 위. 상태별 Status를 씁니다 — 변경 감지·확인 요청은 `warning`, 반영 완료는 `complete`. **[관찰]**
  - 아이콘 + 안내 문구만 있는 **단일 배너**로 씁니다. 배너 안에 버튼 · 체크박스 · 여러 건의 변경 목록을 넣지 않고(Monthly 감지의 「변경 전 → 후」 한 줄은 Figma 원본대로 허용), `Notification/Stack`은 쓰지 않습니다. 반영 · 유지 같은 행동은 배너 밖 버튼 → Modal(2버튼)로 처리합니다.
  - `complete` 아이콘은 라이브러리 원본 `Icon/Mono/Line/Alert/Check`(`Green/600`)를 씁니다. 체크 아이콘을 직접 그리지 않습니다.
  - 반영 완료 알림에는 저장 전이라는 안내(「저장하면 … 확정됩니다」)를 둡니다. 배너 안 [반영 취소] 버튼은 두지 않고, 감지된 칸을 원래 값으로 되돌리면 감지 상태로 돌아갑니다 (2026-12-18, Figma 1667:549630). **[관찰]**
  - Monthly 감지 배너: 감지는 `warning`(「…변경이 **감지**되어 적용되었습니다.」 + 변경 전 → 후), 사용자가 감지 칸을 직접 수정하면 `complete`(「…로 반영했습니다.」 + 「**저장**하면 변경 사유 입력 후 확정됩니다.」). [원본 메일 보기] · 질문 문구 · 버튼은 넣지 않습니다 (Figma 1667:549500 · 1667:549630). [현재 기준일 유지] · [원본 메일 보기] 기능은 삭제로 확정했습니다 (2026-12-18 기획 확인). **[관찰]**
- **Header/Tab · Result Container 모서리**: 컨테이너 모서리에 붙는 요소(헤더 탭 왼쪽 버튼 영역 등)는 `Scale/radius/container`(1920 24 · 1536 16 · 1300 16)를 같이 씁니다. 고정 24를 쓰면 1536 · 1300에서 곡선이 겹칩니다. **[관찰]**
- **헤더 우측 컨트롤**: Stepper · FloatingGuide 아이콘 버튼 · Chat 펼치기 버튼은 같은 높이(1920 36 / 1536 · 1300 32, 버튼은 정사각형)로 `--scale-header-control`이 자동 조정합니다. FloatingGuide 아이콘 버튼은 수행 단계가 활성화되어 있으면 숨깁니다 (2026-12-18). **[관찰]**
- **ScrollBar [절대 규칙]**: 모달 · 팝업 · 표 · 목록 스크롤은 Library `Scroll`(Figma 676:8539) 모양만 씁니다 — bar 4px · radius full · Neutral/250(+Primary/400 6%), 4px 여백, **스크롤 영역(track) 선 · 배경 없음**. 임의 스크롤(thin · 다른 색 · 너비) 금지 ([utilities.md](design-system/components/layout/utilities.md), 2026-12-18).
- **전체 스크롤 막대 미노출 [절대 규칙]**: 화면 · Result Container · 모달 전체를 넘기는 스크롤은 막대를 숨기고(스크롤 유지), 콘텐츠 상자(표 · 목록 · 입력 · 메뉴 · Chat) 스크롤에만 막대를 보입니다. 겹치면 안쪽 1개만 (2026-12-18).
- **스크롤 내용 상자 안 crop [절대 규칙]**: 여백 · 테두리가 있는 상자 자체를 스크롤시키지 않고, 안쪽 감싼 요소만 스크롤합니다. 고정 머리글 위 · 아래 여백으로 내용이 비치면 안 됩니다 (2026-12-18).
- **FloatingBar**: Result Container 하단 고정. 강조 수치만 Primary. 화면의 주요 결정(대표 선택 + 합계 + 실행)을 모을 때 씁니다. **[관찰]**
- **Switch**: 즉시 적용. 별도 저장 버튼과 함께 쓰지 않습니다.

## Do's and Don'ts

| Do | Don't |
|---|---|
| 토큰(Semantic 우선, 없으면 Atomic)으로 색 · 간격 · 반경 지정 | hex나 임의 px 직접 입력 |
| 있는 컴포넌트를 먼저 찾아 씀 | 같은 역할의 컴포넌트를 새로 만들거나 Detach |
| 디자인이 전달한 SVG 원본 아이콘 사용 | 아이콘 라이브러리로 대체 · 새로 그리기 |
| 되돌릴 수 없는 행동 전에 대상과 결과를 요약 | "확인" 한 단어로 되돌릴 수 없는 작업 실행 |
| 빈 상태 · 권한 없음 · 긴 텍스트 · 로딩을 함께 설계 | 기본 상태 한 장만 만들고 넘김 |
| 규칙에 없는 결정은 구현 전에 보고 | 규칙의 빈틈을 일반적인 패턴으로 임의로 채움 |

## 확인 필요 (결정 대기)

| 항목 | 내용 | 영향 |
|---|---|---|
| HTML 클래스 규칙 | 계약 문서의 `.Button--{variant}-{color}-{size}` 형식 확정 여부 | 모든 계약 문서 · 퍼블리싱 |
| Modal Figma 컴포넌트명 | `DESIGN_LIBRARY.md` §3 Component 표에 Popup/Modal 미기재 | modal.md |
| Button 기본값 | `Variant` · `Size` 기본값 | button.md |
| 되돌릴 수 없는 작업 팝업의 Esc 닫기 | 허용 여부 | modal.md |
| 텍스트 토큰 이름 체계 | `Fg/Label/Normal · Alternative · Assistive01~03` 유지 vs 순서가 드러나는 이름으로 변경 | Figma 변수 · tokens.css 전체 |
| 금액 표기 단위 | 원 단위 유지 vs 백만원 단위 (화면 유형별) | DataTable · Card |
| [관찰] 규칙의 SCM 적용 | AiPMO에서 합의한 [관찰] 규칙을 SCM에도 적용할지 | SCM |
| 14px 아이콘 | README §2 허용 사이즈는 8 / 10 / 12 / 16 / 24인데, 라이브러리 원본 일부(`Icon/Mono/Line/Alert/Check`, 카드 제목 아이콘 등)가 14px | icons.md · Notification · 카드 제목 |
| 확정(조회) 상태 SelectBox | 화면 기준 SelectBox를 조회 상태에서 선택 가능하게 둘지 — [관찰]로 우선 적용 (단계・점검항목 설정) | SelectBox · 설정 화면 |
