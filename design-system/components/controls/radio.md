# Component Contract · Radio

> 기준: [docs/DESIGN_LIBRARY.md](../../../docs/DESIGN_LIBRARY.md) · Figma Design Library(v2.0) › 🛠️ Component
> 값이 이 문서와 다르면 `DESIGN_LIBRARY.md`를 따릅니다. `[확인 필요]`는 아직 정해지지 않은 항목이며 임의로 채우지 않습니다.

## 1. 언제 쓰는가

단일 선택(목록에서 1건 고르기: 구성원 1명 지정, 사업기회 검색 단건 선택)에 씁니다. 다중 선택은 CheckBox. **[관찰]**

## 2. 규칙

### 확정 화면 기준 사용 규칙 (screens/[수행RM] 설정 4화면 · 2026-12-18) [관찰]

- 단일 선택에만 씁니다. 행의 **속성**(대표 · 기본값 등)은 Radio로 표현하지 않습니다 — 대표는 핀 버튼 + 「대표」 Tag (대표 사업기회).
- **[절대 규칙] Selected 모양은 Library `Radio`(Figma 1661:2164) 그대로 (2026-12-18)**: `Primary/500` 원 + 가운데 흰 점. 흰 점 지름 small 14 → 4 · medium 16 → 5 · large 18 → 6. Unselected는 흰 바탕 + `Neutral/250` 1px. 점 크기를 임의로 줄이거나 키우지 않는다 (권한 및 메일 설정 조직도 · 검색결과 표 점 4→5 · 5→6 수정).
- **한 테이블에 CheckBox와 함께 쓰지 않습니다.**
- Radio로 행이 선택되면 행 배경 `Bg/Table/Selected` + 셀 글자 weight 한 단계 ↑ (모달 표 포함) — [data-table.md](../data-display/data-table.md) §4.


## 3. HTML

`[확인 필요: 퍼블리싱 클래스 규칙 확정]` — DESIGN.md 확인 필요 표 「HTML 클래스 규칙」

<!-- figma-sync:start -->
## Figma 컴포넌트 매핑 (자동 생성)

> `scripts/sync_components.py`가 Figma Design Library(v2.0) 추출본(`design-system/figma/components.json`, 2026-12-11)으로 만든 구역입니다. 직접 고치지 말고 Figma를 고친 뒤 다시 추출합니다.
> 🔒 = 단독으로 쓰지 않는 내부 부품(Item · .Base). 화면에는 상위 컴포넌트 인스턴스를 씁니다.

| 컴포넌트 | 변형 | 속성 (Variant · 그 밖의 속성) | Figma |
|---|---|---|---|
| `Radio` | 12 | `Size`: `small` · `medium` · `large`<br>`Status`: `selected` · `unselected` · `disabled` · `disabled-selected` | [1661:2164](https://www.figma.com/design/QdSoU2FW4XqAOUNUerpOLv/?node-id=1661-2164) |
<!-- figma-sync:end -->
