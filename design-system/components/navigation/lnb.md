# Component Contract · Lnb

> 기준: [docs/DESIGN_LIBRARY.md](../../../docs/DESIGN_LIBRARY.md) · Figma Design Library(v2.0) › 🛠️ Component
> 값이 이 문서와 다르면 `DESIGN_LIBRARY.md`를 따릅니다. `[확인 필요]`는 아직 정해지지 않은 항목이며 임의로 채우지 않습니다.

## 1. 언제 쓰는가

`[확인 필요]` — `DESIGN_LIBRARY.md` 해당 절과 디자인 검토 후 작성합니다.

## 2. 규칙

- **해상도별 커스텀 컴포넌트**입니다 (2026-12-12 확정). 1920 · 1536 · 1300마다 디자인이 따로 정의되어 있으며, 화면에서는 해당 해상도의 `Breakpoint` 변형을 그대로 씁니다. 다른 해상도 변형을 늘이거나 줄여 쓰지 않습니다.
- 폭은 `Scale/lnb/fold` · `Scale/lnb/expand`, 해상도별 패딩 · 간격 · 사업기회 관리 배치(1300은 세로 목록)는 [DESIGN_LIBRARY.md §4.1 LNB 해상도별](../../../docs/DESIGN_LIBRARY.md#41-layout) 표를 따릅니다.
- 패널 배경은 쓰지 않습니다 (Figma 1536 · 1300 변형의 Primary/20 · 12R 배경은 화면에서 제외).
- 그 밖의 사용 규칙: `[확인 필요]`

## 3. HTML

`[확인 필요: 퍼블리싱 클래스 규칙 확정]` — DESIGN.md 확인 필요 표 「HTML 클래스 규칙」

<!-- figma-sync:start -->
## Figma 컴포넌트 매핑 (자동 생성)

> `scripts/sync_components.py`가 Figma Design Library(v2.0) 추출본(`design-system/figma/components.json`, 2026-12-11)으로 만든 구역입니다. 직접 고치지 말고 Figma를 고친 뒤 다시 추출합니다.
> 🔒 = 단독으로 쓰지 않는 내부 부품(Item · .Base). 화면에는 상위 컴포넌트 인스턴스를 씁니다.

| 컴포넌트 | 변형 | 속성 (Variant · 그 밖의 속성) | Figma |
|---|---|---|---|
| `Lnb` | 6 | `Expand`: `true` · `false`<br>`Breakpoint`: `1920` · `1300` · `1536` | [672:5540](https://www.figma.com/design/QdSoU2FW4XqAOUNUerpOLv/?node-id=672-5540) |
| 🔒 `Lnb/SelectBox/Item` | 3 | `Active`: `false` · `true`<br>`Selected`: `true` · `false`<br>`Text`(문구), `Trigger`(표시), `Prefix-Icon-10`(아이콘 교체), `Prefix-10`(표시), `Prefix-8`(표시), `Prefix-Icon-8`(아이콘 교체), `Value`(문구), `Show Value`(표시) | [5800:38818](https://www.figma.com/design/QdSoU2FW4XqAOUNUerpOLv/?node-id=5800-38818) |
| 🔒 `Lnb/Menu/Project` | 2 | `Selected`: `false` · `true`<br>`Text`(문구) | [3054:28143](https://www.figma.com/design/QdSoU2FW4XqAOUNUerpOLv/?node-id=3054-28143) |
| 🔒 `Lnb/Menu/Button/Icon` | 3 | `Active`: `hover` · `active` · `normal`<br>`Icon`(아이콘 교체) | [9262:66704](https://www.figma.com/design/QdSoU2FW4XqAOUNUerpOLv/?node-id=9262-66704) |
| 🔒 `Lnb/SelectBox` | 1 | — | [5800:38795](https://www.figma.com/design/QdSoU2FW4XqAOUNUerpOLv/?node-id=5800-38795) |
| 🔒 `Lnb/Menu/Management` | 2 | `Active`: `true` · `false`<br>`Text`(문구), `Prefix-Icon`(아이콘 교체) | [6648:152966](https://www.figma.com/design/QdSoU2FW4XqAOUNUerpOLv/?node-id=6648-152966) |
| 🔒 `Lnb/SCM/list` | 1 | `사업단계`(표시), `사업단계 Text`(문구), `Title`(표시), `Title Text`(문구), `icon`(표시), `list1`(표시), `Text1`(문구), `list2`(표시), `Text2`(문구), `list3`(표시), `Text3`(문구), `list4`(표시), `Text4`(문구), `Text5`(문구), `list6`(표시), `list5`(표시), `Text6`(문구), `list7`(표시), `Text7`(문구), `list8`(표시), `Text8`(문구), `담당`(표시), `담당자`(문구), `list_set1`(표시) | [4984:90149](https://www.figma.com/design/QdSoU2FW4XqAOUNUerpOLv/?node-id=4984-90149) |
<!-- figma-sync:end -->
