# Component Contract · Notification

> 기준: [docs/DESIGN_LIBRARY.md](../../../docs/DESIGN_LIBRARY.md) · Figma Design Library(v2.0) › 🛠️ Component
> 값이 이 문서와 다르면 `DESIGN_LIBRARY.md`를 따릅니다. `[확인 필요]`는 아직 정해지지 않은 항목이며 임의로 채우지 않습니다.

## 1. 언제 쓰는가

관련 영역 바로 위에서 상태를 알릴 때(변경 감지 · 반영 완료 · 안내) 단일 배너로 씁니다. **[관찰]** (screens/[수행RM] 확정 화면 기준, 2026-12-18)

## 2. 규칙

- 관련 콘텐츠 · 작업 영역 바로 위에 둡니다. 상태 아이콘과 문구를 함께 보여줍니다.
- **단일 안내 배너로만 씁니다.** 아이콘 + 안내 문구로 구성하고, 배너 안에 버튼 · 체크박스 · 여러 건의 변경 목록을 넣지 않습니다 (Monthly 감지의 「변경 전 → 후」 한 줄은 허용, 아래 표).
- `Notification/Stack`은 사용하지 않습니다 (2026-12-18).
- 한 영역(탭)에는 배너를 **1건만** 노출합니다 — 반영 · 입력 후 안내가 있으면 그것을, 없으면 첫 미처리 감지 건. 저장하면 다음 건을 보여 줍니다 (단계・점검항목 Monthly 감지, 2026-12-18). **[관찰]**
- 반영 · 유지처럼 사용자가 골라야 하는 행동은 배너 밖에서 처리합니다 — 배너 밖 버튼 → Modal(2버튼), 또는 해당 칸을 직접 수정.
- Status: 변경 감지 · 확인 요청은 `warning`, 반영 완료는 `complete`. `complete` 아이콘은 라이브러리 원본 `Icon/Mono/Line/Alert/Check`(`Green/600`)를 씁니다. **[관찰]**
- **Monthly 감지 배너** (2026-12-18, Figma 1667:549500 · 1667:549630) **[관찰]**

| 상태 | Status | 문구 |
|---|---|---|
| 감지 | `warning` | 「Monthly 보고에서 {항목} 변경이 **감지**되어 적용되었습니다.」 + 한 줄 「변경 전 → 변경 후」 |
| 반영 (사용자가 감지 칸을 직접 수정) | `complete` | 「{항목}을 {값}로 반영했습니다.」 (값은 굵게) + 「**저장**하면 변경 사유 입력 후 확정됩니다.」 |

  - 감지 칸을 원래 감지 값으로 되돌리면 다시 감지 상태로 돌아갑니다. 배너 안 [반영 취소] · [현재 기준일 유지] · [원본 메일 보기] · 질문 문구는 넣지 않습니다 ([현재 기준일 유지] · [원본 메일 보기] 기능 삭제 확정, 2026-12-18 기획 확인).
  - 「변경 전 → 변경 후」 한 줄은 Figma 원본 그대로 허용합니다. 여러 건을 나열하는 변경 목록 · 표는 배너에 넣지 않습니다.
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
