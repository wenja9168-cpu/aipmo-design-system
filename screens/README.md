# 화면 템플릿 보관 (screens/)

신규 디자인과 화면 워싱 결과를 **Figma 네이밍 기준**으로 저장합니다. 목록은 [index.md](index.md).

## 이름 · 폴더

| Figma 이름 | 폴더 |
|---|---|
| `[수행RM]{1depth}>{2depth}>{3depth}` | `screens/[수행RM]/{1depth}/{2depth}/{3depth}/` |
| `[사전RM]{1depth}>{2depth}>{3depth}` | `screens/[사전RM]/{1depth}/{2depth}/{3depth}/` |

- Figma 이름의 `>`는 폴더 단계로 나눕니다. depth가 2개면 폴더도 2단계입니다.
- 폴더 이름에 쓸 수 없는 문자(`/` `\` `:` `*` `?` `"` `<` `>` `|`)는 ` · `로 바꿉니다. 정확한 Figma 이름은 `screen.json`의 `name`에 그대로 적습니다.
  - 예: `[수행RM]설정>PM Monthly / 직책자 Dashboard 설정` → `screens/[수행RM]/설정/PM Monthly · 직책자 Dashboard 설정/`
- 상태(설정 On/Off · 빈 상태 · 팝업)는 폴더를 나누지 않고 같은 화면의 URL 파라미터와 `screen.json`의 `figma.states`로 적습니다.

## 화면 폴더 구성

| 파일 | 내용 |
|---|---|
| `index.html` | 완성 화면 (단일 파일, 브라우저로 바로 열림) |
| `screen.json` | Figma 이름 · 노드 · 상태별 노드 · 원본 · 고정할 레이아웃 커밋(`layout_commit`) · 다른 화면으로 이동(`links`) · 변경 이력 |
| `src/` | Result Container 소스(`screen_part.html/css/js`)와 화면에서 쓴 아이콘 사본(`icons.py` 등) |

## 규칙

1. **저장**: 신규 디자인이나 화면 워싱이 끝나면 이 폴더에 저장하고 `python3 scripts/sync_screens.py`로 목록을 갱신합니다. 같은 화면이 업데이트되면(사용자가 수정을 요청한 경우) 같은 폴더를 갱신하고 `screen.json`의 `updated` · `history`에 적습니다.
2. **유지(고정)**: 저장된 화면은 그대로 유지합니다. 다른 화면 · 레이아웃 키트 · 토큰 · 컴포넌트를 수정할 때 저장된 화면을 다시 빌드하거나 바꾸지 않습니다.
   - 레이아웃은 `screen.json`의 `layout_commit` 시점 템플릿으로 고정합니다. 키트가 바뀌어도 이 화면에는 반영되지 않습니다.
3. **수정 전 확인**: 저장된 화면을 고쳐야 하면(공통 변경을 반영하는 경우 포함) **고치기 전에 사용자에게 화면 이름과 바꿀 내용을 말하고 다시 묻습니다.** 승인받은 화면만 고칩니다.
   - `scripts/build_screen.py <폴더> --write`는 `frozen` 화면에서 `--confirmed` 없이는 실행되지 않습니다.

## 이어 붙이기 (전체 프로토타입)

- 화면은 하나씩 완성해 저장하고, 저장된 화면을 이어 붙여 전체 프로토타입을 만듭니다.
- 화면 사이 이동(어느 버튼 · 탭 · LNB 메뉴가 어느 화면으로 가는지)은 각 화면 `screen.json`의 `links`에 Figma 이름으로 적습니다: `{"trigger": "LNB › 설정", "to": "[수행RM]설정>…"}`
- 이어 붙일 때도 각 화면은 고정된 그대로 씁니다 (규칙 2·3).

## 다시 빌드 (확인용)

```
python3 scripts/build_screen.py "screens/[수행RM]/설정/PM Monthly · 직책자 Dashboard 설정"
```

결과를 임시 경로에 쓰고 `index.html`과 같은지 알려줍니다. 같지 않으면 원인을 보고하고, 덮어쓰지 않습니다.
