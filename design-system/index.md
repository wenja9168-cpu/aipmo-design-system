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
| Button | [components/button.md](components/controls/button.md) | Variant · Color · Size 허용값, Primary 1개 규칙, Color별 토큰 |
| DataTable | [components/data-table.md](components/data-display/data-table.md) | 테이블 타입, 셀 Type, 행 상태 토큰, AI 비정형 셀 규칙 |
| Modal (Popup: Modal / Alert) | [components/modal.md](components/feedback/modal.md) | Width 6종, 20R · Shadow 없음, 하단 2버튼 규칙 |

<!-- figma-sync:start -->
### 전체 컴포넌트 매핑 (자동 생성)

> Figma Design Library(v2.0) 컴포넌트 182개 · 아이콘 208개 → 디자인 시스템 가이드별 계약 문서 (2026-12-11 추출 · `python3 scripts/sync_components.py`). 「사용 규칙」이 `[확인 필요]`인 문서는 Figma 속성만 확정이고 사용 규칙은 아직 정해지지 않았습니다.

#### Foundation · Logo · Icon — `components/foundation/`

기준: `DESIGN_LIBRARY.md` §3 Component › Logo · Icon

| 문서 | 컴포넌트 | Figma 컴포넌트 | 개수 | 사용 규칙 |
|---|---|---|---|---|
| [logo.md](components/foundation/logo.md) | Logo | `Logo/AXgentixWire/PMO` | 1 | `[확인 필요]` |
| [icons.md](components/foundation/icons.md) | Icon | 아이콘 208개 | 208 | 작성됨 (README §2) |

#### 4.1 Layout — `components/layout/`

기준: `DESIGN_LIBRARY.md` §4.1 Layout (Header & Tab · ScrollBar · Container · EmptyState)

| 문서 | 컴포넌트 | Figma 컴포넌트 | 개수 | 사용 규칙 |
|---|---|---|---|---|
| [header.md](components/layout/header.md) | Header (Header/Tit · Header/Tab) | `Header/ButtonArea` · `Header/Tab` · `Header/ActionBtn (new)` · `Header/Tit` | 6 | `[확인 필요]` |
| [utilities.md](components/layout/utilities.md) | Utilities (Divider · Drag · Scroll · Gradient) | `Gradient` · `Divider` · `Drag` · `Scroll` · `Scroll/Btn/Arrow` · `drag` | 6 | `[확인 필요]` |
| [empty-state.md](components/layout/empty-state.md) | EmptyState | `EmptyState` | 1 | `[확인 필요]` |

#### 4.2 ChatContainer — `components/chat/`

기준: `DESIGN_LIBRARY.md` §4.2 ChatContainer

| 문서 | 컴포넌트 | Figma 컴포넌트 | 개수 | 사용 규칙 |
|---|---|---|---|---|
| [chat.md](components/chat/chat.md) | Chat (ChatContainer) | `ChatContainer(new)` · `Chat/GlassBox` · `Chat/GlassBox/Item` · `Chat/Ai/Text` · `Chat/Inputfield` · `Chat/Answer` · `Chat/Hedging/History` · `Chat/Hedging/List` · `Chat/Hedging/Button` · `Chat/Hedging/Icon/Chevron` | 17 | `[확인 필요]` |

#### 4.3 Controls — `components/controls/`

기준: `DESIGN_LIBRARY.md` §4.3 Controls (Button · CheckBox · Radio · Input · TextField · SelectBox · DatePicker · Switch · Tab)

| 문서 | 컴포넌트 | Figma 컴포넌트 | 개수 | 사용 규칙 |
|---|---|---|---|---|
| [button.md](components/controls/button.md) | Button | `Button` · `Button/Header` · `Button/Actions` · `Button/Rounded` · `Button/ArrowCircle` · `Button/Outlink` · `Button/Back` | 7 | 작성됨 |
| [tab.md](components/controls/tab.md) | Tab | `Tab` | 5 | `[확인 필요]` |
| [date-picker.md](components/controls/date-picker.md) | DatePicker | `DatePicker` | 2 | `[확인 필요]` |
| [toggle-switch.md](components/controls/toggle-switch.md) | ToggleSwitch | `ToggleSwitch` | 1 | `[확인 필요]` |
| [segment-switch.md](components/controls/segment-switch.md) | SegmentSwitch | `SegmentSwitch` | 1 | `[확인 필요]` |
| [radio.md](components/controls/radio.md) | Radio | `Radio` | 1 | `[확인 필요]` |
| [checkbox.md](components/controls/checkbox.md) | CheckBox | `CheckBox` | 1 | `[확인 필요]` |
| [input.md](components/controls/input.md) | Input | `Input` · `Input/Multi` · `Input/Search` · `Input/Multi/Item` · `Input/ValidationMessage` · `Input/Info/Risk` · `Input/Info/InputPlan` | 8 | `[확인 필요]` |
| [text-field.md](components/controls/text-field.md) | TextField | `TextField` | 3 | `[확인 필요]` |
| [select-box.md](components/controls/select-box.md) | SelectBox | `SelectBox` | 7 | `[확인 필요]` |
| [login.md](components/controls/login.md) | LoginContainer | `LoginContainer` | 1 | `[확인 필요]` |

#### 4.4 Navigation — `components/navigation/`

기준: `DESIGN_LIBRARY.md` §4.4 Navigation (Stepper · Pagination) · §3 Navigation (LNB · Todo)

