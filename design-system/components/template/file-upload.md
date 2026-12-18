# Component Contract · FileUpload

> 기준: [docs/DESIGN_LIBRARY.md](../../../docs/DESIGN_LIBRARY.md) · Figma Design Library(v2.0) › 🛠️ Component
> 값이 이 문서와 다르면 `DESIGN_LIBRARY.md`를 따릅니다. `[확인 필요]`는 아직 정해지지 않은 항목이며 임의로 채우지 않습니다.

## 1. 언제 쓰는가

첨부 파일을 올리거나 목록으로 보여 줄 때 씁니다. **[관찰]** (screens/[수행RM] 확정 화면 기준, 2026-12-18)

## 2. 규칙

### 확정 화면 기준 사용 규칙 (screens/[수행RM] 설정 4화면 · 2026-12-18) [관찰]

- Active=true · horizontal: 바탕 `Primary/20` · `Primary/300` 점선 · 12R · 8/12 (PM Monthly 메일 모달).
- 파일 항목(`FileUpload-Item-List`): Common/100 · Neutral/150 선, 파일명 말줄임 + 확장자 고정.
- 목록이 넘치면 높이 고정 + 세로 스크롤(Library `Scroll`).

## 3. HTML

`[확인 필요: 퍼블리싱 클래스 규칙 확정]` — DESIGN.md 확인 필요 표 「HTML 클래스 규칙」

<!-- figma-sync:start -->
## Figma 컴포넌트 매핑 (자동 생성)

> `scripts/sync_components.py`가 Figma Design Library(v2.0) 추출본(`design-system/figma/components.json`, 2026-12-11)으로 만든 구역입니다. 직접 고치지 말고 Figma를 고친 뒤 다시 추출합니다.
> 🔒 = 단독으로 쓰지 않는 내부 부품(Item · .Base). 화면에는 상위 컴포넌트 인스턴스를 씁니다.

| 컴포넌트 | 변형 | 속성 (Variant · 그 밖의 속성) | Figma |
|---|---|---|---|
| `FileUpload` | 3 | `Active`: `false` · `true`<br>`Direction`: `vertical` · `horizontal` · `normal` | [12882:225355](https://www.figma.com/design/QdSoU2FW4XqAOUNUerpOLv/?node-id=12882-225355) |
| 🔒 `FileUpload/Item/List` | 2 | `Status`: `normal` · `disabled` | [12882:225784](https://www.figma.com/design/QdSoU2FW4XqAOUNUerpOLv/?node-id=12882-225784) |
<!-- figma-sync:end -->
