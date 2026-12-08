# AiPMO Design System · Index

AI와 사람이 화면을 만들기 전에 먼저 읽는 목차입니다. 값이나 속성은 여기 적지 않습니다. 각 문서에서 확인합니다.

## 기준 문서

| 문서 | 설명 |
|---|---|
| [../README.md](../README.md) | 반드시 지켜야 할 규칙 요약 |
| [../DESIGN.md](../DESIGN.md) | 판단 기준 (언제 · 왜 쓰는지, [관찰] 규칙, 확인 필요 항목) |
| [../docs/DESIGN_LIBRARY.md](../docs/DESIGN_LIBRARY.md) | 토큰 · 컴포넌트 속성 · 가이드의 **원본 (최신 기준)** |
| [tokens/tokens.css](tokens/tokens.css) | 코드용 토큰 (CSS 변수). HTML에서는 이 변수만 참조 |

## 컴포넌트 계약

| 컴포넌트 | 문서 | 한 줄 설명 |
|---|---|---|
| Button | [components/button.md](components/button.md) | Variant · Color · Size 허용값, Primary 1개 규칙, Color별 토큰 |
| DataTable | [components/data-table.md](components/data-table.md) | 테이블 타입, 셀 Type, 행 상태 토큰, AI 비정형 셀 규칙 |
| Modal (Popup: Modal / Alert) | [components/modal.md](components/modal.md) | Width 6종, 20R · Shadow 없음, 하단 2버튼 규칙 |

예정: SelectBox · Input · CheckBox · Radio · Tag & Badge · EmptyState · Toast · Notification · Tooltip

## 읽는 순서

1. `README.md` → 2. 이 문서 → 3. `DESIGN.md` → 4. 화면에 필요한 컴포넌트 계약만 → 5. 값이 필요하면 `tokens.css` · `DESIGN_LIBRARY.md`

계약 문서가 없는 컴포넌트가 필요하면 새로 만들지 말고 먼저 보고합니다.
