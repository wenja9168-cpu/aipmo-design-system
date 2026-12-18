# Component Contract · Modal (Popup: Modal / Alert)

> 기준: [docs/DESIGN_LIBRARY.md](../../../docs/DESIGN_LIBRARY.md) §4.6 Feedback › Popup · §2.4 Shape · §2.5 Shadow · §2.6 Spacing · §3 Component › `Button/Actions` (최종 수정 2026-12-04)
> 값이 이 문서와 다르면 `DESIGN_LIBRARY.md`를 따릅니다. `[확인 필요]`는 임의로 채우지 않습니다.

## 1. 어디서 가져오는가

| 구분 | 이름 |
|---|---|
| Figma 컴포넌트 | Popup(Modal / Alert) `[확인 필요: §3 Component 표에 컴포넌트명 미기재]` |
| 하단 버튼 | `Button/Actions` (`Type=normal|alternative|compact`, `Split=true|false`) |
| HTML 클래스 | `.Popup--{variant}-{width}` `[확인 필요: 퍼블리싱 클래스 규칙 확정]` |

## 2. 속성

| 항목 | 허용값 | 비고 |
|---|---|---|
| Variant | `modal` · `alert` | |
| Width | XSmall **378** · Small **480** · Medium **640** · Large **800** · XLarge **1200** · Full **1600** | 이 6종 외 폭 금지 |
| 구성 | Header · Content · Subtitle `[생략가능]` · Close 버튼 · Action 버튼 | |
| Radius | `Radius/20R` | |
| Shadow | **없음** | 배경 구분은 딤 |
| 딤 | `Bg/Common/Dimmed` (#000000 / 40%) | |
| Header 배경 | `Bg/Popup/Header` | |
| 콘텐츠 간격 | 밀접 8px · 독립 · 강조 16px · Divider 상 · 하 12px | §2.6 |
| 하단 Action (Modal) | **2버튼만** · `Button/Actions` 배치 Split 1:2 · Split 1:1 · Compact | 1버튼 금지 |
| 하단 Action (Alert) | **CTA 필수** · 결정이 필요하면 2버튼, 안내만 하면 [확인] 1개 (Alert Single · `Button/Actions` Sub button 끔) | X만 있는 Alert 금지 (Figma 2243:591428 Don't) |
| 닫기 | 우측 상단 X | 확정 액션이 없는 Modal은 하단 버튼 영역 없이 X로만 닫음. Alert는 하단 CTA가 있어야 함 |

## 3. 언제 쓰는가

| Variant | 용도 |
|---|---|
| Modal | 입력 폼 · 테이블 · 상세 콘텐츠 등 복잡한 내용 |
| Alert | 즉각 의사결정이 필요한 단순 확인. 문구 **2줄 이내** |

- 하단 2버튼의 Color는 [button.md](../controls/button.md)를 따릅니다. 확정은 `primary` 또는 `submit`, 되돌릴 수 없는 행동은 `danger`, 취소는 `alternative`.
- 조회 전용 Modal(확정 액션 없음)은 하단 버튼 없이 X로만 닫습니다.
- Alert는 하단 CTA가 필수입니다. 안내 · 완료만 알리는 Alert는 [확인] 1개를 둡니다.

## 4. 올바른 사용

```html
<div class="Dimmed">  <!-- Bg/Common/Dimmed -->
  <div class="Popup--modal-medium" role="dialog" aria-modal="true" aria-labelledby="popTitle">
    <header class="Popup__header">  <!-- Bg/Popup/Header -->
      <h2 id="popTitle">사업기회 통합</h2>
      <button class="Button--icon-assistive-small" aria-label="닫기">…</button>
    </header>
    <div class="Popup__content">…</div>
    <footer class="ButtonActions" data-split="1:2">  <!-- Figma Button/Actions -->
      <button class="Button--outline-alternative-large">취소</button>
      <button class="Button--solid-primary-large">통합</button>
    </footer>
  </div>
</div>
```

### 확정 화면 기준 사용 규칙 (screens/[수행RM] 설정 4화면 · 2026-12-18) [관찰]

- 확정 버튼은 행동 이름(통합 · 삭제 · 재통합 · 적용하기)으로, 실행 전 대상 · 결과(건수 · 합계)를 요약합니다. 경고 문구는 본문 첫 줄.
- 조회 전용(이력관리 등)은 하단 버튼 없이 우측 상단 X로만 닫습니다.
- 이력관리 모달: Full 1600 · **높이 고정** — 탭 전환 · 행 펼침 · 결과 수와 관계없이 모달 높이 유지, 목록 안에서만 세로 스크롤.
- 모달 안 검색 결과 없음은 EmptyState (Figma 2138:595388), 목록 높이는 그대로.
- 모달 스크롤바는 Library `Scroll`만 — track 선 · 배경 없음 ([utilities.md](../layout/utilities.md), 절대 규칙).
- **모달 전체 스크롤 막대 미노출 [절대 규칙]** (2026-12-18): 모달 몸통(`Popup__body` · `Popup__content`)이 넘쳐도 막대를 보이지 않는다. 막대는 모달 안 표 · 목록 · 입력 같은 콘텐츠 상자 스크롤에만, 겹치면 안쪽 1개만.
- **모달 안 표 · 목록은 상자 안에서 crop [절대 규칙]** (2026-12-18): 여백 있는 상자는 `overflow:hidden`, 안쪽 감싼 요소만 스크롤 — 머리글 위 · 아래 여백으로 행이 비치면 안 된다 ([utilities.md](../layout/utilities.md)).
- 변경 감지 반영처럼 사용자가 골라야 하는 행동은 배너가 아닌 Modal 2버튼으로 받습니다 (「현재 반영값 유지」 · 「선택 항목 반영」, 체크 0건이면 확정 비활성).
- 구성원 선택 모달(권한 및 메일 설정): 검색 Input + 조직도 · 검색 결과 · 선택된 구성원 3영역, 하단 [취소] · [적용하기] 2버튼.

## 5. 이렇게 쓰지 않는다

| 반례 | 이유 | 대신 |
|---|---|---|
| 팝업에 그림자 적용 | Shadow 미적용 규칙 (§2.5) | `Bg/Common/Dimmed` 딤 |
| Radius 12 · 16 등 | 기준 불일치 | `Radius/20R` |
| Modal 하단 [확인] 버튼 1개 | Modal 1버튼 금지 (§4.6) | 2버튼, 또는 X로만 닫기 |
| 하단 버튼 없이 X만 있는 Alert | Alert 하단 CTA 필수 (§4.6) | [확인] 1개 (Alert Single) |
| 30자를 넘는 안내를 Toast로 | Toast 1줄 30자 이내 (§4.6 Toast) | Alert + 하단 [확인] |
| 본문 중앙 정렬 | §4.6 Don't | 좌측 정렬 |
| 내용이 늘어 버튼이 화면 밖으로 | §4.6 Don't | 콘텐츠 높이 제한 + 헤더 · 하단 버튼 고정 |
| Alert에 3줄 이상 문구 · 입력 폼 | 용도 불일치 | Modal |
| 6종 외 임의 폭 (예: 560) | 규격 외 | 378 · 480 · 640 · 800 · 1200 · 1600 |

## 6. 접근성

- `role="dialog"` + `aria-modal="true"` + 제목 연결(`aria-labelledby`).
- 열릴 때 첫 포커스는 팝업 안으로 이동하고, Tab 포커스가 팝업 밖으로 나가지 않게 합니다.
- Esc로 닫힘 `[확인 필요: 되돌릴 수 없는 작업 팝업의 Esc 허용 여부]`. 닫히면 포커스를 연 버튼으로 돌려줍니다.
- X 버튼은 `aria-label="닫기"`.

## 7. 확인 체크리스트

- [ ] Modal / Alert 용도가 맞는가 (Alert 2줄 이내)
- [ ] Width가 6종 중 하나인가
- [ ] Radius 20R, Shadow 없음, 딤 `Bg/Common/Dimmed`인가
- [ ] Modal 하단 버튼이 2개인가 (조회 전용은 버튼 없이 X)
- [ ] Alert에 하단 CTA가 있는가 (안내만 하면 [확인] 1개)
- [ ] 본문이 좌측 정렬이고, 길면 스크롤 + 헤더 · 버튼 고정인가
- [ ] 모달 전체 스크롤 막대가 안 보이고, 콘텐츠 상자 스크롤 막대만 1개씩 보이는가
- [ ] 빈 상태 아이콘이 맞는가 — 정보 없음 = common · 검색/조건 결과 없음 = paper (Figma 원본, [empty-state.md](../layout/empty-state.md))
- [ ] 표 · 목록을 끝까지 스크롤해도 내용이 상자 여백 · 테두리 밖으로 비치지 않는가 (안쪽 스크롤 영역에서 crop)
- [ ] `role="dialog"`와 포커스 이동이 처리됐는가

<!-- figma-sync:start -->
## Figma 컴포넌트 매핑 (자동 생성)

> `scripts/sync_components.py`가 Figma Design Library(v2.0) 추출본(`design-system/figma/components.json`, 2026-12-11)으로 만든 구역입니다. 직접 고치지 말고 Figma를 고친 뒤 다시 추출합니다.
> 🔒 = 단독으로 쓰지 않는 내부 부품(Item · .Base). 화면에는 상위 컴포넌트 인스턴스를 씁니다.

| 컴포넌트 | 변형 | 속성 (Variant · 그 밖의 속성) | Figma |
|---|---|---|---|
| `Alert` | 1 | `Show Close`(표시), `Show Btn`(표시), `Title`(문구), `Text`(문구), `Show Tit`(표시) | [949:4071](https://www.figma.com/design/QdSoU2FW4XqAOUNUerpOLv/?node-id=949-4071) |
| 🔒 `Popup/Header` | 1 | `Text`(문구), `Sub-txt`(표시) | [8928:114080](https://www.figma.com/design/QdSoU2FW4XqAOUNUerpOLv/?node-id=8928-114080) |
| 🔒 `Popup/Bottom` | 1 | — | [8928:114091](https://www.figma.com/design/QdSoU2FW4XqAOUNUerpOLv/?node-id=8928-114091) |
| 🔒 `Popup/Layout` | 1 | — | [8928:114508](https://www.figma.com/design/QdSoU2FW4XqAOUNUerpOLv/?node-id=8928-114508) |
| 🔒 `.Base/Popup/SummaryBar` | 1 | `Text 1`(표시), `Text 2`(표시), `Text 3`(표시), `Text 4`(표시), `Text 5`(표시), `ㄴShow Devider 1`(표시), `ㄴShow Devider 2`(표시), `ㄴShow Devider 3`(표시), `ㄴShow Devider 4`(표시) | [12488:224709](https://www.figma.com/design/QdSoU2FW4XqAOUNUerpOLv/?node-id=12488-224709) |
| 🔒 `.Base/Popup/SummaryItem` | 1 | `Title`(문구), `Value`(문구) | [12488:224725](https://www.figma.com/design/QdSoU2FW4XqAOUNUerpOLv/?node-id=12488-224725) |
<!-- figma-sync:end -->
