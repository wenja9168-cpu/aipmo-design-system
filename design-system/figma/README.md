# Figma 컴포넌트 동기화

Figma Design Library(v2.0)의 모든 컴포넌트를 `design-system/components/<가이드>/*.md`(가이드별 폴더: foundation · layout · chat · controls · navigation · data-display · feedback · template)에 매핑하고 갱신하는 절차입니다.

## 갱신 순서

1. **추출**: Figma MCP `use_figma`로 `scripts/figma_inventory.js`를 실행합니다 (fileKey `QdSoU2FW4XqAOUNUerpOLv`, 읽기 전용).
2. **저장**: 결과 JSON을 `design-system/figma/components.json`에 저장합니다.
3. **반영**: `python3 scripts/sync_components.py`
   - 각 계약 문서의 `<!-- figma-sync:start -->` ~ `<!-- figma-sync:end -->` 구역(컴포넌트 · 변형 수 · 속성 · Figma 링크)만 다시 씁니다.
   - 사람이 쓴 내용(용도 · 규칙 · 예시)은 건드리지 않습니다.
   - 계약 문서가 없는 묶음은 Figma 사실만 담은 뼈대를 만들고, 사용 규칙은 `[확인 필요]`로 둡니다.
   - `design-system/index.md`의 전체 매핑표와 `components/icons.md`도 함께 갱신합니다.
4. **확인**: 종료코드 2 = 어느 문서에도 속하지 않은 새 컴포넌트가 있음 → `scripts/sync_components.py`의 `FAMILIES`에 문서를 지정하고 다시 실행합니다. 임의로 문서를 고르지 않고 보고합니다.
5. **PR**: 브랜치를 만들어 `git diff`로 바뀐 속성을 확인하고 PR로 올립니다. 사용자 검토 후 머지합니다.

`python3 scripts/sync_components.py --check`는 파일을 쓰지 않고, 바뀔 내용이 있으면 종료코드 1을 냅니다.

## 지키는 것

- 가이드 관리 순서(Figma → `DESIGN_LIBRARY.md` → 변경 이력 → `tokens.css` → README · DESIGN · 계약 문서)는 그대로입니다. 이 동기화는 계약 문서의 **Figma 사실 구역**만 맞춥니다.
- `[확인 필요]` 항목(사용 규칙 · HTML 클래스 규칙 등)은 자동으로 채우지 않습니다.
- 아이콘은 목록만 동기화합니다. SVG는 Figma 원본에서만 가져옵니다.

## 가이드별 묶음

새 컴포넌트 묶음(문서)을 추가할 때는 `scripts/sync_components.py`의 `FAMILIES`에 문서를, `GROUP_OF`에 가이드 폴더를 함께 지정합니다. 묶음 기준은 `docs/DESIGN_LIBRARY.md` §4 Design System Guide이고, 가이드에 없는 것은 Figma 🛠️Component 페이지의 섹션(Logo · Icons · Template 등)을 따릅니다. 애매하면 임의로 정하지 않고 보고합니다.
