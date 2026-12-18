# Component Contract · Notification

> 기준: [docs/DESIGN_LIBRARY.md](../../../docs/DESIGN_LIBRARY.md) · Figma Design Library(v2.0) › 🛠️ Component
> 값이 이 문서와 다르면 `DESIGN_LIBRARY.md`를 따릅니다. `[확인 필요]`는 아직 정해지지 않은 항목이며 임의로 채우지 않습니다.

## 1. 언제 쓰는가

`[확인 필요]` — `DESIGN_LIBRARY.md` 해당 절과 디자인 검토 후 작성합니다.

## 2. 규칙

- 관련 콘텐츠 · 작업 영역 바로 위에 둡니다. 상태 아이콘과 문구를 함께 보여줍니다.
- **단일 안내 배너로만 씁니다.** 아이콘 + 안내 문구로 구성하고, 배너 안에 버튼 · 체크박스 · 변경 전후 목록을 넣지 않습니다.
- `Notification/Stack`은 사용하지 않습니다 (2026-12-18).
- 반영 · 유지처럼 사용자가 골라야 하는 행동은 배너 밖 버튼과 Modal(2버튼)로 처리합니다. 예: 변경 감지 배너 + 툴바 [변경 감지 반영] → 변경 항목 선택 Modal [현재 반영값 유지] / [선택 항목 반영].
- 그 밖의 규칙 `[확인 필요]`

## 3. HTML

`[확인 필요: 퍼블리싱 클래스 규칙 확정]` — DESIGN.md 확인 필요 표 「HTML 클래스 규칙」

<!-- figma-sync:start -->
## Figma 컴포넌트 매핑 (자동 생성)

> `scripts/sync_components.py`가 Figma Design Library(v2.0) 추출본(`design-system/figma/components.json`, 2026-12-11)으로 만든 구역입니다. 직접 고치지 말고 Figma를 고친 뒤 다시 추출합니다.
> 🔒 = 단독으로 쓰지 않는 내부 부품(Item · .Base). 화면에는 상위 컴포넌트 인스턴스를 씁니다.

| 컴포넌트 | 변형 | 속성 (Variant · 그 밖의 속성) | Figma |
|---|---|---|---|
| `Notification/Inline` | 4 | `Status`: `danger` · `info` · `warning` · `complete`<br>`Text`(문구) | [849:381](https://www.figma.com/design/QdSoU2FW4XqAOUNUerpOLv/?node-id=849-381) |
| `Notification/Ai` | 3 | `Type`: `pm` · `ai`<br>`Color`: `primary` · `purple` · `orange`<br>`Text`(문구) | [12887:243695](https://www.figma.com/design/QdSoU2FW4XqAOUNUerpOLv/?node-id=12887-243695) |
| `Notification/Stack` | 2 | `Status`: `warning` · `complete` | [13663:85412](https://www.figma.com/design/QdSoU2FW4XqAOUNUerpOLv/?node-id=13663-85412) |
<!-- figma-sync:end -->
