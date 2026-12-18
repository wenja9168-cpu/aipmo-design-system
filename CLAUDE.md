# CLAUDE.md

UI · HTML 프로토타입을 만들기 전에 @README.md 와 @design-system/index.md 와 @DESIGN.md 와 @docs/WORK_RULES.md 를 먼저 읽고, 화면에 필요한 컴포넌트 계약(`design-system/components/<가이드>/*.md`)만 추가로 읽는다.

읽은 다음, 구현을 시작하기 전에 멈추고 아래를 보고한다.
- 이번 화면의 핵심 행동
- 사용할 컴포넌트와 적용할 규칙
- 규칙 · 계약에 없어서 임의로 정해야 하는 것
- 규칙과 요구사항이 부딪히는 것

구현 규칙
- HTML의 색 · 간격 · 반경 · 그림자는 `design-system/tokens/tokens.css`의 CSS 변수만 쓴다. hex · 임의 px를 직접 넣지 않는다.
- 토큰 값과 컴포넌트 속성은 `docs/DESIGN_LIBRARY.md`가 최신 기준이다. `tokens.css`는 `python3 scripts/gen_tokens.py docs/DESIGN_LIBRARY.md > design-system/tokens/tokens.css`로 다시 만든다.
- 계약 문서에 없는 컴포넌트 · 토큰 · 아이콘이 필요하면 만들지 말고 구현 전에 보고한다.
- `DESIGN.md`의 [확인 필요] 항목은 임의로 정하지 않는다.
- 구현 후 사용한 토큰 · 컴포넌트 · 아이콘 목록을 정리한다.

작업 방식 ([docs/WORK_RULES.md](docs/WORK_RULES.md))
- 받은 원본 HTML은 고치지 않고 `…_디자인반영_YYMMDD.html` 사본에서 작업한다.
- `confirm/` 폴더의 컨펌 파일에는 설계검토 표기([디자인 추가 필요] · [설계 S#] · [설계와 다름])를 붙여서 만든다 (`export_confirm.py … --from <작업본>`). 디자인이 최종 확정되면 표기를 뺀 디자인 html만 `screens/`에 넣는다 (`finalize_screen.py … --write`, 저장 전 사용자 확인).
- 최종 전 작업본에는 설계와 다른 곳을 `[설계 S#]` 칩 · `[설계와 다름 N]` 목록으로, 디자인에 없는 요소를 `[디자인 추가 필요 N]`으로 표시한다. 화면 디자인은 바꾸지 않는 오버레이로만 넣는다.
- Figma 링크는 MCP로 읽기 전용 확인하고, 아이콘은 Figma 원본 SVG만 쓴다. 원본을 못 보면 짐작해서 만들지 않는다.
- 같은 폴더의 컨펌 파일끼리 설정 탭 · 뒤로 버튼(→ 홈)을 연결하고, 통합 단일 파일도 만든다 (WORK_RULES §8).
- 가이드 md · 화면을 바꾸면 항상 `python3 scripts/build_site.py`로 사이트 목록과 오프라인 문서 html(`~/Downloads/AiPMO 디자인 시스템 문서.html`)을 함께 갱신한다 (post-commit 훅도 자동 실행).
- 1920 · 1536 · 1300 캡처, 콘솔 오류 0, `check_inline.py`로 검증한 뒤 확인한 것과 못 한 것을 나눠 보고한다.

화면 저장 · 유지 규칙 ([screens/README.md](screens/README.md))
- 신규 디자인 · 화면 워싱이 끝나면 폴더는 `[수행RM]` · `[사전RM]`까지만 만들고 그 아래 단계는 기호(`>`)로만 표시해 `screens/[수행RM]/1depth>2depth>3depth.html` 또는 `screens/[사전RM]/1depth>2depth>3depth.html`(`/`만 ` · `로)로 저장하고 `python3 scripts/sync_screens.py`로 목록을 갱신한다. 업데이트되면 같은 이름의 파일을 갱신한다.
- 저장된 화면은 그대로 유지한다. 다른 화면 · 레이아웃 키트 · 토큰을 수정할 때 저장된 화면을 다시 빌드하거나 바꾸지 않는다 (`layout_commit` 고정).
- 저장된 화면을 고쳐야 하면 고치기 전에 화면 이름과 바꿀 내용을 말하고 사용자에게 다시 묻는다.
- 화면은 하나씩 완성해 이어 붙여 전체 프로토타입을 만든다. 화면 사이 이동은 각 화면 `_meta/<이름>.json`(screen.json)에 적는다.
- 모든 워싱 화면 · 디자인 화면은 요소가 깨지지 않게 **인라인 단일 파일**로 저장 · 전달한다 (폰트 · 아이콘 · 이미지 · CSS · JS를 HTML 안에 넣고 외부 경로 · CDN을 쓰지 않음). 저장 · 전달 전 `python3 scripts/check_inline.py <html>`로 외부 참조 0건을 확인한다.
- 「고객용 컨펌요청용 파일로 만들어줘」(컨펌용 · 컨펌 보내기용 내보내기) 요청은 묻지 않고 `python3 scripts/export_confirm.py [화면]`(설계검토 작업본이 있으면 `--from <작업본>`으로 표기 포함)로 인라인 단일 파일을 만들어 저장소 `confirm/YYMMDD/[수행RM]/` · `confirm/YYMMDD/[사전RM]/`(screens와 같은 규칙: 폴더는 [수행RM] · [사전RM]까지만)와 `~/Downloads/AiPMO_컨펌_YYMMDD/`에 넣고 두 폴더를 Finder 창으로 연 뒤, 커밋하고 현재 브랜치 푸시 명령(`! cd ~/Documents/"SKAX AiPMO"/aipmo-design-system && git push -u origin HEAD`)을 안내한다 (screens/README.md 규칙 5).
