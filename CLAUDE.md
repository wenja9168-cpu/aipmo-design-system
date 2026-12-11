# CLAUDE.md

UI · HTML 프로토타입을 만들기 전에 @README.md 와 @design-system/index.md 와 @DESIGN.md 를 먼저 읽고, 화면에 필요한 컴포넌트 계약(`design-system/components/<가이드>/*.md`)만 추가로 읽는다.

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
