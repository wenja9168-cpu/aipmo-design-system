/* ===== [작업 슬롯] 설정 › PM Monthly / 직책자 Dashboard 설정 — 화면 동작 ===== */
(() => {
  const PJ = {no: '90100032', name: '포스코ICT 스마트팩토리 AI 통합 플랫폼', pm: '김PM'};
  const MR = {start: '2026.03', end: '2027.02', today: '2026.12.07',
    got: {'2026.03': '04.03', '2026.04': '05.02', '2026.05': '06.03', '2026.06': '07.01', '2026.07': '08.05', '2026.08': '09.02', '2026.09': '10.03', '2026.10': '11.04'}};
  const S = {monthly: true, y: 2026, m: ''};
  const $ = s => document.querySelector(s);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
  const p2 = n => String(n).padStart(2, '0');
  const nx = m => { const [y, mo] = m.split('.').map(Number); return mo === 12 ? `${y + 1}.01` : `${y}.${p2(mo + 1)}`; };
  const got = m => MR.got[m] ? `${nx(m).slice(0, 4)}.${MR.got[m]}` : '';
  const subj = m => `[${PJ.no}][월간보고] ${PJ.name} ${+m.slice(5)}월 보고`;
  const state = m => MR.got[m] ? 'ok' : `${nx(m)}.01` <= MR.today ? 'miss' : 'wait';
  const ICON = window.WASH_ICON;
  const tag = (txt, color, extra = '', check = false) => `<span class="Tag Tag--${color}-solid"${extra}>${esc(txt)}${check ? `<span class="Tag__suffix" aria-label="완료">${ICON.check}</span>` : ''}</span>`;

  function render() {
    const off = !S.monthly, cur = MR.today.slice(0, 7);
    const years = [...new Set([MR.start, MR.end].map(m => +m.slice(0, 4)))];
    const yms = Array.from({length: 12}, (_, i) => `${S.y}.${p2(i + 1)}`);
    const ok = m => m >= MR.start && m <= MR.end && m <= cur;
    const ms = (S.m ? [S.m] : yms.filter(ok)).reverse();
    const due = ms.filter(m => got(m) || `${nx(m)}.01` <= MR.today), nOk = due.filter(m => MR.got[m]).length;
    // 스위치
    const sw = $('#pmSwitch'); sw.setAttribute('aria-checked', String(S.monthly));
    $('#mrBox').hidden = off;   // 설정 Off → 월간보고 현황 Container 미노출 (Figma 1971:148218)
    // 건수
    const cnt = $('#mrCount'); if (cnt) cnt.innerHTML = `| 제출 <b class="is-primary">${nOk}</b> / ${due.length}건 · 미수신 <b class="is-error">${due.length - nOk}</b>건`;
    // 연도
    $('#mrYear').textContent = `${S.y}년`;
    $('#mrPrev').disabled = !years.includes(S.y - 1);
    $('#mrNext').disabled = !years.includes(S.y + 1);
    // 월 필터 (Tab/Item/Square)
    $('#mrMonths').innerHTML = `<button type="button" class="Tab-Item-Square${S.m ? '' : ' is-selected'}" role="tab" aria-selected="${!S.m}" data-m="">전체</button>`
      + yms.map(m => `<button type="button" class="Tab-Item-Square${S.m === m ? ' is-selected' : ''}" role="tab" aria-selected="${S.m === m}" data-m="${m}" ${ok(m) ? '' : 'disabled'}>${+m.slice(5)}월</button>`).join('');
    // 표 / EmptyState
    const body = $('#mrBody');
    if (!ms.length) {
      body.innerHTML = `<div class="EmptyState EmptyState--full" role="status"><div class="EmptyState__con"><span class="EmptyState__icon" aria-hidden="true">${ICON.empty}</span><p class="EmptyState__desc">이 연도에 보고 기간이 없습니다.</p></div></div>`;
      return;
    }
    const rows = ms.map(m => {
      const [y, mo] = m.split('.').map(Number), n = nx(m), g = got(m);
      const sd = [[1, `${m}.${p2(new Date(y, mo, 0).getDate() - 7)}`], [2, `${n}.01`], [3, `${n}.10`]];
      const rem = sd.map(([k, d]) => g && g < d ? tag(`${k}차`, 'neutral-80', ' title="수신되어 제외"')
        : d <= MR.today ? tag(`${k}차`, 'green-50', '', true)
        : off ? tag(`${k}차 ${d.slice(5)}`, 'blue-50', ' title="자동 발송 꺼짐"')
        : tag(`${k}차 ${d.slice(5)}${k === 3 ? ' PMO' : ''}`, 'blue-50', ' title="발송 예정"')).join('');
      const k = state(m), st = {ok: ['수신', 'green-50'], miss: ['미수신', 'red-50'], wait: ['수신 전', 'neutral-80']}[k];
      const link = g ? `<button type="button" class="Button--text-primary-medium" data-mail="${m}" data-tip="${esc(subj(m))}"><span class="Button__text">${esc(subj(m))}</span><span class="Button__suffix" aria-hidden="true">${ICON.outlink}</span></button>` : '-';
      return `<tr class="${off ? 'is-disabled' : ''}"><td class="Table-Cell Table-Cell--semibold">${m}</td><td class="Table-Cell">${tag(st[0], st[1])}</td><td class="Table-Cell Table-Cell--semibold">${g ? g.slice(5) : '-'}</td><td class="Table-Cell Table-Cell--text-link">${link}</td><td class="Table-Cell Table-Cell--tagset"><div class="Table-Item-Status__tagset">${rem}</div></td></tr>`;
    }).join('');
    // 제출 목록 · 총 N건 · 미수신 n건 (Figma 1981:566722)
    const miss = ms.filter(m => state(m) === 'miss').length;
    const total = `<div class="Total"><span class="Total__tit">제출 목록</span><span class="Total__div" aria-hidden="true"></span><span class="Total__cnt">총 <b>${ms.length}</b>건</span>${miss ? `<span class="Tag Tag--red-50-solid Total__tag">미수신 <b>${miss}</b>건</span>` : ''}</div>`;
    body.innerHTML = total + `<div class="DataTable DataTable--normal"><div class="DataTable__scroll"><table>
      <colgroup><col style="width:var(--col-160)"><col style="width:var(--col-160)"><col style="width:var(--col-160)"><col><col style="width:var(--col-230)"></colgroup>
      <thead><tr><th class="Table-Cell Table-Cell--header" scope="col">보고월</th><th class="Table-Cell Table-Cell--header" scope="col">수신여부</th><th class="Table-Cell Table-Cell--header" scope="col">수신일시</th><th class="Table-Cell Table-Cell--header" scope="col">메일 제목</th><th class="Table-Cell Table-Cell--header" scope="col">리마인드 여부</th></tr></thead>
      <tbody>${rows}</tbody></table></div></div>`;
  }

  // ---- Popup (Alert / Modal) ----
  let lastFocus = null;
  const dim = $('#washDim');
  const trap = e => {
    if (e.key === 'Escape') { closePopup(); return; }
    if (e.key !== 'Tab') return;
    const f = [...dim.querySelectorAll('button:not([disabled])')]; if (!f.length) return;
    const a = f[0], z = f[f.length - 1];
    if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
    else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
  };
  function openPopup(html) {
    lastFocus = document.activeElement; dim.innerHTML = html; dim.hidden = false;
    dim.addEventListener('keydown', trap);
    const first = dim.querySelector('[data-autofocus]') || dim.querySelector('button'); first && first.focus();
  }
  function closePopup() { dim.hidden = true; dim.innerHTML = ''; dim.removeEventListener('keydown', trap); lastFocus && lastFocus.focus(); }
  // Alert (Figma 1975:175463 · 1975:175508) — 타이틀 없음: 설명 + 질문(Primary/700)
  function alertBox(title, msg, cancel, ok, onOk) {
    openPopup(`<div class="Popup Popup--alert-xsmall" role="alertdialog" aria-modal="true" aria-labelledby="alMsg">
      <button type="button" class="Button--icon-assistive-xsmall Popup__close" data-close aria-label="닫기">${ICON['close-line']}</button>
      <p class="Popup__msg" id="alMsg">${msg}<strong>${title}</strong></p>
      <div class="Button-Actions Button-Actions--split"><button type="button" class="Button--outline-assistive-large" data-close>${cancel}</button><button type="button" class="Button--solid-primary-large" id="alOk" data-autofocus>${ok}</button></div></div>`);
    $('#alOk').onclick = () => { closePopup(); onOk(); };
  }
  function mailModal(m) {
    const g = got(m), mo = +m.slice(5);
    const row = (k, v) => `<tr><th class="Table-Cell Table-Cell--header" scope="row">${k}</th><td class="Table-Cell">${v}</td></tr>`;
    // FileUpload/Item/List — 맨앞 Icon/Color/Tint/Data: 자료 유형별 Color·Icon (Figma 1975:563042 등록자료 툴팁)
    //   문서 orange·Rfp / 이미지 blue·Photo / 메일 purple·Email / 음성자료 green·Record
    const FILE_TYPE = [
      ['orange', 'rfp',   ['pdf', 'doc', 'docx', 'xls', 'xlsx', 'ppt', 'pptx', 'txt', 'rtf', 'odt']],
      ['blue',   'photo', ['jpg', 'jpeg', 'png', 'gif', 'bmp', 'webp', 'tiff', 'heic']],
      ['purple', 'email', ['eml', 'msg']],
      ['orange', 'rfp',   ['csv', 'json', 'xml']]   // 데이터: 툴팁에 유형 없음 → 문서와 같게 (확인 필요)
    ];
    const fileType = ext => (FILE_TYPE.find(t => t[2].includes(ext)) || FILE_TYPE[0]).slice(0, 2);
    const chip = f => { const i = f.lastIndexOf('.'), base = f.slice(0, i), ext = f.slice(i), [c, ic] = fileType(ext.slice(1).toLowerCase());
      return `<div class="FileUpload-Item-List"><span class="Icon-Color-Tint-Data Icon-Color-Tint-Data--${c}" aria-hidden="true">${ICON[ic]}</span><span class="FileUpload-Item-List__tit"><span class="FileUpload-Item-List__name">${esc(base)}</span><span class="FileUpload-Item-List__ext">${esc(ext)}</span></span></div>`; };
    const files = ['차세대 포스코ICT 스마트팩토리 AI 통합 플랫폼 구축_월간보고서.docx', '차세대 포스코ICT 스마트팩토리 AI 통합 플랫폼 구축_공정현황.ppt', '차세대 포스코ICT 스마트팩토리 AI 통합 플랫폼 구축.docx'];   // Figma 1972:149678 샘플
    openPopup(`<div class="Popup Popup--modal-medium" role="dialog" aria-modal="true" aria-labelledby="mdTit">
      <header class="Popup-Header"><h2 class="Popup-Header__tit" id="mdTit">${m} 월간보고</h2><button type="button" class="Button--icon-assistive-xsmall" data-close aria-label="닫기">${ICON['close-bold']}</button></header>
      <div class="Popup__content">
        <section class="Popup-Section" aria-labelledby="mdInfo"><h3 class="Popup-Section__tit" id="mdInfo">월간보고 항목</h3>
        <div class="DataTable DataTable--normal DataTable--kv"><table>
          ${row('제목', esc(subj(m)))}${row('보낸사람', esc(PJ.pm))}${row('받는사람', 'aipmo@sk.com')}${row('수신일시', `${g} 09:${p2(10 + mo)}`)}
        </table></div></section>
        <section class="Popup-Section" aria-labelledby="mdFile"><h3 class="Popup-Section__tit" id="mdFile">첨부 파일<span class="Popup-Section__cnt">(<b>${files.length}</b>개)</span></h3>
          <div class="FileUpload"><div class="FileUpload-Group">${files.map(chip).join('')}</div></div></section>
        <section class="Popup-Section" aria-labelledby="mdBody"><h3 class="Popup-Section__tit" id="mdBody">상세 내용</h3>
        <div class="Mail-Body" tabindex="0">${[0, 1].map(() => `안녕하세요, ${esc(PJ.name)} PM ${esc(PJ.pm)}입니다.

${m.replace('.', '년 ')}월 월간보고 송부드립니다.

1. 공정률: ${40 + mo * 4}% (계획 ${42 + mo * 4}%)
2. 주요 이슈: ${mo % 2 ? '고객 요구사항 변경 검토 중' : '특이사항 없음'}
3. 다음 달 계획: ${mo === 12 ? 1 : mo + 1}월 계획 공정 진행

자세한 내용은 첨부한 월간보고서와 공정현황을 확인 부탁드립니다.

감사합니다.`).join('\n\n')}</div></section>
      </div></div>`);
  }
  // ---- Toast (580 고정 · Container 상단 10 · 순차 중첩) ----
  function toast(msg) {
    const box = $('#washToast');
    const t = document.createElement('div');
    t.className = 'Toast Toast--success-light'; t.setAttribute('role', 'status');
    t.innerHTML = `<span class="Toast__icon" aria-hidden="true">${ICON.success}</span><span class="Toast__text">${esc(msg)}</span>`;
    box.appendChild(t);
    requestAnimationFrame(() => t.classList.add('is-in'));
    setTimeout(() => { t.classList.remove('is-in'); t.classList.add('is-out'); setTimeout(() => t.remove(), 240); }, 320 + 3000);
  }
  // ---- Tooltip (white · top · 4px) — 말줄임된 메일 제목 ----
  const tip = $('#washTip');
  document.addEventListener('mouseover', e => {
    const b = e.target.closest('[data-tip]'); const tx = b && (b.querySelector('.Button__text') || b); if (!b || tx.scrollWidth <= tx.clientWidth) return;
    tip.textContent = b.dataset.tip; tip.hidden = false;
    const r = b.getBoundingClientRect(), tr = tip.getBoundingClientRect();
    tip.style.left = Math.max(8, r.left + r.width / 2 - tr.width / 2) + 'px'; tip.style.top = (r.top - tr.height - 4) + 'px';
  });
  document.addEventListener('mouseout', e => { if (e.target.closest('[data-tip]')) tip.hidden = true; });

  // ---- 이벤트 ----
  document.addEventListener('click', e => {
    const t = e.target.closest('button'); if (!t) return;
    if (t.hasAttribute('data-close')) return closePopup();
    if (t.id === 'pmSwitch') return S.monthly
      ? alertBox('PM Monthly 보고 대상을 해제하시겠습니까?', '해제하면 PM Monthly 보고에서 제외됩니다.', '취소', '해제', () => { S.monthly = false; render(); toast('PM Monthly 보고 대상이 해제되었습니다.'); })
      : alertBox('PM Monthly 보고 대상으로 설정하시겠습니까?', '설정 한 다음달 부터 매월 PM Monthly로<br>보고됩니다.', '아니오', '네', () => { S.monthly = true; render(); toast('PM Monthly 보고 대상으로 설정되었습니다.'); });
    if (t.id === 'mrPrev') { S.y--; S.m = ''; return render(); }
    if (t.id === 'mrNext') { S.y++; S.m = ''; return render(); }
    if (t.dataset.m !== undefined && t.classList.contains('Tab-Item-Square')) { S.m = t.dataset.m; return render(); }
    if (t.dataset.mail) return mailModal(t.dataset.mail);
    if (t.classList.contains('Tab-Item-Underline')) {
      document.querySelectorAll('.Tab-Item-Underline').forEach(b => { const on = b === t; b.classList.toggle('is-on', on); b.setAttribute('aria-selected', on); });
      const dash = t.dataset.tab === 'dash';
      $('#tabDash').hidden = !dash; $('#tabOther').hidden = dash;
    }
  });
  dim.addEventListener('mousedown', e => { if (e.target === dim) closePopup(); });
  // 검수용 상태 진입: ?state=off · ?year=2027 · ?pop=alert|modal|toast
  const q = new URLSearchParams(location.search);
  if (q.get('state') === 'off') S.monthly = false;
  if (q.get('year')) S.y = +q.get('year');
  render();
  if (q.get('pop') === 'alert') $('#pmSwitch').click();
  if (q.get('pop') === 'modal') mailModal('2026.10');
  if (q.get('pop') === 'toast') toast('PM Monthly 보고 대상으로 설정되었습니다.');
})();
