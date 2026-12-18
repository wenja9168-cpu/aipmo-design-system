# AiPMO Design Library v2.0

> Figma `Design Library(v2.0)` 파일 기준 문서입니다. 컬러·타이포·간격 토큰과 컴포넌트 목록, 업데이트가 필요한 항목을 정리했습니다.

| 항목 | 내용 |
|---|---|
| 파일 | Design Library(v2.0) |
| 버전 | v2.0 (작업중) |
| 기준일 | 2026-11-16 |
| 최종 수정 | 2026-12-18 **(최신)** |
| 적용 범위 | AiPMO 2.0 리뉴얼 |
| 폰트 | Pretendard Variable |
| 디자인 문의 | 원정아 |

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

> **Yellow는 40 단계까지만 운영합니다 (20 단계 미운영)**
> Yellow는 색 자체의 명도가 높아서, 40(`#FFFCF4`)만 돼도 흰 배경과 거의 구분되지 않습니다. 20 단계를 추가해도 화면에서는 흰색과 차이가 보이지 않아 토큰만 늘고 오용될 여지가 생깁니다. 그래서 다른 패밀리와 단계 수를 맞추지 않고 40을 가장 밝은 단계로 정했습니다.
> - 가장 밝은 Yellow 배경이 필요하면 `Yellow/40`을 사용합니다 (`Bg/Table/Add`와 같은 값).
> - 다른 패밀리의 20 단계를 기준으로 Yellow를 맞춰야 할 때도 `Yellow/40`으로 대체합니다.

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
| `Bg/Button/Primary` | `#3D63FF` + Gradient 20% | §2.2 Gradient |
| `Bg/Button/PrimaryHover` | `#2E4BE6` + Gradient 20% | §2.2 Gradient |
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

값은 Figma Paint Style 기준입니다 (2026-12-04 확인). 코드에서도 아래 각도·정지점을 그대로 씁니다.

| Style | 구성 (Figma 레이어 아래 → 위) |
|---|---|
| `Bg/Gradient/Brand` | 124° `#7BCDFC` 0% → `#676CFA` 61% → `#8BA2FD` 100% |
| `Bg/Gradient/Chat` | Fill `#FFFFFF` / 136° `#23ACFA` 0% → `#0006F7 / 80%` 20% → `#23ACFA` 40% → `#0006F7 / 50%` 70% (레이어 6%) / 115° `#FFFFFF` 0% → `#FFFFFF / 0%` 100% |
| `Bg/Gradient/Neutral` | Fill `#E9ECF2 / 40%` / 143° `#FFFFFF` 0% → `#FFFFFF / 0%` 100% (레이어 90%) |
| `Bg/Gradient/Red` | Fill `#FFF7F7` / 313° `#F559B1` 0% → `#F559B1 / 0%` 100% (레이어 6%) |
| `Bg/Gradient/Orange` | Fill `#FFF8F2` / 305° `#FF7300` 0% → `#FF7300 / 0%` 100% (레이어 6%) |
| `Bg/Gradient/Yellow` | Fill `#FFF8E9` / 305° `#FFB72D` 0% → `#FFB72D / 0%` 100% (레이어 6%) |
| `Bg/Gradient/Green` | Fill `#F2FCFA` / 313° `#05B088` 0% → `#05B088 / 0%` 100% (레이어 6%) |
| `Bg/Gradient/Primary` | Fill `#F7F9FF` / 313° `#94ADFF` 0% → `#94ADFF / 0%` 100% (레이어 4%) |
| `Bg/Gradient/Purple` | Fill `#F9F5FF` / 313° `#B27AFF` 0% → `#B27AFF / 0%` 100% (레이어 4%) |
| `Bg/Gradient/Skeleton` | 90° `#DFEFFF` 0% → `#E4EAFF` 50% → `#F1FAFF` 100% |
| `Bg/Gradient/Ai` | 300° `#F55959` 0% → `#FF8F33` 100% (레이어 20%) |
| `Bg/Button/Primary` | Fill `#3D63FF` / 171° `#FFFFFF` 0% → `#3385FF` 54% → `#005CFF` 100% (레이어 20%) |
| `Bg/Button/PrimaryHover` | Fill `#2E4BE6` / 171° `#FFFFFF` 0% → `#3385FF` 54% → `#005CFF` 100% (레이어 20%) |
| `Stroke/Brand/AI` | 90° `#0006F7` 0% → `#23ACFA` 30% → `#23ACFA` 70% → `#0006F7` 100% (레이어 30%) |
| `Stroke/Button/Primary` | 90° `#6684FF / 20%` 0% → `#6684FF / 60%` 100% |

**표기 기준**
- **각도**: CSS `linear-gradient` 각도입니다 (0° = 위쪽, 시계 방향). Figma 그라데이션 핸들 방향을 1:1(정사각형) 박스 기준으로 환산하고 정수로 반올림했습니다.
- **정지점**: Figma 스타일 패널에 보이는 값(정수 %)을 그대로 적습니다.
- **레이어 순서**: Figma는 아래 레이어부터 쌓고, CSS `background`는 위 레이어를 먼저 적습니다. 아래 코드는 CSS 순서입니다.
- **레이어 불투명도**: CSS에는 레이어 불투명도가 없으므로 각 정지점 색의 알파에 곱해서 적습니다. 예: Chat의 `#0006F7 / 80%` 정지점은 레이어 6%를 곱해 `rgba(0,6,247,0.048)`.
- **단색 Fill 레이어**: 가장 아래 레이어는 마지막 값으로 적습니다(단색 그대로).
- **참고**: Figma 핸들은 박스 안의 특정 구간에만 걸쳐 있을 수 있어서(예: Red·Primary는 박스 중간에서 시작), 같은 각도·정지점이라도 CSS와 아주 약간 다르게 보일 수 있습니다. 차이가 눈에 띄면 Figma Dev Mode에서 해당 요소의 CSS를 확인합니다.

```css
:root {
  --gradient-brand: linear-gradient(124deg, #7BCDFC 0%, #676CFA 61%, #8BA2FD 100%);
  --gradient-chat: linear-gradient(115deg, #FFFFFF 0%, rgba(255,255,255,0) 100%), linear-gradient(136deg, rgba(35,172,250,0.06) 0%, rgba(0,6,247,0.048) 20%, rgba(35,172,250,0.06) 40%, rgba(0,6,247,0.03) 70%), #FFFFFF;
  --gradient-neutral: linear-gradient(143deg, rgba(255,255,255,0.9) 0%, rgba(255,255,255,0) 100%), rgba(233,236,242,0.4);
  --gradient-red: linear-gradient(313deg, rgba(245,89,177,0.06) 0%, rgba(245,89,177,0) 100%), #FFF7F7;
  --gradient-orange: linear-gradient(305deg, rgba(255,115,0,0.06) 0%, rgba(255,115,0,0) 100%), #FFF8F2;
  --gradient-yellow: linear-gradient(305deg, rgba(255,183,45,0.06) 0%, rgba(255,183,45,0) 100%), #FFF8E9;
  --gradient-green: linear-gradient(313deg, rgba(5,176,136,0.06) 0%, rgba(5,176,136,0) 100%), #F2FCFA;
  --gradient-primary: linear-gradient(313deg, rgba(148,173,255,0.04) 0%, rgba(148,173,255,0) 100%), #F7F9FF;
  --gradient-purple: linear-gradient(313deg, rgba(178,122,255,0.04) 0%, rgba(178,122,255,0) 100%), #F9F5FF;
  --gradient-skeleton: linear-gradient(90deg, #DFEFFF 0%, #E4EAFF 50%, #F1FAFF 100%);
  --gradient-ai: linear-gradient(300deg, rgba(245,89,89,0.2) 0%, rgba(255,143,51,0.2) 100%);
  --gradient-btn-primary: linear-gradient(171deg, rgba(255,255,255,0.2) 0%, rgba(51,133,255,0.2) 54%, rgba(0,92,255,0.2) 100%), #3D63FF;
  --gradient-btn-primary-hover: linear-gradient(171deg, rgba(255,255,255,0.2) 0%, rgba(51,133,255,0.2) 54%, rgba(0,92,255,0.2) 100%), #2E4BE6;
  --gradient-stroke-ai: linear-gradient(90deg, rgba(0,6,247,0.3) 0%, rgba(35,172,250,0.3) 30%, rgba(35,172,250,0.3) 70%, rgba(0,6,247,0.3) 100%);
  --gradient-stroke-btn-primary: linear-gradient(90deg, rgba(102,132,255,0.2) 0%, rgba(102,132,255,0.6) 100%);
}
```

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
| `Radius/4R` | 4 | 태그, 체크박스, 인풋, 버튼 xsmall 등 (XSmall) |
| `Radius/6R` | 6 | 버튼 small, 툴팁 (Small) |
| `Radius/8R` | 8 | 컨테이너, 인풋 Large, 버튼 large · medium (Medium) |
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

