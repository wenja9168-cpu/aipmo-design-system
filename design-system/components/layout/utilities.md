# Component Contract · Utilities (Divider · Drag · Scroll · Gradient)

> 기준: [docs/DESIGN_LIBRARY.md](../../../docs/DESIGN_LIBRARY.md) · Figma Design Library(v2.0) › 🛠️ Component
> 값이 이 문서와 다르면 `DESIGN_LIBRARY.md`를 따릅니다. `[확인 필요]`는 아직 정해지지 않은 항목이며 임의로 채우지 않습니다.

## 1. 언제 쓰는가

Divider(영역 구분) · Drag(Result ↔ Chat 너비 조절) · Scroll(모든 스크롤바) · Gradient(AI 표현)에 씁니다. **[관찰]** (screens/[수행RM] 확정 화면 기준, 2026-12-18)

## 2. 규칙

- **[절대 규칙] 스크롤바는 Library `Scroll`(Figma 676:8539)만 쓴다 (2026-12-18)**: bar 4px · radius full · `Transparent/Primary/400/6%` 위 `Neutral/250`, 주변 4px 여백. **track(스크롤 영역)에는 선 · 배경을 넣지 않는다.** 모달 · 팝업 · 표 · 목록 모두 같은 모양이고, `scrollbar-width:thin` · `scrollbar-color`(Chrome에서 쓰면 브라우저 기본 모양 + 영역 선이 나옴)나 임의 너비 · 색을 쓰지 않는다. 컨펌 파일은 `link_confirm.py`가 `scrollStd` 블록으로 넣는다. 숨김(Result Container · 드롭다운 메뉴)과 Chat 위치(우측 8px)만 예외.
- **[절대 규칙] 전체 스크롤 막대 미노출 (2026-12-18)**: 화면(페이지 · `lx-main`) · Result Container · 모달 전체(`Popup` · `Popup__body` · `Popup__content`)를 넘기는 스크롤은 막대를 숨긴다(스크롤 기능은 유지). 막대는 표 · 목록 · 입력(textarea) · 드롭다운 메뉴 · Chat처럼 **콘텐츠 상자 안 스크롤에만** 보인다. 스크롤 상자가 겹치면 안쪽 1개만 보인다(예: `Popup-Table__wrap` 숨김, `Popup-Table__scroll` 노출). 불필요한 스크롤 막대를 늘리지 않는다.
- **[절대 규칙] 스크롤 내용은 상자 안에서 자른다 (2026-12-18)**: 여백 · 테두리가 있는 상자 자체를 스크롤시키지 않는다. 상자는 여백 · 테두리를 두고 `overflow:hidden`, 안쪽 감싼 요소가 스크롤한다(예: `.Pick__scroll{flex:1;min-height:0;overflow:auto}`). 상자 자체가 스크롤하면 고정 머리글 위 · 마지막 행 아래 여백으로 행이 비친다. 모달 작업 때는 표를 끝까지 내려 스크린샷으로 확인한다.

`[확인 필요]`
- Result Container(세로 스크롤): 높이가 길어지면 스크롤은 되지만 **우측 스크롤바는 보이지 않게** 한다 — `.ResultContainer{scrollbar-width:none}` · `.ResultContainer::-webkit-scrollbar{display:none}` (2026-12-18). Chat · 테이블 · 팝업 스크롤바는 기존 규칙 그대로. **[관찰]**

## 3. HTML

`[확인 필요: 퍼블리싱 클래스 규칙 확정]` — DESIGN.md 확인 필요 표 「HTML 클래스 규칙」

<!-- figma-sync:start -->
## Figma 컴포넌트 매핑 (자동 생성)

> `scripts/sync_components.py`가 Figma Design Library(v2.0) 추출본(`design-system/figma/components.json`, 2026-12-11)으로 만든 구역입니다. 직접 고치지 말고 Figma를 고친 뒤 다시 추출합니다.
> 🔒 = 단독으로 쓰지 않는 내부 부품(Item · .Base). 화면에는 상위 컴포넌트 인스턴스를 씁니다.

| 컴포넌트 | 변형 | 속성 (Variant · 그 밖의 속성) | Figma |
|---|---|---|---|
| `Gradient` | 1 | — | [6267:26023](https://www.figma.com/design/QdSoU2FW4XqAOUNUerpOLv/?node-id=6267-26023) |
| `Divider` | 7 | `Type`: `linear` · `dash`<br>`Direction`: `vertical` · `horizontal`<br>`Color`: `gray` · `light-gray` · `dark-gray` | [667:5276](https://www.figma.com/design/QdSoU2FW4XqAOUNUerpOLv/?node-id=667-5276) |
| `Drag` | 1 | — | [2155:2746](https://www.figma.com/design/QdSoU2FW4XqAOUNUerpOLv/?node-id=2155-2746) |
| `Scroll` | 1 | — | [676:8539](https://www.figma.com/design/QdSoU2FW4XqAOUNUerpOLv/?node-id=676-8539) |
| `Scroll/Btn/Arrow` | 2 | `Reverse`: `true` · `false` | [8650:113405](https://www.figma.com/design/QdSoU2FW4XqAOUNUerpOLv/?node-id=8650-113405) |
| `drag` | 1 | — | [11697:79547](https://www.figma.com/design/QdSoU2FW4XqAOUNUerpOLv/?node-id=11697-79547) |
<!-- figma-sync:end -->
