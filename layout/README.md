# AiPMO 표준 레이아웃 템플릿

모든 워싱 화면은 `aipmo_layout_template.html`을 **그대로 불러와** 시작한다.
고정 영역(LNB · Header · Header/Tab · Chat)은 작업하지 않고, Result Container 안만 화면별로 작업한다.

## 파일
| 파일 | 역할 |
|---|---|
| `aipmo_layout_template.html` | 템플릿 (단일 HTML · tokens.css 포함). 새 화면은 이 파일을 복사해서 시작 |
| `build_template.py` | 템플릿 생성 스크립트 (`python3 -I build_template.py`) |
| `port.py` | 기준 화면에서 LNB · Header/Tit · Stepper · Chat 마크업·CSS·스크립트를 가져와 토큰으로 바꿈 |
| `layout_extra.css` | Library Size 변수, 전역 기본값 |
| `reference/checklist_v13_confirm.html` | 기준 화면 사본 (2026-12-10 지정 · 수정 금지) |

## 기준
- HTML: `reference/checklist_v13_confirm.html` — LNB, Header/Tit, Stepper, Drag, ChatContainer
- Figma: Layout `DATKVnRygrMzvAE8HXMabn` 2:82418 — 헤더 아래 **Header/Tab**(Count=1, Header/Item/Tab Status true·false)과 Result Container(패딩 16/24/24/24 · 하단 24R · sha03)

## 고정 영역 (수정 금지)
| # | 영역 | 동작 |
|---|---|---|
| 1 | LNB (`--scale-lnb-fold` / `--scale-lnb-expand`) | 상단 아이콘으로 펼침/접힘, 폭 모션 |
| 2 | Header/Tit · 가이드 · Stepper · Chat 열기 | Chat 접힘일 때 Stepper 오른쪽에 Chat 열기 버튼 |
| 3 | Header/Tab | (수행 단계 화면은 미노출 — 아래 'Header/Tab 미노출 케이스') 홈 + 화면 탭. 활성 탭은 흰색·Primary Bold, 양쪽 역라운드로 Result Container와 이어짐(첫 탭은 왼쪽 없음). 홈 아이콘은 활성 Primary / 비활성 Alternative. Right Divider는 비활성 탭 사이에만. 클릭 · ←/→/Home/End로 전환 (기준: Design Library `QdSoU2FW4XqAOUNUerpOLv` 12887:244443 케이스 · Header/Tab Count=1~4) |
| 4 | Drag Container · ChatContainer | 접기/펼치기(기본 접힘), 드래그·←/→·더블클릭으로 S/M/L 스냅, 단계 저장, 1536/1300 전환 시 `--scale-chat-*` 재적용 |

## 화면 작업 방법
1. `aipmo_layout_template.html`을 `[화면명]_washed.html`로 복사한다.
2. 고정 영역에서는 **데이터 값만** 바꾼다.
   - Header/Tit: 번호 · 사업명
   - Stepper: 단계 · 상태 (영업/입찰/계약/수행)
   - Header/Tab: 탭 라벨 (`build_template.py`의 `TABS` 또는 HTML의 `.Header-Item-Tab` 텍스트)
   - 대상 화면에 없는 요소는 넣지 않는다.
3. `<!-- [작업 슬롯] Result Container -->` 안의 TBD 블록(`.ResultContainer__tbd`)을 지우고 화면 내용을 넣는다.
4. 화면 CSS는 `/* ===== [작업 슬롯] 화면 스타일은 이 아래에 추가 ===== */` 아래에만 쓴다.
5. Chat 대화 내용은 레이아웃 예시다 (기준 화면 그대로). 보고서에 "예시 대화"로 적는다.
- 고정 영역을 바꿔야 할 것 같으면 화면 작업에서 고치지 말고 보고한다. 템플릿 갱신은 별도 작업으로 하고 `build_template.py`를 다시 실행한다.

## 남은 값 (고정 영역 · 보고 대상 예외)
- 근사 색 5건: `#0066FF`→blue-500, `#23ACFA`→cyan-400, `#EEF1F5`/`#E9EDF6`→neutral-100, `#E2E7F4`→neutral-150
- px 46건 (로고 127, Stepper 150, 그림자 blur, 테두리 2.5 등 Size 단계 밖), rgba 44건 (그림자·그라데이션), `#000` 2건 (테두리 마스크용 · 화면 색 아님)

