# Component Contract · ToggleSwitch

> 기준: [docs/DESIGN_LIBRARY.md](../../../docs/DESIGN_LIBRARY.md) · Figma Design Library(v2.0) › 🛠️ Component
> 값이 이 문서와 다르면 `DESIGN_LIBRARY.md`를 따릅니다. `[확인 필요]`는 아직 정해지지 않은 항목이며 임의로 채우지 않습니다.

## 1. 언제 쓰는가

설정을 켜고 끄는 즉시 적용 항목(통합 활성화 · 설정 On/Off)에 씁니다. **[관찰]**

## 2. 규칙

### 확정 화면 기준 사용 규칙 (screens/[수행RM] 설정 4화면 · 2026-12-18) [관찰]

- 누르면 **즉시 적용**합니다. 별도 [저장] 버튼과 함께 쓰지 않습니다 (README §4).
- 바꿀 수 없는 상태(권한 없음 · 통합 이후 해제 불가)는 Switch를 비활성으로 두고 이유를 툴팁 · 옆 안내 문구로 알려 줍니다 — 「통합 활성화는 PMO만 설정할 수 있습니다.」 · 「통합 이후에는 비활성화할 수 없습니다.」 (대표 사업기회 통합 활성화).


## 3. HTML

`[확인 필요: 퍼블리싱 클래스 규칙 확정]` — DESIGN.md 확인 필요 표 「HTML 클래스 규칙」

<!-- figma-sync:start -->
## Figma 컴포넌트 매핑 (자동 생성)

> `scripts/sync_components.py`가 Figma Design Library(v2.0) 추출본(`design-system/figma/components.json`, 2026-12-11)으로 만든 구역입니다. 직접 고치지 말고 Figma를 고친 뒤 다시 추출합니다.
> 🔒 = 단독으로 쓰지 않는 내부 부품(Item · .Base). 화면에는 상위 컴포넌트 인스턴스를 씁니다.

| 컴포넌트 | 변형 | 속성 (Variant · 그 밖의 속성) | Figma |
|---|---|---|---|
| `ToggleSwitch` | 8 | `Size`: `medium` · `large`<br>`Status`: `true` · `false`<br>`Disabled`: `true` · `false` | [1001:662](https://www.figma.com/design/QdSoU2FW4XqAOUNUerpOLv/?node-id=1001-662) |
<!-- figma-sync:end -->
