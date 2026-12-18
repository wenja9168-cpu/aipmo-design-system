# Component Contract · Stepper

> 기준: [docs/DESIGN_LIBRARY.md](../../../docs/DESIGN_LIBRARY.md) · Figma Design Library(v2.0) › 🛠️ Component
> 값이 이 문서와 다르면 `DESIGN_LIBRARY.md`를 따릅니다. `[확인 필요]`는 아직 정해지지 않은 항목이며 임의로 채우지 않습니다.

## 1. 언제 쓰는가

헤더 우측에서 사업 단계(영업 · 입찰 · 계약 · 수행)의 현재 위치를 보여 줄 때 씁니다. **[관찰]** (screens/[수행RM] 확정 화면 기준, 2026-12-18)

## 2. 규칙

### 확정 화면 기준 사용 규칙 (screens/[수행RM] 설정 4화면 · 2026-12-18) [관찰]

- Active는 한 단계에만. 지나간 단계를 Pending으로 두지 않습니다 (README §4).
- 헤더 우측 Stepper(large) 높이는 `--scale-header-control`(1920 36 · 1536 · 1300 32)로 FloatingGuide 아이콘 버튼 · Chat 펼치기 버튼과 같게 자동 조정합니다 ([header.md](../layout/header.md)).
- 수행RM 화면은 Stepper 전체를 누를 수 없게(disabled) 둡니다 (PM Monthly 2026-12-11).


## 3. HTML

`[확인 필요: 퍼블리싱 클래스 규칙 확정]` — DESIGN.md 확인 필요 표 「HTML 클래스 규칙」

<!-- figma-sync:start -->
## Figma 컴포넌트 매핑 (자동 생성)

> `scripts/sync_components.py`가 Figma Design Library(v2.0) 추출본(`design-system/figma/components.json`, 2026-12-11)으로 만든 구역입니다. 직접 고치지 말고 Figma를 고친 뒤 다시 추출합니다.
> 🔒 = 단독으로 쓰지 않는 내부 부품(Item · .Base). 화면에는 상위 컴포넌트 인스턴스를 씁니다.

| 컴포넌트 | 변형 | 속성 (Variant · 그 밖의 속성) | Figma |
|---|---|---|---|
| 🔒 `.Base/Stepper/Item/NumCircle` | 2 | `Disabled`: `true` · `false`<br>`Num-text`(문구) | [12887:246009](https://www.figma.com/design/QdSoU2FW4XqAOUNUerpOLv/?node-id=12887-246009) |
| `Stepper(large)` | 9 | `Type`: `2.0` · `1.5`<br>`Step`: `1` · `4` · `3`<br>`State`: `영업` · `입찰` · `계약` · `수행`<br>`Active`: `true` · `false` | [12887:246016](https://www.figma.com/design/QdSoU2FW4XqAOUNUerpOLv/?node-id=12887-246016) |
| `Stepper(small)` | 4 | `Type`: `수행` · `영업` · `입찰` · `계약` | [12887:246091](https://www.figma.com/design/QdSoU2FW4XqAOUNUerpOLv/?node-id=12887-246091) |
| 🔒 `Stepper/Item/Small` | 10 | `Position`: `first` · `middle` · `end`<br>`Step`: `1` · `2` · `3` · `4`<br>`Expand`: `false` · `true`<br>`Pending`: `true` · `false` | [12887:246129](https://www.figma.com/design/QdSoU2FW4XqAOUNUerpOLv/?node-id=12887-246129) |
| 🔒 `Stepper/Item/Large` | 13 | `Position`: `first` · `middle` · `end`<br>`Step`: `1` · `2` · `3` · `4`<br>`Expand`: `false` · `true`<br>`Pending`: `true` · `false`<br>`Disabled`: `true` · `false` | [12887:246246](https://www.figma.com/design/QdSoU2FW4XqAOUNUerpOLv/?node-id=12887-246246) |
<!-- figma-sync:end -->