### LNB 해상도별 (2026-12-12 · Design Library `QdSoU2FW4XqAOUNUerpOLv` Lnb `672:5540`)
`build_template.py`의 `LNB_BP_CSS`가 적용한다. 폭은 `--scale-lnb-fold` / `--scale-lnb-expand` 토큰, 그 밖의 값은 Figma 변형(Expand × Breakpoint) 실측.

| 항목 | 1920 | 1536 | 1300 |
|---|---|---|---|
| 접힘 / 펼침 폭 | 60 / 256 | 48 / 204 | 48 / 176 |
| 패널 배경 | 없음 | 없음 (Figma는 Primary/20 · 12R — 2026-12-12 요청으로 제외) | 없음 |
| 위아래 패딩 | 16 | 12 | 8 |
| 펼침: 영역 간격 · 섹션 간격 · 섹션 내부 | 32 · 24 · 8 | 24 · 16 · 6 | 16 · 16 · 4 |
| 사업기회 관리 | 타일 3개 가로 (간격 6 · 패딩 12) | 타일 3개 가로 (간격 4 · 패딩 8 · 한 줄) | **세로 목록** (행 패딩 4/8 · 6R · 아이콘 12 · 간격 4) |
| 최근 조회 목록 | 간격 6 · 행 패딩 4/12 | 간격 0 · 행 패딩 4/8 | 1536과 같음 |
| 업무가이드 카드 | 패딩 12 · 간격 8 | 패딩 10 · 간격 4 (고정 줄바꿈 해제) | 패딩 8 · 간격 4 |
| 하단 메뉴 간격 · 프로필 위/아래 | 4 · 24/16 | 2 · 16/16 | 0 · 10/12 |

- 1300 펼침은 Figma `11374:532058` 갱신본 기준 (2026-12-12: 섹션 간격 12→16, 목록 행 8R→6R, 섹션 타이틀 아이콘 14→13 · 아이콘–글자 간격 2→0).
- **예외값:** 1300 섹션 타이틀 아이콘 13px은 허용 사이즈(8/10/12/16/24) 밖이고 Size 토큰도 없어 px 그대로 씀 — Figma 원본 값, 디자인 확인 대상 (DESIGN.md '14px 아이콘' 항목과 같은 성격).
- 1920 접힘 하단 아이콘 간격도 Figma(28 · 간격 4, 프로필 앞 16)로 맞췄다 (이전 16 간격).
- 근사: 타일 높이는 투명 테두리 1px 때문에 Figma보다 2px 크다 (1920 53 vs 51 · 1300 27 vs 25, 기존과 같은 방식).

### Chat 해상도별 (Figma ChatContainer(new) 1920 `7716:108721` · 1536 `13789:228313` · 1300 `13789:229086`)
- 세 변형의 스타일 차이 (2026-12-12 Figma 갱신 반영): **폭 (512 / 410 / 346)** · **AI 답변 오른쪽 여백 (56 / 16 / 16)** · **사용자 메시지 왼쪽 여백 (80 / 32 / 32)**. 글자 크기 · 간격 · 반경은 같다.
- 여백은 토큰으로 적용: AI 답변 `--scale-chat-padding-answer` (56 · 16 · 16), 사용자 메시지 `--scale-chat-padding-question` (80 · 32 · 32) — `DESIGN_LIBRARY.md` §2.7 · Figma 변수 기준 (2026-12-12).
- Chat 답변 첫 줄 그라데이션 (Figma Chat/Answer `7691:91237`): 바탕 `Fg/Label/Strong` + Linear 50% `#101828`/50% → 75% `#0066FF` → 100% `#23ACFA`, 위치는 텍스트 상자 폭 기준 %. 「신용도 평가 기준은…」 줄만 바탕 `--blue-600`. **예외값:** `#0066FF` · `#23ACFA`는 대응 토큰이 없어 원본 값 그대로 씀 (이전 근사 blue-500 · cyan-400 대신, 2026-12-12 요청) — 토큰 제안 대상.
- Chat 답변 표: 1300에서 순서(No) 열은 내용 폭(hug, subgrid로 행 간 정렬). 1920 · 1536은 60 고정.
- Chat 카드(사업명 · 고객사 · 현재 단계 …)의 왼쪽 항목명은 값 첫 줄에 맞춰 **위쪽 정렬** (2026-12-12 요청, `.ccard .k`).
- 템플릿은 `--scale-chat-small` · `--scale-chat-padding-answer`로 이미 적용 중 (M/L 단계는 `--scale-chat-medium` · `--scale-chat-large`).

## Figma
- 고정 영역은 Layout 2:82418 구성(Lnb, Header/Tit, Header/Tab, Drag, ChatContainer(new) 인스턴스)을 그대로 쓰고 Result Container 안만 작업한다.