기타 Effect 스타일: `shadow-focus` (`0 0 0 4 #6DAAFB` + `0 0 0 2 #FFFFFF`, 포커스 링) · `gl` (Glass: Inner shadow 조합 + Background blur 30)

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
| Out Container Divider 상·하 | 24px (SCM에서만 사용) |
| Modal 콘텐츠 (밀접 / 독립·강조) | 8px / 16px |
| Modal Divider 상·하 | 12px |

### 2.7 Layout Scale (Breakpoint)

| Token | 1920 | 1536 | 1300 |
|---|---|---|---|
| `Scale/result/margin` | → `Spacing/24` | → `Spacing/16` | → `Spacing/16` |
| `Scale/chat/small` | 512 | 410 | 346 |
| `Scale/lnb/expand` | 256 | 204 | 176 |
| `Scale/chat/medium` | 616 | 492 | 420 |
| `Scale/chat/padding/answer` | → `Spacing/56` | → `Spacing/16` | → `Spacing/16` |
| `Scale/chat/padding/question` | → `Spacing/80` | → `Spacing/32` | → `Spacing/32` |
| `Scale/chat/large` | 718 | 640 | 540 |
| `Scale/radius/container` | → `Radius/24R` | → `Radius/16R` | → `Radius/16R` |
| `Scale/lnb/fold` | 60 | 48 | 48 |
| `Scale/gutter/gutter-large` | → `Spacing/16` | → `Spacing/12` | → `Spacing/12` |
| `Scale/gutter/gutter-medium` | → `Spacing/12` | → `Spacing/8` | → `Spacing/8` |
| `Scale/gutter/gutter-small` | → `Spacing/8` | → `Spacing/6` | → `Spacing/6` |
| `Scale/breakpoint` | 1920 | 1536 | 1300 |

**`Scale/radius/container` (2026-12-12)** — Result Container · Chat Container 바깥 반경. 1920 `24R` · 1536 `16R` · 1300 `16R`. 컨테이너 모서리에 붙는 내부 요소(Header/Tab 왼쪽 버튼 영역 등)도 같은 토큰을 씁니다 — 고정 `24R`이면 1536 · 1300에서 곡선이 겹칩니다 (2026-12-18).
- 이유: 해상도가 줄면 컨테이너가 작아져 같은 24R이 상대적으로 더 둥글게 보입니다. 1920과 같은 모양으로 보이도록 1536 · 1300은 16R로 줄입니다.
- Header/Tab 상단 · Result Container 하단 모서리도 같은 값을 씁니다. 컨테이너 안의 요소(Card 12R · Inputfield 등)는 바꾸지 않습니다.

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

네이밍: `Icon/{Mono|Color}/{Line|Filled|Tint}/{Name}` · 단독 아이콘 194종

<details><summary>아이콘 전체 목록</summary>

- **Icon/Color/Filled** (11): `Ai`, `Alert`, `Common`, `Complete`, `Design`, `Dev`, `Logo`, `NotFound`, `ServerError`, `Test`, `Upload`
- **Icon/Mono/Filled** (31): `Ai`, `Ai-sparkle`, `Alert`, `BG/Add`, `BG/Drop`, `BG/Profile`, `Badge`, `Board`, `Briefcase`, `Calendar`, `Checkbox`, `Chevron/Up`, `Chevron/Updown`, `Clear`, `Complete`, `Home`, `Home2`, `Info`, `List`, `Merge`, `Mic`, `Notice`, `Pin`, `Play`, `Price`, `Profile`, `Risk`, `Search`, `Shield`, `Target`, `Up`
- **Icon/Mono/Line** (152): `Adddate`, `Addfile`, `Addfolder`, `Alarm`, `Alert/Check`, `Alert/Faq`, `Alert/Info`, `Alert/Note`, `Alert/Warning`, `Announcement`, `Archive`, `As`, `Bag1`, `Bag2`, `Bag3`, `Bag4`, `Bag5`, `Bank`, `Bills`, `Book`, `Bookmark`, `Building`, `Business`, `Calculator`, `Calendar`, `Charging`, `Chat`, `CheckPage`, `Checkfolder`, `Checking`, `Chevron-down`, `Chip`, `Clip`, `Clock`, `Cloud`, `Coin`, `Company`, `Compare`, `Compare2`, `Compare3`, `Contract`, `Copyfile`, `Cube`, `Data`, `Delete`, `Deletefolder`, `Dot`, `Dot2`, `Drag`, `Edit`, `Email`, `Enter`, `Expand`, `Expenses`, `ExpensesCheck`, `ExpensesCopy`, `ExpensesDownload`, `ExpensesHold`, `Eye`, `FileNew`, `Filter`, `Findfile`, `Fold`, `Folder`, `Functions`, `Global`, `Graph`, `Graph2`, `GraphResult`, `Grid`, `Guide`, `Home`, `Hourglass`, `Increase`, `Increase2`, `Indentation`, `Info`, `Interface1`, `Interface2`, `Justice`, `Label`, `Layers`, `Layout`, `LayoutBox`, `Lightbulb`, `Link`, `Link 2`, `List`, `List2`, `Loading`, `Loading 2`, `Lock`, `Management`, `Manual`, `Manufacturing`, `Matter`, `Menu`, `Menu2`, `Money`, `Money2`, `Money3`, `Moneypocket`, `Newchat`, `Next`, `None`, `Nuclear`, `Openfile`, `Outlink`, `Partner`, `Pencil`, `Percent`, `Person`, `Photo`, `Pie`, `Pie2`, `Pin`, `Price`, `Print`, `Profile`, `ProfileCard`, `Promis`, `Qna`, `Receipt`, `Recentview`, `Record`, `Result`, `Rfp`, `Rm`, `Search`, `Search-Database`, `Security`, `SecurityChange`, `SecurityUser`, `Sort`, `Sound`, `Special/Add`, `Special/Check`, `Special/Chevron`, `Special/Close`, `Special/Download`, `Special/Minus`, `Special/Reset`, `Special/Upload`, `Storage`, `Target`, `Todolist`, `Total-FP`, `UserCheck`, `UserOctagon`, `Wallet`, `Wallet2`, `list`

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
| 01. Layout | Resolution & Breakpoint, Grid, ScrollBar, Container, EmptyState, Header & Tab |
| 02. ChatContainer | Chat Container |
| 03. Controls | CheckBox, Radio, Button, Input, TextField, SelectBox, DatePicker, Switch, Tab |
| 04. Navigation | Stepper, Pagination |
| 05. DataDisplay | DataTable, Card, Label, Chip, Tag & Badge, Skeleton, FloatingBar |
| 06. Feedback | Popup, Tooltip, Toast, Notification, DataLoader |
| 별도 | AI 비정형 데이터 대응 테이블 레이아웃 설계 표준 |

> 표기: `[생략가능]` 없으면 빼도 되는 요소, `[변경가능]` 내용을 바꿔 쓰는 요소. 컴포넌트 Variant·속성 값은 §3 Component 표를 기준으로 합니다.

### 4.1 Layout

#### Resolution & Breakpoint

해상도 대응은 크기를 줄이는 방식이 아니라 **배치를 바꾸는 방식**입니다. 버튼·입력필드·카드는 모든 폭에서 같은 크기이고, 여백만 단계적으로 줄어듭니다. 토큰 값은 §2.7을 따릅니다.

| 구간 | 기준 환경 | 컬럼 | Gutter (L / M / S) |
|---|---|---|---|
| Large (1920) | 고해상도 모니터, 대화면 데스크톱 | 12 | 16 / 12 / 8 |
| Medium (1920~1536) | 15~16인치 노트북, 보급형 QHD | 12 | 12 / 8 / 6 |
| Small (1536~1300) | 13~14인치 노트북 (최소 지원 기준) | 12 | 12 / 8 / 6 |

- **1300 미만**은 더 압축하지 않습니다. 콘텐츠 영역에 최소 너비를 고정하고 가로 스크롤을 허용합니다.

