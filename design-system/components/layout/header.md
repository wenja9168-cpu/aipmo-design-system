# Component Contract · Header (Header/Tit · Header/Tab)

> 기준: [docs/DESIGN_LIBRARY.md](../../../docs/DESIGN_LIBRARY.md) · Figma Design Library(v2.0) › 🛠️ Component
> 값이 이 문서와 다르면 `DESIGN_LIBRARY.md`를 따릅니다. `[확인 필요]`는 아직 정해지지 않은 항목이며 임의로 채우지 않습니다.

## 1. 언제 쓰는가

`[확인 필요]` — `DESIGN_LIBRARY.md` 해당 절과 디자인 검토 후 작성합니다.

## 2. 규칙

- `Header/Tab` 왼쪽 버튼 영역처럼 **Result Container 모서리에 붙는 요소**는 고정 반경 대신 컨테이너와 같은 `Scale/radius/container`(CSS `--scale-radius-container`: 1920 **24** · 1536 **16** · 1300 **16**)를 씁니다. 고정 24를 쓰면 1536 · 1300에서 컨테이너 곡선과 겹쳐 선이 두 겹으로 보입니다 (2026-12-18 · 수행RM 홈). **[관찰]**
- 해상도별 확인은 1920 · 1536 · 1300 캡처를 3배로 확대해 곡선이 한 줄인지 봅니다.
- [관찰] 헤더 우측 컨트롤(Stepper · FloatingGuide 아이콘 버튼 · Chat 펼치기 버튼)은 **같은 높이**로 맞춘다 — 1920 36 / 1536 · 1300 32. 버튼은 정사각형(36×36 · 32×32)이고 안 아이콘 크기는 그대로. 템플릿 변수 `--scale-header-control`이 해상도에 따라 자동으로 바꾼다 (2026-12-18).
- [관찰] FloatingGuide 아이콘 버튼은 **수행(exec) 단계가 활성화되어 있으면 미노출**한다. 템플릿 `setStepper`가 단계에 따라 자동으로 숨기고 보인다 (2026-12-18).
- [관찰] 홈 Header/Tab(열린 사업기회 탭)의 **오른쪽 + 버튼 영역**은 왼쪽 이동 버튼 영역(‹ | ›)과 좌우 대칭인 별도 구역으로 둡니다: White · 2.5 White stroke · Inner Shadow · 바깥 Shadow(Figma 2181:626113과 같은 값)로 탭 목록과 나누고, 오른쪽 위 `Scale/radius/container`, 왼쪽 아래 10 역라운드, 영역 54 = 왼쪽 10 + `Button/ArrowCircle` 28 + 오른쪽 16. 탭 목록 끝에 같은 폭의 여백을 둬 마지막 탭이 가려지지 않게 합니다. 흰 그라데이션 Fade로 경계를 흐리게 하지 않습니다 (2026-12-18).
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
