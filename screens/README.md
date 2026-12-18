# 화면 템플릿 보관 (screens/)

신규 디자인과 화면 워싱 결과를 **Figma 네이밍 기준**으로 저장합니다. 목록은 [index.md](index.md).

## 이름 · 파일

폴더는 **`[수행RM]` · `[사전RM]` 한 단계만** 만듭니다. 그 아래 단계는 폴더로 나누지 않고 **기호(`>`)로만 표시**해 파일 이름에 씁니다.

| 구분 | Figma 이름 | 파일 |
|---|---|---|
| 수행RM | `[수행RM]1depth>2depth>3depth` | `screens/[수행RM]/1depth>2depth>3depth.html` |
| 사전RM | `[사전RM]1depth>2depth>3depth` | `screens/[사전RM]/1depth>2depth>3depth.html` |

- 파일 이름 = Figma 이름에서 `[수행RM]` · `[사전RM]`을 뺀 나머지 그대로입니다. depth가 2개면 `>`도 하나입니다.
  - 예: `[수행RM]설정>단계・점검항목 설정` → `screens/[수행RM]/설정>단계・점검항목 설정.html`
- `/`는 파일 이름에 쓸 수 없어 ` · `로 바꿉니다. 정확한 Figma 이름은 `_meta/<이름>.json`의 `name`에 그대로 적습니다.
  - 예: `[수행RM]설정>PM Monthly / 직책자 Dashboard 설정` → `screens/[수행RM]/설정>PM Monthly · 직책자 Dashboard 설정.html`
- 상태(설정 On/Off · 빈 상태 · 팝업)는 파일을 나누지 않고 같은 화면의 URL 파라미터와 `_meta/<이름>.json`의 `figma.states`로 적습니다.
- `>`가 들어간 파일은 윈도우에서 내려받거나 만들 수 없습니다. 윈도우 사용자에게는 컨펌용 내보내기 파일(규칙 5, `_` 이름)을 보냅니다.

## 화면 파일 구성

| 파일 | 내용 |
|---|---|
| `screens/[수행RM]/<이름>.html` | 완성 화면 — **인라인 단일 파일** (폰트 · 토큰 · 아이콘 · 이미지 · CSS · JS를 모두 파일 안에 넣음, 브라우저로 바로 열림) |
| `screens/[수행RM]/_meta/<이름>.json` | `screen.json` — Figma 이름 · 노드 · 상태별 노드 · 원본 · 고정할 레이아웃 커밋(`layout_commit`) · 다른 화면으로 이동(`links`) · 변경 이력 |
| `screens/[수행RM]/_src/<이름>/` | Result Container 소스(`screen_part.html/css/js`)와 화면에서 쓴 아이콘 사본(`icons.py` 등) |

`[사전RM]`도 같은 구성입니다.

## 규칙

1. **저장**: 신규 디자인이나 화면 워싱이 끝나면 이 폴더에 저장하고 `python3 scripts/sync_screens.py`로 목록을 갱신합니다. 같은 화면이 업데이트되면(사용자가 수정을 요청한 경우) 같은 이름의 파일을 갱신하고 `_meta/<이름>.json`의 `updated` · `history`에 적습니다.
2. **유지(고정)**: 저장된 화면은 그대로 유지합니다. 다른 화면 · 레이아웃 키트 · 토큰 · 컴포넌트를 수정할 때 저장된 화면을 다시 빌드하거나 바꾸지 않습니다.
   - 레이아웃은 `_meta/<이름>.json`의 `layout_commit` 시점 템플릿으로 고정합니다. 키트가 바뀌어도 이 화면에는 반영되지 않습니다.
3. **수정 전 확인**: 저장된 화면을 고쳐야 하면(공통 변경을 반영하는 경우 포함) **고치기 전에 사용자에게 화면 이름과 바꿀 내용을 말하고 다시 묻습니다.** 승인받은 화면만 고칩니다.
   - `scripts/build_screen.py <화면> --write`는 `frozen` 화면에서 `--confirmed` 없이는 실행되지 않습니다.