**축소 순서 (Reflow Order)** — 앞 단계에서 해결되면 다음 단계는 적용하지 않습니다.
1. 컨테이너 좌우 여백 축소 (Result Container 패딩을 가장 먼저 줄임)
2. LNB 축소 또는 아이콘 모드 전환
3. 그리드 재배치 (가로 배치 → 세로, 예: 6열 → 4열 → 2열)
4. 테이블 컬럼 정리 (우선순위 낮은 컬럼부터 말줄임, 필요 시 컬럼 영역 가로 스크롤)
5. 최소 너비 고정 + 가로 스크롤

#### Grid

화면 전체를 하나의 그리드로 묶지 않고 **패널마다 개별 그리드**를 적용합니다. 그리드가 달라도 거터와 폰트 규격은 통일합니다.

| 상태 | 규칙 |
|---|---|
| Full Screen | LNB 닫힘. 12 Column, 좌우 Margin 24px, Gutter 16px |
| Chat Open | LNB · Result Container · Drag Container · Chat Container 사이 **8px**. Drag Container로 두 영역 너비 조절 |
| Chat area | 12 Column / 6 Column |

- LNB 폭 (Fold / Expand): 1920 60 / 256 · 1536 48 / 204 · 1300 48 / 176

**LNB 해상도별** (Figma `Lnb` 672:5540 · `Expand` × `Breakpoint` 변형)

LNB는 폭만 줄이는 것이 아니라 **해상도(1920 · 1536 · 1300)마다 디자인을 따로 정의한 커스텀 컴포넌트**입니다. 화면에서는 해당 해상도의 `Lnb` 변형(`Breakpoint`)을 그대로 쓰고, 다른 해상도 변형을 늘이거나 줄여 쓰지 않습니다. 해상도별 차이는 아래 표를 따릅니다.

| 항목 | 1920 | 1536 | 1300 |
|---|---|---|---|
| 위아래 패딩 | 16 | 12 | 8 |
| 패널 배경 | 없음 | 없음 (Figma 변형에는 Primary/20 · 12R — 화면에서는 빼기로 함) | 없음 |
| 펼침: 영역 · 섹션 간격 / 섹션 내부 간격 | 32 · 24 / 8 | 24 · 16 / 6 | 16 · 16 / 4 |
| 섹션 타이틀 아이콘 · 아이콘–글자 간격 | 14 · 4 | 14 · 2 | 13 · 0 |
| 사업기회 관리 | 타일 3개 가로 (간격 6 · 카드 패딩 12) | 타일 3개 가로 (간격 4 · 패딩 8 · 글자 한 줄) | **세로 목록** (행 25 · 패딩 4/8 · 6R · 아이콘 12) |
| 최근 조회 목록 | 행 간격 6 · 패딩 4/12 | 행 간격 0 · 패딩 4/8 | 1536과 같음 |
| 업무가이드 카드 | 패딩 12 · 간격 8 | 패딩 10 · 간격 4 | 패딩 8 · 간격 4 |
| 하단 메뉴 간격 · 프로필 위/아래 | 4 · 24/16 | 2 · 16/16 | 0 · 10/12 |
| 접힘 하단 아이콘 | 28 · 간격 4, 프로필 앞 16 | 간격 2, 프로필 앞 12 | 간격 0, 프로필 앞 10 |

- Result Container: 유연한 12 Column. 좌우 마진은 `Scale/result/margin` (1920 24 · 1536·1300 16)

#### ScrollBar

| Case | 규칙 |
|---|---|
| Contents (세로) | 콘텐츠 내부. 상단·우측에서 4px padding |
| Container (세로) | 컨테이너·팝업 우측 상단. 스크롤바에 padding 4px. 모양은 Library `Scroll`(676:8539)만 · track 선 · 배경 없음 **[절대 규칙]**. **Result Container는 스크롤바를 보이지 않게** (스크롤은 유지, 2026-12-18) **[관찰]** · **전체 스크롤(화면 · Result Container · 모달 몸통) 막대 미노출, 콘텐츠 상자 스크롤에만 노출 · 겹치면 안쪽 1개만 [절대 규칙]** · **스크롤 내용은 상자 안에서 crop(상자 `overflow:hidden` + 안쪽 요소 스크롤) [절대 규칙]** |
| Card (가로) | 카드 하단. 기본은 반응형, 중요한 카드만 가로 스크롤. 상하 padding 4px |
| Table (세로) | **Body 셀 영역** 우측 상단. padding 4px |
| Table (가로) | 테이블 하단. 테이블과 스크롤바를 한 프레임으로 묶고 상하 padding 4px |
| Chat | 우측 가장자리에서 항상 8px |

#### Container

| 항목 | 기준 |
|---|---|
| 구성 | 아이콘 `[생략가능]` + 타이틀, Header Button Area `[생략가능]`, Bullet + Item/Table 타이틀 `[생략가능]`, Divider `[생략가능]` |
| Radius | `Radius/12R` |
| Stroke | Result Container는 `Stroke/Brand/Primary` |
| Padding | 16px |
| Gap | 16px |
| 타이틀–콘텐츠 | 12px 또는 8px (구조·볼륨에 따라) |
| Divider 상·하 | 14px |
| 타이틀 크기 | Out `Title/T1-Bold` · In `Title/T3-Bold` · Item/Table `Title/T4-Bold` |
| 타이틀 색 | `Fg/Label/Normal`, `Fg/Label/Neutral` |

#### EmptyState

데이터가 없거나 작업이 끝났을 때 원인과 다음 행동을 알려줍니다.

- 구성: Container · Title · Icon `[생략가능]` · SubTitle `[생략가능]` · Button Set `[생략가능]`

| Variant | 용도 |
|---|---|
| Solid | 대부분의 No-data 영역 (기본) |
| Dashed | 메인 화면 카드의 Empty case 전용 |
| Text | 아이콘 없이, 좁은 컨테이너 영역 |
| Success | 작업이 정상 완료됐을 때 |

| 위치 | 규칙 |
|---|---|
| Out Container | 전체 화면 단위 데이터 없음 (Empty 아이콘). Single-Line / Multi-Line / Button / Button Set / Success |
| Card | 메인 화면 카드는 Dashed |
| Result Container | Width Fill, **높이 200px 고정** |
| Content | **높이 200px 고정** (Text만 노출 시 상하 padding으로 조정) |
| Modal | 데이터 유무와 관계없이 같은 높이 유지 |

| 아이콘 **[절대 규칙]** | 언제 |
|---|---|
| `Icon/Color/Filled/EmptyState` `Type=common` (6721:93646) | 정보 자체가 없음 — 등록된 이력 0건 · 구분 탭 0건(예: 「반영정보가 없습니다.」) · 빈 연도 |
| `Type=paper` (5800:38893) | 검색 · 조건 검색 결과 없음 — 「검색 결과가 없습니다.」 |

#### Header & Tab

- 구성: Project Number · Project Title · Home Tab (홈 아이콘 고정) · Content Tab · Guide Agent · Stepper · Chat Button / Badge `[생략가능]` · Header Button Area (직무·권한별 노출)
- Tab Variant: Home (아이콘 단독) / Label · Status: On / Off
- Header 내부 상하 여백 10px / 20px (Layout 헤더 상·하 padding은 §2.6의 8px)
- 반응형: 1920 기본 · 1300 근처는 타이틀이 분리되지 않게 줄바꿈 · 최소 폭에서는 사업기회명/사업명/Stepper를 한 줄로 나열

### 4.2 ChatContainer

- 구성: Container · Tag Badge (사업 단계) · Header Title · Chat Action Button (펼침/접기) · User 메시지 · Answer · Answer Sub-Text `[생략가능]` · Content Area `[생략가능]` · Timestamp · New Chat Button `[생략가능]` · Inputfield · ScrollBar
- Size: small / medium / large (`Scale/chat/*`, §2.7). Small은 인접 콘텐츠 영역 최대 확보, Large는 다양한 채팅 콘텐츠를 여유 있게.

**AI 답변** — 우측 margin `Scale/chat/padding/answer` (1920 56 · 1536·1300 16)

| 유형 | 간격 |
|---|---|
| 텍스트형 1Type (메인만) | 메인 – Timestamp 8px |
| 텍스트형 2Type (메인 + 서브) | 서브 – Timestamp 6px |
| 콘텐츠형 | 텍스트 – 콘텐츠 8px, 콘텐츠 – Timestamp 6px |

