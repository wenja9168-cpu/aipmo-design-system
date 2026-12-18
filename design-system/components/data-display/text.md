# Component Contract · Text · Bullet · List

> 기준: [docs/DESIGN_LIBRARY.md](../../../docs/DESIGN_LIBRARY.md) · Figma Design Library(v2.0) › 🛠️ Component
> 값이 이 문서와 다르면 `DESIGN_LIBRARY.md`를 따릅니다. `[확인 필요]`는 아직 정해지지 않은 항목이며 임의로 채우지 않습니다.

## 1. 언제 쓰는가

화면 · 컨테이너 안 제목과 번호 매긴 소제목, 불릿 설명에 씁니다. **[관찰]** (screens/[수행RM] 확정 화면 기준, 2026-12-18)

## 2. 규칙

### 확정 화면 기준 사용 규칙 (screens/[수행RM] 설정 4화면 · 2026-12-18) [관찰]

- `Text/Tit` 번호형: 번호(`Primary/500`) + 제목 T4-Semibold, 간격 4 — 「1 통합 정보」 · 「2 통합 대상 사업기회 목록」 (대표 사업기회).
- 제목 옆 총 건수는 세로 Divider(10) 뒤 「총 N건」, N은 `Primary/500`.
- 안내 불릿은 회색 `*`(Bullet) 허용 — 필수 표시 빨간 `*`와 구분 (권한 및 메일 설정 helptext).

## 3. HTML

`[확인 필요: 퍼블리싱 클래스 규칙 확정]` — DESIGN.md 확인 필요 표 「HTML 클래스 규칙」

<!-- figma-sync:start -->
## Figma 컴포넌트 매핑 (자동 생성)

> `scripts/sync_components.py`가 Figma Design Library(v2.0) 추출본(`design-system/figma/components.json`, 2026-12-11)으로 만든 구역입니다. 직접 고치지 말고 Figma를 고친 뒤 다시 추출합니다.
> 🔒 = 단독으로 쓰지 않는 내부 부품(Item · .Base). 화면에는 상위 컴포넌트 인스턴스를 씁니다.

| 컴포넌트 | 변형 | 속성 (Variant · 그 밖의 속성) | Figma |
|---|---|---|---|
| `List` | 1 | — | [4930:11762](https://www.figma.com/design/QdSoU2FW4XqAOUNUerpOLv/?node-id=4930-11762) |
| `Text/History` | 1 | `Name`(문구), `Time`(문구), `Text`(문구), `Show Divider`(표시), `Show text`(표시) | [5812:38959](https://www.figma.com/design/QdSoU2FW4XqAOUNUerpOLv/?node-id=5812-38959) |
| `Text/SearchData` | 1 | `Title`(문구), `Value`(문구) | [6006:11199](https://www.figma.com/design/QdSoU2FW4XqAOUNUerpOLv/?node-id=6006-11199) |
| `Bullet` | 5 | `Size`: `small` · `medium` · `large`<br>`type`: `dot` · `asterisk` | [7199:16695](https://www.figma.com/design/QdSoU2FW4XqAOUNUerpOLv/?node-id=7199-16695) |
| `Text/Date` | 2 | `Size`: `small` · `medium`<br>`Year 1`(문구), `Month 1`(문구), `Day 1`(문구), `Year 2`(문구), `Month 2`(문구), `Day 2`(문구), `Date 2`(표시) | [12178:225526](https://www.figma.com/design/QdSoU2FW4XqAOUNUerpOLv/?node-id=12178-225526) |
| `Treemenu` | 4 | `Level`: `1` · `2` · `3` · `4`<br>`ArrowBtn`(표시), `Title`(문구) | [12882:225374](https://www.figma.com/design/QdSoU2FW4XqAOUNUerpOLv/?node-id=12882-225374) |
| `Bullet/Dia` | 1 | — | [12887:243803](https://www.figma.com/design/QdSoU2FW4XqAOUNUerpOLv/?node-id=12887-243803) |
| `Bullet/Summary` | 1 | — | [12887:243806](https://www.figma.com/design/QdSoU2FW4XqAOUNUerpOLv/?node-id=12887-243806) |
| `Text/Tit` | 2 | `Size`: `large` · `medium` | [12887:243826](https://www.figma.com/design/QdSoU2FW4XqAOUNUerpOLv/?node-id=12887-243826) |
| `Text/Description` | 2 | `Type`: `regular` · `medium`<br>`Sub-text 01`(표시), `ㄴ Sub-text 01`(문구), `Divider`(표시), `Sub-text 02`(표시), `ㄴ Sub-text 02`(문구), `Show bullet`(표시) | [13341:244149](https://www.figma.com/design/QdSoU2FW4XqAOUNUerpOLv/?node-id=13341-244149) |
| `Text/SubTit` | 2 | `Size`: `medium` · `small` | [13369:265927](https://www.figma.com/design/QdSoU2FW4XqAOUNUerpOLv/?node-id=13369-265927) |

**Figma 설명**

- `Bullet`: ✅ 텍스트 앞뒤에 붙는 작은 표시 요소입니다.• dot large는 New 표시에만 사용합니다. 강조나 장식 용도로 쓰지 않습니다.• asterisk는 필수 항목 라벨에만 사용하고, 색은 Red로 고정합니다.• 텍스
<!-- figma-sync:end -->