## 레이아웃 케이스 · Stepper 케이스 (Figma 2:2 · Design Library 12923:99898)
| 케이스 | Figma | 열기 |
|---|---|---|
| Chat Collapse : 챗 접혔을 시 | 2:85012 · 닫힌 bar 1971:148218 | `aipmo_layout_template.html` (기본, Sticky) — 오른쪽 끝에 닫힌 bar(흰색 6×120 · 24R · sha06, Result Container와 간격 8). 클릭·Enter·Space·←로 Chat 펼치기 (2026-12-11 추가) |
| Chat Expand : 챗활성화 시 (Full) | 2:82418 | `?layout=full&chat=open` — Result Container만 내용 높이만큼 늘어나 페이지 전체가 스크롤. **LNB · Drag · Chat은 화면에 고정** (화면 높이 · sticky, LNB 하단은 화면 끝에 맞춤). Chat 대화는 Chat 안에서 사용자가 직접 스크롤 (2026-12-12) |
| Chat Expand : 챗활성화 시 (Sticky) **기본** | 2:83684 | `?chat=open` (또는 `?layout=sticky`) — 화면 높이 고정. **헤더 · LNB · Chat은 고정되고 Result Container 안의 콘텐츠만 위아래로 스크롤** (2026-12-12 기본값으로 변경) |

- Stepper(large, Design Library 12887:246016): HTML 구성. 단계를 누르면 그 단계가 펼쳐지고(진행중) 나머지는 접힘 — 너비·위치·색이 0.28s로 전환. 모양은 Figma 형상 SVG path(inside stroke 1), 글자는 텍스트, 진행중 옆 아이콘은 Icon/Mono/Line/Promis(단계색 300). `?stepper=sales|bid|contract|exec` (기본 exec, 수행 단독 제외), 화면에서는 `AiPMOLayout.setStepper('bid')`. `stepper/*.svg`는 비교용 원본(템플릿에서 쓰지 않음).
- 그 밖에: `AiPMOLayout.setLayout('full'|'sticky')`, `AiPMOLayout.setChat(true|false)`, `AiPMOLayout.setHeaderTab('on'|'off')`, `?tab=0~3`, `?htab=on|off`.
- 템플릿 기본 Stepper가 `exec`이므로 **기본 열기 화면은 Header/Tab 미노출**이다. Header/Tab 케이스는 `?stepper=sales|bid|contract` 또는 `?htab=on`으로 연다.
- 헤더 우측 컨트롤(Stepper · FloatingGuide 아이콘 버튼 · Chat 펼치기 버튼)은 **같은 높이**로 맞춘다 — 1920 36 / 1536 · 1300 32. 버튼은 정사각형(36×36 · 32×32)이고 안 아이콘 크기는 그대로. 템플릿 변수 `--scale-header-control`이 해상도에 따라 자동으로 바꾼다 (2026-12-18).
- FloatingGuide 아이콘 버튼은 **수행(exec) 단계가 활성화되어 있으면 미노출**한다. 템플릿 `setStepper`가 단계에 따라 자동으로 숨기고 보인다 (2026-12-18).

### Header/Tab 미노출 케이스 — Stepper 단계 = 수행 (2026-12-11 지정)
- **수행 단계(수행RM) 시안은 모두 Header/Tab을 표시하지 않는다.** Stepper는 `exec`(수행)로 둔다.
- **Chat 열기 버튼 · Drag · ChatContainer는 그대로 둔다** (Header/Tab만 숨김).
- Result Container는 Header/Tab과 이어지지 않으므로 네 모서리 모두 24R.
- 기준 Figma: 수행RM > 설정_PM Monthly / 직책자 Dashboard 설정 `18:491015` (Header/Tab · Divider hidden, Header/Tit 아래 Result Container 바로 배치).
- **템플릿이 자동 처리한다** (`build_template.py` · 2026-12-11 반영): Stepper가 `exec`(수행)이면 `.app[data-htab="off"]` → Header/Tab 숨김 · Result Container 24R · `role="tabpanel"`/`aria-labelledby` 제거 후 `aria-label` 부여(`data-label` 또는 기본 '화면'). 화면 작업에서 따로 CSS를 넣지 않는다.
  - 화면 이름을 읽히게 하려면 Result Container에 `aria-label="[화면명]"`(또는 `data-label`)을 단다.
  - 강제 전환: `?htab=on|off`, 화면에서는 `AiPMOLayout.setHeaderTab('on'|'off')`. **수행RM 화면(처음 연 단계 = 수행)은 Stepper가 눌리지 않는다**: 영업 · 입찰 · 계약 · 수행 모든 단계 버튼이 `disabled` (2026-12-11 · 모양 · 색은 그대로, 커서 기본). 사전RM 케이스는 `?stepper=sales|bid|contract`로 열고, 이때는 단계를 눌러 전환할 수 있다.
  - 영업·입찰·계약 단계 화면은 기존대로 Header/Tab을 표시한다.