콘텐츠 유형: Document Loading (진행 상태·진행률) · Summary · Table · GlassBox (진행 상태와 하위 항목 리스트)

**사용자 메시지**: 2줄 이상이면 줄 간격 6px 고정, 좌측 padding `Scale/chat/padding/question` (1920 80 · 1536·1300 32)

**AI 답변 첫 줄 강조 텍스트** (`Chat/Answer` 7691:91237): `Fg/Label/Strong` 바탕 + Linear 50% `#101828`/50% → 75% `#0066FF` → 100% `#23ACFA` (텍스트 상자 폭 기준). `#0066FF` · `#23ACFA`는 대응 Atomic 토큰 없음 (§5 확인 필요)

**답변 안 Card** (사업명 · 고객사 · 현재 단계 …): 왼쪽 항목명은 값 첫 줄에 맞춰 **위쪽 정렬** · **답변 안 Table**: 1300에서 순서(No) 열은 내용 폭(hug), 1920 · 1536은 60 고정

**Inputfield**
- Chat Mode: Normal / Active / Filled
- Hedging Mode: Hedging 리스트가 상단에 함께 노출. Normal / Active / Filled / Expand (Fuchsia 계열)
- 높이: 1줄 24px → 2줄 42px → 3줄 이상 최대 64px (초과 시 내부 스크롤)
- Active 상태 그림자 `sha04`

**Chat 버튼 위치**

| Case | 닫힘 | 펼침 |
|---|---|---|
| Header | Stepper 우측 6px | 우측 상단 고정 (top 16, right 12, 해상도 무관) |
| In Container | Result Container 우측 상단 (top 24, right 24) | Header Case와 동일 |

**스크롤 여백**
- Chat Mode: 위로 Header에서 8px, 아래로 Inputfield에서 16px
- Hedging Mode: 위로 Header에서 8px, 아래로 Hedging 영역에서 24px

### 4.3 Controls

#### Button

| Color | 용도 |
|---|---|
| Primary | 페이지 내 가장 중요한 주요 액션 |
| Alternative | 주요 액션과 대비되는 동등한 선택지 |
| Submit | 저장·제출 등 긍정적 확정 액션 |
| Danger | 삭제·초기화 등 되돌릴 수 없는 위험 액션 |
| Assistive / Text | 주요 액션을 보완하는 보조 액션 |

- 구성: Container · Label · Prefix Icon `[생략가능]` · Suffix Icon `[생략가능]`
- Variant: solid / outline / icon (텍스트 없이 의미가 명확할 때) / text-link / text
- Size · Radius (Figma Button 564:2231 바인딩 기준)

| Size | 높이 | Radius |
|---|---|---|
| large | 48 | `Radius/8R` |
| medium | 40 | `Radius/8R` |
| small | 28 | `Radius/6R` |
| xsmall | 24 | `Radius/4R` |

- 상태: Normal · Hover · Disabled

| Do | Don't |
|---|---|
| 한 영역 안에서 버튼 위계를 구분 (주요 액션은 Primary) | 같은 영역에 Primary 버튼 2개 이상 사용 |
| 목적에 맞는 시스템 컬러를 일관되게 사용 | 임의 컬러·그라데이션 사용 |

#### CheckBox

- 구성: CheckBox · Label `[생략가능]`
- Variant: Single (동의·수신 등 True/False) / Table (DataTable Header·Row 전용)
- Type: normal · primary · alternative
- Size: large 18px · medium 16px · small 14px (small은 `Type=primary`만 있음)
- 변형: normal·alternative는 large·medium × 3상태, primary는 large·medium·small × 3상태 (총 21종)
- 상태: Normal · Selected · Disabled · Indeterminate (그룹 일부 선택). Disabled와 Indeterminate는 동시에 쓰지 않음

| Do | Don't |
|---|---|
| 항목마다 고유 Label. 필수·선택 여부를 Label에 함께 표기 | 같은 Label 반복, Label 없이 나열 |
| 타입별 색상을 같은 맥락에서 일관 사용 | 같은 항목 안에서 색상 혼용 |

#### Radio

- 구성: Radio · Label `[생략가능]` · Radio Item (선택 시 나머지 자동 해제)
- Variant: Single / Table (행 선택 전용, Label 없음) / Box (버튼 형태, 선택지가 적고 나란히 배치)
- Size: large 18 · medium 16 · small 14
- 상태: Unselected · Selected · Disabled · Disabled Selected
- 단일 선택에는 Radio를 씁니다. 단일 선택에 CheckBox를 쓰면 복수 선택으로 오인됩니다.

#### Input

- 구성: Container · Field · Label `[생략가능]` · Prefix Icon `[생략가능]` · Suffix Icon `[생략가능]` (초기화·검색 등) · Error Text `[생략가능]`
- Variant: Basic / Multi (범위·기간) / Search (카테고리 필터 + 텍스트)
- Size: large 48 · medium 40 · small 28 · xsmall 24
- 상태: Normal · Active · Filled · Read-only · Error · Disabled
- 하단 메시지는 `Input/ValidationMessage` (HelpText / ErrorText / CompleteText)

| Do | Don't |
|---|---|
| 입력이 여러 개면 Label 사용 | Placeholder만으로 다중 입력 구성 (입력 후 항목 확인 불가) |
| 테이블 안 입력 필드는 **small**로 통일 | 테이블 안에서 Size 혼용 (행 높이 불규칙) |

#### TextField

- 텍스트는 **좌측 상단 기준** 정렬
- 구성: Container · Field · Label `[생략가능]` · Count `[생략가능]` (현재/최대 글자 수) · Button `[생략가능]` (Label 우측 저장·적용) · ScrollBar `[생략가능]` · Resize `[생략가능]` (우측 하단 핸들)
- Size: medium · small / 상태: Normal · Active · Filled · Read-only · Error · Disabled
- 다중 입력 시 Label 사용. 테이블 안 TextField는 **small**만 사용

#### SelectBox

- 구성: Field · Chevron · Option List (선택값 체크마크) · Option Item (Normal / Active) · Label `[생략가능]` · Help Text `[생략가능]`
- Variant: Block (Label이 위, 폼 입력·유효성 검사 대상) / Inline (Label이 왼쪽, 필터·뷰 전환, 기본값 항상 표시)
- 상태: Normal · Active (Expand) · Filled · Read-only · Error · Disabled
- 화면 필터·뷰 전환은 **Inline**. Block은 높이가 늘어 우측 버튼군과 Baseline이 어긋나므로 지양합니다.
- 입력 필드가 여러 개면 Label 사용. 번호·단계명 등으로 역할이 구분되면 생략 가능

#### DatePicker

- 구성: 연월 · Prev / Next 버튼 · Date Cell (Normal / Active / Selected / Today / Disabled / Range) · Action 버튼 (취소·확인) · Label `[생략가능]` (Multi 시작일·종료일)

| Type | Unit | 용도 |
|---|---|---|
| Single | Date | 단일 날짜 또는 단기간 |
| Single | Month | 기준월·정산월 등 단일 월 |
| Multi | Date | 캘린더 2개, 시작·종료월이 다른 장기간 |
| Multi | Month | 12개월 캘린더 2개, 기간 선택 |

| Do | Don't |
|---|---|
| 시작일·종료일이 모두 필요하면 Multi Input 사용 | 기간 입력에 Single 두 개 나열 |
| 선택 불가 날짜는 Min·Max 제한 + Helper Text로 이유 안내 | 안내 없이 비활성 처리 |

#### Switch

- Toggle: On/Off 즉시 전환. **별도 저장 버튼과 함께 쓰지 않습니다** (저장 확인이 필요하면 우측 상단 '새 버전 저장'으로 일괄 처리).
- Segment: 뷰 전환·필터 등 상호 배타 선택. 화면의 가장 큰 분류 기준으로 헤더 영역에 배치하고, 진입 시 기본 모드를 활성화합니다. Segment와 Tab을 같은 위계·영역에 두지 않습니다.

#### Tab

- 구성: 선택 Label · 비선택 Label · Underline · Tag `[생략가능]`
- Variant: underline-M / underline-S / round / square / divider
- 선택된 탭은 **하나만** 활성화합니다. 한 탭 그룹 안에서 다른 형태를 섞지 않습니다.

### 4.4 Navigation

#### Stepper

