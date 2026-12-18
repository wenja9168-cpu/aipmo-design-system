# Component Contract · Header (Header/Tit · Header/Tab)

> 기준: [docs/DESIGN_LIBRARY.md](../../../docs/DESIGN_LIBRARY.md) · Figma Design Library(v2.0) › 🛠️ Component
> 값이 이 문서와 다르면 `DESIGN_LIBRARY.md`를 따릅니다. `[확인 필요]`는 아직 정해지지 않은 항목이며 임의로 채우지 않습니다.

## 1. 언제 쓰는가

Header/Tit: 화면 상단 사업기회 번호 · 이름 + 헤더 우측 컨트롤(FloatingGuide · Stepper · Chat). Header/Tab: 홈의 열린 사업기회 탭 · 전체 사업기회 칩 패널. **[관찰]** (screens/[수행RM] 확정 화면 기준, 2026-12-18)

## 2. 규칙

- `Header/Tab` 왼쪽 버튼 영역처럼 **Result Container 모서리에 붙는 요소**는 고정 반경 대신 컨테이너와 같은 `Scale/radius/container`(CSS `--scale-radius-container`: 1920 **24** · 1536 **16** · 1300 **16**)를 씁니다. 고정 24를 쓰면 1536 · 1300에서 컨테이너 곡선과 겹쳐 선이 두 겹으로 보입니다 (2026-12-18 · 수행RM 홈). **[관찰]**
- 해상도별 확인은 1920 · 1536 · 1300 캡처를 3배로 확대해 곡선이 한 줄인지 봅니다.
- [관찰] 헤더 우측 컨트롤(Stepper · FloatingGuide 아이콘 버튼 · Chat 펼치기 버튼)은 **같은 높이**로 맞춘다 — 1920 36 / 1536 · 1300 32. 버튼은 정사각형(36×36 · 32×32)이고 안 아이콘 크기는 그대로. 템플릿 변수 `--scale-header-control`이 해상도에 따라 자동으로 바꾼다 (2026-12-18).
- [관찰] FloatingGuide 아이콘 버튼은 **수행(exec) 단계가 활성화되어 있으면 미노출**한다. 템플릿 `setStepper`가 단계에 따라 자동으로 숨기고 보인다 (2026-12-18).
- [관찰] 홈 Header/Tab 오른쪽 `Button/ArrowCircle`(+)을 눌러 전체 사업기회가 열리면(× 아이콘) 아이콘 색은 `Neutral/700` — 왼쪽 이동 버튼(‹ ›) 활성 색과 같게 둡니다. 닫힘(+)은 `Neutral/600` (2026-12-18).
- [관찰] 홈에서 사업기회(탭)를 고른 뒤 설정으로 들어가면 설정 화면 Header/Tit의 사업기회 번호 · 이름은 홈에서 고른 사업기회와 같아야 합니다 (대표 · 종속 · 일반 모두, 2026-12-18).
- [관찰] 홈 Header/Tab 전체 사업기회 패널 칩 `Header/Tab/Chip` (Figma 2181:625759, Hover 상태 추가 2026-12-18): Normal 바탕 `Common/100` · Stroke `Neutral/200` · 글자 B4 Medium `Neutral/800` → **Hover 바탕 `Primary/20`**(Stroke 그대로, 고르는 중) → Active 바탕 `Primary/20` · Stroke `Primary/500` · 글자 SemiBold `Primary/500`. 칩 끝 숫자는 Bold.
- [관찰] 칩을 고르는 동안(마우스 올림)은 Hover를 보여 주고, 누르면 바로 Active로 바뀌고 칩 패널을 접으며 곧바로 그 사업기회 탭으로 이동합니다. 대기 시간 없음 (2026-12-18).
- [관찰] 홈 Header/Tab 사업기회 탭: 대표 탭에만 「대표」 Tag, 종속 탭은 Tag 없음. 탭을 누르면 Header/Tit 번호 · 이름도 그 사업기회로 바뀝니다 (2026-12-17).
- [관찰] Header/Tab 가로 넘김: 드래그로 넘기고 놓으면 관성으로 이어서 이동, 세로 휠은 가로로. 넘치는 쪽 페이드, 탭이 다 보이면 이동 버튼 비활성 (2026-12-17).
- [관찰] 설정 화면(권한 및 메일 · 단계・점검항목 · PM Monthly · 대표 사업기회)은 「설정」 제목 · 뒤로 버튼 · 설정 탭의 위치 · 크기를 해상도별로 같게 둡니다 (1536 · 1300 안쪽 여백 16, 크기 유지). 탭을 옮겨도 헤더가 흔들리지 않게 (2026-12-18).
- 그 밖의 규칙 `[확인 필요]`

## 3. HTML

`[확인 필요: 퍼블리싱 클래스 규칙 확정]` — DESIGN.md 확인 필요 표 「HTML 클래스 규칙」

<!-- figma-sync:start -->
## Figma 컴포넌트 매핑 (자동 생성)

> `scripts/sync_components.py`가 Figma Design Library(v2.0) 추출본(`design-system/figma/components.json`, 2026-12-11)으로 만든 구역입니다. 직접 고치지 말고 Figma를 고친 뒤 다시 추출합니다.
> 🔒 = 단독으로 쓰지 않는 내부 부품(Item · .Base). 화면에는 상위 컴포넌트 인스턴스를 씁니다.

| 컴포넌트 | 변형 | 속성 (Variant · 그 밖의 속성) | Figma |
|---|---|---|---|
| `Header/ButtonArea` | 2 | `Property 1`: `Default` · `dropdown`<br>`label`(문구), `Show Icon-info`(표시), `버전`(문구) | [12882:225669](https://www.figma.com/design/QdSoU2FW4XqAOUNUerpOLv/?node-id=12882-225669) |
| 🔒 `Header/Item/Tab` | 2 | `Status`: `true` · `false`<br>`Bottom Divider`(표시), `Right Divider`(표시) | [12887:244406](https://www.figma.com/design/QdSoU2FW4XqAOUNUerpOLv/?node-id=12887-244406) |
| 🔒 `Header/Item/Tab/Text` | 2 | `Status`: `true` · `false`<br>`ㄴIcon`(아이콘 교체), `text-on`(문구), `text-off`(문구), `Show Icon`(표시) | [12887:244420](https://www.figma.com/design/QdSoU2FW4XqAOUNUerpOLv/?node-id=12887-244420) |
| `Header/Tab` | 4 | `Count`: `1` · `2` · `3` · `4`<br>`SummaryBtn`(표시) | [12887:244443](https://www.figma.com/design/QdSoU2FW4XqAOUNUerpOLv/?node-id=12887-244443) |
| `Header/ActionBtn (new)` | 1 | — | [12887:245354](https://www.figma.com/design/QdSoU2FW4XqAOUNUerpOLv/?node-id=12887-245354) |
| `Header/Tit` | 1 | `Chat Btn`(표시) | [12887:245306](https://www.figma.com/design/QdSoU2FW4XqAOUNUerpOLv/?node-id=12887-245306) |
<!-- figma-sync:end -->