4. **인라인 단일 파일**: 모든 워싱 화면과 디자인 화면은 요소가 깨지지 않게 **HTML 파일 하나에 모든 것을 넣어** 저장 · 전달합니다 (2026-12-11).
   - 폰트(Pretendard Variable)는 `@font-face` data URI, 아이콘은 인라인 SVG 또는 data URI, 이미지는 data URI, CSS · JS는 `<style>` · `<script>` 안에 넣습니다.
   - 외부 경로(`./img/a.png`, `../tokens.css`)나 네트워크(CDN 폰트 · 스크립트 · 이미지)로 불러오지 않습니다. 파일 하나만 옮기거나 메일로 보내도 같은 화면이 보여야 합니다.
   - 저장 · 전달 전에 `python3 scripts/check_inline.py <html>`로 검사합니다 (외부 참조 0건). `sync_screens.py` · `build_screen.py`도 같은 검사를 하고, 외부 참조가 있으면 실패합니다.
   - 다운로드 폴더 등으로 전달하는 파일도 저장된 화면 파일(`screens/[수행RM]/<이름>.html`)을 그대로 복사합니다 (따로 만들지 않음).
5. **고객 컨펌용 내보내기**: 「고객용 컨펌요청용 파일로 만들어줘」(또는 「컨펌용 / 컨펌 보내기용으로 내보내줘」) 요청이 오면 따로 묻지 않고 인라인 단일 파일로 내보내고, 저장소에도 넣어 커밋합니다 (2026-12-11).
   - `python3 scripts/export_confirm.py` — 모든 저장 화면, 또는 `python3 scripts/export_confirm.py "<화면 이름 일부>"` — 지정 화면.
   - 결과 ① 저장소: `confirm/YYMMDD/[수행RM]` · `[사전RM]` 폴더 아래에 `[수행RM]{1depth}_{2depth}_confirm_YYMMDD.html` + `confirm/YYMMDD/_컨펌목록.md` → 커밋 후 현재 브랜치 푸시 명령(`! cd ~/Documents/"SKAX AiPMO"/aipmo-design-system && git push -u origin HEAD`)을 안내합니다.
   - 결과 ② 다운로드: `~/Downloads/AiPMO_컨펌_YYMMDD/` (같은 파일 + `_컨펌목록.md` — 목록은 내부용, 고객에게는 HTML만 보냄).
   - 끝나면 두 폴더(저장소 `confirm/YYMMDD/`, 다운로드)를 Finder 창으로 엽니다.
   - 컨펌 파일에는 설계검토 표기([디자인 추가 필요] · [설계 S#] · [설계와 다름])를 붙입니다: `export_confirm.py "<화면>" --from <작업본.html>`. 같은 폴더의 컨펌 파일끼리 설정 탭 · 뒤로(<) 버튼(→ 홈)을 연결합니다 ([docs/WORK_RULES.md](../docs/WORK_RULES.md) §8, 2026-12-18).
6. **최종 확정 → 저장 화면**: 디자인이 최종 확정되면 표기와 컨펌 연결 스크립트를 뺀 디자인 html만 `screens/`에 넣습니다: `python3 scripts/finalize_screen.py <작업본.html> "<화면>"`(미리 확인) → 사용자 확인 → `--write`. 이어서 `_meta` history · 갱신일, `sync_screens.py` · `build_site.py` (2026-12-18).
   - 여러 화면을 묶은 **통합 프로토타입**은 `python3 scripts/combine_confirm.py YYMMDD --final`로 표기만 빼고 설정 탭 · 뒤로 이동은 그대로 둔 확정본을 `screens/[수행RM]/설정>통합 프로토타입.html`에 넣습니다 (2026-12-18).
   - 내보내기 전에 인라인 검사를 하고, 외부 참조가 있으면 내보내지 않습니다. 내보낸 뒤 인터넷을 막은 상태로 열어 폰트 · 오류를 확인합니다.

## 이어 붙이기 (전체 프로토타입)

- 화면은 하나씩 완성해 저장하고, 저장된 화면을 이어 붙여 전체 프로토타입을 만듭니다.
- 화면 사이 이동(어느 버튼 · 탭 · LNB 메뉴가 어느 화면으로 가는지)은 각 화면 `_meta/<이름>.json`의 `links`에 Figma 이름으로 적습니다: `{"trigger": "LNB › 설정", "to": "[수행RM]설정>…"}`
- 이어 붙일 때도 각 화면은 고정된 그대로 씁니다 (규칙 2·3).

## 다시 빌드 (확인용)

> 이전 폴더 구조(`screens/[수행RM]/{1depth}/{2depth}/index.html`)로 저장된 화면은 `python3 scripts/migrate_screens.py --apply`로 옮깁니다 (내용은 바꾸지 않음). 경로 규칙은 `scripts/screens_lib.py` 한 곳에서 정합니다.

```
python3 scripts/build_screen.py "screens/[수행RM]/설정>PM Monthly · 직책자 Dashboard 설정.html"
```

결과를 임시 경로에 쓰고 저장된 화면 파일과 같은지 알려줍니다. 같지 않으면 원인을 보고하고, 덮어쓰지 않습니다.