- 구성: Step Number (단계별 고유 색) · Label · Description (활성 시 부가 정보) · Suffix Icon
- 단계 상태: Completed (텍스트 강조색) · Active (강조색 배경 + 번호) · Pending (Disabled 번호·라인)
- Active 진행 상태: 검토중 (Promis 리뷰 요청 전) · 결재중 (리뷰 요청 I/F 전송) · 완료 (리뷰 완료 I/F 수신)
- 단계 수: 최대 4 (영업/입찰/계약/수행), 최소 2 (영업/계약), 단독 1 (계약)
- Size: 1920 Large 36px · 1536·1300 Small 32px
- Active는 **한 단계에만** 표시합니다. 지나간 단계를 Pending으로 두지 않습니다.

#### Pagination

- 구성: Total Count · Navigation 버튼 (처음·마지막 페이지에서 비활성) · Page 버튼 (Normal / Active / Disabled) · Dot `[생략가능]`
- Variant: Number (기본, 페이지 직접 이동) / Dot (페이지 수가 적은 슬라이더·카드)
- 데이터 테이블 하단에는 **Number**를 씁니다. Dot은 쓰지 않습니다.

### 4.5 DataDisplay

#### DataTable

- 구성: Cell · Header (정렬·필터 진입점) · Row · Column (너비 조정·숨김·고정) · Title `[생략가능]` · Trailing Content `[생략가능]` · Footer `[생략가능]` · Pagination `[생략가능]`

| 분류 | 타입 | 용도 |
|---|---|---|
| 조회형 | Normal | 기본 텍스트 리스트 |
| | CheckBox | 다중 행 선택·일괄 작업 |
| | Radio | 단일 선택 |
| 확장형 | Accordion | 계층·그룹 데이터 접고 펼치기 |
| | Expandable Row | 행별 상세 설명 + 추가 액션 |
| | Toggle | 숨겨진 보조 정보 노출 |
| 편집형 | Edit | 셀 직접 입력, SelectBox·SearchInput 복합, 실시간 연산 |

- 행 상태 배경: Normal · Add `Bg/Table/Add` · Edit `Bg/Table/Edit` · Danger `Bg/Table/Danger` · Total `Bg/Table/Total` · Selected `Bg/Table/Selected` · Disabled `Bg/Table/Disabled` · Focused `Bg/Table/Focused` · Detected `Bg/Table/Detected`
- 선: `Stroke/Table/Normal`, 합계 행 `Stroke/Table/Total`

| Do | Don't |
|---|---|
| 데이터가 없으면 EmptyState를 함께 사용 | 빈 테이블만 남기기 (오류로 오인) |
| 다중 선택은 CheckBox, 단일 선택은 Radio | 한 테이블에 CheckBox·Radio 동시 사용 |

#### Card

- 구성: Container · Icon `[변경가능]` · Label · Value · Description `[생략가능]` · Info Icon `[생략가능]` (hover 시 Tooltip) · Sub Value `[생략가능]`
- 아이콘은 Instance Swap으로 카드 의미에 맞게 바꿉니다 (`Icon/Color/Tint/CardPoint`).
- 카드 하나에 **지표 하나**만 둡니다.

#### Label

| 폼 결합 Type | 용도 | 간격 |
|---|---|---|
| Inline | 드롭다운·인풋 좌측, 여러 필드를 그룹으로 | 6 / 8 |
| Block | Text Area 등 필드 상단 | 4 / 8 |
| CheckBox / Toggle | 선택 요소 우측 옵션 설명 | 4 / 6 |

| 타이틀 위계 | 용도 | 콘텐츠 간격 |
|---|---|---|
| Page | 페이지 최상위 타이틀 | 12 |
| Contents | 카드형 컨테이너 안 정보 비교·나열 | 8 |
| Popup | 팝업·상세 리스트의 테이블/콘텐츠 헤더 | 8 |

| Do | Don't |
|---|---|
| 상위 타이틀일수록 크게 | 하위 타이틀을 상위보다 크거나 강조 |
| 입력 레이블은 항상 입력창 **상단**에 일관 배치 | 레이블을 아래에 두거나 필드마다 위치 다르게 |
| In Container / Item·Table 타이틀로 나눌 때 아이콘·Divider로 구분 | 구분 요소 없이 하나의 영역처럼 구성 |

- `Bullet` asterisk: 필수 라벨에는 Red, Help text·안내 문구 앞에는 Gray(`Neutral/500`)로도 사용할 수 있습니다.

#### Chip

- 구성: Container · Label · Prefix Icon `[생략가능]` · Close Button `[생략가능]`
- Variant: Attachment (파일 아이콘 + 파일명) / Selection (조직·사용자·카테고리, Close로 해제)
- 첨부는 파일 아이콘과 파일명을 함께 표기합니다. 상위·하위 정보는 한 Chip 안에서 상위 → 하위 순으로 배치합니다.

#### Tag & Badge

- 구성: Container · Label · Prefix Icon `[생략가능]` · Suffix Icon `[생략가능]`
- Tag Color·Style 값은 §3 Views 표 (`패밀리-단계`, solid / outline). Radius `Radius/4R`
- 태그·배지는 메인 타이틀보다 **작게**, 본문보다 튀지 않게 씁니다.

#### Skeleton

- Variant: text (길이·행 구조 반영) / rectangle (카드·데이터·그래프) / circle (프로필, 고정 비율)
- 애니메이션: `Bg/Gradient/Skeleton` 기반, **2초 주기**로 밝은 그라데이션이 좌 → 우 이동 후 반복

| Do | Don't |
|---|---|
| 로딩 대기가 있는 영역에만 적용 | 탭·고정 아이콘 등 정적 요소에 적용 |
| 실제 콘텐츠의 정보 구조를 반영 | 영역 전체를 단순 블록으로 표현 |

#### FloatingBar

- 구성: Label · Button · Icon `[생략가능]` · Value · Sub-text
- Type: Btn / CheckBox · Single-line / Multi-line
- **Result Container 하단에 고정**합니다. 전체 화면이나 무관한 영역에 걸치지 않습니다.
- 강조할 현재 수치는 Primary, 기준 수치는 Assistive 컬러. 모든 수치를 Primary로 하지 않습니다.

### 4.6 Feedback

#### Popup (Modal / Alert)

| Variant | 용도 |
|---|---|
| Modal | 입력 폼·테이블·상세 콘텐츠 등 복잡한 내용 |
| Alert | 즉각 의사결정이 필요한 단순 확인. 문구 **2줄 이내** |