- 적용 예: `work_251211_slide12/설정_PMMonthly_washed.html`
- Container(Header/Tab + Result Container) Shadow는 바깥 Container 하나에만 `--sha05` (Figma: Header/Tab·Result Container 자체 Shadow는 숨김). Header/Tab 배경 rgba(240,243,255,.2)+rgba(178,122,255,.01), 탭 폭 홈 56 · 나머지 92.
- 남은 예외값: Header/Tab 배경 rgba 2개, 2.5px gradient stroke — 대응 토큰 없음(제안 대상).

- Chat 상단 타이틀(Figma 1912:586280): `영업자료 등록을 완료해 주세요.` · Title/T2-Bold · 1줄 말줄임 · 배지와 세로 가운데. 문구는 build_template.py `CHAT_TITLE`.
- 예외값 추가: Stepper 폭 286px(컴포넌트 규격)·형상 좌표, Stepper Shadow rgba(15,23,42,.04).

### Drag · Chat 버튼 · Chat 입력 (2026-12-11)
- Drag bar(Figma 1912:586278 · 1971:148218): Chat 펼침·접힘 모두 흰색 6×120 · Stroke 1 Common/100 · `--radius-24` · `--sha06`.
  - hover·드래그 중: 흰색 유지, 테두리 Primary/200 (드래그 중 길이 160은 기존 동작).
  - 키보드 포커스: 바깥쪽 아웃라인 1px Primary/200, 그림자 `--sha06` 유지.
  - 접힘 상태 bar는 클릭·Enter·Space·←로 Chat 펼치기, 접근성 이름 「Chat 펼치기」.
- Chat 버튼(Chat/ActionBtn · Design Library 7657:163774): 헤더 Chat 열기 버튼과 Chat 접기 버튼에 같이 적용.
  - Active=false(기본): Neutral/5 · 안쪽 그림자 0 4 8 rgba(15,23,42,.02) + 0 10 20 rgba(15,23,42,.04).
  - Active=true(hover·포커스·누름): Common/100 · `--sha06`. 포커스 아웃라인은 쓰지 않는다.
- Chat 입력(Chat/Inputfield · Figma 1989:567455): 패딩 16·16·8·16, 입력칸 아래 Badge/AI/Text 「AI가 작성한 내용은 채팅으로 수정할 수 있습니다.」 (AI 아이콘 8 · Caption/C3 Medium · Primary/400, 왼쪽 12).
- Chat 스크롤(Scroll · Figma 1989:567455): 막대 4 · Neutral/150 · 완전 둥글게, 트랙 라인 없음, Chat 오른쪽 끝에서 8 안쪽 (WebKit/Chromium 스크롤바 스타일).
- 컨테이너 반경: Result Container(Header/Tab 상단 포함) · Chat Container 바깥 반경은 `--scale-radius-container` — 1920 24 · 1536 16 · 1300 16. 해상도가 줄면 컨테이너가 작아져 같은 24R이 더 둥글게 보이므로 모양을 맞추려고 줄임 (2026-12-12, Figma 변수 미등록 → DESIGN_LIBRARY §5).
- Result Container 스크롤: 높이가 길어지면 스크롤은 되지만 **우측 스크롤바는 보이지 않게** 한다 (`scrollbar-width:none` · `::-webkit-scrollbar{display:none}`, 2026-12-18 사용자 결정). 이전(2026-12-12)에는 Chat 스크롤과 같은 막대 4 · Neutral/150을 보였다.
- 예외값 추가: Chat 버튼 Active=false 그림자 rgba 2개 — 대응 토큰 없음(제안 대상). Figma Chat 오른쪽 여백 10 vs 템플릿 8(app padding) — 미반영.

## 단일 파일 (인라인)
- `aipmo_layout_template.html`은 외부 의존 0건: Pretendard Variable v1.3.9 전체 글리프(woff2, weight 45~920)를 base64로 포함 (`font/PretendardVariable.woff2`), 이미지·아이콘은 data URI, CSS·JS 인라인. 약 3.1MB.
- 네트워크 차단 상태에서 확인: 폰트 로드 · 이미지 48개 깨짐 0 · 스크립트 동작.
