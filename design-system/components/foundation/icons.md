# Component Contract · Icon

> 기준: README §2 아이콘 · [docs/DESIGN_LIBRARY.md](../../../docs/DESIGN_LIBRARY.md) §3 아이콘 구현 규칙

- 디자인에서 전달한 SVG 원본만 씁니다. 다른 아이콘 라이브러리로 대체하거나 path를 수정하지 않습니다.
- 사이즈 8 / 10 / 12 / 16 / 24 · 선 두께 0.76 · Round cap · Mono는 `currentColor`.
- Figma에서 가져올 때는 MCP(`get_design_context`) 에셋 SVG를 그대로 씁니다. 색만 `currentColor`로 바꾸고 모양 · 크기 · viewBox는 그대로 둡니다. 원본을 못 보면 짐작해서 그리지 않습니다 (2026-12-18).
- 한 HTML 안에 같은 아이콘이 여러 번 들어가면 SVG 안 `filter` · `clipPath` · `mask` id가 겹치지 않게 접두어를 붙입니다 (예: `d12up_`, `d12inf_`).
- **[절대 규칙] Chevron 화살표는 깨뜨리지 않고 빠뜨리지 않는다 (2026-12-18)**: 펼침 · 접힘 화살표는 Figma 원본 Chevron 1개를 `transform:rotate()`로만 방향을 바꾼다(예: 조직도 트리는 Figma Treemenu(DATKVnRygrMzvAE8HXMabn 903:615683)의 `Icon/Mono/Line/Chevron` 10×10 ∨ 원본 그대로 · 접힘 > `rotate(-90deg)` · 색 `Neutral/600` · 20×20 터치 영역). 비슷한 다른 화살표로 대체하거나 작게 줄이지 않는다. `scaleY(-1)` 같은 뒤집기와 `rotate`를 섞어 전환하지 않는다 — 전환 중 화살표가 납작해져 깨져 보인다. 하위가 있는 항목에는 화살표를 반드시 넣고(누락 금지), 하위가 없는 항목만 같은 자리를 비워 정렬을 맞춘다 (권한 및 메일 설정 구성원 모달 조직도).
- 테이블 헤더 · 버튼 안 보조 아이콘은 10px를 씁니다 → [data-table.md](../data-display/data-table.md) §3, [button.md](../controls/button.md) §2. **[관찰]**

<!-- figma-sync:start -->
## 아이콘 목록 (자동 생성)

> Figma Design Library(v2.0) 🛠️ Component 페이지의 아이콘 208개 (2026-12-11 추출). 여기에 없는 아이콘은 만들지 말고 디자인에 요청합니다.

| 묶음 | 개수 | 이름 |
|---|---|---|
| `Icon/Mono/Line` | 155 | `None` · `Search` · `Filter` · `Dot` · `Clip` · `Money` · `Percent` · `Total-FP` · `Calendar` · `Company` · `Promis` · `Rfp` · `Chevron-down` · `Menu` · `Todolist` · `Qna` · `Newchat` · `Rm` · `list` · `Announcement` · `Business` · `Filter` · `Copyfile` · `Expenses` · `ExpensesHold` · `ExpensesCopy` · `ExpensesCheck` · `UserCheck` · `ExpensesDownload` · `Addfile` · `Guide` · `Loading` · `Price` · `Home` · `Fold` · `Expand` · `Management` · `Loading 2` · `Email` · `Edit` · `Contract` · `Photo` · `Findfile` · `Archive` · `Book` · `Enter` · `Nuclear` · `Indentation` · `Lock` · `Drag` · `Grid` · `LayoutBox` · `Matter` · `As` · `Pin` · `Alarm` · `Data` · `Increase` · `Graph2` · `Increase2` · `Compare` · `Compare2` · `Compare3` · `Calculator` · `Result` · `Graph` · `Pie` · `Bag1` · `Bag2` · `Bag3` · `Bag4` · `Openfile` · `Checkfolder` · `Addfolder` · `Deletefolder` · `Adddate` · `Interface1` · `CheckPage` · `Wallet` · `Bank` · `Moneypocket` · `Money2` · `Money3` · `Coin` · `Bills` · `Receipt` · `Cube` · `Justice` · `Interface2` · `FileNew` · `Layout` · `Label` · `Pie2` · `List` · `List2` · `Lightbulb` · `Storage` · `GraphResult` · `SecurityUser` · `UserOctagon` · `SecurityChange` · `Eye` · `Sound` · `Global` · `Hourglass` · `Security` · `Charging` · `Manual` · `Info` · `Functions` · `Profile` · `Person` · `ProfileCard` · `Clock` · `Recentview` · `Target` · `Checking` · `Menu2` · `Bag5` · `Wallet2` · `Chat` · `Dot2` · `Delete` · `Pencil` · `Partner` · `Next` · `Search-Database` · `Record` · `Print` · `Link` · `Link 2` · `Bookmark` · `Layers` · `Chip` · `Building` · `Cloud` · `Manufacturing` · `Sort` · `AiBox` · `AiPencil` · `Warning` · `Info` · `Note` · `Check` · `Faq` · `Download` · `Upload` · `Check` · `Add` · `Minus` · `Close` · `Reset` · `Chevron` · `Outlink` · `Chevron` |
| `Icon/Mono/Filled` | 35 | `Up` · `Updown` · `AiSparkle` · `Ai` · `Complete` · `Clear` · `Alert` · `Risk` · `Profile` · `Info` · `Shield` · `Pin` · `Search` · `Target` · `Board` · `Home` · `Home2` · `Play` · `Mic` · `Checkbox` · `Price` · `Up` · `List` · `Briefcase` · `Merge` · `Calendar` · `Badge` · `Notice` · `AiCircle` · `AiChat` · `Graph` · `Pending` · `Profile` · `Drop` · `Add` |
| `Icon/Color/Filled` | 13 | `Logo` · `Ai` · `Upload` · `Alert` · `Complete` · `ServerError` · `NotFound` · `Design` · `Dev` · `Test` · `Common` · `EmptyState` · `Todo` |
| `Icon/Color/Tint` | 2 | `CardPoint` · `Data` |
| `Icon` | 3 | `Badge` · `Marker` · `Item` |
<!-- figma-sync:end -->