| 항목 | 기준 |
|---|---|
| 구성 | Header · Content · Subtitle `[생략가능]` · Close 버튼 · Action 버튼 |
| Width | XSmall 378 · Small 480 · Medium 640 · Large 800 · XLarge 1200 · Full 1600 중 선택 |
| Radius | `Radius/20R` |
| Shadow | 적용하지 않음. 배경과의 구분은 `Bg/Common/Dimmed` 딤으로 처리 |
| Header 배경 | `Bg/Popup/Header` |
| 콘텐츠 간격 | 밀접한 콘텐츠 8px, 독립 항목·강조 콘텐츠 16px, Divider 상·하 12px |
| 하단 Action 버튼 | **Modal**: 2버튼만 사용 (취소 + 확정 등). 1버튼은 사용하지 않음. 배치는 `Button/Actions` (Split 1:2 · Split 1:1 · Compact)<br>**Alert는 하단 CTA 필수 — 결정이 필요하면 2버튼, 안내만 하면 [확인] 1개(Alert Single · `Button/Actions` Sub button 끔). X만 있는 Alert는 쓰지 않음 (Figma 2243:591428 Don't) |
| 닫기 | 우측 상단 X(닫기) 버튼으로 처리. 조회 전용 Modal처럼 확정 액션이 없으면 하단 버튼 영역 없이 X로만 닫음 (Alert는 해당 없음 — 하단 CTA 필수) |

| Do | Don't |
|---|---|
| 본문 텍스트 **좌측 정렬** | 중앙 정렬 |
| 내용이 많으면 콘텐츠 높이 제한 + 헤더·하단 버튼 고정 | 콘텐츠가 늘어 버튼이 화면 밖으로 밀림 |

#### Tooltip

- Color: white / black / blue · Direction: top / bottom / left / right
- 정렬: 좌·우 방향은 top / middle / bottom, 위·아래 방향은 left / center / right
- 트리거와 **4px** 간격 (Icon·Tag는 바깥 외곽선 기준, Button은 내부 텍스트 영역 기준)
- 그림자 `sha02`. 꼬리(Polygon)가 대상을 정확히 가리키게 합니다.

#### Toast

| 항목 | 기준 |
|---|---|
| Variant | Light / Dark. Dark는 우측 Action 버튼 추가 가능 |
| Type | error (처리 실패·경고) / success (처리 완료·저장 성공) |
| 너비 | **580px 고정** (콘텐츠 길이에 따라 바꾸지 않음) |
| 문구 | 1줄 **30자 이내** (공백 포함). 30자를 넘는 안내 · 완료 문구는 Toast 대신 **Alert**로 띄움 — Alert는 하단 CTA 필수라 안내만 하면 [확인] 1개 |
| 위치 | Container 상단 10px, 가로 중앙 (Full Screen·Modal 공통) |
| 여러 개 | 같은 위치에서 순차 중첩 (주요 UI를 가리지 않게) |

| 단계 | 커브 · 시간 | 설명 |
|---|---|---|
| Start | 0ms | 화면 상단 바깥, 투명도 0 |
| Enter | Decelerate `cubic-bezier(0, 0, 0.2, 1)` · 320ms | 화면 밖에서 빠르게 등장해 시선을 끌고, 목표 위치에 가까울수록 감속하며 가볍게 안착 |
| Hold | 3000ms | 메시지 인지 시간 |
| Exit | Accelerate `cubic-bezier(0.4, 0, 1, 1)` · 240ms | 시선 집중이 끝난 상태이므로 빠르게 가속하며 상단으로 사라져 잔상을 최소화 |
| End | 0ms | 투명도 0 |

#### Notification

- 구성: Container · Icon · Text
- Status: danger · info · warning (AI 안내는 `Notification/Ai`)
- 관련 콘텐츠·작업 영역 **바로 위**에 배치합니다. 상태 아이콘과 메시지를 함께 보여줍니다 (텍스트 단독 금지).
- **단일 안내 배너로만 사용합니다.** 아이콘 + 안내 문구로 구성하고, 배너 안에 버튼 · 체크박스 · 변경 전후 목록을 넣지 않습니다. `Notification/Stack`은 사용하지 않습니다 (2026-12-18).
- 반영 · 유지처럼 사용자가 골라야 하는 행동은 배너 밖의 버튼과 Modal(2버튼)로 처리합니다. 예: 변경 감지 안내 배너 + 툴바 [변경 감지 반영] → 변경 항목 선택 Modal [현재 반영값 유지] / [선택 항목 반영].

#### DataLoader

- 구성: Icon · Status Title · Completed / Active / Pending Item · Button · Progress Detail `[생략가능]` · Progress Bar `[생략가능]`

| Type | 용도 |
|---|---|
| Full Screen | 해당 탭 Result Container 전체(헤더 제외)를 덮음. 타이틀·레이아웃을 일부 남기지 않음 |
| Container | 특정 컨테이너. 해상도 비율에 맞춘 초기 고정 영역 → 로딩 후 실제 크기로 확장 |

| State | 설명 |
|---|---|
| pending | 전체 진행률 + 단계별 상태 |
| loading | 대기 상태, 대기 후 진행될 행동 안내 |
| success | 정상 완료. Primary 버튼으로 다음 행동 안내 |
| error | 실패 원인 + 재시도 방법 안내 |

### 4.7 AI 비정형 데이터 대응 테이블 레이아웃 설계 표준

**원칙**
- 고정 높이(Fixed Height) 방식 금지
- 예외 케이스별 화면을 그리지 않고, CSS/Layout 제어 규칙으로 표준화
- [디자인 동적 레이아웃] + [데이터 상태별 UI] + [개발·기획 제약 조건 합의]를 함께 정의

**셀 제어 규칙**

| 규칙 | 기준 |
|---|---|
| 높이 | Min: 헤더 28px, 바디 **36px** (ChatContainer 안 테이블 바디는 28px 사용 가능). Max: 120px 또는 3줄, 초과 시 말줄임(…) + Tooltip/Popover |
| 정렬 | 모든 셀 세로 정렬 **Top**. 서술형 요약 셀은 `text-overflow: ellipsis` + 최대 줄 수 지정 |
| 상세 보기 | Row 클릭 → 우측 Slide Drawer에서 전체 AI 결과 조회 (권장) 또는 셀 내 [더보기] → Row 확장 |
| 컬럼 폭 | 고정 데이터(ID·날짜·상태)는 고정 폭 (예: 100px, 120px). AI 서술형은 `flex: 1` + `min-width: 300px` |
| 스크롤 | 컬럼이 많거나 긴 텍스트면 테이블 전체 가로 스크롤 허용 |

**데이터 상태별 필수 UI**

| State | UI |
|---|---|
| Empty / Null | AI 응답 누락 시 대체 안내 |
| Partial | 일부 수신 시 Skeleton / Partial View |
| Error / Fallback | 타임아웃·오류 안내 + [재시도] 버튼 |
| Streaming | 응답 생성 중 Typing / Skeleton 애니메이션 |

**개발·기획 합의 사항**: AI 응답 최대 글자 수(Max Token Limit), 한글·영문·코드 블록 줄바꿈 규칙(Word-break), 응답 품질 미달 시 예외 처리(Fallback Policy)

---

## 5. 업데이트 필요 항목

v2.0 파일을 점검하면서 확인된 항목입니다. 반영되면 체크해 주세요. (최종 점검: 2026-12-04, Figma 파일 기준 · 2차 점검 완료)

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
- [x] **Yellow/20 누락**: 추가하지 않기로 결정 (2026-12-04). Yellow는 명도가 높아 40(`#FFFCF4`)부터 흰색과 구분이 어렵기 때문에 20 단계를 두지 않습니다. 가장 밝은 단계가 필요하면 `Yellow/40`을 사용합니다. → §2.1 Yellow 안내 반영
- [x] **Common/0 값 불일치**: 변수와 Foundation 문서의 black이 `#000000`으로 통일됨 (`#101828`은 Neutral/900 스와치)
- [x] **Blue/50 값 불일치**: Foundation 문서가 변수와 같은 `#E6F1FF`로 수정됨
- [x] **Dark 모드 미정의**: `Atomic` 컬렉션의 Dark 모드 값이 Light와 모두 동일합니다. 다크 모드 계획이 없다면 모드를 정리합니다. → Dark 모드 삭제, Light 단일 모드로 정리
- [x] **CheckBox Size 수치 확인**: Figma 컴포넌트 기준 large 18 · medium 16 · small 14로 현행화 (small은 primary만). → §4.3 반영
- [x] **Toast Exit 커브 값 확인**: Figma Curve Card 기준 Exit `cubic-bezier(0.4, 0, 1, 1)` · 240ms로 현행화. → §4.6 반영
- [x] **AI 테이블 바디 Min Height 누락**: 바디 36px, ChatContainer 안 테이블 바디는 28px 사용 가능으로 확정. → §4.7 반영
- [x] **Gradient 스타일 값 확인**: 코드 표기 기준을 Figma와 같게 정함 (각도는 Figma 핸들 방향의 1:1 환산값, 정지점은 Figma 표시값, 레이어 불투명도는 알파에 곱함). §2.2 Gradient에 전체 스타일과 CSS 반영
  - [x] `Bg/Gradient/Brand` 정지점은 Figma 스타일 기준 0% · 61% · 100%로 통일 (Figma 문서도 수정 완료)
- [ ] **Chat 답변 첫 줄 그라데이션 색 토큰 없음** (2026-12-12): `Chat/Answer` 강조 텍스트의 `#0066FF` · `#23ACFA`에 대응하는 Atomic 토큰이 없어 원본 값을 씁니다 (가까운 값: Blue/500 `#005CFF`, Cyan/400 `#2EC0E3`). 토큰 추가 또는 Paint Style 지정 필요. → §4.2
- [ ] **Figma `Scale/radius/container` 변수 없음** (2026-12-12): HTML 템플릿에서 정한 컨테이너 반경 24 · 16 · 16(§2.7)이 Figma에는 아직 없습니다 (Result · Chat Container 모두 `Radius/24R` 고정). Figma Scale 변수 추가와 컴포넌트 연결 필요.
- [ ] **LNB 1300 섹션 타이틀 아이콘 13px** (2026-12-12): 아이콘 허용 크기(8 · 10 · 12 · 16 · 24) 밖입니다. 12 또는 16으로 맞출지 확인 필요. → §4.1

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
- [ ] **템플릿 가이드 고도화 (진행 중)**: `🛠️ Component` 페이지의 케이스 섹션 13개(+ `기타 Case`)는 템플릿 가이드를 고도화하려고 화면을 모아 둔 것으로, 완성된 가이드가 아닙니다. 이동하지 않고 Component 페이지 케이스 영역(`Case 영역 타이틀` 아래)에 둡니다. 가이드로 정리되면 `🎨 Design System Guide`에 추가합니다.
- [x] `(old)DatePicker/multi/date` 등 old 컴포넌트를 `❎ old` 페이지로 이동 → DatePicker, `Table_old` 3개(숨김 레이어), `Input/Info(old)`의 숨겨진 입력 영역을 `#old` 섹션으로 이동 완료 (2026-12-04). `Input/Info/Risk`에 남은 취소/등록 버튼 묶음은 `Actions`로 이름 변경 (화면 변화 없음)
- [x] 화면 캡처 프레임 케이스 정리 (2026-12-04): `SB-RM` 4개를 원래 케이스 섹션(Selector Label Case 2개, Spacing Case 2개)으로 되돌림. `수행RM 메인 홈 Test (Dark)`와 `.Base` 네이밍 메모(`image 2732`)는 새 섹션 `기타 Case (Dark 테스트 · .Base 네이밍 메모)`로 이동
- [x] Component 페이지 섹션 밖 요소 정리 (2026-12-04): `Tab` 인스턴스·`Tab/Item/Round` 프레임 → `Controls` 섹션 하단, 숨김 텍스트 `normal` → `❎ old`, 이름 없는 프레임 → `Case 영역 타이틀`로 이름 변경 (케이스 영역 제목). `Chat Container (new)` 프레임은 작업 중 파일에서 삭제되어 있었음
- [x] **현행 컴포넌트 안 old 인스턴스 교체** (2026-12-04 처리 완료)
  - [x] `Icon/Mono/Line/Increase(old)` → `Icon/Mono/Line/Increase` (`Chat/Answer`)
  - [x] `old/Icon/Line/Close/12` → `Icon/Mono/Line/Special/Close` (`Notification`, `Input/Item/Info`, `Chip/State`, 크기 유지)
  - [x] `Icon/Mono/Line/File(old)` (폴더 모양, `Lnb` 3곳) → 이름에서 (old)를 빼고 `Icon/Mono/Line/Folder`로 변경, 현행 아이콘으로 사용
  - [x] `(old) Lnb/Searchbar` (`Lnb/SCM/list` 안 숨김 레이어) → 이름에서 (old)를 빼고 `Lnb/Searchbar`로 변경 (인스턴스 레이어명 13개 포함)
  - [x] `ChatComponent/User (old)`, `ChatInputfield/Item(old)`, `old/Icon/Line/Filter-20`, `(old)Divider/*` 등은 컴포넌트가 아닌 케이스 화면·가이드 예시 프레임에서만 쓰이므로 교체 대상에서 제외, 처리 완료로 정리

---

## 6. 변경 이력

| 버전 | 날짜 | 내용 | 작성 |
|---|---|---|---|
| v2.0 | 2026-11-16 | Figma 파일 기준 문서 최초 작성, 업데이트 필요 항목 정리 | 원정아 |
| v2.0 | 2026-12-04 | 아이콘 구현 규칙 추가 (AI 임의 변경 금지, 구현 스펙) · Color Atomic에 Cyan 패밀리 추가 · sha01 값 변경(`0 10 40 0 4%`) · Popup 사용 기준 추가(Radius 20R, Shadow 미적용, 하단 2버튼만 사용·1버튼 대신 X 닫기) · 네이밍 오타 수정(`Fg/Label/Alternative`, `Stroke/Neutral/Neutral`, `Bg/Gradient/Yellow`) · 업데이트 필요 항목 Figma 점검 결과 반영 · Atomic Dark 모드 삭제 · 컴포넌트 네이밍 규칙 정리(success, Size 소문자, Tag 패밀리-단계, MenuMedium/TriggerMedium, Card/Item/NumberValue, Prefix-Icon, Value, Title/T2-Bold) · `Stroke/Control/Danger`, `Bg/Table/Detected`, Tag `cyan` 현행화 | 원정아 |
| v2.0 | 2026-12-04 | §4 Design System Guide에 컴포넌트 세부 사용 규칙 추가 (Layout·ChatContainer·Controls·Navigation·DataDisplay·Feedback·AI 테이블 표준). 예전 가이드 내용을 최신 기준(Popup 20R·Shadow 없음·2버튼, Chat large 718, Size 소문자, Tag 패밀리-단계)으로 맞춤 · §2.5 기타 Effect, §2.6 Modal·Out Container Divider 간격 추가 · §5에 확인 필요 항목 3건 추가 | 원정아 |
| v2.0 | 2026-12-04 | CheckBox Size 현행화 (large 18 · medium 16 · small 14, small은 primary만) · Toast Exit 커브 `cubic-bezier(0.4, 0, 1, 1)` 현행화 · AI 테이블 바디 Min Height 36px 확정 (Chat 안 테이블은 28px 가능) | 원정아 |
| v2.0 | 2026-12-04 | §5 남은 항목 Figma 2차 점검: Common/0·Blue/50 해결 확인 · Gradient 스타일 값 §2.2에 추가 (ai, stroke ai, stroke button primary), Brand 정지점 불일치 기록 · 파일 정리 항목 현황 갱신 (케이스 섹션 13개, old 프레임·인스턴스, 캡처 프레임, 섹션 밖 요소) | 원정아 |
| v2.0 | 2026-12-04 | Brand 그라데이션 정지점 0% · 61% · 100%로 통일 · old 프레임 `#old` 이동 완료 (`Table_old` 3개, `Input/Info(old)` 입력 영역), `Input/Info/Risk` 버튼 묶음 `Actions`로 이름 변경 | 원정아 |
| v2.0 | 2026-12-04 | Yellow/20 추가하지 않기로 결정 (명도가 너무 높음), §2.1 Yellow에 안내 추가 | 원정아 |
| v2.0 | 2026-12-04 | 화면 캡처 프레임 6개 `#old` 이동 (`SB-RM` 4개, `수행RM 메인 홈 Test (Dark)`, `image 2732`) | 원정아 |
| v2.0 | 2026-12-11 | Button Size별 Radius 정의 — large · medium `Radius/8R` · small `Radius/6R` · xsmall `Radius/4R` (Figma Button 564:2231 바인딩 기준, 기존 문서는 전 사이즈 6R로 표기) · §2.4 Radius 용도 갱신 | 원정아 |
| v2.0 | 2026-12-12 | Chat 해상도별 여백 현행화 — `Scale/chat/padding/answer` 1536·1300 24→16, `Scale/chat/padding/question` 추가 (80 · 32 · 32, 사용자 메시지 좌측) · §4.1 LNB 해상도별 표 추가 (1300 사업기회 관리 세로 목록, 섹션 타이틀 아이콘 13 등 · 패널 배경 미사용) · §4.2 답변 첫 줄 그라데이션 · 답변 Card 항목명 위쪽 정렬 · 답변 Table 1300 순서 열 hug | 원정아  · `Scale/radius/container` 추가 (24 · 16 · 16, Result · Chat Container — 작은 해상도에서 더 둥글게 보이는 것 보정) |
| v2.0 | 2026-12-04 | Gradient를 Figma Paint Style 값으로 다시 작성 (각도 재계산: brand 133°→124° 등, Yellow·Button Primary 그라데이션 추가, neutral 구성 수정) · 코드 표기 기준과 CSS 변수 추가 | 원정아 |
| v2.0 | 2026-12-04 | 케이스 섹션을 템플릿 가이드 고도화용(진행 중)으로 정리 · 화면 캡처 6개 케이스 영역으로 정리 · Component 페이지 섹션 밖 요소 정리 · old 인스턴스 교체(Increase, Close/12) | 원정아 |
| v2.0 | 2026-12-04 | old 인스턴스 남은 항목(`File(old)`, `(old) Lnb/Searchbar`, 예시 프레임 old 인스턴스) 처리 완료로 정리 · 문서 상단 파일·적용 범위·디자인 문의 문구 수정 | 원정아 |
| v2.0 | 2026-12-04 | 사용 중인 old 컴포넌트 이름 정리: `Icon/Mono/Line/File(old)` → `Icon/Mono/Line/Folder` (아이콘 목록에 추가, 194종), `(old) Lnb/Searchbar` → `Lnb/Searchbar` | 원정아 |
| v2.0 | 2026-12-04 | Yellow 40 단계 운영 기준 정리 (20 단계 미운영 사유, 대체 사용 기준 `Yellow/40`) | 원정아 |
| v2.0 | 2026-12-18 | Badge/Changed(「변경됨」) 컴포넌트 등록 — Design Library 13903:104342, `Badge` small · solid · blue + Complete 아이콘 (tag-badge.md [관찰]) · 컨펌 낱장 파일 탭 연결 깜빡임 방지(`scripts/link_confirm.py`) | 원정아 |
| v2.0 | 2026-12-18 | SelectBox 펼침(Expand) 구조 [관찰] 추가 — 트리거와 메뉴가 한 박스(8R · Neutral/150 · sha01), 항목 36 · Active Primary/50 4R + SemiBold (select-box.md) | 원정아 |
| v2.0 | 2026-12-18 | 레이아웃 템플릿: 헤더 우측 컨트롤(Stepper · FloatingGuide 아이콘 버튼 · Chat 펼치기 버튼) 높이 통일 `--scale-header-control` 1920 36 / 1536 · 1300 32 · FloatingGuide 아이콘 버튼은 수행 단계 활성 시 미노출 (header.md [관찰]) | 원정아 |
| v2.0 | 2026-12-18 | DataTable 선택 행 글자 굵기: Radio · CheckBox로 행 전체 선택 시 셀 글자 weight 한 단계 ↑ (Regular → Medium → SemiBold → Bold, Tag · Badge · 버튼 제외) — data-table.md [관찰] · 설정 화면 4종 컨펌 파일 적용 | 원정아 |
| v2.0 | 2026-12-18 | 구성원 검색 Input 선택 결과 · Chip 표현 2가지 등록: ① Search Input(1명) Input 안 값 + Badge/Changed · Chip 없음 ② Multi Input(여러 명) Input 안 「부서 > 이름 외 N명」 + 아래 Chip 1줄 + 「N명 더보기」→ 모달, 모달 선택된 구성원 패널 2명 이상 체크 칩 (input.md · tag-badge.md [관찰]) | 원정아 |
| v2.0 | 2026-12-18 | 대표 핀 Disabled = Filled 아이콘 Neutral/250 · 바탕 없음, 홈 Header/Tab + 열림(×) 아이콘 Neutral/700, 홈에서 고른 사업기회 → 설정 Header/Tit 맞춤 (DESIGN.md · header.md [관찰]) | 원정아 |
| v2.0 | 2026-12-18 | 작업 방식: WORK_RULES §5의 12-18 확정 기준은 다음 동일 작업 시 변형 없이 그대로 적용 (screens/[수행RM] 구현 CSS · Figma 원본 SVG 재사용, 작업 후 Figma 대조) | 원정아 |
| v2.0 | 2026-12-18 | 테이블 아코디언(Expandable Row) 펼침 시 Expand Container 위쪽 구분선 생략 — 대표 사업기회 이력관리 적용 (단계・점검항목 변경 이력은 이미 같음, data-table.md §4 · accordion.md · WORK_RULES) | 원정아 |
| v2.0 | 2026-12-18 | [절대 규칙] Chevron 화살표 — Figma 원본 `Icon/Mono/Line/Chevron` 10×10 그대로(권한 조직도의 8×10 대체 화살표를 Treemenu 903:615683 원본으로 교체), rotate로만 방향 전환 · 누락 금지, Radio selected 흰 점 지름 14→4 · 16→5 · 18→6 (권한 및 메일 설정 구성원 모달 조직도 · 검색결과 표 수정, icons.md · radio.md · README · DESIGN.md · WORK_RULES) | 원정아 |
| v2.0 | 2026-12-18 | 작업 방식: screens/에 최종 컨펌 html을 저장하면 그 작업의 규칙을 가이드(컴포넌트 계약 · 절대 규칙 · 이 문서 · 변경 이력 · 컨펌목록)에 자동 반영, 오프라인 문서는 ~/Downloads와 저장소 루트 사본 두 곳에 생성(pre-commit 훅이 커밋에 포함) ([WORK_RULES.md](WORK_RULES.md) §7) | 원정아 |
| v2.0 | 2026-12-18 | [절대 규칙] EmptyState 아이콘 — 정보 없음 common · 검색/조건 결과 없음 paper, Figma 원본 SVG만 (대표 사업기회 이력관리 구분 탭 0건 「반영정보가 없습니다.」 · 단계 변경 이력 · 권한 구성원 검색 · PM Monthly 빈 연도 적용) | 원정아 |
| v2.0 | 2026-12-18 | [절대 규칙] 스크롤 내용 상자 안 crop — 여백 · 테두리 상자는 overflow hidden, 안쪽 요소만 스크롤 (권한 및 메일 설정 구성원 모달 검색결과 표 · utilities.md · modal.md · DESIGN.md · README · WORK_RULES) | 원정아 |
| v2.0 | 2026-12-18 | [절대 규칙] 전체 스크롤 막대 미노출 — 화면 · Result Container · 모달 전체 스크롤은 막대 숨김(스크롤 유지), 콘텐츠 상자 스크롤에만 노출, 겹치면 안쪽 1개만 (utilities.md · modal.md · DESIGN.md · README · WORK_RULES) | 원정아 |
| v2.0 | 2026-12-18 | [절대 규칙] 버튼 텍스트 정가운데(잉크 상하 · 좌우 차이 0.5px 이하, 1배율 보정만 미디어쿼리, `scripts/qa/button_center` 검사) · [절대 규칙] 스크롤바 Library `Scroll`(676:8539)만, 스크롤 영역 선 미노출 (button.md · utilities.md · DESIGN.md · README) | 원정아 |
| v2.0 | 2026-12-18 | Header/Tab/Chip 상태 반영 (Figma 2181:625759): 고를 때 Hover 바탕 Primary/20 · 누르면 바로 Active · 패널 접고 이동, Active 바탕 Primary/20 · SemiBold, Normal 글자 Neutral/800, 칩 숫자 Bold (header.md) | 원정아 |
| v2.0 | 2026-12-18 | 컴포넌트 계약 사용 규칙 일괄 갱신 — `screens/[수행RM]` 설정 4화면 확정본 기준. 새로 작성: CheckBox · Radio · EmptyState · ToggleSwitch · Stepper · Tab · Floating · Accordion · Chat · Pagination · Tooltip · TextField · FileUpload · Text, 보강: Button · DataTable · Modal · SelectBox · Tag/Badge · Header · Notification (각 문서 「확정 화면 기준 사용 규칙」) | 원정아 |
| v2.0 **(최신)** | 2026-12-18 | §4.6 Feedback 사용 기준 추가 — Popup 하단 버튼을 Modal · Alert로 나눔 (Modal 2버튼만 · 조회 전용은 X, Alert 하단 CTA 필수 · 안내만 하면 [확인] 1개 · X만 있는 Alert 금지) · Toast 문구 1줄 30자 이내(공백 포함) · 30자를 넘으면 Alert · Notification은 단일 안내 배너로만 사용(배너 안 버튼 · 체크박스 금지, `Notification/Stack` 미사용), 행동이 필요하면 배너 밖 버튼 + Modal 2버튼 (수행RM 설정 › 대표 사업기회 선정 및 통합 기획검토 261218 결정) · §2.7 컨테이너 모서리에 붙는 요소(Header/Tab 왼쪽 영역)도 `Scale/radius/container` 사용 · Monthly 감지 배너 버튼 삭제(Figma 1667:549500 · 1667:549630) · 작업 방식 문서 [WORK_RULES.md](WORK_RULES.md) 추가 (원본 · 작업본 · 최종본 구분, 설계검토 표기, Figma 확인 · 검증, 컨펌 파일 탭 · 뒤로 버튼 연결). 컴포넌트 계약 보강: Header(컨테이너 모서리 반경) · Tab · Input · DatePicker(변경 감지 칸) · Notification(Monthly 감지 배너, 이전 [현재 반영값 유지] 예시 삭제) · Button(Prefix 아이콘 · Back) · Icon(Figma SVG id 접두어) · DataTable(헤더 안내 아이콘). Button: 편집 중 쓸 수 없는 Primary 처리 버튼은 숨김. ScrollBar: Result Container 스크롤바 미노출(스크롤 유지) | 원정아 |
