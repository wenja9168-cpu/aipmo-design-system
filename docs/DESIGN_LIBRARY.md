# AiPMO Design Library v2.0

> Figma `Design Library (v2.0)` 파일 기준 문서입니다. 컬러·타이포·간격 토큰과 컴포넌트 목록, 업데이트가 필요한 항목을 정리했습니다.

| 항목 | 내용 |
|---|---|
| 파일 | `Design_Library_v2.0_1116.fig` |
| 버전 | v2.0 (작업중) |
| 기준일 | 2026-11-16 |
| 최종 수정 | 2026-12-04 **(최신)** |
| 적용 범위 | AiPMO 1.5 구축, AiPMO 2.0 리뉴얼 (SCM 프로젝트 공통) |
| 폰트 | Pretendard Variable |
| 디자인 문의 | 디자인 PL 원정아 |

## 목차

1. [파일 구조](#1-파일-구조)
2. [Foundation](#2-foundation)
3. [Component](#3-component)
4. [Design System Guide](#4-design-system-guide)
5. [업데이트 필요 항목](#5-업데이트-필요-항목)
6. [변경 이력](#6-변경-이력)

---

## 1. 파일 구조

| 페이지 | 용도 |
|---|---|
| 📌 cover | 표지 |
| 🎨 Foundation | Color(Atomic/Semantic/Progress), Typography, Shape & Shadow, Spacing, Icon, Logo |
| 🛠️ Component | 퍼블리시 컴포넌트 원본 + 케이스 정의(Label/Spacing/Nodata/Skeleton 등) |
| 🎨 Design System Guide | 컴포넌트별 사용 가이드 (01 Layout ~ 06 Feedback) |
| Internal Only Canvas | 스타일·변수 원본 (편집 금지) |
| ❎ old(사용안함) | 미사용 아카이브 |

---

## 2. Foundation

### 2.1 Color Atomic

아토믹 컬러는 맥락과 관계없이 고유 Hex 값을 갖는 기초 토큰입니다. 모든 Semantic 컬러는 Atomic을 참조합니다.

- 네이밍: `Family/Step` (예: `Primary/500`)
- 컬렉션: `Atomic` (모드: Light 단일)
- 기준색: `Primary/500` `#3D63FF`

#### Common

| Step | Hex |
|---|---|
| 100 | `#FFFFFF` |
| 0 | `#000000` |

#### Primary

| Step | Hex |
|---|---|
| 900 | `#0B135E` |
| 800 | `#16258F` |
| 700 | `#2136BF` |
| 600 | `#2E4BE6` |
| 500 (Primary) | `#3D63FF` |
| 400 | `#6684FF` |
| 300 | `#94ADFF` |
| 200 | `#C2D1FF` |
| 100 | `#E0E7FF` |
| 50 | `#F0F3FF` |
| 20 | `#F7F9FF` |
| 5 | `#FBFCFF` |

#### Neutral

| Step | Hex |
|---|---|
| 900 | `#101828` |
| 850 | `#1D2432` |
| 800 | `#2B313D` |
| 750 | `#373E4B` |
| 700 | `#444B59` |
| 650 | `#515867` |
| 600 | `#5F6675` |
| 550 | `#6D7482` |
| 500 | `#7C8390` |
| 450 | `#8B929E` |
| 400 | `#9AA1AD` |
| 350 | `#ABB1BB` |
| 300 | `#BCC1CA` |
| 250 | `#CCD1D7` |
| 200 | `#DCE0E5` |
| 150 | `#E4E7EB` |
| 100 | `#EDF0F3` |
| 80 | `#F1F3F5` |
| 60 | `#F3F5F7` |
| 40 | `#F5F7F9` |
| 20 | `#F7F8FA` |
| 10 | `#F9FAFC` |
| 5 | `#FCFDFF` |

#### Blue

| Step | Hex |
|---|---|
| 900 | `#001842` |
| 800 | `#002B75` |
| 700 | `#003EAB` |
| 600 | `#004ED6` |
| 500 | `#005CFF` |
| 400 | `#3385FF` |
| 300 | `#66A3FF` |
| 200 | `#99C1FF` |
| 100 | `#C2DAFF` |
| 50 | `#E6F1FF` |
| 40 | `#F0F6FF` |
| 20 | `#FAFCFF` |

#### Cyan

| Step | Hex |
|---|---|
| 900 | `#00303D` |
| 800 | `#014B5E` |
| 700 | `#01677F` |
| 600 | `#0285A3` |
| 500 | `#00A9D1` |
| 400 | `#2EC0E3` |
| 300 | `#66D3EC` |
| 200 | `#99E2F3` |
| 100 | `#C7F0FA` |
| 50 | `#E3F8FD` |
| 40 | `#F0FBFE` |
| 20 | `#F8FDFF` |

> 흰 배경 위 텍스트는 700 이상(6.5:1)을 사용합니다. 600은 4.3:1로 본문 텍스트 기준(4.5:1)에 미달합니다.

#### Purple

| Step | Hex |
|---|---|
| 900 | `#260A4C` |
| 800 | `#3F117F` |
| 700 | `#5917B2` |
| 600 | `#6C1DDA` |
| 500 | `#7F22FE` |
| 400 | `#994EFE` |
| 300 | `#B27AFF` |
| 200 | `#CCA5FF` |
| 100 | `#E5D1FF` |
| 50 | `#F2E9FF` |
| 40 | `#F9F5FF` |
| 20 | `#FCFAFF` |

#### Fuchsia

| Step | Hex |
|---|---|
| 900 | `#41214C` |
| 800 | `#6C367F` |
| 700 | `#974CB2` |
| 600 | `#B95DDA` |
| 500 | `#D86DFE` |
| 400 | `#E08AFE` |
| 300 | `#E8A7FE` |
| 200 | `#EFC4FF` |
| 100 | `#F7E1FF` |
| 50 | `#FBF0FF` |
| 40 | `#FDF8FF` |
| 20 | `#FEFCFF` |

#### Green

| Step | Hex |
|---|---|
| 900 | `#013D2F` |
| 800 | `#025E49` |
| 700 | `#028164` |
| 600 | `#03A27D` |
| 500 | `#05B088` |
| 400 | `#08BC92` |
| 300 | `#49D1B2` |
| 200 | `#8BE6D2` |
| 100 | `#C9F5EB` |
| 50 | `#E6FAF5` |
| 40 | `#F2FCFA` |
| 20 | `#F7FDFC` |

#### Yellow

| Step | Hex |
|---|---|
| 900 | `#4C3814` |
| 800 | `#8E6822` |
| 700 | `#B58222` |
| 600 | `#DD9F28` |
| 500 | `#FFB72D` |
| 400 | `#FFC557` |
| 300 | `#FFD481` |
| 200 | `#FFE2AB` |
| 100 | `#FFF1D5` |
| 50 | `#FFF8E9` |
| 40 | `#FFFCF4` |

#### Orange

| Step | Hex |
|---|---|
| 900 | `#6A3F1C` |
| 800 | `#975C47` |
| 700 | `#B58270` |
| 600 | `#D36114` |
| 500 | `#FF7300` |
| 400 | `#FF8F33` |
| 300 | `#FFAB66` |
| 200 | `#FFC799` |
| 100 | `#FFE3CC` |
| 50 | `#FFF1E5` |
| 40 | `#FFF8F2` |
| 20 | `#FFFBF8` |

#### Red

| Step | Hex |
|---|---|
| 900 | `#6B0D0D` |
| 800 | `#921515` |
| 700 | `#B81C1C` |
| 600 | `#D52525` |
| 500 | `#F22F2F` |
| 400 | `#F55959` |
| 300 | `#F88383` |
| 200 | `#FBAEAE` |
| 100 | `#FDD8D8` |
| 50 | `#FEEDED` |
| 40 | `#FFF7F7` |
| 20 | `#FFFBFB` |

#### Transparent

| Token | 값 |
|---|---|
| `Transparent/White/80` | `#FFFFFF / 80%` |
| `Transparent/White/60` | `#FFFFFF / 60%` |
| `Transparent/White/40` | `#FFFFFF / 40%` |
| `Transparent/Black/80` | `#000000 / 80%` |
| `Transparent/Black/60` | `#000000 / 60%` |
| `Transparent/Black/40` | `#000000 / 40%` |
| `Transparent/Primary/400/2` | `#6684FF / 2%` |
| `Transparent/Purple/300/2` | `#B27AFF / 2%` |
| `Transparent/Black/4` | `#000000 / 4%` |
| `Transparent/Primary/400/8` | `#6684FF / 8%` |
| `Transparent/Gray/4` | `#9AA1AD / 4%` |
| `Transparent/Purple/300/4` | `#B27AFF / 4%` |
| `Transparent/Primary/700/6` | `#2136BF / 6%` |
| `Transparent/Primary/400/6` | `#6684FF / 6%` |

#### Opacity

`Opacity/{값}` 토큰: 0, 4, 8, 10, 12, 14, 16, 20, 40, 50, 60, 70, 80, 90, 100 (%)

### 2.2 Color Semantic

시멘틱 컬러는 UI 역할을 이름으로 가지는 컬러 스타일입니다. 화면에는 Atomic이 아닌 Semantic을 적용합니다.

- 네이밍: `Property/Group/Variant` (예: `Fg/Primary/Normal`)
- Property: `Fg`(텍스트·아이콘) / `Bg`(배경) / `Stroke`(외곽선·구분선)

#### Foreground

| Style | 값 | 비고 |
|---|---|---|
| `Fg/Chart/Blue` | `#99C1FF` |  |
| `Fg/Chart/Gray` | `#BCC1CA` |  |
| `Fg/Chart/Green` | `#49D1B2` |  |
| `Fg/Chart/LightBlue` | `#E0E7FF` |  |
| `Fg/Chart/LightGray` | `#DCE0E5` |  |
| `Fg/Chart/Orange` | `#FFAB66` |  |
| `Fg/Chart/Primary` | `#3D63FF` |  |
| `Fg/Chart/Purple` | `#E5D1FF` |  |
| `Fg/Chart/Red` | `#F55959` |  |
| `Fg/Chart/Yellow` | `#FFD481` |  |
| `Fg/Label/Alternative` | `#5F6675` |  |
| `Fg/Label/Assistive01` | `#7C8390` |  |
| `Fg/Label/Assistive02` | `#808FAD` |  |
| `Fg/Label/Assistive03` | `#9AA1AD` | disabled |
| `Fg/Label/Inverse` | `#FFFFFF` |  |
| `Fg/Label/Neutral` | `#444B59` |  |
| `Fg/Label/Normal` | `#2B313D` |  |
| `Fg/Label/Strong` | `#101828` |  |
| `Fg/Primary/Heavy` | `#16258F` |  |
| `Fg/Primary/Neutral` | `#94ADFF` |  |
| `Fg/Primary/Normal` | `#3D63FF` |  |
| `Fg/Primary/Strong` | `#2136BF` |  |
| `Fg/Status/Error` | `#F22F2F` |  |
| `Fg/Status/Success` | `#05B088` |  |
| `Fg/Status/Warning` | `#FFB72D` |  |

#### Background

| Style | 값 | 비고 |
|---|---|---|
| `Bg/Button/Alternative` | `#FFFFFF` |  |
| `Bg/Button/AlternativeHover` | `#F7F9FF` |  |
| `Bg/Button/Assistive` | `#FFFFFF` |  |
| `Bg/Button/AssistiveHover` | `#F9FAFC` |  |
| `Bg/Button/Danger` | `#F22F2F` |  |
| `Bg/Button/DangerHover` | `#B81C1C` |  |
| `Bg/Button/DangerOut` | `#FFFFFF` |  |
| `Bg/Button/DangerOutHover` | `#F9FAFC` |  |
| `Bg/Button/Disabled` | `#EDF0F3` |  |
| `Bg/Button/Primary` | `#3D63FF` |  |
| `Bg/Button/PrimaryHover` | `#2E4BE6` |  |
| `Bg/Button/PrimaryOut` | `#FFFFFF` |  |
| `Bg/Button/PrimaryOutHover` | `#F7F9FF` |  |
| `Bg/Button/Submit` | `#0B135E` |  |
| `Bg/Button/SubmitHover` | `#101828` |  |
| `Bg/Common/Blue/20` | `#FAFCFF` |  |
| `Bg/Common/Blue/40` | `#F0F6FF` |  |
| `Bg/Common/Dimmed` | `#000000 / 40%` | popup |
| `Bg/Common/Neutral` | `#F7F8FA` |  |
| `Bg/Common/Normal` | `#F9FAFC` |  |
| `Bg/Common/Primary/20` | `#F7F9FF` |  |
| `Bg/Control/Disabled` | `#F5F7F9` | Input, Textfield, Selectbox, Checkbox |
| `Bg/Control/Normal` | `#FFFFFF` | Input, Textfield, Selectbox, Checkbox |
| `Bg/Gradient/Ai` | Gradient |  |
| `Bg/Gradient/Brand` | Gradient |  |
| `Bg/Gradient/Chat` | `#FFFFFF` |  |
| `Bg/Gradient/Green` | `#F2FCFA` |  |
| `Bg/Gradient/Neutral` | `#E9ECF2 / 40%` |  |
| `Bg/Gradient/Orange` | `#FFF8F2` |  |
| `Bg/Gradient/Primary` | `#F7F9FF` |  |
| `Bg/Gradient/Purple` | `#F9F5FF` |  |
| `Bg/Gradient/Red` | `#FFF7F7` |  |
| `Bg/Gradient/Skeleton` | Gradient |  |
| `Bg/Gradient/Yellow` | `#FFF8E9` |  |
| `Bg/Popup/Header` | `#F0F3FF` |  |
| `Bg/Table/Add` | `#FFFCF4` |  |
| `Bg/Table/Danger` | `#FEEDED` |  |
| `Bg/Table/Disabled` | `#000000 / 4%` |  |
| `Bg/Table/Detected` | `#FFF1E5` | 변경감지 (`Orange/50`) |
| `Bg/Table/Edit` | `#E6FAF5` |  |
| `Bg/Table/Focused` | `#6684FF / 6%` | Fixed, Expand Case |
| `Bg/Table/Selected` | `#6684FF / 8%` |  |
| `Bg/Table/Total` | `#E6F1FF` |  |

#### Stroke

| Style | 값 | 비고 |
|---|---|---|
| `Stroke/Brand/AI` | Gradient | Ai |
| `Stroke/Brand/Primary` | `#E0E7FF` | container |
| `Stroke/Button/Alternative` | `#DCE0E5` | normal,hover |
| `Stroke/Button/Assistive` | `#DCE0E5` | normal,hover |
| `Stroke/Button/DangerOut` | `#DCE0E5` |  |
| `Stroke/Button/Disabled` | `#EDF0F3` |  |
| `Stroke/Button/Outline` | `#DCE0E5` | normal,hover |
| `Stroke/Button/Primary` | Gradient |  |
| `Stroke/Button/PrimaryOut` | `#6684FF` |  |
| `Stroke/Control/Active` | `#6684FF` | Input, Textfield, Selectbox, Checkbox |
| `Stroke/Control/Disabled` | `#E4E7EB` | Input, Textfield, Selectbox, Checkbox |
| `Stroke/Control/Danger` | `#F55959` | Input, Textfield, Selectbox, Checkbox |
| `Stroke/Control/Normal` | `#E4E7EB` | Input, Textfield, Selectbox, Checkbox |
| `Stroke/Neutral/Assistive` | `#EDF0F3` | divider, container |
| `Stroke/Neutral/Neutral` | `#E4E7EB` | neutral |
| `Stroke/Neutral/Normal` | `#DCE0E5` | divider |
| `Stroke/Table/Normal` | `#EDF0F3` |  |
| `Stroke/Table/Total` | `#E4E7EB` |  |

#### Gradient

| 이름 | 구성 |
|---|---|
| brand | 133°, `#7BCDFC` 15.81% → `#676CFA` 63.11% → `#8BA2FD` 93.66% |
| chat | L1 128° `#FFFFFF` 100%→0% / L2 157° `#23ACFA`·`#0006F7` 3~6% / Fill `#FFFFFF` |
| neutral | L1 158° `#FFFFFF` 90%→0% / L2 157° `#23ACFA`·`#0006F7` 3~6% / Fill `#E9ECF2` 40% |
| red | 281° `#F559B1` 6%→0% / Fill `Red/40` |
| orange | 279° `#FF7300` 6%→0% / Fill `Orange/40` |
| green | 281° `#05B088` 6%→0% / Fill `Green/40` |
| primary | 281° `#94ADFF` 4%→0% / Fill `Primary/20` |
| purple | 281° `#B27AFF` 4%→0% / Fill `Purple/40` |
| skeleton | 90°, `#DFEFFF` → `#E4EAFF` → `#F1FAFF` |

### 2.3 Typography

- 폰트: **Pretendard Variable**
- 위계: Display / Heading / Title / Body / Caption
- 스타일명: `Group/Level-Weight` (예: `Body/B3-Medium`)
- 행간: Display 120% · Heading·Title 130% · Body·Caption 150%

| 그룹 | 레벨 | 크기 | 행간 | Weight |
|---|---|---|---|---|
| Display | D1 | 56px | 120% | extrabold, semibold, regular |
| Display | D2 | 48px | 120% | extrabold, semibold, regular |
| Display | D3 | 36px | 120% | extrabold, bold, semibold, regular |
| Display | D4 | 32px | 120% | bold, medium, regular |
| Heading | H1 | 28px | 130% | bold, medium, regular |
| Heading | H2 | 24px | 130% | bold, semibold, medium, regular |
| Title | T1 | 20px | 130% | bold, semibold |
| Title | T2 | 18px | 130% | bold, semibold |
| Title | T3 | 16px | 130% | bold, semibold |
| Title | T4 | 14px | 130% | bold, semibold |
| Title | T5 | 13px | 130% | bold, semibold |
| Body | B1 | 18px | 150% | semibold, medium, regular |
| Body | B2 | 16px | 150% | semibold, medium, regular |
| Body | B3 | 14px | 150% | semibold, medium, regular |
| Body | B4 | 13px | 150% | semibold, medium, regular |
| Caption | C1 | 12px | 150% | extrabold, bold, semibold, medium, regular |
| Caption | C2 | 11px | 150% | extrabold, bold, semibold, medium, regular |
| Caption | C3 | 10px | 150% | extrabold, bold, semibold, medium, regular |

### 2.4 Shape (Radius)

| Token | 값 | 용도 |
|---|---|---|
| `Radius/4R` | 4 | 태그, 체크박스, 인풋 등 (XSmall) |
| `Radius/6R` | 6 | 버튼, 툴팁 (Small) |
| `Radius/8R` | 8 | 컨테이너, 인풋 Large (Medium) |
| `Radius/12R` | 12 | 컨테이너 (Large) |
| `Radius/16R` | 16 | |
| `Radius/20R` | 20 | Modal 팝업 |
| `Radius/24R` | 24 | Result Container (XLarge) |
| `Radius/full` | 9999 | 챗 버튼, 탭 등 (Full) |

> 용도는 Foundation 문서 기준이며, 크기 단계와 Radius 값의 1:1 매핑은 문서 확인이 필요합니다.

### 2.5 Shadow

| Style | 구성 | 용도 |
|---|---|---|
| `sha01` | `0 10 40 0 #0F172A 4%` | Card, SelectBox, DatePicker 등 콘텐츠를 구성하는 UI |
| `sha02` | `0 8 30 0 #0F172A 6%` + `0 2 10 0 #0F172A 10%` | Tooltip |
| `sha03` | `0 10 80 0 #0F172A 12%` + `inset 0 4 10 0 #0F172A 4%` | SCM Result Container |
| `sha04` | `0 6 30 0 #23ACFA 18%` + `0 4 12 0 #0006F7 6%` | Chat Inputfield 활성화 |
| `sha05` | `0 0 100 0 #3385FF 4%` + `0 20 80 0 #373E4B 6%` + `0 4 20 0 #6684FF 16%` | PMO Result Container |
| `sha06` | `0 2 10 0 #0F172A 10%` + `0 4 20 0 #6684FF 20%` | Drag Container |

> Modal(Popup)에는 Shadow를 적용하지 않습니다. 배경과의 구분은 `Bg/Common/Dimmed` 딤으로 합니다.

### 2.6 Spacing

컬렉션 `Library` (모드: 1920 / 1536 / 1300)

- `Spacing/{값}`: 2, 4, 6, 8, 10, 12, 14, 16, 20, 24, 32, 40, 48, 56, 64, 72, 80
- `Size/{값}px`: 2, 4, 6, 8, 9, 10, 11, 12, 13, 14, 16, 18, 20, 24, 28, 32, 36, 40, 48, 56, 64, 72, 80

| 규칙 | 값 |
|---|---|
| 헤더 상·하 Padding | 8px |
| Out Container (컨테이너 간) | 16px |
| In Container (밀접한 콘텐츠) | 12px |
| In Container (구분 필요한 콘텐츠) | 16px |
| In Container Divider 상·하 | 14px |
| Result Container 내부 | 16px |

### 2.7 Layout Scale (Breakpoint)

| Token | 1920 | 1536 | 1300 |
|---|---|---|---|
| `Scale/result/margin` | → `Spacing/24` | → `Spacing/16` | → `Spacing/16` |
| `Scale/chat/small` | 512 | 410 | 346 |
| `Scale/lnb/expand` | 256 | 204 | 176 |
| `Scale/chat/medium` | 616 | 492 | 420 |
| `Scale/chat/padding/answer` | → `Spacing/56` | → `Spacing/24` | → `Spacing/24` |
| `Scale/chat/large` | 718 | 640 | 540 |
| `Scale/lnb/fold` | 60 | 48 | 48 |
| `Scale/gutter/gutter-large` | → `Spacing/16` | → `Spacing/12` | → `Spacing/12` |
| `Scale/gutter/gutter-medium` | → `Spacing/12` | → `Spacing/8` | → `Spacing/8` |
| `Scale/gutter/gutter-small` | → `Spacing/8` | → `Spacing/6` | → `Spacing/6` |
| `Scale/breakpoint` | 1920 | 1536 | 1300 |

Grid 스타일: `IconArea/line-20`, `ResultArea/1300/container`, `ResultArea/1536/container`, `ResultArea/1920/container`, `chatArea/1300/container`, `chatArea/1536/container`, `chatArea/1920/container`, `lnbArea/1300/expand`, `lnbArea/1300/fold`, `lnbArea/1536/expand`, `lnbArea/1536/fold`, `lnbArea/1920/expand`, `lnbArea/1920/fold`

---

## 3. Component

- 퍼블리시 컴포넌트 세트 기준이며, `.Base/*`와 `🔒Item` 하위 요소는 내부 조립용입니다.
- 속성 표기: `Property=값1|값2`

### Button

| 컴포넌트 | Variant 속성 | 변형 수 | 기타 속성 |
|---|---|---|---|
| `Button` | `Variant=solid|outline|icon|text-link|text`<br>`Size=small|xsmall|medium|large`<br>`Color=primary|submit|danger|alternative|assistive`<br>`Disabled=false|true`<br>`Hover=false|true` | 104 | Prefix, Prefix-Icon, Prefix-icon, Suffix, Suffix-Icon, Suffix-icon, Text |
| `Button/Actions` | `Type=normal|alternative|compact`<br>`Split=true|false` | 4 | ㄴSub button |
| `Button/ArrowCircle` | `State=normal|hover`<br>`Arrow=right|left` | 4 |  |
| `Button/Header` | `Variation=outline|solid`<br>`Size=small|xsmall`<br>`Color=owner|admin`<br>`Disabled=false|true`<br>`Hover=false|true` | 24 |  |
| `Button/Outlink` | `Hover=false|true`<br>`Active=false|true` | 3 |  |
| `Button/Rounded` | `Size=medium|large|small|xsmall` | 4 | Prefix-icon, Text |
| `Header/buttonArea` | `Property 1=Default|dropdown` | 2 | Show Icon-info, label, 버전 |

### ChatContainer

| 컴포넌트 | Variant 속성 | 변형 수 | 기타 속성 |
|---|---|---|---|
| `ChatContainer(new)` | `Sticky=false|true` | 2 |  |
| `Chat/Answer` | `Type=card|table|file` | 3 |  |
| `Chat/ActionBtn` | `Active=false|true` | 2 |  |
| `Chat/Answer/File` | `Type=loading|success` | 2 |  |
| `Chat/GlassBox` | `Expand=false|true` | 2 |  |
| `Chat/GlassBox/Item` | `Active=true|false`<br>`Error=false|true` | 3 |  |
| `Chat/Hedging/Button` | `Size=xsmall`<br>`Color=fuchsia|assistive`<br>`Disabled=false|true`<br>`Hover=false|true` | 6 | Prefix, Prefix-Icon, Suffix, Suffix-Icon, Text |
| `Chat/Hedging/History` | `Answers=false|true` | 2 |  |
| `Chat/Hedging/Icon/Chevron` | `active=up|down` | 2 |  |
| `Chat/Hedging/List` | `Selected=false|true` | 2 | Text |
| `Chat/Inputfield` | `Expand=true|false`<br>`Hedging=true|false` | 3 |  |
| `Chat/Icon/Color/Filled/Chat` | `Status=normal|active|filled`<br>`Type=send|pause` | 3 |  |
| `Chat/Inputfield/Item` | `Hedging=false|true`<br>`Filled=false|true`<br>`Active=false|true` | 6 | Placeholder, Show Scroll, TextValue, TextValue2 |

### Controls

| 컴포넌트 | Variant 속성 | 변형 수 | 기타 속성 |
|---|---|---|---|
| `CheckBox` | `Type=normal|alternative|primary`<br>`Size=large|medium|small`<br>`Disabled=false|true`<br>`Indeterminate=false|true` | 21 | Selected |
| `DatePicker` | `Type=single|multi`<br>`View=calendar|grid` | 3 |  |
| `DragDrop/Table` | `Active=true|false` | 2 | Show Selected |
| `Radio` | `Size=large|medium|small`<br>`Status=selected|disabled-selected|unselected|disabled` | 12 |  |
| `SegmentSwitch` | `Status=true|false` | 2 | Label 1, Label 2 |
| `Tab` | `Type=round|square|underline-M|divider|underline-S` | 5 |  |
| `ToggleSwitch` | `Size=medium|large`<br>`Status=true|false`<br>`Disabled=false|true` | 8 |  |
| `Header/Item/Tab` | `Status=true|false` | 2 | Bottom Divider, Right Divider |
| `Header/Item/Tab/Text` | `Status=true|false` | 2 | Show Icon, text-off, text-on, ㄴIcon |
| `Header/Tab` | `Count=1|2|3|4` | 4 | SummaryBtn |
| `.Base/Stepper/Item/NumCircle (내부)` | `Disabled=false|true` | 2 | Num-text |
| `Stepper(large)` | `Type=영업|입찰|계약|수행`<br>`Step=4|3|1`<br>`Active=true|false` | 9 |  |
| `Stepper(small)` | `Type=영업|입찰|계약|수행` | 4 |  |
| `Stepper/Item/Large` | `Position=middle|first|end`<br>`Step=2|1|3|4`<br>`Expand=false|true`<br>`Pending=true|false`<br>`Disabled=false|true` | 13 |  |
| `Stepper/Item/Small` | `Position=first|middle|end`<br>`Step=1|2|3|4`<br>`Expand=true|false`<br>`Pending=true|false` | 10 |  |
| `DatePicker/Item/Day` | `Disabled=false|true`<br>`Selected=false|true`<br>`Active=false|true` | 4 | Dotpoint, Num |
| `Tab/Item/Divider` | `Status=true|false` | 2 | Divider, Num, Show number, Text |
| `Tab/Item/Round` | `Status=true|false` | 2 | Num, Number, Prefix-icon, Show prefix, Show suffix, Suffix-icon, Text |
| `Tab/Item/Square` | `Selected=true|false`<br>`Disabled=false|true` | 4 | Icon-check, Prefix-Icon, Suffix-Icon, Text, ㄴPrefix-icon, ㄴSuffix-Icon |
| `Tab/Item/Underline` | `Status=true|false`<br>`Size=medium|small` | 4 | Tag, Text |

### Icons

| 컴포넌트 | Variant 속성 | 변형 수 | 기타 속성 |
|---|---|---|---|
| `Badge/Status` | `Color=blue|green|red|normal|purple` | 5 | Icon |
| `Icon/Badge` | `Selected=false|true`<br>`Number-icon=false|true`<br>`Faq-icon=true|false`<br>`Success=false|true` | 5 |  |
| `Icon/Color/Filled/EmptyState` | `Type=paper|common|success` | 3 |  |
| `Icon/Color/Filled/Todo` | `Type=pending|complete|loading|incomplete|error|spinner` | 6 | Show count |
| `Icon/Color/Tint/CardPoint` | `Type=normal|purple|blue|primary` | 4 | Icon |
| `Icon/Color/Tint/Data` | `Color=purple|blue|orange|green|primary` | 5 | Icon |
| `Icon/Mono/Line/Chevron` | `Type=line|filled`<br>`Reverse=down|up|left|right` | 8 |  |

### Inputfield

| 컴포넌트 | Variant 속성 | 변형 수 | 기타 속성 |
|---|---|---|---|
| `Input` | `Status=normal|filled|error|read-only|disabled|active`<br>`Size=large|medium|small|xsmall` | 24 | Placeholder, Prefix, Prefix-icon, SelectBox, Suffix, Suffix-icon, TextValue |
| `Input/Multi` | `Status=normal|filled|active|read-only|disabled`<br>`Size=large|small` | 10 |  |
| `Input/Multi/Item` | `Status=true|false`<br>`Size=large|small` | 4 | Instance, Placeholder, Value |
| `Input/Search` | `Status=normal|active|filled`<br>`Filtering=false|true`<br>`FilterExpand=false|true` | 12 | FilterText, FilterValue, Placeholder, Show Filter, TextValue, Value |
| `Input/ValidationMessage` | `Size=medium|small` | 2 | CompleteText, ErrorText, HelpText, ↪️ completetext, ↪️ error text, ↪️ helptext, ↪️ prefixIcon |
| `LoginContainer` | `Check=false|true` | 2 | Show ValidationMessage |
| `SelectBox` | `Size=small|medium|xsmall`<br>`Filled=false|true`<br>`Expand=false|true` | 12 | Show Scroll |
| `SelectBox/Item/MenuMedium` | `Active=false|true` | 2 | Value |
| `SelectBox/Item/MenuSmall` | `Active=true|false` | 2 | Value |
| `SelectBox/Item/MenuXSmall` | `Active=true|false` | 2 | Value |
| `SelectBox/Item/TriggerMedium` | `Filled=false|true` | 2 | Placeholder, Value |
| `SelectBox/Item/TriggerSmall` | `Filled=false|true` | 2 | Placeholder, Prefix, Prefix-icon, Value |
| `SelectBox/Item/TriggerXSmall` | `Filled=false|true` | 2 | Placeholder, Value |
| `TextField` | `Status=normal|active|filled|read-only|error|disabled`<br>`Size=medium|small` | 12 | Number, Placeholder, Resize, Scroll, TextValue |
| `TextField/Item/Num` | `Status=normal|active|error` | 3 |  |

### Logo

| 컴포넌트 | Variant 속성 | 변형 수 | 기타 속성 |
|---|---|---|---|
| `Logo/AXgentixWire/PMO` | `Expand=true|false`<br>`Type=default|white|black` | 4 |  |

### Navigation

| 컴포넌트 | Variant 속성 | 변형 수 | 기타 속성 |
|---|---|---|---|
| `LNB/Dashboard` | `Expand=true|false` | 2 |  |
| `Lnb/Menu/List` | `Active=true|false` | 2 | Title, Value |
| `Lnb/Menu/Monthly` | `Active=false|true` | 2 | Show Bullet, Title, Value |
| `Lnb/Menu/Service` | `Status=true|false` | 2 | Prefix-icon, Title, Value |
| `Lnb` | `Expand=false|true`<br>`Breakpoint=1920|1536|1300` | 6 |  |
| `Lnb/Menu/Button/Icon` | `Active=normal|active|hover` | 3 | Icon |
| `Lnb/Menu/Management` | `Active=false|true` | 2 | Prefix-Icon, Text |
| `Lnb/Menu/Project` | `Selected=true|false` | 2 | Text |
| `Lnb/SelectBox/Item` | `Active=true|false`<br>`Selected=true|false` | 3 | Prefix-10, Prefix-8, Prefix-Icon-10, Prefix-Icon-8, Show Value, Text, Trigger, Value |
| `LNB/Todo/Card` | `Hover=false|true`<br>`Active=false|true` | 3 |  |
| `Todo/List/Item` | `Active=true|false` | 2 | Badge, Prefix-icon |
| `Todo/List/Item/Text` | `Type=body|subtit|tit` | 3 | Bullet, Text |

### Template

| 컴포넌트 | Variant 속성 | 변형 수 | 기타 속성 |
|---|---|---|---|
| `Banner` | `Type=experience|notice` | 2 |  |
| `Accordion/CheckBox` | `Active=true|false` | 2 |  |
| `Accordion/CostInfo` | `Expand=false|true` | 2 | Close icon, Expand icon, Show tag-set, Title, Title icon |
| `Accordion/Faq` | `Active=true|false` | 2 |  |
| `Card/Accordion` | `State=normal|hover|active` | 3 | Tit |
| `Card` | `Selected=false|true` | 2 |  |
| `Card/AI/Text` | `Color=blue|purple` | 2 |  |
| `Card/Container` | `Selected=false|true` | 2 | Sub-title 1, Sub-title 2, Title, value, ㄴ Sub-value 1, ㄴ Sub-value 2, ㄴ Sub-value 3, ㄴ Sub-value 4, ㄴ Subtitle 1, ㄴ Subtitle 2, ㄴ Subtitle 3, ㄴ Subtitle 4 |
| `Card/Main/Btn` | `Hover=false|true` | 2 |  |
| `Card/Report` | `Selected=false|true` | 2 | Text |
| `Container/List` | `Selected=false|true` | 2 | Text |
| `Container/Skill` | `Status=normal|active|error` | 3 |  |
| `FileUpload` | `Active=false|true`<br>`Direction=normal|vertical|horizontal` | 3 |  |
| `FileUpload/Item/List` | `Status=normal|disabled` | 2 |  |
| `Input/Item/Info` | `Status=normal|disabled|filled|read-only` | 4 | Button, Placeholder, Suffix, Suffix-icon, Text |
| `.Base/FloatingGuide/Item/List (내부)` | `Active=true|false` | 2 | Text |
| `Floating/Bar` | `Type=Btn|CheckBox` | 2 | Prefix icon, Prefix-Icon, Show Title, Title, Validation, Value |
| `Floating/Reference` | `Type=data|empty-fit` | 2 |  |
| `FloatingGuide/ActionBtn` | `Active=true|false`<br>`Focused=true|false` | 3 |  |
| `FloatingGuide/Popup` | `Expand=true|false`<br>`Status=detail|full` | 3 |  |

### Views

| 컴포넌트 | Variant 속성 | 변형 수 | 기타 속성 |
|---|---|---|---|
| `EmptyState` | `Type=full|fit` | 2 | Description, Show Button, Show Description, Show Main Button, Show Sub Button, Show Title, Title |
| `Card/Item/NumberValue` | `Num=true|false` | 2 | Num-text, Text1, Text2, Value |
| `Card/Item/Number` | `Status=black|red`<br>`Size=small|medium|xsmall` | 6 | Number |
| `Card/Item/Text` | `Align=horizontal|vertical` | 2 | Value 1, Value 2 |
| `Pagination/Dot` | `Index=1|2|3|4` | 4 |  |
| `Pagination/Item/Dot` | `Active=true|false` | 2 |  |
| `Pagination/Item/Number` | `Active=true|false`<br>`Disabled=false|true` | 3 | Num |
| `Badge` | `Size=small|large`<br>`Style=solid`<br>`Color=blue|purple|orange|yellow|red` | 10 | Prefix, Prefix-Icon, Suffix, Suffix-Icon, Text |
| `Badge/AiSummary` | `Color=purple|orange` | 2 | Prefix-Icon, Text |
| `Badge/Small` | `Status=active|disabled` | 2 | Number, Text |
| `Badge_AI` | `Size=large|small` | 2 |  |
| `Chip/Email` | `Type=manage|member` | 2 | Email, Name |
| `Icon/Item` | `Variation=outline|solid` | 2 |  |
| `Icon/Marker` | `Type=required|optional` | 2 |  |
| `Notification` | `Status=danger|info|warning` | 3 | Text |
| `Notification/Ai` | `Type=ai|pm`<br>`Color=primary|purple|orange` | 3 | Text |
| `State` | `Type=green|yellow|red|orange|indigo|gray` | 6 |  |
| `State/Navi` | `Status=incomplete|complete` | 2 | Text |
| `Tag` | `Color=green-50|green-400|red-50|orange-50|orange-400|yellow-100|yellow-300|red-400|neutral-100|blue-200|red-200|purple-50|purple-400|neutral-80|neutral-150|neutral-350|neutral-600|primary-500|primary-50|primary-100|primary-400|green-200|neutral-250|blue-400|blue-50|primary-800|cyan-50`<br>`Style=solid|outline` | 27 | Prefix, Prefix-icon, Suffix, Suffix-icon, Text |
| `Tag/Status` | `Type=success|error|info|data|ai` | 5 | Text |
| `Toast` | `Status=error|success`<br>`Mode=light|dark` | 4 | Suffix, Text |
| `DataLoader` | `State=pending|success|error|loading` | 4 |  |
| `DataLoader/Icon/Filled/Status` | `Status=pending|error|complete|loading` | 4 |  |
| `DataLoader/Item/ProgressCard` | `Type=inline|card` | 2 |  |
| `Skeleton` | `Type=text|rectangle|circle` | 3 |  |
| `Item/Depthbar/Text` | `Status=normal|selected` | 2 | Text |
| `TopNavigation/Item/Graphcolor` | `Color=primary|light blue|purple|yellow|orange|BR|blue` | 7 |  |
| `.Base/Table/Item/Status (내부)` | `Status=normal|danger|disabled`<br>`Header=false|true` | 4 | Bottom divider, Description, Divider, Selected, Tag, Tag Set, Text, ㄴ Left, ㄴ Right, ㄴ Top |
| `.Base/Table/Item/text (내부)` | `Type=regular|medium|semibold`<br>`Focus=false|true`<br>`Header=false|true` | 10 | Prefix-icon, Suffix-icon, Text, Text Divider, prefix-icon, suffix-icon |
| `CellFloating` | `Active=false|true` | 2 | Selected, Show divider, ㄴleft, ㄴright |
| `Table/Cell` | `Type=single-line|text-dropdown|dropdown|button|text-link|icon|input|check|radio|bullet|data|multi-line|textfield|multi-input` | 14 | Bottom divider, Divider, Header, Icon, Selected, Text, ㄴ Left, ㄴ Right |
| `Bullet` | `Size=small|medium`<br>`type=dot|asterisk` | 4 |  |
| `Text/Date` | `Size=small|medium` | 2 | Date 2, Day 1, Day 2, Month 1, Month 2, Year 1, Year 2 |
| `Text/Profile` | `Type=regular|medium` | 2 | Divider, Sub-text 01, Sub-text 02, ㄴ Sub-text 01, ㄴ Sub-text 02 |
| `Text/Tit` | `Size=large|medium` | 2 |  |
| `Treemenu` | `Level=1|2|3|4` | 4 | ArrowBtn, Title |
| `Tooltip` | `Color=white|black|blue`<br>`Direction=bottom|top|left|right` | 12 | Text |
| `Tooltip/Item/Polygon/Bottom` | `ㄴalign=left|center|right` | 3 |  |
| `Tooltip/Item/Polygon/Left` | `ㄴalign=middle|top|bottom` | 3 |  |
| `Tooltip/Item/Polygon/Right` | `ㄴalign=middle|top|bottom` | 3 |  |
| `Tooltip/Item/Polygon/Top` | `ㄴalign=left|center|right` | 3 |  |
| `Divider` | `Type=linear|dash`<br>`Direction=vertical|horizontal`<br>`Color=gray|dark-gray|light-gray` | 7 |  |
| `Scroll/Btn/Arrow` | `Reverse=false|true` | 2 |  |

> Tag `Color` 값은 `패밀리-단계`로 표기합니다. Solid는 배경 토큰, Outline은 테두리 토큰 기준입니다. (예: `green-50` = 배경 `Green/50`, `neutral-250` + `Style=outline` = 테두리 `Neutral/250`)

### Icon

네이밍: `Icon/{Mono|Color}/{Line|Filled|Tint}/{Name}` · 단독 아이콘 193종

<details><summary>아이콘 전체 목록</summary>

- **Icon/Color/Filled** (11): `Ai`, `Alert`, `Common`, `Complete`, `Design`, `Dev`, `Logo`, `NotFound`, `ServerError`, `Test`, `Upload`
- **Icon/Mono/Filled** (31): `Ai`, `Ai-sparkle`, `Alert`, `BG/Add`, `BG/Drop`, `BG/Profile`, `Badge`, `Board`, `Briefcase`, `Calendar`, `Checkbox`, `Chevron/Up`, `Chevron/Updown`, `Clear`, `Complete`, `Home`, `Home2`, `Info`, `List`, `Merge`, `Mic`, `Notice`, `Pin`, `Play`, `Price`, `Profile`, `Risk`, `Search`, `Shield`, `Target`, `Up`
- **Icon/Mono/Line** (151): `Adddate`, `Addfile`, `Addfolder`, `Alarm`, `Alert/Check`, `Alert/Faq`, `Alert/Info`, `Alert/Note`, `Alert/Warning`, `Announcement`, `Archive`, `As`, `Bag1`, `Bag2`, `Bag3`, `Bag4`, `Bag5`, `Bank`, `Bills`, `Book`, `Bookmark`, `Building`, `Business`, `Calculator`, `Calendar`, `Charging`, `Chat`, `CheckPage`, `Checkfolder`, `Checking`, `Chevron-down`, `Chip`, `Clip`, `Clock`, `Cloud`, `Coin`, `Company`, `Compare`, `Compare2`, `Compare3`, `Contract`, `Copyfile`, `Cube`, `Data`, `Delete`, `Deletefolder`, `Dot`, `Dot2`, `Drag`, `Edit`, `Email`, `Enter`, `Expand`, `Expenses`, `ExpensesCheck`, `ExpensesCopy`, `ExpensesDownload`, `ExpensesHold`, `Eye`, `FileNew`, `Filter`, `Findfile`, `Fold`, `Functions`, `Global`, `Graph`, `Graph2`, `GraphResult`, `Grid`, `Guide`, `Home`, `Hourglass`, `Increase`, `Increase2`, `Indentation`, `Info`, `Interface1`, `Interface2`, `Justice`, `Label`, `Layers`, `Layout`, `LayoutBox`, `Lightbulb`, `Link`, `Link 2`, `List`, `List2`, `Loading`, `Loading 2`, `Lock`, `Management`, `Manual`, `Manufacturing`, `Matter`, `Menu`, `Menu2`, `Money`, `Money2`, `Money3`, `Moneypocket`, `Newchat`, `Next`, `None`, `Nuclear`, `Openfile`, `Outlink`, `Partner`, `Pencil`, `Percent`, `Person`, `Photo`, `Pie`, `Pie2`, `Pin`, `Price`, `Print`, `Profile`, `ProfileCard`, `Promis`, `Qna`, `Receipt`, `Recentview`, `Record`, `Result`, `Rfp`, `Rm`, `Search`, `Search-Database`, `Security`, `SecurityChange`, `SecurityUser`, `Sort`, `Sound`, `Special/Add`, `Special/Check`, `Special/Chevron`, `Special/Close`, `Special/Download`, `Special/Minus`, `Special/Reset`, `Special/Upload`, `Storage`, `Target`, `Todolist`, `Total-FP`, `UserCheck`, `UserOctagon`, `Wallet`, `Wallet2`, `list`

</details>

#### 아이콘 구현 규칙 (AI·개발 공통)

> 바이브 코딩 등 AI로 화면을 구현할 때 아이콘을 임의로 바꾸거나 새로 그리지 않습니다. 디자인에서 전달한 SVG 원본만 사용합니다.

**임의 변경 금지**
- 아이콘은 디자인에서 전달한 SVG 파일(예: `/src/assets/icons`)만 사용합니다.
- 아이콘 라이브러리(lucide, heroicons, material, font-awesome 등)의 비슷한 아이콘으로 대체하지 않습니다.
- SVG path를 직접 그리거나 수정하지 않습니다.
- 필요한 아이콘이 없으면 임의로 만들지 않고, 작업을 멈춘 뒤 아이콘명과 사용 위치를 디자인에 요청합니다.

**스펙**

| 항목 | 기준 |
|---|---|
| 사이즈 | 8 / 10 / 12 / 16 / 24px만 사용 |
| 선 두께 | 0.76px (stroke-width 임의 변경 금지) |
| 선 끝 | Round (`stroke-linecap="round"`, `stroke-linejoin="round"`) |
| 색상 | Mono는 `currentColor`로 부모 텍스트 색을 따름 · Color는 SVG 원본 색상 유지 |
| viewBox·여백 | 원본 그대로 유지. 크기는 width/height로만 조정 |

**네이밍·구현**
- 시안의 아이콘 레이어명(`Icon/Type/Style/(Case)/Name`)과 파일명을 1:1로 맞춥니다. 예: `mono-line-chevron.svg`, `color-filled-send.svg`
- 공통 `<Icon name="" size={16} />` 컴포넌트로만 렌더링하고, size는 8 | 10 | 12 | 16 | 24로 제한합니다.
- `<img>`로 직접 넣거나 인라인 SVG를 복사해 넣지 않습니다.
- 구현 후 사용한 아이콘 목록(파일명, 사이즈)을 정리해 공유합니다.

---

## 4. Design System Guide

`🎨 Design System Guide` 페이지에서 컴포넌트 사용 규칙을 확인할 수 있습니다.

| 섹션 | 포함 항목 |
|---|---|
| 01. Layout | 레이아웃 기준 |
| 02. ChatContainer | Chat Container |
| 03. Controls | CheckBox, Radio, Button, Input, SelectBox, DatePicker, Switch, Tab |
| 04. Navigation | Stepper, Pagination |
| 05. DataDisplay | DataTable, Card, Label, Chip, Tag & Badge, Skeleton, FloatingBar |
| 06. Feedback | Popup, Tooltip, Toast, Notification |
| 별도 | AI 비정형 데이터 대응 테이블 레이아웃 설계 표준 |

### Button 사용 기준

| Color | 용도 |
|---|---|
| Primary | 페이지 내 가장 중요한 주요 액션 |
| Alternative | 주요 액션과 대비되는 동등한 선택지 |
| Submit | 저장·제출 등 긍정적 확정 액션 |
| Danger | 삭제·초기화 등 되돌릴 수 없는 위험 액션 |
| Assistive / Text | 주요 액션을 보완하는 보조 액션 |

### Popup (Modal / Alert) 사용 기준

| 항목 | 기준 |
|---|---|
| Width | XSmall 378 · Small 480 · Medium 640 · Large 800 · XLarge 1200 · Full 1600 중 선택 |
| Radius | `Radius/20R` |
| Shadow | 적용하지 않음. 배경과의 구분은 `Bg/Common/Dimmed` 딤으로 처리 |
| 하단 Action 버튼 | **2버튼만 사용** (취소 + 확정 등). 1버튼은 사용하지 않음 |
| 닫기 | 우측 상단 X(닫기) 버튼으로 처리. 조회 전용 팝업처럼 확정 액션이 없으면 하단 버튼 영역 없이 X로만 닫음 |

---

## 5. 업데이트 필요 항목

v2.0 파일을 점검하면서 확인된 항목입니다. 반영되면 체크해 주세요. (최종 점검: 2026-12-04, Figma 파일 기준)

### 5.1 컬러

- [x] **Cyan 패밀리 추가**: `Atomic` 컬렉션에 아래 12단계를 추가합니다 (Blue와 Green 사이 색상, 기존 스케일과 단계별 명도 정렬). → Figma `Atomic` 컬렉션 반영 완료, §2.1 Cyan에 추가

  | Step | Hex | Step | Hex |
  |---|---|---|---|
  | 900 | `#00303D` | 300 | `#66D3EC` |
  | 800 | `#014B5E` | 200 | `#99E2F3` |
  | 700 | `#01677F` | 100 | `#C7F0FA` |
  | 600 | `#0285A3` | 50 | `#E3F8FD` |
  | 500 | `#00A9D1` | 40 | `#F0FBFE` |
  | 400 | `#2EC0E3` | 20 | `#F8FDFF` |

  > 흰 배경 위 텍스트는 700 이상(6.5:1)을 사용합니다. 600은 4.3:1로 본문 텍스트 기준(4.5:1)에 미달합니다.
- [ ] **Yellow/20 누락**: 다른 패밀리는 20 단계가 있으나 Yellow만 40에서 끝납니다.
- [ ] **Common/0 값 불일치**: 변수는 `#000000`, Foundation 문서의 black은 `#101828`(Neutral/900)로 표기되어 있습니다. 둘 중 하나로 통일합니다.
- [ ] **Blue/50 값 불일치**: 변수는 `#E6F1FF`, Foundation 문서는 `#E0EDFF`입니다.
- [x] **Dark 모드 미정의**: `Atomic` 컬렉션의 Dark 모드 값이 Light와 모두 동일합니다. 다크 모드 계획이 없다면 모드를 정리합니다. → Dark 모드 삭제, Light 단일 모드로 정리
- [ ] **Gradient 스타일 값 확인**: `Bg/Gradient/Brand`, `Bg/Gradient/Ai`, `Bg/Gradient/Skeleton`, `Stroke/Brand/AI`, `Stroke/Button/Primary`는 단색 값이 없어 코드 토큰 매핑 기준이 필요합니다.

### 5.2 네이밍 오타·불일치

| 현재 | 수정안 | 위치 | 상태 |
|---|---|---|---|
| `Fg/Label/Alternaive` | `Fg/Label/Alternative` | Color Style | ✅ 반영 |
| `Stroke/Neutral/Netural` | `Stroke/Neutral/Neutral` | Color Style | ✅ 반영 |
| `Bg/Gradient/yellow` | `Bg/Gradient/Yellow` | Color Style | ✅ 반영 |
| `Title/T2-bold`, `Title/T2-semiBold` | `Title/T2-Bold`, `Title/T2-Semibold` | Text Style | ✅ 반영 |
| `Accordian/*` | `Accordion/*` | Component | ✅ 반영 |
| `sucess` (Toast, Tag/Status, DataLoader, Chat/Answer/File) | `success` | Variant 값 | ✅ 반영 |
| `Nevigation` 섹션 | `Navigation` | Component 페이지 | ✅ 반영 |
| `TextVlaue`, `Vlaue` | `TextValue`, `Value` | Input, Input/Search 속성 | ✅ 반영 |
| `Prifix-Icon` | `Prefix-Icon` | Lnb/Menu/Management 속성 | ✅ 반영 |
| `MenuMedi`, `TriggerMedi` | `MenuMedium`, `TriggerMedium` | SelectBox/Item | ✅ 반영 |
| `Size=Xsmall` / `XSmall` / `Large` / `large` 혼용 | 소문자 통일 (`xsmall`, `small`, `medium`, `large`) | Button, Input, SelectBox 등 | ✅ 반영 |
| `Card/Item/Number` 세트 2개 | `Num=true|false` 세트를 `Card/Item/NumberValue`로 분리 | Views > Data Display | ✅ 반영 |
| Tag `Color` 값 (`green01`, `green`, `primary01` 혼용) | 패밀리+단계 규칙으로 통일 (예: `green-50`, `neutral-250`) | Tag | ✅ 반영 |

### 5.3 파일 정리

- [x] 외부 라이브러리에서 들어온 변수 컬렉션(SDS, kt cloud 등)과 미사용 변수 약 750개 정리 → 현재 `Library`(59), `Atomic`(161) 2개 컬렉션만 남음
- [x] 외부에서 복사된 Text Style(약 160개, 소문자 `semiBold` 계열 포함) 정리. 로컬 퍼블리시 스타일 57개만 유지 → 현재 57개
- [ ] `🛠️ Component` 페이지 안의 케이스 정의 섹션(Label Case, Spacing Case, Nodata Case, Skeleton Case 등)을 `🎨 Design System Guide`로 이동
- [ ] `(old)DatePicker/multi/date` 등 old 컴포넌트를 `❎ old` 페이지로 이동 → DatePicker는 이동 완료, `Input/Info(old)`·`Table_old` 프레임 남음
- [ ] Component 페이지에 남아 있는 화면 캡처 프레임(`[SB-RM-*]` 등) 제거 → `SB-RM` 4개, `수행RM 메인 홈 Test (Dark)`, `image 2732` 남음

---

## 6. 변경 이력

| 버전 | 날짜 | 내용 | 작성 |
|---|---|---|---|
| v2.0 | 2026-11-16 | Figma 파일 기준 문서 최초 작성, 업데이트 필요 항목 정리 | 원정아 |
| v2.0 **(최신)** | 2026-12-04 | 아이콘 구현 규칙 추가 (AI 임의 변경 금지, 구현 스펙) · Color Atomic에 Cyan 패밀리 추가 · sha01 값 변경(`0 10 40 0 4%`) · Popup 사용 기준 추가(Radius 20R, Shadow 미적용, 하단 2버튼만 사용·1버튼 대신 X 닫기) · 네이밍 오타 수정(`Fg/Label/Alternative`, `Stroke/Neutral/Neutral`, `Bg/Gradient/Yellow`) · 업데이트 필요 항목 Figma 점검 결과 반영 · Atomic Dark 모드 삭제 · 컴포넌트 네이밍 규칙 정리(success, Size 소문자, Tag 패밀리-단계, MenuMedium/TriggerMedium, Card/Item/NumberValue, Prefix-Icon, Value, Title/T2-Bold) · `Stroke/Control/Danger`, `Bg/Table/Detected`, Tag `cyan` 현행화 | 원정아 |
