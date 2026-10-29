# AiPMO 2.0 Design Library v2.0 — 디자인 시스템 가이드

> 원본: Figma `Design Library (v2.0)` (2026-10-29 export)
> 범위: 🎨Foundation · 🎨Design System Guide(01~06) · 🛠️Component 페이지. `❎old(사용안함)`, `Internal Only Canvas`는 제외했습니다.
> 표기: **Essential** = 필수 요소, **Optional** = 선택 요소, `[생략가능]`/`[변경가능]`은 가이드 원문 표기를 따릅니다.

---

## 목차

- [0. 가이드 진행 현황](#0-가이드-진행-현황)
- [1. Foundation](#1-foundation)
  - [1.1 Color Atomic](#11-color-atomic) · [1.2 Color Semantic](#12-color-semantic) · [1.3 Typography](#13-typography) · [1.4 Spacing](#14-spacing) · [1.5 Shape & Shadow](#15-shape--shadow) · [1.6 Icon](#16-icon) · [1.7 Logo](#17-logo)
- [2. Layout](#2-layout)
  - [2.1 Resolution & Breakpoints](#21-resolution--breakpoints) · [2.2 Grid](#22-grid) · [2.3 Scale (토큰)](#23-scale-토큰) · [2.4 ScrollBar](#24-scrollbar) · [2.5 Container](#25-container) · [2.6 EmptyState](#26-emptystate) · [2.7 Header & Tab](#27-header--tab)
- [3. ChatContainer](#3-chatcontainer)
- [4. Controls](#4-controls)
  - Button · CheckBox · Radio · Input · TextField · SelectBox · DatePicker · Tab · Switch
- [5. Navigation](#5-navigation)
  - Stepper · Pagination
- [6. DataDisplay](#6-datadisplay)
  - DataTable · Card · Label · Chip · Tag & Badge · Skeleton · FloatingBar
- [7. Feedback](#7-feedback)
  - Popup(Modal/Alert) · Tooltip · Notification · Toast · DataLoader
- [8. AI 비정형 데이터 대응 테이블 레이아웃 설계 표준](#8-ai-비정형-데이터-대응-테이블-레이아웃-설계-표준)
- [9. 컴포넌트 인벤토리 (🛠️Component)](#9-컴포넌트-인벤토리-️component)
- [부록 A. 정합성 체크 (파일 분석 중 발견)](#부록-a-정합성-체크-파일-분석-중-발견)

---

## 0. 가이드 진행 현황

🎨 **AiPMO 2.0 Design System Guide (10/15~)** — 체크리스트 기준

| 카테고리 | 완료 항목 |
|---|---|
| 00. Foundation | ✅ Color · ✅ Typography · ✅ Spacing · ✅ Shape&Shadow · ✅ Icons · ✅ Logo |
| 01. Layout | ✅ Column Grid · ✅ Resolution · ✅ Scale · ✅ Scroll Bar · ✅ Container · ✅ Empty State · ✅ Header&Tab |
| 02. ChatContainer | (체크 표시 없음) |
| 03. Controls | ✅ Button · ✅ Input · TextField · ✅ CheckBox · ✅ Radio · ✅ Switch · ✅ SelectBox · ✅ DatePicker · ✅ Tab · ✅ Floating Bar |
| 04. Navigation | ✅ Pagination · ✅ Stepper |
| 05. DataDisplay | ✅ Label · ✅ Badge · ✅ Tag · ✅ Chip · ✅ Card · ✅ DataTable · ✅ Skeleton |
| 06. Feedback | ✅ DataLoader · ✅ Notification · ✅ Toast · ✅ Modal · ✅ Tooltip |

---

## 1. Foundation

### 1.1 Color Atomic

아토믹 컬러는 디자인 시스템의 가장 작은 단위로, 서비스 전체에서 동일한 시각적 경험을 제공하기 위한 약속입니다. 특정 맥락에 구애받지 않고 고유의 색상값(Hex)을 보존하며, 모든 UI 요소가 공통으로 참조하는 기초 자산 역할을 합니다.

**Naming** — `Family/Step` (예: `Primary/500`)
- Family(색상군): Primary, Neutral, Transparent, …
- Step(명도): 900, 800, 700, …

변수 컬렉션: `Atomic` (모드: Light / Dark — 현재 두 모드 값 동일)

#### Common
| 토큰 | 값 |
|---|---|
| Common/0 | `#000000` |
| Common/100 | `#FFFFFF` |

#### Primary (Primary Blue)
| Step | Hex | Step | Hex |
|---|---|---|---|
| 900 | `#0B135E` | 200 | `#C2D1FF` |
| 800 | `#16258F` | 100 | `#E0E7FF` |
| 700 | `#2136BF` | 50 | `#F0F3FF` |
| 600 | `#2E4BE6` | 20 | `#F7F9FF` |
| 500 | `#3D63FF` | 5 | `#FBFCFF` |
| 400 | `#6684FF` | | |
| 300 | `#94ADFF` | | |

#### Neutral
| Step | Hex | Step | Hex | Step | Hex |
|---|---|---|---|---|---|
| 900 | `#101828` | 450 | `#8B929E` | 80 | `#F1F3F5` |
| 850 | `#1D2432` | 400 | `#9AA1AD` | 60 | `#F3F5F7` |
| 800 | `#2B313D` | 350 | `#ABB1BB` | 40 | `#F5F7F9` |
| 750 | `#373E4B` | 300 | `#BCC1CA` | 20 | `#F7F8FA` |
| 700 | `#444B59` | 250 | `#CCD1D7` | 10 | `#F9FAFC` |
| 650 | `#515867` | 200 | `#DCE0E5` | 5 | `#FCFDFF` |
| 600 | `#5F6675` | 150 | `#E4E7EB` | | |
| 550 | `#6D7482` | 100 | `#EDF0F3` | | |
| 500 | `#7C8390` | | | | |

#### 컬러 패밀리 (900 → 20)
| Step | Blue | Purple | Fuchsia | Green | Yellow | Orange | Red |
|---|---|---|---|---|---|---|---|
| 900 | `#001842` | `#260A4C` | `#41214C` | `#013D2F` | `#4C3814` | `#6A3F1C` | `#6B0D0D` |
| 800 | `#002B75` | `#3F117F` | `#6C367F` | `#025E49` | `#8E6822` | `#975C47` | `#921515` |
| 700 | `#003EAB` | `#5917B2` | `#974CB2` | `#028164` | `#B58222` | `#B58270` | `#B81C1C` |
| 600 | `#004ED6` | `#6C1DDA` | `#B95DDA` | `#03A27D` | `#DD9F28` | `#D36114` | `#D52525` |
| 500 | `#005CFF` | `#7F22FE` | `#D86DFE` | `#05B088` | `#FFB72D` | `#FF7300` | `#F22F2F` |
| 400 | `#3385FF` | `#994EFE` | `#E08AFE` | `#08BC92` | `#FFC557` | `#FF8F33` | `#F55959` |
| 300 | `#66A3FF` | `#B27AFF` | `#E8A7FE` | `#49D1B2` | `#FFD481` | `#FFAB66` | `#F88383` |
| 200 | `#99C1FF` | `#CCA5FF` | `#EFC4FF` | `#8BE6D2` | `#FFE2AB` | `#FFC799` | `#FBAEAE` |
| 100 | `#C2DAFF` | `#E5D1FF` | `#F7E1FF` | `#C9F5EB` | `#FFF1D5` | `#FFE3CC` | `#FDD8D8` |
| 50 | `#E6F1FF` | `#F2E9FF` | `#FBF0FF` | `#E6FAF5` | `#FFF8E9` | `#FFF1E5` | `#FEEDED` |
| 40 | `#F0F6FF` | `#F9F5FF` | `#FDF8FF` | `#F2FCFA` | `#FFFCF4` | `#FFF8F2` | `#FFF7F7` |
| 20 | `#FAFCFF` | `#FCFAFF` | `#FEFCFF` | `#F7FDFC` | — | `#FFFBF8` | `#FFFBFB` |

#### Transparent
| 토큰 | 값 |
|---|---|
| Transparent/Black/80 · 60 · 40 · 4 | `#000000` 80% · 60% · 40% · 4% |
| Transparent/White/80 · 60 · 40 | `#FFFFFF` 80% · 60% · 40% |
| Transparent/Primary/400/8 · 6 · 2 | `#6684FF` 8% · 6% · 2% |
| Transparent/Primary/700/6 | `#2136BF` 6% |
| Transparent/Purple/300/4 · 2 | `#B27AFF` 4% · 2% |
| Transparent/Gray/4 | `#9AA1AD` 4% |

#### Opacity
`Opacity/0, 4, 8, 10, 12, 14, 16, 20, 40, 50, 60, 70, 80, 90, 100`

#### Gradient
brand · chat · neutral · red · orange · green · primary · purple · skeleton (9종)
- **Brand**: Angle 133° — 15.81% `#7BCDFC` → 63.11% `#676CFA` → 93.66% `#8BA2FD`
- **Skeleton**: Angle 90° — 0% `#DFEFFF` → 50% `#E4EAFF` → 100% `#F1FAFF`
- **Red/Orange/Green/Primary/Purple**: 2레이어 구성. Layer 1은 흰색 하이라이트(0% `#FFFFFF`/100% → 76.45% `#FFFFFF`/0%), Layer 2는 각 색상 6%(Primary·Purple은 4%) → 0% 페이드

---

### 1.2 Color Semantic

시멘틱 컬러는 단순한 색상 구분을 넘어 '배경', '텍스트', '상태' 등 실제 UI상의 역할을 이름으로 가집니다. 이를 통해 라이트/다크 모드 등 환경 변화에도 코드 수정 없이 유연하고 일관된 테마 대응이 가능합니다.

**Naming** — `Property/Group/Variant` (예: `Fg/Primary/Normal`)
- Property(구분): `Fg`(Foreground), `Bg`(Background), `Stroke`
- Group(맥락/용도): Primary, Status, Label, …
- Variant(상태/강도): Normal, Strong, Heavy, …

#### Foreground — 텍스트·아이콘처럼 콘텐츠 위에서 정보를 전달하는 전경색
| 토큰 | 값 (Atomic) | 비고 |
|---|---|---|
| Fg/Label/Strong | `#101828` (Neutral/900) | |
| Fg/Label/Normal | `#2B313D` (Neutral/800) | |
| Fg/Label/Neutral | `#444B59` (Neutral/700) | |
| Fg/Label/Alternaive | `#5F6675` (Neutral/600) | 토큰명 오타 |
| Fg/Label/Assistive01 | `#7C8390` (Neutral/500) | |
| Fg/Label/Assistive02 | `#808FAD` | Atomic 미매칭 |
| Fg/Label/Assistive03 | `#9AA1AD` (Neutral/400) | disabled |
| Fg/Label/Assistive04 | `#7B89A6` | tab, Atomic 미매칭 |
| Fg/Label/Inverse | `#FFFFFF` | 어두운/Filled 배경 위 텍스트 |
| Fg/Primary/Heavy | `#16258F` (Primary/800) | |
| Fg/Primary/Strong | `#2136BF` (Primary/700) | |
| Fg/Primary/Normal | `#3D63FF` (Primary/500) | |
| Fg/Primary/Neutral | `#94ADFF` (Primary/300) | |
| Fg/Status/Error | `#F22F2F` (Red/500) | |
| Fg/Status/Success | `#05B088` (Green/500) | |
| Fg/Status/Warning | `#FFB72D` (Yellow/500) | |
| Fg/Chart/Primary · Blue · LightBlue | Primary/500 · Blue/200 · Primary/100 | |
| Fg/Chart/Green · Orange · Yellow · Red · Purple | Green/300 · Orange/300 · Yellow/300 · Red/400 · Purple/100 | |
| Fg/Chart/Gray · LightGray | Neutral/300 · Neutral/200 | |

#### Background — 화면·컴포넌트의 바탕색
| 토큰 | 값 (Atomic) | 비고 |
|---|---|---|
| Bg/Common/Normal | Neutral/10 | |
| Bg/Common/Neutral | Neutral/20 | |
| Bg/Common/Primary/20 | Primary/20 | 카드 내용 강조 |
| Bg/Common/Blue/20 · Blue/40 | Blue/20 · Blue/40 | 카드 내용 강조(합계, 요약 등) |
| Bg/Common/Dimmed | Transparent/Black/40 | 팝업 딤 |
| Bg/Control/Normal | Common/100 | Input, Textfield, Selectbox, Checkbox |
| Bg/Control/Disabled | Neutral/40 | 〃 / 읽기 전용 조작 요소 배경 |
| Bg/Button/Primary · PrimaryHover | Primary/500 · Primary/600 (+Gradient) | |
| Bg/Button/Submit · SubmitHover | Primary/900 · Neutral/900 | |
| Bg/Button/Danger · DangerHover | Red/500 · Red/700 | |
| Bg/Button/PrimaryOut · PrimaryOutHover | Common/100 · Primary/20 | |
| Bg/Button/Alternative · AlternativeHover | Common/100 · Primary/20 | |
| Bg/Button/Assistive · AssistiveHover | Common/100 · Neutral/10 | |
| Bg/Button/DangerOut · DangerOutHover | Common/100 · Neutral/10 | |
| Bg/Button/Disabled | Neutral/100 | |
| Bg/Table/Selected | Transparent/Primary/400/8 | |
| Bg/Table/Focused | Transparent/Primary/400/6 | Fixed, Expand Case |
| Bg/Table/Total | Blue/50 | |
| Bg/Table/Add | Yellow/40 | |
| Bg/Table/Edit | Green/50 | |
| Bg/Table/Danger | Red/50 | |
| Bg/Table/Disabled | Transparent/Black/4 | |
| Bg/Popup/Header | Primary/50 + Transparent/Primary/700/6 | |
| Bg/Gradient/Brand · Chat · Primary · Purple · Green · Orange · Red · Neutral · Skeleton | Gradient | |

#### Stroke — 카드·패널 외곽선(Container)과 구분선(Divider)
| 토큰 | 값 (Atomic) | 비고 |
|---|---|---|
| Stroke/Brand/Primary | Primary/100 | container |
| Stroke/Brand/AI | Gradient | AI |
| Stroke/Neutral/Normal | Neutral/200 | divider |
| Stroke/Neutral/Netural | Neutral/150 | 토큰명 오타 |
| Stroke/Neutral/Assistive | Neutral/100 | divider, container |
| Stroke/Control/Normal | Neutral/150 | Input, Textfield, Selectbox, Checkbox |
| Stroke/Control/Active | Primary/400 | 값이 입력된 상태의 조작 요소 외곽선 |
| Stroke/Control/Error | Red/400 | |
| Stroke/Control/Disabled | Neutral/150 | |
| Stroke/Button/Primary | Gradient | |
| Stroke/Button/PrimaryOut | Primary/400 | |
| Stroke/Button/Outline · Alternative · Assistive · DangerOut | Neutral/200 | normal, hover |
| Stroke/Button/Disabled | Neutral/100 | |
| Stroke/Table/Normal | Neutral/100 + Transparent/Primary/400/8 | |
| Stroke/Table/Total | Neutral/150 + Transparent/Primary/400/8 | |

> 참고: 파일에는 `Semantic/*`, `Text/*`, `Grayscale/*`, `Gradation/*` 등 이전 체계의 스타일도 남아 있습니다. 현행 기준은 위 `Fg / Bg / Stroke` 체계입니다.

---

### 1.3 Typography

다양한 상황에서 일관된 목소리로 손쉽게 텍스트를 표시할 수 있습니다.

- **글꼴**: Pretendard Variable (프리텐다드 베리어블)
- **스타일**: 5단계 위계(Display·Heading·Title·Body·Caption) × 폰트 두께 하위 위계(extraBold, bold, semiBold, medium, regular)
- **Letter spacing**: Display -1%, 그 외 0

| 명칭 | 크기 | 행간 | 사용 두께 | 스타일명 예 |
|---|---|---|---|---|
| D1 | 56px | 120% | extraBold · semiBold · regular | `Display/D1-Extrabold` |
| D2 | 48px | 120% | extraBold · semiBold · regular | `Display/D2-ExtraBold` |
| D3 | 36px | 120% | extraBold · bold · semiBold · regular | `Display/D3-Bold` |
| D4 | 32px | 120% | bold · medium · regular | `Display/D4-Medium` |
| H1 | 28px | 130% | bold · medium · regular | `Heading/H1-Bold` |
| H2 | 24px | 130% | bold · semiBold · medium · regular | `Heading/H2-Semibold` |
| T1 | 20px | 130% | bold · semiBold | `Title/T1-Bold` |
| T2 | 18px | 130% | bold · semiBold | `Title/T2-bold` |
| T3 | 16px | 130% | bold · semiBold | `Title/T3-Bold` |
| T4 | 14px | 130% | bold · semiBold | `Title/T4-Bold` |
| T5 | 13px | 130% | bold · semiBold | `Title/T5-Bold` |
| B1 | 18px | 150% | semiBold · medium · regular | `Body/B1-Medium` |
| B2 | 16px | 150% | semiBold · medium · regular | `Body/B2-Regular` |
| B3 | 14px | 150% | semiBold · medium · regular | `Body/B3-Medium` |
| B4 | 13px | 150% | semiBold · medium · regular | `Body/B4-Regular` |
| C1 | 12px | 150% | extraBold · bold · semiBold · medium · regular | `Caption/C1-Medium` |
| C2 | 11px | 150% | extraBold · bold · semiBold · medium · regular | `Caption/C2-Regular` |
| C3 | 10px | 150% | extraBold · bold · semiBold · medium · regular | `Caption/C3-Regular` |

**컨테이너 타이틀 기준** (Container 가이드)
- Out Container Title: **T1-Bold (20/130)**
- In Container Title: **T3-Bold (16/130)**
- Item/Table Title: **T4-Bold (14/130)** — 볼륨에 따라 유동 적용

---

### 1.4 Spacing

요소 간의 적절한 간격을 통해 정보의 위계를 명확히 하고, 화면의 정돈된 레이아웃과 일관된 사용자 경험을 제공하는 기준입니다.

- **Figma 그리드 단축키**: macOS `Control + G` / Windows `Control + Shift + 4`
- **Anatomy (스케일)**: `2 · 4 · 6 · 8 · 10 · 12 · 14 · 16 · 20 · 24 · 32 · 40 · 48 · 56 · 64 · 72 · 80` (+ 변수 `100 · 120 · full`)

#### Common
각 컨테이너와 화면 가장자리 사이에 일관된 여백 규칙을 적용하여 균형 잡힌 시각적 질서와 안정적인 레이아웃 흐름을 제공합니다.
- **Layout 헤더**: 헤더 영역 콘텐츠 구성을 고려해 상·하 **8px** Padding. 제한된 화면에서 콘텐츠 공간을 확보하도록 상·하 여백을 최소화합니다.

#### Container
| 규칙 | 값 | 설명 |
|---|---|---|
| Out Container Spacing | **16px** | 컨테이너 간 간격. 각 영역을 명확히 구분하고 일관된 레이아웃 구조 유지 |
| In Container Spacing | **12px / 16px** | 밀접하게 연관된 콘텐츠 12px, 상대적으로 구분이 필요한 콘텐츠 16px. 동일 관계는 같은 Spacing |
| In Container Divider Spacing | **14px** | Divider 기준 상·하 동일 14px |
| Out Container Divider Spacing | **24px** | 컨테이너 외부를 Divider로 구분 시 상·하 24px (*SCM에서만 사용 중*, Component 페이지 기준) |

#### Modal
| 규칙 | 값 | 설명 |
|---|---|---|
| Contents Spacing | **8px / 16px** | 밀접한 콘텐츠 8px, 독립 항목·강조 콘텐츠 16px |
| Contents Divider Spacing | **12px** | Divider 기준 상·하 동일 12px |

#### Usage
| Case | Do | Don't |
|---|---|---|
| 1 | 콘텐츠 간 16px 간격으로 관련 정보 그룹을 명확히 구분 (Container 간 16px) | 콘텐츠 그룹 간 Spacing을 임의로 변경하지 마세요. 일관되지 않은 Spacing은 그룹 관계를 모호하게 하고 가독성을 저하 |
| 2 | 서로 다른 목적의 콘텐츠는 충분한 간격으로 독립 정보 단위로 인지되게 | 간격이 부족하면 서로 다른 정보가 한 그룹처럼 인식되어 위계가 불명확 |
| 3 | 밀접하게 연관된 콘텐츠는 8px로 하나의 정보 그룹으로 인지되게 | 연관성 높은 콘텐츠 사이에 과도한 간격을 두어 그룹이 분리되어 보이지 않게 |

---

### 1.5 Shape & Shadow

Shape와 Shadow는 AiPMO 디자인 시스템의 시각적 깊이와 계층 구조를 표현하는 기반 토큰입니다. 일관된 Border Radius와 Elevation 적용으로 컴포넌트 간 통일된 시각적 언어를 제공합니다.

#### Shape
- **Anatomy (Radius 토큰)**: `4R · 6R · 8R · 12R · 16R · 20R · 24R · Full`

| Size | 용도 |
|---|---|
| XSmall | 태그, 체크박스, 인풋박스 |
| Small | 버튼, 툴팁 |
| Medium | 컨테이너, 인풋박스 Large |
| Large | Modal 팝업, 컨테이너 |
| XLarge | Result Container |
| Full | 챗 버튼, 탭 |

#### Shadow
사용 목적과 깊이에 따라 분류하여 사용하며, 컬러는 지정된 컬러를 사용합니다. (값: `X/Y/Blur/Spread  Color Opacity`)

| 토큰 | 값 | 용도 |
|---|---|---|
| Sha01 | 0/6/16/0 `#0F172A` 4% | Card, SelectBox, DatePicker 등 콘텐츠를 구성하는 UI |
| Sha02 | 0/8/30/0 `#0F172A` 6% + 0/2/10/0 `#0F172A` 10% | Tooltip |
| Sha03 | 0/10/80/0 `#0F172A` 12% + Inner 0/4/10/0 `#0F172A` 4% | SCM Result Container |
| Sha04 | 0/6/30/0 `#23ACFA` 18% + 0/4/12/0 `#0006F7` 6% | Chat 영역 Inputfield 활성화 상태 |
| Sha05 | 0/4/20/0 `#6684FF` 16% + 0/20/80/0 `#373E4B` 6% + 0/0/100/0 `#3385FF` 4% | PMO Result Container |
| Sha06 | 0/4/20/0 `#6684FF` 20% + 0/2/10/0 `#0F172A` 10% | Drag Container |

기타 Effect 스타일: `shadow-focus` (0/0/0/4 `#6DAAFB` + 0/0/0/2 `#FFFFFF`), `gl` (Glass 효과: Inner shadow 조합 + Background blur 30)

---

### 1.6 Icon

Icon은 인터페이스의 직관적인 이해를 돕는 시각적 요소입니다. 정해진 시스템 가이드에 따라 사용하며, 일관된 UX를 위해 임의로 크기·두께·색상을 변경하는 것은 권장하지 않습니다.

**Anatomy** (Essential)
- A. **End Cap** — 선 끝 모양. Round 형태로 사용
- B. **Weight** — 기본 선 굵기 0.76px

**Type** — 컬러 표현 방식에 따라 단색(**Mono**)과 다색(**Color**)으로 분류

**Style** (Mono)
| Style | 용도 |
|---|---|
| Line | 가장 기본 스타일. 대부분의 UI에서 기본(Normal) 상태 |
| Filled | 주목도를 높여야 하는 활성화 상태나 행동 유도 |
| Alert | 주의·행동 유도가 필요하거나 상태 전달 |
| Special Case | 주의·행동 유도가 필요한 '맥락적 상태'를 전달하는 특수 아이콘 그룹 |

**Naming** — `Component / Type / Style / (Case) / Name`
- `Icon/Mono/Line/Special/Chevron`
- `Icon/Mono/Filled/Complete`
- `Icon/Color/Filled/Send`
- `Icon/Color/Filled/EmptyState/Common`
- `Icon/Color/Tint/CardPoint/Primary`

**Size** — 텍스트 크기와 결합 컴포넌트(버튼, 리스트 등) 스케일에 맞춰 사용: `8px · 10px · 12px · 16px · 24px`

**에셋 구성**
- Mono: Line(Line / Alert / Special Case), Filled(Filled / BG)
- Color: Tint(Data / CardPoint), Filled(Chat), EmptyState / DataLoader, ToDo

**Options Guide**

*Instance Swap — 설정한 아이콘으로 변경*
1. 메인 컴포넌트 내부 아이콘 레이어 선택 → 우측 Properties 패널 `+` → Nested instances 등록
2. Edit instance swap property 메뉴에서 자주 쓰는 에셋을 Preferred instances에 등록
3. Select instances 팝업에서 가이드 내 아이콘을 체크해 연동
4. 연동 후 우측 패널에서 에셋 교체

*Inner Shadow — 아이콘을 해당 색상으로 변경*
1. Instance Swap 적용 레이어의 아이콘 클릭
2. 우측 Effects 패널에서 Inner shadow 등록
3. Blur 최대, Color를 Property 컬러에 맞게 설정
4. 설정 후 에셋 교체

*Loading Icon Color — 2톤 구조이므로 뱃지·태그 사용 시 레이어별 직접 적용*
1. Arc 레이어(긴 부분) 선택
2. 태그/뱃지 테마 컬러의 500~600 단계 지정
3. Tip 레이어(짧은 부분) 선택
4. 동일 컬러 적용 후 Opacity 50%

**Usage**
| Do | Don't |
|---|---|
| 컴포넌트화된 아이콘을 사용하고, 종류·컬러 변경은 Property 기능으로 관리 | 컴포넌트를 해제(Detach)하여 사용하지 마세요. 가이드 수정 시 공통 수정이 자동 반영되지 않아 유지보수 불가 |

---

### 1.7 Logo

Logo는 기업의 정체성을 나타내는 가장 중요한 시각적 요소입니다. 각 시스템(PMO/SCM)의 화면 환경과 LNB 상태에 맞춰 지정된 스타일을 준수해야 합니다.

**Anatomy** (Essential)
- A. **Department Label** `[변경가능]` — 소속 부서에 따라 가변 변경
- B. **Padding** — 심볼 로고와 타이틀, 가변 로고 사이의 마진

**Variant** — LNB의 Fold/Expand 상태에 따라 구별
- AiPMO: **Fold / Expand**
- PMO, SCM, SCM Teaming에서 공통 사용. 시스템에 따라 하단 부서명 변경
- 컬러: **Default / Black / White** (컴포넌트: `Logo/AXgentixWire/PMO`, Expand × Type)

**Usage**
| Do | Don't |
|---|---|
| 시스템별 지정 배경에 맞는 로고 타입 선택. Fold 상태 LNB에서는 텍스트를 숨긴 심볼 형태로 축소 표기 | 풀 버전 로고를 무리하게 축소 배치하지 마세요. LNB가 접혔을 때는 반드시 Fold Variant 사용 |

---

## 2. Layout

### 2.1 Resolution & Breakpoints

기준 해상도와 브레이크포인트, 화면 폭이 좁아질 때의 대응 기준을 정의합니다. 모든 화면 설계는 이 원칙을 따릅니다. 대형 모니터부터 소형 노트북까지 복잡한 데이터가 왜곡 없이 전달되도록 하고, 기획·디자인·개발 전반에서 공통 기준을 공유해 소통 오류를 최소화합니다.

> 버튼·입력필드·카드는 모든 폭에서 **동일한 크기**로 그려져 있고, **양옆 여백만 단계적으로** 줄어듭니다.
> 해상도 대응은 크기를 줄이는 방식이 아니라 **고정/가변 원칙에 따라 배치를 바꾸는 방식**으로 처리합니다.

| 구간 | 기준 환경 | 컬럼 | Gutter |
|---|---|---|---|
| **Large (1920)** | 고해상도 모니터·대화면 데스크톱. 풍부한 콘텐츠와 다단 레이아웃 | 12 | 16 / 12 / 8 중 콘텐츠에 맞춰 |
| **Medium (1920~1536)** | 15~16인치 노트북, 보급형 QHD 모니터 | 12 | 12 / 8 / 6 |
| **Small (1536~1300)** | 13~14인치 소형 노트북 (최소 지원 기준) | 12 | 12 / 8 / 6 |

\* **1300 미만**에서는 레이아웃을 더 압축하지 않습니다. 콘텐츠 영역에 최소 너비를 고정하고 가로 스크롤을 허용해 원래 구조를 유지합니다.

#### Reflow Order (축소 대응 순서)
화면 폭이 부족할 때 아래 순서대로 공간을 확보합니다. 앞 단계에서 해결되면 다음 단계는 적용하지 않습니다.

1. **컨테이너 좌우 여백 축소** — 해상도 가이드에 맞춰 화면 좌우 마진이 가장 먼저 줄어듦
2. **네비게이션 축소** — LNB 마진 축소 또는 아이콘 모드 전환
3. **그리드 재배치** — 가로로 나란히 있던 영역을 위아래로 (예: 6열→4열→2열)
4. **테이블 컬럼 정리** — 우선순위 낮은 컬럼부터 말줄임, 필요 시 컬럼 영역 가로 스크롤
5. **최소 너비 고정 + 가로 스크롤** — 더 이상 압축하지 않고 원래 구조 유지한 채 스크롤 탐색

---

### 2.2 Grid

화면 전체를 하나의 그리드로 묶지 않고, 각 패널 특성에 맞춰 **개별 그리드**를 적용합니다. 한쪽 화면 크기가 바뀌거나 닫히더라도 주변 레이아웃이 깨지지 않으며, 서로 다른 그리드에서도 **거터(16px)와 폰트 규격을 통일**해 시각적 일관성을 유지합니다.

| 상태 | 규칙 |
|---|---|
| **Full Screen** | LNB가 닫힌 상태로 화면 전체 활용. **12 Column**, 좌우 Margin **24px**, Gutter **16px** |
| **Chat Open** | LNB · Result Container · Drag Container · Chat Container 사이 **8px** 간격. Drag Container로 두 영역 너비 조절 |
| **Chat area** | 12 Columns / 6 Columns |

**LNB Container**
| 구간 | Fold | Expand | 설명 |
|---|---|---|---|
| Large (1920) | 60px | 256px | 메뉴 라벨과 하위 뎁스까지 여유 있게 노출 |
| Medium (1920~1536) | 48px | 204px | 콘텐츠 영역을 확보하면서 메뉴 라벨 유지 |
| Small (1536~1300) | 48px | 176px | 최소 폭으로 좁은 화면에서도 메뉴 접근성 확보 |

**Result Container** — 유연한 12-Column, 양옆 마진 **24px**로 통일
- Large: LNB가 열리고 채팅창이 추가된 밀집 상태에서도 최외곽 24px 마진으로 인접 패널의 시각적 압박 최소화
- Medium: 24px 마진으로 콘텐츠 밀도 유지 + 주변 요소와 유기적 정렬
- Small: 24px 마진으로 좁은 영역에서도 시각적 여유와 가독성 유지

---

### 2.3 Scale (토큰)

해상도가 1920 / 1536 / 1300으로 구분됨에 따라 구성 요소 크기·여백·글자 크기가 유동적으로 조절되는 축소 규칙입니다.

#### Core Tokens (Base)
해상도가 변경되어도 토큰 고유 수치는 그대로 유지됩니다. 축소 시 본문 영역 보존을 위해 **Result Container 패딩을 1차적으로 우선 축소**하고, 이후 맥락에 맞춰 Size/Spacing/Radius 토큰을 가변 선택합니다.

| 구분 | 정의 | 값 |
|---|---|---|
| **Size** | 컴포넌트 기본 크기·규격 고정 기준. 해상도가 줄어도 무분별하게 축소하지 않고 상황에 맞는 Size 토큰으로 전환 | 80 · 72 · 64 · 56 · 48 · 40 · 36 · 32 · 28 · 24 · 20 · 18 · 16 · 14 · 13 · 12 · 11 · 10 · 9 · 8 · 6 · 4 · 2 (px) |
| **Spacing** | 요소 간 갭, 내·외부 패딩. 화면 밀도에 맞춰 가변 선택 | 2 · 4 · 6 · 8 · 10 · 12 · 14 · 16 · 20 · 24 · 32 · 40 · 48 · 56 · 64 · 72 · 80 · 100 · 120 · full |
| **Radius** | 계층 구조에 따른 곡률. 해상도와 무관하게 위계에 맞게 적용 | 4R · 6R · 8R · 12R · 16R · 20R · 24R · full |

#### Breakpoint Tokens
해상도별 매핑 값이 고정 정의된 레이아웃·컴포넌트 스펙입니다. (변수 컬렉션 `Library`, 모드 1920 / 1536 / 1300)

| 항목 | 1920 | 1536 | 1300 | 변수 |
|---|---|---|---|---|
| Padding (Chat 답변 영역) | 56 | 24 | 24 | `Scale/chat/padding/answer` |
| Margin (Result 영역) | 24 | 16 | 16 | `Scale/result/margin` |
| Chat-size small | 512 | 410 | 346 | `Scale/chat/small` |
| Chat-size medium | 616 | 492 | 420 | `Scale/chat/medium` |
| Chat-size large | 800 | 640 | 540 | `Scale/chat/large` (※부록 A 참고) |
| LNB Expand | 256 | 204 | 176 | `Scale/lnb/expand` |
| LNB Fold | 60 | 48 | 48 | `Scale/lnb/fold` |
| Gutter large | 16 | 12 | 12 | `Scale/gutter/gutter-large` |
| Gutter medium | 12 | 8 | 8 | `Scale/gutter/gutter-medium` |
| Gutter small | 8 | 6 | 6 | `Scale/gutter/gutter-small` |
| Breakpoint / Container | 1920 | 1536 | 1300 | `Scale/breakpoint` |

- **Padding & Margin**: 최외곽 Margin과 내부 Padding을 해상도에 맞춰 단계적으로 축소해 본문 안전 영역을 최대로 확보
- **ChatContainer**: 가독성을 고려한 고정 너비를 small / medium / large로 정의해 화면 크기와 상관없이 일관된 대화 흐름 제공
- **LNB**: 대화면에선 충분한 너비, 좁은 화면에선 압축 너비로 본문 영역 보호
- **Gutter**: 해상도 축소 시 거터를 단계적으로 축소해 정보 구분감과 가독성 확보

---

### 2.4 ScrollBar

스크롤바는 대량의 정보 구조를 직관적으로 인지하게 돕는 핵심 UI 요소입니다. 각 화면 특성에 맞춘 배치 가이드와 시스템 공통 규격을 준수합니다.

**Anatomy** — A. **Scroll Bar** (Essential): 콘텐츠가 영역을 초과할 때 현재 위치와 전체 범위를 인지하고 탐색하도록 돕는 요소

| Case | 규칙 |
|---|---|
| Contents - Top (세로) | 콘텐츠 내부. 상단·우측에서 **4px padding** |
| Container - Top (세로) | 컨테이너·팝업 내 우측. 스크롤바에 padding 4px 오토레이아웃, 우측 상단 배치 |
| Card - Bottom (가로) | 카드 하단. 반응형이 기본이나 중요한 카드는 가로 스크롤. Vertical padding 4px, 영역 하단 배치 |
| Table - Top (세로) | 테이블 세로 스크롤. padding 4px, **Body 셀 영역** 우측 상단 배치 |
| Table - Bottom (가로) | 테이블 하단. padding 4px 오토레이아웃, 영역 하단 배치 |

**Options Guide (테이블 하단 스크롤바)**
1. 컨테이너 내 테이블과 스크롤바를 한 프레임으로 구성
2. 가로 스크롤바의 상하 패딩을 4px로 설정

---

### 2.5 Container

화면 경로에 따라 제공되는 콘텐츠를 명확히 분리·구조화하여 일관된 레이아웃 안정감을 제공합니다.

**Anatomy**
| | 요소 | 설명 |
|---|---|---|
| A | Icon `[생략, 변경가능]` + In Container Title | 컨테이너 정보를 대표하는 아이콘과 타이틀 |
| B | Radius | 영역 모서리 곡선 계층 |
| C | Stroke | 컨테이너 영역 구분 테두리 |
| D | Padding | 경계와 내부 콘텐츠 사이 여백 |
| E | Bullet Icon + Item/Table Title `[생략가능]` | 내부 콘텐츠를 세부 영역으로 구분 |
| F | Header Button Area `[생략, 변경가능]` | 컨테이너 대표 기능 버튼 |
| G | Divider Line `[생략가능]` | 콘텐츠 분리 디바이더 |

**Settings**
- **Icon / Title**: 목적을 시각적으로 보조할 필요가 있으면 타이틀 앞 아이콘 사용, 아니면 생략 가능. 타이틀 크기는 Out T1-Bold / In T3-Bold / Item·Table T4-Bold
- **Radius**: **12R**
- **Stroke**: Result Container는 **Primary/100**
- **Padding**: **16px**. 타이틀–콘텐츠 간 Spacing은 구조·볼륨에 따라 12px / 8px
- **Divider Line**: 디바이더 기준 Spacing **14px**
- **Gap**: 16px
- **Typography**: Title/T3-bold(16/130), Title/T4-bold / Fill: Semantic Label Normal·Neutral

> 컨테이너 영역 생성 시 지정된 수치 가이드를 준수해야 합니다.

---

### 2.6 EmptyState

데이터 부재 또는 작업 완료 시 원인과 결과를 명확히 제공해 인지적 혼란을 방지하고 다음 행동으로 유도합니다.

**Anatomy**
| | 요소 | 설명 |
|---|---|---|
| A | Container | 데이터 없는 상태의 레이아웃을 감싸는 전체 영역 |
| B | Title | 데이터 없음을 나타내는 타이틀 |
| C | Icon `[생략가능]` | 영역 중앙 아이콘 (Common/Empty/Success) |
| D | SubTitle `[생략가능]` | 타이틀 부가 설명 |
| E | Button Set `[생략가능]` | 다음 행동 버튼 |

**Variant**
| Variant | 용도 |
|---|---|
| Solid | 대부분의 No-data 영역 |
| Dashed | 메인 화면 카드의 Empty case 전용 |
| Text | 아이콘 없이 섹션별 컨테이너의 좁은 영역에서 컴팩트하게 |
| Success | Solid, 작업이 정상 완료되었을 때 |

**Type**
- **Out Container** — 독립적인 메인 레이아웃에서 전체 화면 단위 데이터 부재 (Empty Icon). Single-Line / Multi-Line / Button / Button Set / Success
- **In Container** — 콘텐츠·카드 등 특정 영역 내부 데이터 부재 (Common Icon)
  - Card: 메인 화면 카드는 Dashed. 노출할 카드가 없을 때
  - Result Container: 전체 영역에 데이터가 없을 때. Width Fill, **높이 200px 고정**
  - Modal: 데이터 유무와 관계없이 동일 높이 유지
  - Content: **높이 200px 고정** (Text만 노출 시 상하 padding으로 조정)

**Options**: `Type`(solid/dashed), `Show Title`, `Show Description`, `Show Button`, `Title` / 아이콘 `Icon/Color/Nodata` Type(empty/common)

---

### 2.7 Header & Tab

현재 프로젝트의 식별 정보(번호·명칭)와 진행 단계를 상단에 노출하고, 하위 콘텐츠 카테고리를 탭으로 전환하는 네비게이션 요소입니다.

**Anatomy**
| | 요소 | 설명 |
|---|---|---|
| A | Project Number `[변경가능]` | 최상위 프로젝트 번호 |
| B | Project Title `[변경가능]` | 최상위 프로젝트명 |
| C | Home Tab | 첫 화면으로 복귀하는 홈 아이콘 고정 탭 |
| D | Content Tab | 동일 위상의 하위 메뉴·카테고리 전환 탭 |
| E | Guide Agent | 가이드 에이전트 팝업 버튼 |
| F | Stepper | 현재 진행 단계 |
| G | Chat Button / Badge `[생략가능]` | 챗 영역 열고 닫기 / 이슈 체크 화면 연결 |
| H | Header Button Area | 직무/권한에 따라 다르게 노출되는 버튼 영역 |

**Variant**: Home(아이콘 단독) / Label(카테고리 명시) · **Status**: On/Off

**Padding & 반응형**
- Header 내부 상하 여백 **10px / 20px**
- 1920(Default): 기본
- ~1300: 축소 시 헤더 타이틀이 분리되지 않게 **줄바꿈** 표시
- Minimum: 사업기회명/사업명/스텝퍼를 **한 줄로 나열**해 요소가 어긋나지 않도록

**Options**: `Header/Title`(Text, Show Badge) · `Header/Tab`(Count 1~4, SummaryBtn) · `Header/Item/Tab`(Status, Bottom/Right Divider) · `Header/Item/Tab/Text`(Home)

---

## 3. ChatContainer

Chat 영역은 정보가 명확하게 전달되고 대화 흐름이 자연스럽게 이어지도록 설계되었습니다. 스크롤바는 우측 가장자리에서 항상 **8px** 여백을 유지합니다.

**Anatomy**
| | 요소 | 설명 |
|---|---|---|
| A | Container | Chat 콘텐츠 기본 영역 |
| B | Tag Badge `[변경가능]` | Title 좌측, 사업 단계 표시 |
| C | Header Title `[변경가능]` | 대표 헤더 타이틀 |
| D | Chat Action Button | Chat Container 펼치기/접기 |
| E | User `[변경가능, option]` | 사용자 질문 텍스트 |
| G | Answer `[변경가능]` | 응답 메시지·상호작용 영역 |
| H | Inputfield `[변경가능, option]` | 하단 메시지 입력 필드 |
| I | Scroll Bar `[생략가능]` | 길어질 시 우측 스크롤바 |
| J | Answer Sub-Text `[변경 및 생략 가능]` | 결론의 근거 설명 |
| K | Content Area `[생략가능]` | Step/Summary/Table/GlassBox 등 시각 정보 |
| L | Timestamp `[변경가능]` | 응답 시각 |
| M | New Chat Button `[생략가능]` | 새 채팅 시작 |

**AI Response** — Chat Container 내 우측 Margin **56px** 유지
- **텍스트형 (Text)**: 1Type(메인 텍스트만, Timestamp 간격 **8px**) / 2Type(메인+서브, Timestamp 간격 **6px**)
- **콘텐츠형 (Content)**: 텍스트–콘텐츠 **8px**, 콘텐츠–Timestamp **6px**

| 콘텐츠 유형 | 설명 |
|---|---|
| Document Loading | 작업 진행 상태·진행률·대상 정보 |
| Summary | 핵심 내용 요약 |
| Table | 다량 데이터 체계적 제공 |
| GlassBox | 진행 상태와 하위 항목 리스트형 스켈레톤 |

**User Message**
| 유형 | 규칙 |
|---|---|
| 1 Line | 1줄일 때 |
| 2 Lines Or More | 2줄 이상 시 Spacing **6px** 고정 |
| Multi Line | 여러 줄 개행 시 좌측 패딩 **80px** 고정 |

**Inputfield**
- **Variant**: Chat Mode(기본 입력) / Hedging Mode(Hedging 리스트가 상단에 함께 노출되는 강조 스타일)
- **State**: Chat Mode — Normal / Active / Filled · Hedging Mode — Normal / Active / Filled / Expand
- **높이**: 1줄 최소 **24px** → 2줄 **42px** → 3줄 이상 최대 **64px** (초과 시 내부 스크롤)

**Size**
| Size | 용도 |
|---|---|
| Small | 최소 너비로 채팅 가독성 확보 + 인접 콘텐츠 영역 최대 확보 |
| Medium | 채팅과 인접 콘텐츠 간 균형 |
| Large | 넓은 영역으로 다양한 채팅 콘텐츠를 여유 있게 |

**Chat Button Placement**
- **Header Case**: 닫힘 — Stepper 우측, 간격 **6px** / 펼침 — 우측 상단 고정, 상단 **16px**·우측 **12px** (해상도 무관 고정)
- **In Container Case**: 닫힘 — Result Container 우측 상단, 상단·우측 **24px** 고정 / 펼침 — Header Case와 동일

**Scroll**
- Chat Mode: Scroll Up 시 우측·Header에서 **8px**, Scroll Down 시 Input Field에서 **16px**
- Hedging Mode: Scroll Up 시 우측·Header에서 **8px**, Scroll Down 시 Hedging Area에서 **24px**

---

## 4. Controls

### 4.1 Button

Button은 가장 주요한 UI 컴포넌트입니다. 정해진 스타일 가이드에 따라 사용하며, 시스템 일관성을 위해 임의 변경은 권장하지 않습니다.

**Anatomy**: A. Container · B. Label `[변경가능]` · C. Prefix Icon `[생략가능]` · D. Suffix Icon `[생략가능]`

**Variant**
| 유형 | 용도 |
|---|---|
| Primary | 페이지 내 가장 중요한 주요 액션 |
| Assistive | 주요 액션을 보완하는 보조 액션 |
| Alternative | 주요 액션과 대비되는 동등한 선택지 |
| Submit | 저장·제출 등 긍정적 확정 액션 |
| IconOnly | 텍스트 없이 아이콘만으로 의미가 명확한 액션 |
| TextLink / Text | 텍스트만으로 표현되는 인라인 보조 액션 |

**Size**: Large **48px** · Medium **40px** · Small **28px** · XSmall **24px**
**State**: Normal · Hover · Disabled · Danger

**Options**: `Variant`(solid/outline/icon/text-link/text) · `Size`(large/medium/small/Xsmall) · `Color`(primary/assistive/alternative/submit/danger) · `Disabled` · `Hover` · `Prefix-Icon` · `Suffix-Icon` · `Text`

**Usage**
| Case | Do | Don't |
|---|---|---|
| 1 | 한 영역 내 버튼 위계를 구분. 주요 액션은 Primary, 보조 액션은 Secondary | 같은 영역에 Primary 버튼 2개 이상 사용 금지 (우선순위가 흐려짐) |
| 2 | 버튼 목적에 맞게 정의된 시스템 컬러 사용 ('저장', '확인' 등 주요 과업 완료 버튼에 일관 적용) | 임의 컬러·그라데이션 사용 금지 (역할 인지 저하) |

### 4.2 CheckBox

사용자가 클릭하여 선택 여부를 전환하는 상호작용 영역입니다.

**Anatomy**: A. CheckBox · B. Label `[생략가능]`
**Variant**: Single(독립 단일 항목, 동의·수신 등 True/False) / Table(Data Table Header·Row 전용, 행 선택·전체 선택)
**Type**: Normal · Primary · Alternative
**Size**: Medium **18px** · Small **16px**
**State**: Normal(미선택) · Selected(체크마크) · Disabled(클릭·포커스 불가) · Indeterminate(그룹 일부 선택)

**Options**: `Type`(normal/primary/alternative) · `Size`(medium/small) · `Disabled` · `Indeterminate` · `Selected`

**Usage**
| Case | Do | Don't |
|---|---|---|
| 1 | 항목마다 고유 Label. 필수·선택 여부를 Label에 함께 표기 | 동일 Label 반복 또는 Label 없이 나열 금지 |
| 2 | 타입별 정의된 Checkbox 색상을 동일 맥락에서 일관 사용 | 같은 항목 안에서 색상 혼용 금지 |

### 4.3 Radio

미리 정의된 항목 중 하나만 선택하는 폼 입력 컴포넌트입니다.

**Anatomy**: A. Radio button · B. Label `[생략가능]` · C. Radio Item `[변경가능]` (선택 시 나머지 자동 해제)
**Variant**: Single / Table(행 선택 전용, Label 없이 단독) / Box(버튼 형태, 선택지가 적고 나란히 배치 시)
**Size**: Large **18px** · Medium **16px** · Small **14px**
**State**: Unselected · Selected(내부 점) · Disabled · Disabled Selected(선택되어 있으나 변경 불가)

**Options**: `Size`(large/medium/small) · `Status`(unselected/selected/disabled/disabled-selected)

**Usage**: 단일 선택에는 Radio를 사용하세요. 단일 선택 항목에 Checkbox를 쓰면 복수 선택으로 오인됩니다.

### 4.4 Input

단일 행 텍스트 입력 기본 필드입니다. 라벨·플레이스홀더·오류 메시지 등 보조 요소와 함께 사용합니다.

**Anatomy**: A. Container · B. Field · C. Label `[생략가능]` · D. Prefix Icon `[생략가능]` · E. Suffix Icon `[생략가능]`(초기화·검색 등 트리거) · F. Error Text `[생략가능]`
**Variant**: Basic(기본) / Multi Input(두 입력 영역, 범위·기간) / Search Input(카테고리 필터 드롭다운 + 텍스트)
**Size**: Large **48px** · Medium **40px** · Small **28px** · XSmall **24px**
**State**: Normal · Active · Filled · ReadOnly · Error · Disabled

**Options**: `Status` · `Size` · `Placeholder` · `Prefix-Icon` · `Suffix-Icon`

**Usage**
| Case | Do | Don't |
|---|---|---|
| 1 | 여러 인풋 입력 시 Label 사용 권장 | Placeholder만으로 다중 입력 구성 금지 (입력 후 항목 확인 불가) |
| 2 | 테이블 내 입력 필드는 **Small**로 통일 | 테이블 내 Size 혼용 금지 (행 높이 불규칙) |

### 4.5 TextField

텍스트를 직접 입력·수정하는 컴포넌트입니다. 콘텐츠 길이와 목적에 맞는 크기를 사용하며, 텍스트는 **좌측 상단 기준** 정렬합니다.

**Anatomy**: A. Container · B. Field · C. Label `[생략가능]` · D. Count `[생략가능]`(현재/최대 글자 수) · E. Button `[생략가능]`(Label 우측 저장/적용) · F. Scroll Bar `[생략가능]` · G. Resize `[생략가능]`(우측 하단 핸들로 높이 조절)
**Size**: Medium · Small
**State**: Normal · Active · Filled · ReadOnly · Error · Disabled

**Options**: `Status` · `Size`(medium/small) · `Placeholder` · `Number`(Count) · `Scroll` · `Resize`

**Usage**: 다중 입력 시 Label 사용 / 테이블 내 TextField는 **Small**만 사용

### 4.6 SelectBox

미리 정의된 목록에서 하나의 값을 선택하는 폼 입력 컴포넌트입니다.

**Anatomy**: A. Field Area · B. Chevron Icon · C. Option List(선택값 체크마크) · D. Option Item(Normal/Active(Hover)) · E. Label `[생략가능]` · F. Help Text `[생략가능]`
**Variant**: Block(Label이 필드 위, 폼 입력·유효성 검사 대상) / Inline(Label이 필드 왼쪽, 필터·뷰 전환, 기본값 항상 표시)
**Size**: Large **48px** · Medium **40px** · Small **28px** · XSmall **24px**
**State**: Normal(Collapsed) · Active(Expand) · Filled · ReadOnly · Error · Disabled

**Options**: `Size` · `Filled` · `Expand` · `Show Scroll` · `Value`

**Usage**
- 화면 필터·뷰 전환은 **Inline** 권장. Block 배치는 수직 높이가 늘어 우측 버튼군과 Baseline이 어긋나므로 지양
- 여러 입력 필드가 있으면 Label 사용 권장. 번호·단계명 등으로 역할이 구분되면 생략 가능

### 4.7 DatePicker

캘린더 UI로 날짜 값을 선택·입력하는 폼 컨트롤입니다.

**Anatomy**: A. Date · B. Prev Button · C. Next Button · D. Date Cell(Normal/Active/Selected/Today/Disabled/Range) · E. Action Buttons(취소·확인) / Label `[생략가능]`(Multi 패널 시작일·종료일)
**Variant**
| Type | Unit | 용도 |
|---|---|---|
| Single | Date | 단일 날짜 또는 단기간 |
| Single | Month | 기준월·정산월 등 단일 월 |
| Multi | Date | 캘린더 2개, 시작·종료월이 다른 장기간 |
| Multi | Month | 12개월 캘린더 2개, 기간 선택 |

**Usage**
| Case | Do | Don't |
|---|---|---|
| 1 | 시작일·종료일이 모두 필요하면 Multi Input 사용 | 기간 입력에 Single 두 개 나열 금지 |
| 2 | 선택 불가 날짜는 Min·Max 범위 제한 + Helper Text로 이유 안내 | 안내 없이 단순 비활성 처리 금지 |

### 4.8 Tab

동일 맥락의 콘텐츠를 그룹화하여 한 화면에서 여러 섹션을 전환하며 탐색을 돕는 요소입니다.

**Anatomy**: A. Selected Label `[변경가능]` · B. Disabled Label `[변경가능]` · C. Underline · D. Tag `[생략가능]`
**Variant**: Underline(M/S) · Round · Square · Divider

**Options**
- Underline: `Status` · `Size` · `Tag` · `Text`
- Divider: `Status` · `Divider` · `Show number` · `Text` · `Number`
- Round: `Status` · `Number` · `Text`
- Square: `Status` · `Icon-check` · `Text`

**Usage**
| Case | Do | Don't |
|---|---|---|
| 1 | 현재 선택된 탭 하나만 활성화 | 복수 탭 동시 활성화 금지 |
| 2 | 한 탭 그룹 내 동일 형태 디자인 | 서로 다른 형태 혼용 금지 |

### 4.9 Switch

각 선택 항목의 상태를 즉시 제어합니다. 단일 항목의 켜짐/꺼짐, 활성/비활성 옵션을 제공합니다.

**Anatomy**: A. Track · B. Handle · C. Segment Label · D. Toggle Label `[생략가능]`
**Variant**: Toggle(On/Off 즉시 전환, Boolean 직접 제어) / Segment(뷰 전환·필터 등 상호 배타 선택, 진입 시 기본 모드 활성)
**State**: Toggle On · Toggle Off

**Options**: `ToggleSwitch`(Status, Size) · `SegmentSwitch`(Status, Label 1, Label 2)

**Usage**
| Case | Do | Don't |
|---|---|---|
| 1 | 즉시 적용되는 설정에 Toggle 사용 | Toggle과 별도 저장 버튼 함께 사용 금지 (저장 확인 필요 시 우측 상단 '새 버전 저장'으로 일괄 처리) |
| 2 | Segment는 화면의 가장 큰 분류 기준. 헤더 영역에 배치해 하위 탭보다 상위 위계 | Segment와 Tab을 같은 위계·영역에 배치 금지 |

---

## 5. Navigation

### 5.1 Stepper

여러 단계로 구성된 프로세스의 현재 진행 상태를 순서대로 보여줍니다. 진행중/완료 상태에 따라 색상과 크기가 유연하게 확장·축소됩니다.

**Anatomy** (Essential): A. Step Number(단계별 고유 색상) · B. Label · C. Description(활성 시 부가 정보) · D. Suffix Icon

**Status**
| 상태 | 표현 |
|---|---|
| Completed (완료) | 텍스트 강조색 |
| Active (진행) | 강조색 배경 + 단계 번호, 현재 위치 안내 |
| Pending (대기) | Disabled 단계 번호와 라인 |

**Active Status** (3가지)
| 상태 | 의미 |
|---|---|
| 검토중 | Promis 리뷰 요청 전 |
| 결재중 | Promis 리뷰 요청 I/F 전송 |
| 완료 | Promis 리뷰 완료 I/F 수신, 단계 완료 |

**Case** — 최대 4개, 최소 2개 노출
- Maximum: 영업/입찰/계약/수행 4단계
- Minimum: 영업/계약 2단계
- Single case: 계약 1단계 단독

**Size**: 1920(Default) Large **36px** / 1536·1300 Small **32px**
**Options**: `Type`(영업/입찰/계약/수행) · `Step`(1~4) · `Active`

**Usage**
- Active는 반드시 **하나의 단계에만** 표시. 영업·입찰·계약 각 단계 고유 컬러 적용
- Step Status를 명확히 구분. 지나간 단계를 Pending으로 설정하지 않음

### 5.2 Pagination

많은 데이터를 일정 단위로 나눠 페이지별로 탐색합니다.

**Anatomy**: A. Total Count · B. Navigation Button(처음·마지막 페이지에서 비활성) · C. Page Button(Normal/Active/Disabled) · D. Dot Pagination `[생략가능]` · E. Dot Indicator `[생략가능]` · F. Divider `[생략가능]`
**Variant**: Number(기본, 특정 페이지 직접 이동) / Dot(페이지 수가 적은 슬라이더·카드 탐색)
**Options**: Dot `Index`(1~4) · Number Item `Active` · `Disabled` · `Num`

**Usage**: 데이터 테이블 하단에는 **Number** Pagination 사용. Dot은 사용하지 않음

---

## 6. DataDisplay

### 6.1 DataTable

데이터를 열과 행의 그리드에 표시해 많은 데이터를 효율적으로 정리하고 빠르게 파악하게 합니다.

**Anatomy**
| | 요소 | 설명 |
|---|---|---|
| A | Cell | Row × Column 최소 단위. 텍스트·숫자·배지·링크 |
| B | Header | 열의 데이터 유형. 정렬·필터 진입점 |
| C | Row | 데이터 한 건. 선택·비활성·오류 상태 범위 |
| D | Column | 동일 속성 세로 묶음. 너비 조정·숨김·고정 |
| E | Title `[생략가능]` | 테이블 상단 제목 |
| F | Trailing Content `[변경가능, 생략가능]` | 타이틀 우측 보조 컨트롤 |
| G | Footer `[생략가능]` | 최하단 Summary |
| H | Pagination `[생략가능]` | 페이지 탐색 |

**Variant**
| 분류 | 타입 | 용도 |
|---|---|---|
| 조회형 (View) | Normal | 기본 텍스트 리스트 |
| | CheckBox | 다중 행 선택·일괄 작업 |
| | Radio | 단일 선택 |
| 확장형 (Expandable) | Accordion | 계층·그룹 데이터 접고 펼치기 |
| | Expandable Row | 행별 상세 설명 + 추가 액션 |
| | Toggle | 숨겨진 보조 정보 노출 |
| 편집형 (Editable) | Edit | 셀 직접 입력, SelectBox·SearchInput 복합 사용, 실시간 연산 |

**State**: Normal · Add · Edit · Danger · Total · Selected · Disabled · Focused
**Stroke**: Normal · Total

**Options (Cell)**: `Type`(dropdown/icon/button/checkBox/text-dropdown/input/text-link/radio/bullet/text-only) · `Table/Item/Status`(normal/danger/disabled) · `Header` · `Selected` · `Tag` · `Tag Set` · `Bottom divider` · `Divider`(Left/Right/Top) · `Description`

**Usage**
| Case | Do | Don't |
|---|---|---|
| 1 | 데이터가 없으면 Empty State 컴포넌트를 함께 사용 | 빈 테이블만 남겨두지 않기 (오류로 오인) |
| 2 | 다중 선택은 CheckBox, 단일 선택은 Radio | 같은 테이블에 CheckBox·Radio 동시 사용 금지 |

### 6.2 Card

단일 주제의 콘텐츠를 배치합니다. 내부에 다양한 유형·크기 요소를 복합 구성할 수 있습니다.

**Anatomy**: A. Container · B. Icon `[변경가능]` · C. Label · D. Value(핵심 정보) · E. Description `[생략가능]` · F. Info Icon `[생략가능]`(호버 시 툴팁) · G. Sub Value `[생략가능]`(단위·상태 수치)
- **Tooltip**: 인포 아이콘 호버 시 수치 상세 안내 툴팁
- **Icon**: Instance Swap으로 카드 데이터 의미에 맞게 변경

**Options**: `Card/Outline`(Tit, Text, Description, Suffix-Icon) · `Icon/Color/CardPoint`(normal/primary/purple/blue) · `Card/Item/Number`(Num, Value, Text 1, Text 2)

**Usage**: 카드 하나에 **하나의 지표**만. 여러 Value를 혼재하지 않기

### 6.3 Label

입력 필드나 화면 타이틀을 안내하는 요소입니다. 시선 흐름에 맞춘 배치·크기 가이드를 준수합니다.

**Type (폼 결합)**
| Type | 용도 | 간격 |
|---|---|---|
| Inline | 드롭다운·인풋 좌측. 여러 입력 필드를 그룹으로 묶음. 크기에 따라 패딩 차등 | 6 / 8 |
| Block | Text Area 등 입력·선택 필드 상단 | 4 / 8 |
| CheckBox / Toggle | 선택 요소 우측에서 옵션 설명 | 4 / 6 |

**Title (위계)**
| Type | 용도 |
|---|---|
| Page | 페이지 최상위 화면 타이틀 (콘텐츠 간격 12) |
| Contents | 독립 카드형 컨테이너 내 정보 비교·나열 타이틀 (간격 8) |
| Popup | 팝업 모달·상세 리스트의 테이블/콘텐츠 헤더 타이틀 (간격 8) |

**Usage**
| Case | Do | Don't |
|---|---|---|
| 1 | 상위 타이틀일수록 크게 | 하위 타이틀을 상위보다 크거나 강조하지 않기 |
| 2 | 입력 요소 레이블은 항상 입력창 **상단**에 일관 배치 | 레이블을 아래에 두거나 필드별로 위치 다르게 하지 않기 |
| 3 | In Container Title과 Item/Table Title로 세분화 시 아이콘·디바이더로 시각 구분 | 구분 요소 없이 하나의 영역처럼 구성하지 않기 |

### 6.4 Chip

첨부 파일 정보를 간결하게 표시합니다. 파일명과 유형을 함께 제공하며, 필요 시 제거할 수 있습니다.

**Anatomy**: A. Container · B. Label `[변경가능]` · C. Prefix Icon `[생략가능]` · D. Close Button `[생략가능]`
**Variant**: Attachment(파일 아이콘 + 파일명) / Selection(선택된 조직·사용자·카테고리, Close-Btn으로 해제)
**Options**: `Icon` · `Description` · `Prefix-Icon` · `Close-Btn` · `Text`

**Usage**
- 첨부 시 파일 아이콘과 파일명을 함께 표기. 파일명만 단독 표기 금지
- 상위·하위 정보는 하나의 Chip 안에서 관계를 구분해 상위→하위 순으로 일관 배치

### 6.5 Tag & Badge

정보를 분류·필터링하거나 본문 맥락을 보조합니다. 메인 콘텐츠보다 강조되지 않도록 형태·컬러 가이드를 준수합니다.

**Anatomy**: A. Container · B. Label `[변경가능]` · C. Prefix Icon `[생략가능]` · D. Suffix Icon `[생략가능]`
**Variant**: Tag / Badge (+ AI 배지)

**Options**
- **Tag** — `Color`: primary 01~04, red 01~03, orange, yellow, green, blue, purple, white, gray 01~04 · `Style`: solid/outline · `Text` · `Prefix-icon` · `Suffix-icon`
- **Badge** — `Size`: large/small · `Style` · `Color`: red/orange/yellow/blue/purple · `Text` · `Prefix-icon` · `Suffix-icon`

**Usage**: 태그·뱃지 내부 요소는 메인 타이틀보다 **작게** 유지

### 6.6 Skeleton

데이터 로딩 중 레이아웃을 유지해 콘텐츠가 갑자기 나타나는 변화를 최소화합니다.

**Anatomy**: A. Shape `[변경가능]`
**Variant**: Text(텍스트 길이·행 구조 고려) / Rectangle(카드·데이터·그래프) / Circle(프로필)
**Size**: Text는 너비·높이 조정 + 개행, Rectangle은 너비·높이, Circle은 고정 비율

**Animation** — **2초 주기**로 밝은 그라데이션이 좌→우 이동
- Start(0s): 좌측에서 시작 → Progress(1s): 중앙 통과 → End(2s): 우측 이동 후 반복
- 컬러: `#E4EAFF` 기반 (Gradient/Skeleton)

**Usage**
| Case | Do | Don't |
|---|---|---|
| 1 | 로딩 대기가 있는 영역에만 적용 | 탭·고정 아이콘 등 정적 요소에 적용 금지 |
| 2 | 실제 콘텐츠의 정보 구조를 반영해 구성 | 영역 전체를 단순 블록으로 표현 금지 |

### 6.7 FloatingBar

화면 하단에 고정되어 주요 메뉴로 빠르게 이동하도록 돕습니다.

**Anatomy**: A. Label `[변경가능]` · B. Button `[변경가능]` · C. Icon `[생략가능]` · D. Value `[변경가능]` · E. Sub-txt `[변경가능]`
**Position**: 화면 하단 고정
**Type**: Single-line / Multi-line
**Options**: `Type`(Btn/CheckBox) · Btn(`Value`, `Prefix-Icon`, `Title`, `Suffix-Icon`) · CheckBox(`Title`, `Validation`)

**Usage**
| Case | Do | Don't |
|---|---|---|
| 1 | 지정된 컨테이너(Result Container) 하단에 고정 | 전체 화면이나 무관한 영역에 걸쳐 배치 금지 |
| 2 | 강조할 현재 금액/수치에 Primary, 기준 수치에 Assistive 컬러 | 모든 수치에 Primary 중복 또는 임의 컬러·그라데이션 금지 |

---

## 7. Feedback

### 7.1 Popup (Modal / Alert)

특정 작업이나 중요한 정보 확인이 필요할 때 화면 중앙에 독립 창을 띄웁니다. 시선 흐름과 조작을 과도하게 제한하지 않아야 합니다.

**Anatomy**: A. Header Area · B. Content Area · C. Subtitle Area `[생략가능]` · D. Close Button `[생략가능]` · E. Action Button `[생략가능]`
**Variant**
| | 용도 |
|---|---|
| Modal | 입력 폼·테이블·상세 콘텐츠 등 복잡한 내용 |
| Alert | 즉각 의사결정이 필요한 단순 확인. 문구는 **2줄 이내** |

**Button Actions**: Split(1:2) · Split(1:1) · Split(Compact) · Single

**Modal Size**
| Size | Width |
|---|---|
| XSmall | 378 |
| Small | 480 |
| Medium | 640 |
| Large | 800 |
| XLarge | 1200 |
| Full | 1600 |

**Options**: `Show Title` · `Show Close` · `Show Btn` · `Title` · `Text` / `Button/Actions`(Type: normal/alternative/compact, Split, Sub button)

**Usage**
| Case | Do | Don't |
|---|---|---|
| 1 | 본문 텍스트 **좌측 정렬** | 중앙 정렬 금지 |
| 2 | 데이터가 많으면 콘텐츠 높이 제한 + 헤더·하단 버튼 고정 | 콘텐츠가 늘어 버튼이 화면 밖으로 밀리게 하지 않기 |

### 7.2 Tooltip

사용자 행동에 따라 일시적으로 떠올라 추가 정보나 선택지를 보여줍니다.

**Anatomy**: A. Tooltipbox (Essential) · B. Polygon(대상과의 연결성)
**Variant**: Color(white/black/blue) · Direction(top/bottom/left/right)
- 좌/우: top / middle / bottom 정렬
- 위/아래: left / center / right 정렬

**Spacing** — 트리거와 **4px** 간격
- Icon/Tag: 컴포넌트 가장 바깥 아웃라인 기준
- Button: 버튼 내부 텍스트 영역 라인 기준

**Usage**: Polygon 방향이 타겟을 정확히 가리키도록 설정

### 7.3 Notification

업무 진행 중 상태 정보·예외 상황·조치 필요 내용을 전달합니다.

**Anatomy** (Essential): A. Container · B. Icon `[변경가능]` · C. Value `[변경가능]`
**State**: Danger · Error · Success · Information (컴포넌트: error/info/warning)
**Options**: `Status` · `Title`

**Usage**
| Case | Do | Don't |
|---|---|---|
| 1 | 관련 콘텐츠·작업 영역 **바로 위**에 배치 | 관련 없는 영역이나 내용과 겹쳐 배치 금지 |
| 2 | 상태 아이콘 + 메시지 함께 제공 | 텍스트만 단독 노출 금지 |

### 7.4 Toast

처리 결과(성공/실패)를 짧게 알리고 일정 시간 후 자동으로 사라집니다. 항상 고정 너비로 노출됩니다.

**Anatomy**: A. Container · B. Icon · C. Message · D. Action Button `[생략가능]`
**Variant**: Light Mode / Dark Mode — 모두 **580px 고정 너비**. Dark 모드에서는 우측 Action Button 추가 가능
**Type**: Error(처리 실패·경고) / Success(처리 완료·저장 성공)
**Position**: Container 내 **상단 10px** 패딩, 좌우 **Center** (Full Screen / Modal 공통)

**Animation**
| 단계 | 커브 · 시간 | 설명 |
|---|---|---|
| Start | 0ms | 화면 상단 바깥, 투명도 0 |
| Enter | Decelerate `cubic-bezier(0, 0, 0.2, 1)` · 320ms | 빠르게 진입 후 감속하며 안착 |
| Hold | 3000ms | 메시지 인지 시간 |
| Exit | Accelerate · 240ms | 진입보다 빠르게 상단으로 사라짐 |
| End | 0ms | 투명도 0 |

> 원문에는 Exit 커브도 `cubic-bezier(0, 0, 0.2, 1)`로 표기되어 있습니다(부록 A 참고).

**Usage**
| Case | Do | Don't |
|---|---|---|
| 1 | 지정된 위치에 고정 | 상황에 따라 위치 임의 변경 금지 |
| 2 | 580px 고정 너비 | 콘텐츠 길이에 따라 너비 조절 금지 |
| 3 | 일관된 위치에서 순차 중첩(Stacking) | 주요 UI를 가리거나 여러 개를 무분별하게 겹치기 금지 |

### 7.5 DataLoader

각 패널 그리드 구조에 맞춰 개별 적용되는 로딩 스켈레톤입니다. 패널 크기 변화에도 거터(16px)와 폰트 규격을 통일합니다.

**Anatomy**: A. Icon `[변경가능]` · B. Status Title `[변경가능]` · C. Completed Item · D. Active Item · E. Pending Item · F. Button `[변경가능]` · G. Progress Detail `[생략가능]`(단위·페이지 범위) · H. Progress Bar `[생략가능]`(막대 + 퍼센트)

**Type**
| Type | 용도 |
|---|---|
| Full Screen | 해당 탭 Result Container 전체(헤더 제외)를 덮는 로딩 |
| Container | 특정 컨테이너 로딩. 해상도 비율에 맞춰 초기 영역 고정 → 로딩 후 실제 크기로 가변 확장 |

**Variant**
| State | 설명 |
|---|---|
| Pending | 전체 진행률 + 단계별 상태 |
| Success | 정상 완료. Primary 버튼으로 다음 행동 안내 |
| Error | 실패 원인 + 재시도 방법 안내 |
| Loading | 대기 상태, 대기 종료 후 진행될 행동 안내 |

**Options**: `State`(loading/pending/error/success) · `DataLoader/Item/Icon` Status(pending/loading/error/complete)

**Usage**
- Full Screen 사용 시 타이틀·내부 레이아웃을 일부 남기지 말고 **영역 전체**에 적용
- Container 단위는 해상도 비율에 맞춘 **초기 고정 영역** 준수

---

## 8. AI 비정형 데이터 대응 테이블 레이아웃 설계 표준

### 8.1 전제 조건 및 설계 원칙 (Principle)
- **Fixed Height 방식 금지**: Max 높이 고정은 화면 공간 낭비 및 UX 저해
- **규칙 기반(Rule-based) 대응**: 예외 케이스별 화면을 그리지 않고, CSS/Layout 제어 파라미터를 문서화해 표준화
- **삼위일체 대응 체계**: [디자인 동적 레이아웃] + [데이터 상태별 UI] + [개발/기획 제약 조건 합의]

### 8.2 테이블 셀 제어 핵심 요건 (4대 레이아웃 규칙)
1. **높이 상·하한선 (Min/Max Height)**
   - Min Height: 헤더 28px, 바디 *(원문 미기재)*
   - Max Height: 120px 또는 최대 3줄
   - Overflow: 초과 시 Ellipsis(...) + Tooltip/Popover
2. **정렬 및 줄바꿈 (Alignment & Line Clamp)**
   - Vertical Alignment: 모든 셀 **Top** 고정
   - Line Clamp: 서술형 요약 셀은 `text-overflow: ellipsis` + 최대 노출 줄 수 지정
3. **상세 보기 인터랙션 (Expansion Policy)**
   - In-cell Expand: 셀 내 [더보기] → 해당 Row 가변 확장
   - Drawer/Modal View: Row 클릭 → 우측 Slide Drawer에서 전체 AI 분석 결과 조회 (추천)
4. **컬럼 폭 및 스크롤 (Column Width & Scroll)**
   - 고정 데이터(ID, 날짜, 상태): Fixed Width (예: 100px, 120px)
   - AI 서술형 데이터: Fluid Width (Flex 1) + Min-Width 300px
   - 다중 컬럼·Long-text: 테이블 전체 Horizontal Scroll 허용

### 8.3 데이터 상태별 필수 UI
| State | UI |
|---|---|
| Empty / Null | AI 응답 누락 시 대체 안내 UI |
| Partial | 일부 수신 시 Skeleton UI / Partial View |
| Error / Fallback | 타임아웃·오류 시 안내 멘트 + [재시도] 버튼 |
| Streaming | 응답 생성 중 Typing/Skeleton 애니메이션 |

### 8.4 개발/기획 협업 제약 조건
- **Max Token Limit**: AI 응답 최대 글자 수 상한선 엔지니어링과 합의
- **Word-break Rule**: 한글/영문/코드 블록 텍스트 래핑 규칙 통일
- **Fallback Policy**: 응답 품질 미달 시 UX 보호용 예외 처리 정책 수립

---

## 9. 컴포넌트 인벤토리 (🛠️Component)

컴포넌트 세트별 Variant 속성과 주요 Property입니다. (`🔒Item`은 하위 구성용 내부 컴포넌트)

### Button
| 컴포넌트 | Variants | 주요 Property |
|---|---|---|
| Button | Variant: solid/outline/icon/text-link/text · Size: large/medium/small/Xsmall · Color: primary/submit/danger/alternative/assistive · Disabled · Hover | Text, Prefix-Icon, Suffix-Icon, Prefix/Suffix(swap) |
| Button/Actions | Type: normal/alternative/compact · Split | Sub button |
| Button/Header | Variation: outline/solid · Size: small/Xsmall · Color: owner/admin · Disabled · Hover | |
| Button/Rounded | Size: large/Medium/Small/Xsmall | Text, Prefix-icon |
| Button/ArrowCircle | State: normal/hover · Arrow: right/left | |
| Button/Outlink | Hover · Active | |
| Header/buttonArea | Default/dropdown | label, Show Icon-info, 버전 |

### Controls
| 컴포넌트 | Variants | 주요 Property |
|---|---|---|
| CheckBox | Type: normal/primary/alternative · Size: large/medium · Disabled · Indeterminate | Selected |
| Radio | Size: large/medium/small · Status: unselected/selected/disabled/disabled-selected | |
| ToggleSwitch | Size: medium/large · Status | |
| SegmentSwitch | Status | Label 1, Label 2 |
| Tab | Type: round/square/underline-M/underline-S/divider | |
| Tab/Item/* | Divider · Round · Square · Underline | Text, Num, Tag, Icon-check 등 |
| DatePicker | Type: single/multi · Unit: date/month | |
| Header/Tab | Count: 1~4 | SummaryBtn |
| Header/Item/Tab | Status | Bottom Divider, Right Divider |
| Stepper (new) | Type: 영업/입찰/계약/수행 · Step · Active | |
| Stepper (small) | Type: 영업/입찰/계약/수행 | |
| Stepper/Item (new) | Position: first/middle/end · Step 1~4 · Expand · Pending · Disabled | |

### Inputfield
| 컴포넌트 | Variants | 주요 Property |
|---|---|---|
| Input | Status: normal/active/filled/read-only/error/disabled · Size: large/medium/small/Xsmall | Placeholder, TextValue, Prefix/Suffix-icon, SelectBox |
| Input/Multi | Status · Size: Large/small | |
| Input/Search | Status: normal/active/filled · Filtering · FilterExpand | TextValue, FilterText, Placeholder, Show Filter |
| Input/ValidationMessage | Size: medium/small | ErrorText, HelpText, CompleteText |
| TextField | Status (6종) · Size: medium/small | Scroll, Resize, Number, Placeholder |
| SelectBox | Size: medium/small/Xsmall · Filled · Expand | Show Scroll |
| LoginContainer | Check | Show ValidationMessage |

### Views — Data Display / Feedback / Loading
| 컴포넌트 | Variants | 주요 Property |
|---|---|---|
| EmptyState | Type: solid/dashed | Title, Description, Show Title/Button/Description/Sub·Main Button |
| Card/Item/Number | Status: black/red · Size: Small/Medium/Xsmall | Number |
| Card/Item/Text | Align: horizontal/vertical | Value 1, Value 2 |
| Pagination/Dot | Index 1~4 | |
| Pagination/Item/Number | Active · Disabled | Num |
| Badge | Size: small/large · Style: solid · Color: blue/purple/orange/yellow/red | Text, Prefix/Suffix-Icon |
| Badge/AiSummary · Badge_AI · Badge/Small | | |
| Tag | Color (25종) · Style: solid/outline | Text, Prefix/Suffix-icon |
| Tag/Status | Type: success/error/info/data/ai | Text |
| State | Type: green/yellow/red/gray | Text, icon, Close-Btn |
| Notification | Status: error/info/warning | Text |
| Notification/Ai | Type: ai/pm · Color: primary/purple/orange | Text |
| Toast | Status: error/success · Mode: light/dark | Text, Suffix |
| Chip/Email | Type: manage/member | Name, Email |
| DataLoader | State: pending/success/error/loading | |
| Skeleton | Type: text/rectangle/circle | |
| Tooltip | Color: white/black/blue · Direction: top/bottom/left/right | Text |
| Divider | Color: gray/light-gray · Direction: vertical/horizontal | Text |
| Bullet · Text/Date · Text/Tit · Treemenu | | |

### Views — Table
| 컴포넌트 | Variants | 주요 Property |
|---|---|---|
| Table/Cell | Type: single-line/multi-line/text-dropdown/dropdown/button/text-link/icon/input/check/radio/bullet/data/textfield/multi-input | Header, Selected, Divider(Left/Right), Bottom divider, Icon |
| .Base/Table/Item/Status | Status: normal/danger/disabled · Header | Tag, Tag Set, Description, Divider |
| .Base/Table/Item/text | Type: regular/medium/semibold · Focus · Header | Prefix/Suffix-icon, Text Divider |
| CellFloating | Active | Show divider, Selected |
| DragDrop/Table | Active | |

### Navigation
| 컴포넌트 | Variants |
|---|---|
| Lnb | Expand · Breakpoint: 1920/1536/1300 |
| Lnb/Menu/Project · Management · Button/Icon | Selected / Active |
| Lnb/SelectBox/Item | Active · Selected |
| LNB/Todo/Card · Todo/List/Item · Todo/List/Item/Text | Hover/Active · Type: body/subtit/tit |

### ChatContainer
| 컴포넌트 | Variants |
|---|---|
| ChatContainer(new) | Sticky |
| Chat/Answer | Type: card/table/file |
| Chat/Inputfield | Expand · Hedging |
| Chat/Inputfield/Item | Hedging · Filled · Active (Placeholder, TextValue, Show Scroll) |
| Chat/Hedging/Button · Chat/Hedging/List | Color: fuchsia/assistive · Selected |
| Chat/GlassBox · Chat/GlassBox/Item | Expand · Active/Error |
| Chat/File | Type: loading/success |
| Chat/ActionBtn · Chat/Message | Active · Answers |

### Template
| 컴포넌트 | Variants |
|---|---|
| Floating/Bar | Type: Btn/CheckBox |
| FloatingGuide/Popup · ActionBtn · Floating/Reference | Expand/Status · Active/Focused · normal/nodata |
| Card · Card/Container · Card/Report · Card/AI/Text · Card/Main/Btn | Selected · Color: blue/purple · Hover |
| Card/Accordion · CostInfo(new) · Accordian/Faq · Accordian/CheckBox | State · Expand · Active |
| FileUpload · FileUpload/Item/List | Active · Direction: normal/vertical/horizontal · Status |
| Banner | Type: experience/notice |

### Icons
| 그룹 | 수 | 비고 |
|---|---|---|
| Icon/Mono/Line | 147 | Alert/(Check·Faq·Info·Note·Warning), Special/(Add·Check·Chevron·Close·Download·Minus·Reset·Upload) 포함 |
| Icon/Mono/Filled | 30 | BG/(Add·Drop·Profile) 포함 |
| Icon/Color/Filled | 11 | Ai, Alert, Common, Complete, Design, Dev, Logo, NotFound, ServerError, Test, Upload |
| Icon/Color/Filled/EmptyState | 세트 | Type: empty/common/success |
| Icon/Color/Filled/Todo | 세트 | Type: pending/complete/loading/incomplete/error/spinner |
| Icon/Color/Tint/CardPoint | 세트 | Type: normal/purple/blue/primary |
| Icon/Color/Tint/Data | 세트 | Color: purple/blue/orange/green/primary |
| Icon/Mono/Line/Chevron | 세트 | Type: line/filled · Reverse: up/down/left/right |
| Badge/Status · Icon/Badge | 세트 | |

### Logo
| 컴포넌트 | Variants |
|---|---|
| Logo/AXgentixWire/PMO | Expand · Type: default/white/black |

---

## 부록 A. 정합성 체크 (파일 분석 중 발견)

가이드 문서 값과 Figma 스타일·변수 값이 다르거나 정리가 필요한 항목입니다. 수정 여부는 검토 후 결정하세요.

**Breakpoint 변수 vs 가이드 표기**
- `Scale/chat/large`: 가이드 800 / 640 / 540 ↔ 변수 **718** / 640 / 540
- `Scale/chat/medium`: 가이드 616 / 492 / 420 ↔ 변수에 값 4개(616 / 512 / 492 / 420) 존재

**Shadow — 가이드 vs Effect 스타일**
- `sha01` 스타일: Drop 0/10/20 4% + Inner 0/4/8 2% ↔ 가이드 0/6/16/0 4%
- `sha02` 스타일: sha01과 동일 구성 ↔ 가이드 0/8/30 6% + 0/2/10 10%
- sha03~06은 가이드와 일치

**Text 스타일 중복·불일치**
- 대소문자만 다른 중복 스타일 다수 (`Body/B1-Medium` / `Body/B1-medium`, `Title/T1-Bold` / `Title/T1-bold` 등)
- 이름과 값이 다른 스타일: `Title/T1-bold`(18px), `Title/T1-semiBold`(18px), `Title/T3-semiBold`(14px), `Title/T4-semiBold`(13px), `Display/D2-semiBold`(42px), `Caption/C1-medium`·`Caption/C3-medium`(실제 SemiBold), `Body/B2-bold`(실제 SemiBold)
- `Display/D3-Bold`만 letter spacing -1% 미적용

**Semantic 토큰**
- 오타: `Fg/Label/Alternaive`, `Stroke/Neutral/Netural`
- Atomic 미매칭 색상: `Fg/Label/Assistive02 #808FAD`, `Fg/Label/Assistive04 #7B89A6`
- 레거시 스타일 잔존: `Semantic/*`, `Text/*`, `Grayscale/*`, `Gradation/*`, `POC/*`, `Stroke/Button/ff` 등

**가이드 원문**
- CheckBox State 설명이 "Normal, Hover, Disabled, Danger 4가지"로 되어 있으나 실제 상태는 Normal / Selected / Disabled / Indeterminate
- Radio State 설명도 동일 문구 (실제: Unselected / Selected / Disabled / Disabled Selected)
- DataTable State 설명 "Normal, Selected, Disabled, Danger 4가지" ↔ 실제 8종 (Normal/Add/Edit/Danger/Total/Selected/Disabled/Focused)
- Tab, Tag&Badge의 Variant 설명이 Logo 문구("LNB의 Fold,Expand 상태에 따라 로고를…")로 남아 있음
- Chip의 Variant 설명이 Label 문구로 남아 있음, Popup Usage 설명이 "아이콘의 올바른 사용 기준…"으로 남아 있음
- DatePicker Single 설명이 DataTable 문구("데이터 탐색과 행 단위 선택이 주목적인 테이블…")로 남아 있음
- Skeleton Animation End 표기 "2ms" → 2s로 보임
- Toast Exit 커브가 Decelerate와 동일 값으로 표기 (Accelerate라면 보통 `cubic-bezier(0.4, 0, 1, 1)`)
- AI 테이블 표준: 바디 Min Height 값 누락
- 오탈자: "Selecbox", "Scoll Bar", "Expnad", "Sucess", "Esset"
