# Component Contract · Floating · FloatingGuide

> 기준: [docs/DESIGN_LIBRARY.md](../../../docs/DESIGN_LIBRARY.md) · Figma Design Library(v2.0) › 🛠️ Component
> 값이 이 문서와 다르면 `DESIGN_LIBRARY.md`를 따릅니다. `[확인 필요]`는 아직 정해지지 않은 항목이며 임의로 채우지 않습니다.

## 1. 언제 쓰는가

Floating/Bar: 화면 주요 결정(선택 + 합계 + 실행)을 Result Container 하단에 모을 때. FloatingGuide: 영업 · 입찰 · 계약 단계 안내. **[관찰]** (screens/[수행RM] 확정 화면 기준, 2026-12-18)

## 2. 규칙

### 확정 화면 기준 사용 규칙 (screens/[수행RM] 설정 4화면 · 2026-12-18) [관찰]

- `Floating/Bar`는 Result Container 하단에 고정. 강조 수치만 Primary, 기준 수치는 Assistive. 화면의 주요 결정(대표 선택 + 합계 + 실행)을 모을 때 씁니다 (README §4).
- `FloatingGuide/ActionBtn`(헤더 우측 아이콘 버튼)은 **수행 단계에서 숨기고** 영업 · 입찰 · 계약에서 보입니다. 크기는 `--scale-header-control`(1920 36 · 1536 · 1300 32)로 Stepper와 같게 (2026-12-18, [header.md](../layout/header.md)).


## 3. HTML

`[확인 필요: 퍼블리싱 클래스 규칙 확정]` — DESIGN.md 확인 필요 표 「HTML 클래스 규칙」

<!-- figma-sync:start -->
## Figma 컴포넌트 매핑 (자동 생성)

> `scripts/sync_components.py`가 Figma Design Library(v2.0) 추출본(`design-system/figma/components.json`, 2026-12-11)으로 만든 구역입니다. 직접 고치지 말고 Figma를 고친 뒤 다시 추출합니다.
> 🔒 = 단독으로 쓰지 않는 내부 부품(Item · .Base). 화면에는 상위 컴포넌트 인스턴스를 씁니다.

| 컴포넌트 | 변형 | 속성 (Variant · 그 밖의 속성) | Figma |
|---|---|---|---|
| `Floating/Download` | 1 | — | [12882:225911](https://www.figma.com/design/QdSoU2FW4XqAOUNUerpOLv/?node-id=12882-225911) |
| `Floating/Bar` | 2 | `Type`: `CheckBox` · `Btn`<br>`Value`(문구), `Prefix-Icon`(아이콘 교체), `Show Title`(표시), `Prefix icon`(표시), `Title`(문구), `Validation`(문구) | [12882:225720](https://www.figma.com/design/QdSoU2FW4XqAOUNUerpOLv/?node-id=12882-225720) |
| `Floating/Reference` | 2 | `Type`: `data` · `empty-fit` | [12882:225977](https://www.figma.com/design/QdSoU2FW4XqAOUNUerpOLv/?node-id=12882-225977) |
| `FloatingGuide/ActionBtn` | 3 | `Active`: `true` · `false`<br>`Focused`: `true` · `false` | [12887:230644](https://www.figma.com/design/QdSoU2FW4XqAOUNUerpOLv/?node-id=12887-230644) |
| `FloatingGuide/Popup` | 3 | `Expand`: `true` · `false`<br>`Status`: `detail` · `full` | [12887:230705](https://www.figma.com/design/QdSoU2FW4XqAOUNUerpOLv/?node-id=12887-230705) |
| 🔒 `.Base/FloatingGuide/Item/List` | 2 | `Active`: `false` · `true`<br>`Text`(문구) | [12887:231754](https://www.figma.com/design/QdSoU2FW4XqAOUNUerpOLv/?node-id=12887-231754) |
| 🔒 `Floating/Item/List` | 1 | — | [12882:227174](https://www.figma.com/design/QdSoU2FW4XqAOUNUerpOLv/?node-id=12882-227174) |
| 🔒 `Floating/Item/Header` | 1 | `Title`(문구) | [12882:225947](https://www.figma.com/design/QdSoU2FW4XqAOUNUerpOLv/?node-id=12882-225947) |
<!-- figma-sync:end -->
