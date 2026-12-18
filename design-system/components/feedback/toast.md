# Component Contract · Toast

> 기준: [docs/DESIGN_LIBRARY.md](../../../docs/DESIGN_LIBRARY.md) · Figma Design Library(v2.0) › 🛠️ Component
> 값이 이 문서와 다르면 `DESIGN_LIBRARY.md`를 따릅니다. `[확인 필요]`는 아직 정해지지 않은 항목이며 임의로 채우지 않습니다.

## 1. 언제 쓰는가

한 문장 안내 · 완료 알림(저장 · 반영 · 이동 안내)에 씁니다. 30자를 넘으면 Alert. **[관찰]** (screens/[수행RM] 확정 화면 기준, 2026-12-18)

## 2. 규칙

- 한 문장 안내 · 완료 알림에 씁니다. 문구는 1줄 **30자 이내**(공백 포함)로 씁니다.
- 30자를 넘는 안내 · 완료 문구는 Toast 대신 Alert로 띄웁니다. Alert는 하단 CTA 필수라 안내만 하면 [확인] 1개를 둡니다 ([modal.md](modal.md)).
- 너비 580px 고정, Container 상단 10px 가로 중앙 (DESIGN_LIBRARY §4.6).
- 그 밖의 규칙 `[확인 필요]`

## 3. HTML

`[확인 필요: 퍼블리싱 클래스 규칙 확정]` — DESIGN.md 확인 필요 표 「HTML 클래스 규칙」

<!-- figma-sync:start -->
## Figma 컴포넌트 매핑 (자동 생성)

> `scripts/sync_components.py`가 Figma Design Library(v2.0) 추출본(`design-system/figma/components.json`, 2026-12-11)으로 만든 구역입니다. 직접 고치지 말고 Figma를 고친 뒤 다시 추출합니다.
> 🔒 = 단독으로 쓰지 않는 내부 부품(Item · .Base). 화면에는 상위 컴포넌트 인스턴스를 씁니다.

| 컴포넌트 | 변형 | 속성 (Variant · 그 밖의 속성) | Figma |
|---|---|---|---|
| `Toast` | 4 | `Status`: `error` · `success`<br>`Mode`: `light` · `dark`<br>`Text`(문구), `Suffix`(표시) | [9804:17511](https://www.figma.com/design/QdSoU2FW4XqAOUNUerpOLv/?node-id=9804-17511) |
<!-- figma-sync:end -->
