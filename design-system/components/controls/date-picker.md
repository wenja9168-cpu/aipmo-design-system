# Component Contract · DatePicker

> 기준: [docs/DESIGN_LIBRARY.md](../../../docs/DESIGN_LIBRARY.md) · Figma Design Library(v2.0) › 🛠️ Component
> 값이 이 문서와 다르면 `DESIGN_LIBRARY.md`를 따릅니다. `[확인 필요]`는 아직 정해지지 않은 항목이며 임의로 채우지 않습니다.

## 1. 언제 쓰는가

날짜 · 기간 입력(수행기간 · 기준일)에 씁니다. 기간은 Multi DatePicker. **[관찰]** (screens/[수행RM] 확정 화면 기준, 2026-12-18)

## 2. 규칙

- 기간 입력은 Multi DatePicker(`Input/Multi`)를 씁니다. Single 두 개를 나열하지 않습니다. 표 안은 `small`.
- 변경 감지 칸(Stroke `Red/400` + red dot)과 감지 → 직접 수정 시 반영 상태 전환은 [input.md](input.md) §2를 따릅니다. red dot 윗선은 달력 아이콘 윗선에 맞춥니다 (Figma 34:738127). **[관찰]**
- 그 밖의 규칙 `[확인 필요]`

## 3. HTML

`[확인 필요: 퍼블리싱 클래스 규칙 확정]` — DESIGN.md 확인 필요 표 「HTML 클래스 규칙」

<!-- figma-sync:start -->
## Figma 컴포넌트 매핑 (자동 생성)

> `scripts/sync_components.py`가 Figma Design Library(v2.0) 추출본(`design-system/figma/components.json`, 2026-12-11)으로 만든 구역입니다. 직접 고치지 말고 Figma를 고친 뒤 다시 추출합니다.
> 🔒 = 단독으로 쓰지 않는 내부 부품(Item · .Base). 화면에는 상위 컴포넌트 인스턴스를 씁니다.

| 컴포넌트 | 변형 | 속성 (Variant · 그 밖의 속성) | Figma |
|---|---|---|---|
| `DatePicker` | 3 | `Type`: `single` · `multi`<br>`View`: `calendar` · `grid` | [2627:7445](https://www.figma.com/design/QdSoU2FW4XqAOUNUerpOLv/?node-id=2627-7445) |
| 🔒 `DatePicker/Item/Day` | 4 | `Disabled`: `true` · `false`<br>`Selected`: `true` · `false`<br>`Active`: `true` · `false`<br>`Num`(문구), `Dotpoint`(표시) | [1541:1328](https://www.figma.com/design/QdSoU2FW4XqAOUNUerpOLv/?node-id=1541-1328) |
<!-- figma-sync:end -->