| 문서 | 컴포넌트 | Figma 컴포넌트 | 개수 | 사용 규칙 |
|---|---|---|---|---|
| [stepper.md](components/navigation/stepper.md) | Stepper | `Stepper(large)` · `Stepper(small)` | 5 | `[확인 필요]` |
| [top-navigation.md](components/navigation/top-navigation.md) | TopNavigation | `TopNavigation` | 2 | `[확인 필요]` |
| [depthbar.md](components/navigation/depthbar.md) | Depthbar | `Item/Depthbar` · `Item/Depthbar/Text` | 2 | `[확인 필요]` |
| [pagination.md](components/navigation/pagination.md) | Pagination | `Pagination/Number` · `Pagination/Dot` | 4 | `[확인 필요]` |
| [todo.md](components/navigation/todo.md) | Todo (LNB Todo) | `LNB/Todo/Process` · `Todo/List/Item` · `LNB/Todo/Card` · `LNB/Todo/Card/Detail` · `Todo/BottomInfo` | 6 | `[확인 필요]` |
| [lnb.md](components/navigation/lnb.md) | Lnb | `Lnb` | 7 | `[확인 필요]` |

#### 4.5 DataDisplay — `components/data-display/`

기준: `DESIGN_LIBRARY.md` §4.5 DataDisplay (DataTable · Card · Label · Chip · Tag & Badge · FloatingBar)

| 문서 | 컴포넌트 | Figma 컴포넌트 | 개수 | 사용 규칙 |
|---|---|---|---|---|
| [data-table.md](components/data-display/data-table.md) | DataTable | `DragDrop/Table` · `Table/Cell` · `CellFloating` | 5 | 작성됨 |
| [text.md](components/data-display/text.md) | Text · Bullet · List | `List` · `Text/History` · `Text/SearchData` · `Bullet` · `Text/Date` · `Treemenu` · `Bullet/Dia` · `Bullet/Summary` · `Text/Tit` · `Text/Description` · `Text/SubTit` | 11 | `[확인 필요]` |
| [card.md](components/data-display/card.md) | Card · Container · Total | `Card/Outline` · `Card/Main` · `Card/Container` · `Container/List` · `Container/Skill` · `Card` · `Card/Main/Btn` · `Card/AI/Result` · `Card/AI/Text` · `Card/Report` · `Total` | 15 | `[확인 필요]` |
| [tag-badge.md](components/data-display/tag-badge.md) | Tag · Badge · State · Chip | `Badge/Status` · `Tag` · `Badge` · `Badge/AI` · `State` · `Chip` · `State/Navi` · `Tag/Description` · `Tag/Percentage` · `Label/Promis` · `Chip/Annotation` · `Chip/Email` · `dot` · `Badge/Small` · `Tag/Status` · `Tag/Date` · `Badge/AiSummary` · `Badge/AI/Text` | 18 | `[확인 필요]` |
| [floating.md](components/data-display/floating.md) | Floating · FloatingGuide | `Floating/Download` · `Floating/Bar` · `Floating/Reference` · `FloatingGuide/ActionBtn` · `FloatingGuide/Popup` | 8 | `[확인 필요]` |

#### 4.6 Feedback — `components/feedback/`

기준: `DESIGN_LIBRARY.md` §4.6 Feedback (Popup · Tooltip · Toast · Notification · DataLoader · Skeleton)

| 문서 | 컴포넌트 | Figma 컴포넌트 | 개수 | 사용 규칙 |
|---|---|---|---|---|
| [tooltip.md](components/feedback/tooltip.md) | Tooltip | `Tooltip` · `cursor tooltip` | 6 | `[확인 필요]` |
| [loading.md](components/feedback/loading.md) | DataLoader · Skeleton | `DataLoader` · `DataLoader/Icon/Filled/Status` · `Skeleton` | 4 | `[확인 필요]` |
| [notification.md](components/feedback/notification.md) | Notification | `Notification/Inline` · `Notification/Ai` · `Notification/Stack` | 3 | `[확인 필요]` |
| [toast.md](components/feedback/toast.md) | Toast | `Toast` | 1 | `[확인 필요]` |
| [check-list.md](components/feedback/check-list.md) | CheckList | `CheckList` | 1 | `[확인 필요]` |
| [modal.md](components/feedback/modal.md) | Modal (Popup: Modal / Alert) | `Alert` | 6 | 작성됨 |

#### Template — `components/template/`

기준: `DESIGN_LIBRARY.md` §3 Component › Template

| 문서 | 컴포넌트 | Figma 컴포넌트 | 개수 | 사용 규칙 |
|---|---|---|---|---|
| [template.md](components/template/template.md) | Template (Banner · ContainerArea) | `Banner` · `ContainerArea` | 2 | `[확인 필요]` |
| [info-card.md](components/template/info-card.md) | Info/Card | `Info/Card/Neutral` · `Info/Card` | 2 | `[확인 필요]` |
| [file-upload.md](components/template/file-upload.md) | FileUpload | `FileUpload` | 2 | `[확인 필요]` |
| [accordion.md](components/template/accordion.md) | Accordion | `Card/Accordion` · `Accordion/Faq` · `Accordion/CheckBox` · `Accordion/CostInfo` | 4 | `[확인 필요]` |
<!-- figma-sync:end -->

## 읽는 순서

1. `README.md` → 2. 이 문서 → 3. `DESIGN.md` → 4. 화면에 필요한 컴포넌트 계약만 → 5. 값이 필요하면 `tokens.css` · `DESIGN_LIBRARY.md`

계약 문서가 없는 컴포넌트가 필요하면 새로 만들지 말고 먼저 보고합니다.
