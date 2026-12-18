# Component Contract · CheckBox

> 기준: [docs/DESIGN_LIBRARY.md](../../../docs/DESIGN_LIBRARY.md) · Figma Design Library(v2.0) › 🛠️ Component
> 값이 이 문서와 다르면 `DESIGN_LIBRARY.md`를 따릅니다. `[확인 필요]`는 아직 정해지지 않은 항목이며 임의로 채우지 않습니다.

## 1. 언제 쓰는가

다중 선택(여러 건 대상 작업: 편집 · 삭제, 구성원 여러 명 지정)에 씁니다. 단일 선택은 Radio. **[관찰]**

## 2. 규칙

### 확정 화면 기준 사용 규칙 (screens/[수행RM] 설정 4화면 · 2026-12-18) [관찰]

- 여러 건을 대상으로 하는 작업에만 씁니다. 1건만 가능한 행동을 체크 선택에 연결하지 않습니다 (대표 사업기회).
- **한 테이블에 Radio와 함께 쓰지 않습니다.**
- 헤더 체크박스는 전체 · 일부(indeterminate) · 없음 3상태를 씁니다. 모달 「선택된 구성원」 2명 이상일 때 전체 선택 + 「선택 제외」도 같은 3상태 (권한 및 메일 설정, Figma 1548:524363).
- 체크로 행 전체가 선택되면 행 배경 `Bg/Table/Selected` + 셀 글자 weight 한 단계 ↑ (Regular → Medium → SemiBold → Bold, Tag · Badge · Chip · 버튼 · 입력 제외, 모달 표 포함) — [data-table.md](../data-display/data-table.md) §4.


## 3. HTML

`[확인 필요: 퍼블리싱 클래스 규칙 확정]` — DESIGN.md 확인 필요 표 「HTML 클래스 규칙」

<!-- figma-sync:start -->
## Figma 컴포넌트 매핑 (자동 생성)

> `scripts/sync_components.py`가 Figma Design Library(v2.0) 추출본(`design-system/figma/components.json`, 2026-12-11)으로 만든 구역입니다. 직접 고치지 말고 Figma를 고친 뒤 다시 추출합니다.
> 🔒 = 단독으로 쓰지 않는 내부 부품(Item · .Base). 화면에는 상위 컴포넌트 인스턴스를 씁니다.

| 컴포넌트 | 변형 | 속성 (Variant · 그 밖의 속성) | Figma |
|---|---|---|---|
| `CheckBox` | 21 | `Type`: `normal` · `primary` · `alternative`<br>`Size`: `large` · `medium` · `small`<br>`Disabled`: `true` · `false`<br>`Indeterminate`: `true` · `false`<br>`Selected`(표시) | [724:5174](https://www.figma.com/design/QdSoU2FW4XqAOUNUerpOLv/?node-id=724-5174) |
<!-- figma-sync:end -->
