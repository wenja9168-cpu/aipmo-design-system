/* ===== [작업 슬롯] 설정 › 권한 및 메일 설정 — 화면 동작 =====
   - 처음 진입: 모든 Input normal(빈 값) · 칩 없음
   - Input에 검색어 입력 후 Enter 또는 검색 아이콘 → 구성원 선택 모달 (Figma 913:622417)
       여러 명 필드(PMO · 참조처 · PMO 수신처): 「구성원 선택」 복수 선택(CheckBox) + 선택된 구성원 칩 목록
       1명 필드(PM · PM 수신처): 「구성원 설정」 단일 선택(Radio)
   - [적용하기] → Input 아래 선택 항목을 칩으로 표시 (filled). 1명 필드에서 다른 사람으로 바꾸면 [변경됨] 배지 + 완료 메시지
   - 칩 ×: 해당 담당자 삭제
   - 테스트: ?state=filled (지정된 상태) · ?pick=fPmo (모달 열린 상태) */
(() => {
  const ICON = window.WASH_ICON;
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));

  // ---- 조직도 · 구성원 (프로토타입 데이터) ----
  const ORG = {id: 'sk', name: 'SK 주식회사', ch: [
    {id: 'cc', name: 'C&C 사업', ch: [
      {id: 'ht', name: 'Hi-Tech 사업부문', ch: [
        {id: 'htb', name: 'Hi-Tech 사업본부', teams: ['Hi-Tech사업개발팀', 'Hi-Tech CoE']},
        {id: 'ict', name: 'ICT 서비스 본부', teams: ['ICT서비스1팀', 'ICT서비스2팀']},
        {id: 'at', name: 'AT서비스 1본부', teams: ['AT서비스팀']}]},
      {id: 'dg', name: 'Digital 사업부문', ch: [
        {id: 'dgb', name: 'Digital 사업본부', teams: ['Digital혁신팀', 'Cloud사업팀']},
        {id: 'pmob', name: 'PMO 본부', teams: ['PMO팀', '품질관리팀']}]}]}]};
  const NAMES = ['홍길동','민병관','김경은','최성훈','김성일','김용철','이서연','박준호','정다은','윤지호','한소희','오세훈','장민재','임수빈','강도윤','조하린','신유진','배성우',
    '송지아','권태현','황보람','안지민','서동하','문채원','류승민','전예린','고은호','노지환','하윤서','구민석','심나연','유재석','남궁현','진서윤','차은우','곽민지',
    '변지훈','염정아','천우진','나혜린','도경수','마서진','방예준','석지은','설민호','소윤아','양태준','엄지원','여민규','연하은','옥준서','왕지수','우성현','위다인'];
  const POS = ['Software Development 특급','Cloud/Infra Engineering 고급','Software Development 중급','AI 고급','Architect 특급','Project Management 특급','Cloud/Infra Engineering 중급','팀장','Manager'];
  const TEAMS = []; (function walk(n) { if (n.teams) TEAMS.push(...n.teams); (n.ch || []).forEach(walk); })(ORG);
  const PEOPLE = NAMES.map((name, i) => ({id: 'p' + i, name, team: TEAMS[i % TEAMS.length], pos: POS[(i * 4 + Math.floor(i / 9)) % POS.length]}));
  const byId = id => PEOPLE.find(p => p.id === id);
  const teamsOf = node => { const t = []; (function w(n) { if (n.teams) t.push(...n.teams); (n.ch || []).forEach(w); })(node); return t; };
  const findNode = (id, n = ORG) => n.id === id ? n : (n.ch || []).map(c => findNode(id, c)).find(Boolean);

  // ---- 화면 필드 상태 ----
  const fields = $$('#tabPerm .Field');
  const state = {}; fields.forEach(f => { state[f.id] = []; });
  const fieldName = f => $('.Field__tit', f).textContent;

  const chip = (p, removable = true) => `<span class="Chip" data-id="${p.id}" title="${esc(p.team)} > ${esc(p.name)}"><span class="Chip__tx">${esc(p.name)}</span>${removable ? `<button type="button" class="Chip__close" aria-label="${esc(p.name)} 삭제">${ICON.close}</button>` : ''}</span>`;
  const badge = () => `<span class="Badge-Changed"><span class="Badge-Changed__ic">${ICON.complete}</span>변경됨</span>`;

  function renderField(f) {
    const ids = state[f.id], msg = $('.Input-Msg--complete', f), inp = $('.Input__field', f);
    if (f.dataset.kind === 'single') {   // Figma 18:490812: 인풋 안에 값 + [변경됨] 배지
      const p0 = ids[0] && byId(ids[0]), box = $('.Input', f);
      $('.Input__chosen', f).innerHTML = p0 ? `<span class="Input__value" title="${esc(p0.team)} > ${esc(p0.name)}">${esc(p0.name)}</span>${f.dataset.changed ? badge() : ''}` : '';
      box.classList.toggle('has-value', !!p0);
      const on = !!(f.dataset.changed && p0);
      if (msg) { msg.hidden = !on; msg.textContent = on ? `${f.dataset.changed}→${p0.name}으로 변경되었습니다.` : ''; }
      on ? inp.setAttribute('aria-describedby', msg.id) : inp.removeAttribute('aria-describedby');
      inp.setAttribute('aria-label', `${fieldName(f)}${p0 ? ' ' + p0.name + ' 지정됨' : ''}`);
      return;
    }
    // 여러 명(2명 이상): Figma 1556:740344 카드 안 칩(부서 > 이름) 1줄 + 「N명 더보기」 → 누르면 구성원 모달
    //   (2026-12-18 요청: 「선택된 구성원 (총 N명)」 · [전체 삭제] · 카드 stroke 미노출). 0 · 1명은 기존 칩 그대로
    // Input filled (Figma 1552:529821): 첫 번째 선택 항목 「부서 > 이름」 + 2명 이상이면 「외 N명」(N SemiBold Neutral/800) · B3-Medium Fg/Label/Neutral · 넘치면 말줄임
    const p0 = ids[0] && byId(ids[0]), rest = ids.length - 1;
    $('.Input__chosen', f).innerHTML = p0 ? `<span class="Input__value" title="${esc(p0.team)} > ${esc(p0.name)}${rest ? ` 외 ${rest}명` : ''}">${esc(p0.team)} &gt; ${esc(p0.name)}${rest ? ` 외 <b class="Input__more">${rest}</b>명` : ''}</span>` : '';
    $('.Input', f).classList.toggle('has-value', !!p0);
    inp.setAttribute('aria-label', `${fieldName(f)}${p0 ? ` ${p0.name}${rest ? ` 외 ${rest}명` : ''} 지정됨` : ''}`);
    const sel = $('.Sel', f), many = !!sel && ids.length > 1;
    $('.Chip-Group', f).innerHTML = many ? '' : ids.map(id => chip(byId(id))).join('');
    if (sel) sel.hidden = !many; if (!many) return;
    $('.Sel__chips', sel).innerHTML = ids.map(id => { const p = byId(id);
      return `<span class="Chip" role="listitem" data-id="${p.id}"><span class="Chip__tx">${esc(p.team)} &gt; ${esc(p.name)}</span><button type="button" class="Chip__close" aria-label="${esc(p.name)} 삭제">${ICON.close}</button></span>`; }).join('');
    fitSel(f);
  }
  // 1줄 처리: 첫 줄에 들어가는 칩만 남기고 「N명 더보기」 칩을 붙임 (더보기 칩까지 1줄에 들어가게 뒤에서부터 숨김)
  function fitSel(f) {
    const sel = $('.Sel', f); if (!sel || sel.hidden) return;
    const box = $('.Sel__chips', sel);
    $('.Sel__more', box)?.remove();
    const chips = $$('.Chip', box); chips.forEach(c => { c.hidden = false; });
    if (!chips.length) return;
    const top = chips[0].offsetTop, over = () => chips.filter(c => !c.hidden).some(c => c.offsetTop > top);
    if (!over()) return;
    const more = document.createElement('button'); more.type = 'button'; more.className = 'Chip Sel__more'; box.appendChild(more);
    const label = () => { const n = chips.filter(c => c.hidden).length; more.innerHTML = `${ICON.add}<span class="Chip__tx">${n}명 더보기</span>`; more.setAttribute('aria-label', `선택된 구성원 ${n}명 더보기`); };
    for (let i = chips.length - 1; i > 0 && (over() || more.offsetTop > top); i--) { chips[i].hidden = true; label(); }
    label();
  }
  function applyField(f, ids) {
    if (f.dataset.kind === 'single') {
      const prev = state[f.id][0], next = ids[0];
      if (!next) delete f.dataset.changed;
      else if (prev && prev !== next) f.dataset.changed = byId(prev).name;
    }
    state[f.id] = ids.slice(); renderField(f);
  }

  // ---- 구성원 선택 모달 ----
  const dim = document.createElement('div'); dim.className = 'Dimmed'; dim.hidden = true; document.body.appendChild(dim);
  let M = null;   // 현재 모달 상태

  function treeHtml(n, lv) {
    const kids = n.ch || [];
    return `<li${lv > 1 ? '' : ''}><div class="Tree__row" style="--lv:${lv}">
      <button type="button" class="Tree__tog${kids.length ? '' : ' Tree__tog--leaf'}"${kids.length ? ` aria-expanded="true" aria-label="${esc(n.name)} 접기"` : ' tabindex="-1" aria-hidden="true"'}>${ICON['tree-chev']}</button>
      <label class="Tree__lab"><input type="radio" class="Radio" name="pickOrg" value="${n.id}">${esc(n.name)}</label></div>
      ${kids.length ? `<ul>${kids.map(c => treeHtml(c, lv + 1)).join('')}</ul>` : ''}</li>`;
  }

  function openPick(f, query) {
    const multi = f.dataset.kind === 'multi';
    M = {f, multi, ck: [], sel: state[f.id].slice(), org: null, q: query || '', by: 'all', sort: {k: null, dir: 1}};
    const tit = multi ? '구성원 선택' : '구성원 설정';
    dim.innerHTML = `<div class="Popup" role="dialog" aria-modal="true" aria-labelledby="pkTit" aria-describedby="pkFor">
      <header class="Popup-Header"><h2 class="Popup-Header__tit" id="pkTit">${tit}</h2><span id="pkFor" hidden>${esc(fieldName(f))} 담당자 ${multi ? '여러 명 선택' : '1명 선택'}</span>
        <button type="button" class="Popup__x" data-close aria-label="닫기">${ICON['pop-close']}</button></header>
      <div class="Popup__body">
        <div class="Search" role="search">
          <div class="Search__filter"><div class="Search__select"><button type="button" class="Search__trigger" aria-haspopup="listbox" aria-expanded="false" aria-label="검색 범위"><span>전체</span>${ICON['sel-chev']}</button>
            <div class="Search__menu" role="listbox" aria-label="검색 범위" hidden>${[['all','전체'],['team','부서'],['pos','직책'],['name','이름']].map(([v, t]) => `<button type="button" class="Search__opt" role="option" data-by="${v}" aria-selected="${v === 'all'}">${t}</button>`).join('')}</div></div></div>
          <input class="Search__input" type="search" placeholder="검색어를 입력해주세요." aria-label="구성원 검색" value="${esc(M.q)}" autocomplete="off">
          <button type="button" class="Search__btn" aria-label="검색">${ICON.search16}</button>
        </div>
        <div class="Pick">
          <section class="Pick__col Pick__col--tree" aria-labelledby="pkOrg"><h3 class="Pick__tit" id="pkOrg">조직도</h3>
            <div class="Pick__box"><ul class="Tree" role="tree" aria-label="조직도">${treeHtml(ORG, 0)}</ul></div></section>
          <section class="Pick__col Pick__col--result" aria-labelledby="pkRes"><h3 class="Pick__tit" id="pkRes">검색결과<span class="Pick__cnt" id="pkCnt"></span></h3>
            <div class="Pick__box Pick__box--tbl"><div class="Pick__scroll"><table class="Tbl"><colgroup><col class="Tbl__ck"><col><col><col style="width:${multi ? '17%' : '32%'}"></colgroup>
              <thead><tr><th scope="col">${multi ? `<span class="Check-Wrap"><input type="checkbox" class="Check" id="pkAll" aria-label="검색결과 전체 선택">${ICON.check}</span>` : '<span class="sr-only">선택</span>'}</th>
                ${[['team','부서'],['pos','직책'],['name','이름']].map(([k, t]) => `<th scope="col"><button type="button" class="Tbl__sort" data-k="${k}" aria-sort="${k === 'name' ? 'descending' : 'ascending'}">${t}${ICON['sort-up']}</button></th>`).join('')}</tr></thead>
              <tbody id="pkRows"></tbody></table></div></div></section>
          ${multi ? `<section class="Pick__col Pick__col--chosen" aria-labelledby="pkSel"><h3 class="Pick__tit" id="pkSel">선택된 구성원</h3><div class="Pick__box Pick__box--chosen"><div class="Pick__bar" id="pkBar" hidden><span class="Pick__barl"><button type="button" class="Pick__ckall" id="pkCkAll" role="checkbox" aria-checked="false" aria-labelledby="pkCkLab">${ICON.check}${ICON['ck-ind']}</button><span class="Pick__cklab" id="pkCkLab">전체 선택<span class="Pick__cktot">(총 <b id="pkCkCnt">0</b>명)</span></span></span><button type="button" class="Button--outline-assistive-xsmall" id="pkOut">선택 제외</button></div><hr class="Pick__div" hidden><div class="Pick__chips" id="pkChips" aria-live="polite"></div></div></section>` : ''}
        </div>
      </div>
      <div class="Popup-Bottom"><button type="button" class="Button--outline-assistive-large" data-close>취소</button><button type="button" class="Button--solid-primary-large" id="pkOk">적용하기</button></div>
    </div>`;
    dim.hidden = false;
    renderRows(); renderChosen();
    const si = $('.Search__input', dim); si.focus(); si.setSelectionRange(si.value.length, si.value.length);
  }
  function closePick() { if (!M) return; dim.hidden = true; dim.innerHTML = ''; const f = M.f; M = null; $('.Input__field', f).focus(); }

  function rows() {
    const q = M.q.trim().toLowerCase();
    let list = PEOPLE;
    if (M.org) { const t = teamsOf(findNode(M.org)); list = list.filter(p => t.includes(p.team)); }
    if (q) list = list.filter(p => (M.by === 'all' ? [p.team, p.pos, p.name] : [p[M.by]]).some(v => v.toLowerCase().includes(q)));
    if (M.sort.k) { const k = M.sort.k; list = list.slice().sort((a, b) => a[k].localeCompare(b[k], 'ko') * M.sort.dir); }
    return list;
  }
  function renderRows() {
    const list = rows(), tb = $('#pkRows', dim);
    $('#pkCnt', dim).textContent = `(${list.length}건)`;
    tb.innerHTML = list.length ? list.map(p => {
      const on = M.sel.includes(p.id);
      const ctl = M.multi
        ? `<span class="Check-Wrap"><input type="checkbox" class="Check" data-id="${p.id}"${on ? ' checked' : ''} aria-label="${esc(p.team)} ${esc(p.name)} 선택">${ICON.check}</span>`
        : `<input type="radio" class="Radio Radio--lg" name="pkOne" data-id="${p.id}"${on ? ' checked' : ''} aria-label="${esc(p.team)} ${esc(p.name)} 선택">`;
      return `<tr data-id="${p.id}" class="${on ? 'is-on' : ''}"><td>${ctl}</td><td title="${esc(p.team)}">${esc(p.team)}</td><td title="${esc(p.pos)}">${esc(p.pos)}</td><td>${esc(p.name)}</td></tr>`;
    }).join('') : `<tr><td colspan="4" class="Tbl-Empty"><div class="EmptyState" role="status"><span class="EmptyState__icon" aria-hidden="true">${ICON['empty-paper']}</span><p class="EmptyState__tit">검색 결과가 없습니다.</p></div></td></tr>`;
    const all = $('#pkAll', dim);
    if (all) { const n = list.filter(p => M.sel.includes(p.id)).length; all.checked = !!list.length && n === list.length; all.indeterminate = n > 0 && n < list.length; }
    $('#pkOk', dim).disabled = false;
  }
  // 선택된 구성원: 여러 명(2명 이상) 선택 시에만 Figma 1552:566099 · 1548:524363 케이스
  //   [전체 선택 (총 N명)] + [선택 제외] · 구분선 · 칩(체크 + 부서 > 이름 + ×). 0 · 1명은 기존 화면(903:615765) 그대로
  function renderChosen() {
    const box = $('#pkChips', dim); if (!box) return;
    M.ck = M.ck.filter(id => M.sel.includes(id));
    const many = M.sel.length > 1, bar = $('#pkBar', dim);
    bar.hidden = !many; bar.nextElementSibling.hidden = !many;
    if (!M.sel.length) { box.innerHTML = '<p class="Pick__none">선택된 구성원이 없습니다.</p>'; return; }
    if (!many) { const id = M.sel[0], p = byId(id); M.ck = [];
      box.innerHTML = `<span class="Chip" data-id="${id}"><span class="Chip__tx">${esc(p.team)} &gt; ${esc(p.name)}</span><button type="button" class="Chip__close" data-unpick="${id}" aria-label="${esc(p.name)} 선택 해제">${ICON['chip-close']}</button></span>`; return; }
    const n = M.ck.length, all = n === M.sel.length;
    $('#pkCkAll', dim).className = 'Pick__ckall' + (all ? ' is-on' : n ? ' is-mixed' : '');
    $('#pkCkAll', dim).setAttribute('aria-checked', all ? 'true' : n ? 'mixed' : 'false');
    $('#pkCkCnt', dim).textContent = n;
    box.innerHTML = M.sel.map(id => { const p = byId(id), on = M.ck.includes(id);
      return `<span class="Chip Chip--ck"><button type="button" class="Chip__ck${on ? ' is-on' : ''}" role="checkbox" aria-checked="${on}" data-ck="${id}" aria-label="${esc(p.team)} ${esc(p.name)} 선택">${ICON['ck-on']}</button><span class="Chip__tx" title="${esc(p.team)} &gt; ${esc(p.name)}">${esc(p.team)} &gt; ${esc(p.name)}</span><button type="button" class="Chip__close" data-unpick="${id}" aria-label="${esc(p.name)} 선택 해제">${ICON['chip-close']}</button></span>`; }).join('');
  }
  function toggle(id, on) {
    if (M.multi) { M.sel = on ? [...new Set([...M.sel, id])] : M.sel.filter(x => x !== id); }
    else M.sel = [id];
    renderRows(); renderChosen();
  }

  dim.addEventListener('click', e => {
    if (!M) return;
    const t = e.target;
    const menu = $('.Search__menu', dim), trig = $('.Search__trigger', dim);
    if (!t.closest('.Search__filter') && !menu.hidden) { menu.hidden = true; trig.setAttribute('aria-expanded', 'false'); }
    if (t.closest('[data-close]')) return closePick();
    if (t.closest('.Search__trigger')) { const o = menu.hidden; menu.hidden = !o; trig.setAttribute('aria-expanded', String(o)); if (o) $('.Search__opt[aria-selected="true"]', menu).focus(); return; }
    const opt = t.closest('.Search__opt');
    if (opt) { M.by = opt.dataset.by; $$('.Search__opt', menu).forEach(o => o.setAttribute('aria-selected', String(o === opt))); $('span', trig).textContent = opt.textContent; menu.hidden = true; trig.setAttribute('aria-expanded', 'false'); trig.focus(); renderRows(); return; }
    if (t.closest('.Search__btn')) { M.q = $('.Search__input', dim).value; renderRows(); return; }
    const tog = t.closest('.Tree__tog');
    if (tog && !tog.classList.contains('Tree__tog--leaf')) { const li = tog.closest('li'), open = li.classList.toggle('is-closed'); tog.setAttribute('aria-expanded', String(!open)); tog.setAttribute('aria-label', tog.getAttribute('aria-label').replace(/ (접기|펼치기)$/, open ? ' 펼치기' : ' 접기')); return; }
    const srt = t.closest('.Tbl__sort');
    if (srt) { const k = srt.dataset.k; M.sort = {k, dir: M.sort.k === k ? -M.sort.dir : (srt.getAttribute('aria-sort') === 'descending' ? -1 : 1)}; srt.setAttribute('aria-sort', M.sort.dir > 0 ? 'ascending' : 'descending'); renderRows(); return; }
    const ck = t.closest('[data-ck]');
    if (ck) { const id = ck.dataset.ck; M.ck = M.ck.includes(id) ? M.ck.filter(x => x !== id) : [...M.ck, id]; renderChosen(); if (e.detail === 0) $(`[data-ck="${id}"]`, dim)?.focus(); return; }   // 키보드로 누른 경우만 포커스 유지
    if (t.closest('#pkCkAll')) { M.ck = M.ck.length === M.sel.length ? [] : M.sel.slice(); renderChosen(); return; }
    if (t.closest('#pkOut')) { if (M.ck.length) { M.sel = M.sel.filter(x => !M.ck.includes(x)); M.ck = []; renderRows(); renderChosen(); } return; }
    const un = t.closest('[data-unpick]');
    if (un) { toggle(un.dataset.unpick, false); return; }
    if (t.id === 'pkOk') { applyField(M.f, M.sel); return closePick(); }
    const tr = t.closest('#pkRows tr[data-id]');
    if (tr && !t.matches('input')) { const id = tr.dataset.id; toggle(id, M.multi ? !M.sel.includes(id) : true); }
  });
  dim.addEventListener('change', e => {
    if (!M) return; const t = e.target;
    if (t.name === 'pickOrg') { M.org = t.value === ORG.id ? null : t.value; renderRows(); return; }
    if (t.id === 'pkAll') { const ids = rows().map(p => p.id); M.sel = t.checked ? [...new Set([...M.sel, ...ids])] : M.sel.filter(x => !ids.includes(x)); renderRows(); renderChosen(); return; }
    if (t.dataset.id) toggle(t.dataset.id, M.multi ? t.checked : true);
  });
  dim.addEventListener('input', e => { if (M && e.target.matches('.Search__input')) { M.q = e.target.value; renderRows(); } });
  dim.addEventListener('keydown', e => {
    if (!M) return;
    const menu = $('.Search__menu', dim);
    if (e.key === 'Escape') { e.preventDefault(); if (!menu.hidden) { menu.hidden = true; $('.Search__trigger', dim).setAttribute('aria-expanded', 'false'); $('.Search__trigger', dim).focus(); } else closePick(); return; }
    if (e.key === 'Enter' && e.target.matches('.Search__input') && !e.isComposing) { e.preventDefault(); M.q = e.target.value; renderRows(); return; }
    if (!menu.hidden && (e.key === 'ArrowDown' || e.key === 'ArrowUp')) { e.preventDefault(); const o = $$('.Search__opt', menu), i = o.indexOf(document.activeElement); o[(i + (e.key === 'ArrowDown' ? 1 : o.length - 1)) % o.length].focus(); return; }
    if (e.key === 'Tab') {   // 포커스를 모달 안에 둠
      const fo = $$('button:not([disabled]),input:not([disabled]):not([type="radio"]),input[type="radio"]:checked,[tabindex]:not([tabindex="-1"])', dim).filter(x => x.offsetParent !== null);
      const a = fo[0], z = fo[fo.length - 1];
      if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
    }
  });

  // ---- 화면 Input: 검색어 입력 후 Enter / 검색 아이콘 → 모달 ----
  fields.forEach(f => {
    const inp = $('.Input__field', f);
    // 터치 영역: Input 전체(플레이스홀더 · 값 · 배지 포함)를 누르면 바로 모달 · 키보드는 검색어 입력 후 Enter
    $('.Input', f).addEventListener('click', e => { if (e.target.closest('[data-search]')) return; const q = inp.value; inp.value = ''; openPick(f, q); });
    if ($('.Sel', f)) new ResizeObserver(() => fitSel(f)).observe($('.Sel__card', f));
    inp.addEventListener('keydown', e => {
      if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); const q = inp.value; inp.value = ''; openPick(f, q); }
      else if (e.key === 'Backspace' && !inp.value && f.dataset.kind === 'single' && state[f.id].length) { delete f.dataset.changed; state[f.id] = []; renderField(f); }   // 1명 칸: 빈 입력에서 Backspace = 지정 해제
    });
    $('[data-search]', f).addEventListener('click', () => { const q = inp.value; inp.value = ''; openPick(f, q); });
  });
  document.addEventListener('click', e => {
    const mo = e.target.closest('#tabPerm .Sel__more');
    if (mo) { openPick(mo.closest('.Field'), ''); return; }   // 더보기 → 구성원 모달 (선택된 구성원 전체 확인 · 수정)
    const x = e.target.closest('#tabPerm .Chip__close'); if (!x) return;
    const f = x.closest('.Field'), id = x.closest('.Chip').dataset.id;
    if (f.dataset.kind === 'single') delete f.dataset.changed;
    state[f.id] = state[f.id].filter(v => v !== id); renderField(f); $('.Input__field', f).focus();
  });
  // 설정 탭: 이 파일에는 이 탭 화면만 있음 (컨펌 파일에서는 다른 설정 화면으로 연결)
  $$('.Tab-Item-Underline').forEach(b => b.addEventListener('click', e => e.preventDefault()));

  // ---- 테스트 상태 ----
  const q = new URLSearchParams(location.search);
  if (q.get('state') === 'filled') {
    const pick = names => names.map(n => PEOPLE.find(p => p.name === n).id);
    applyField($('#fPm'), pick(['이서연'])); applyField($('#fPm'), pick(['김경은']));
    applyField($('#fPmo'), pick(['홍길동', '민병관', '최성훈']));
    applyField($('#fPmTo'), pick(['김경은']));
    applyField($('#fPmCc'), pick(['박준호', '정다은']));
    applyField($('#fPmoTo'), pick(['홍길동', '민병관']));
    applyField($('#fPmoCc'), pick(['윤지호']));
  }
  if (q.get('pick')) { const f = document.getElementById(q.get('pick')); if (f) openPick(f, q.get('q') || ''); }
})();
