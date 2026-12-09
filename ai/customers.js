/* 顧客タブ（デモ）: 予約デモのスマホ画面に「予約／顧客」の下タブを追加する共通モジュール。
   各デモで window.CUSTOMER_DEMO = {theme, staff, customers, visitWord} を定義してから読み込む。
   データはページ内だけで保持し、閉じると消える（デモ）。 */
(function(){
  const cfg = window.CUSTOMER_DEMO || {};
  const phone = document.querySelector('.phone');
  if(!phone) return;
  const screen = phone.querySelector('.phone-screen, .screen') || phone;
  const pad = parseFloat(getComputedStyle(screen).paddingLeft) || 15;
  const theme = cfg.theme || '#28745b';
  const visitWord = cfg.visitWord || '来店';
  const staffList = cfg.staff || ['スタッフA','スタッフB'];
  const customers = (cfg.customers || []).map(c => ({...c, log: c.log.slice()}));

  const css = `
  .cx-tabs{position:sticky;bottom:0;display:grid;grid-template-columns:1fr 1fr;gap:4px;background:#fff;border-top:1px solid #e3e3e3;margin:14px calc(-1 * var(--cx-pad)) calc(-1 * var(--cx-pad));padding:6px 8px calc(6px + env(safe-area-inset-bottom));border-radius:0 0 28px 28px;z-index:5}
  .cx-tabs button{all:unset;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:1px;padding:6px 0;border-radius:14px;font-size:.78rem;font-weight:700;color:#7a8580;min-height:44px;justify-content:center}
  .cx-tabs button svg{width:22px!important;height:22px!important;background:none!important;box-shadow:none!important;border-radius:0!important}
  .cx-tabs button[aria-selected=true]{color:${theme};background:${theme}14}
  .cx-panel[hidden]{display:none!important}
  .cx-search{display:flex;gap:6px;align-items:center;background:#fff;border:1.5px solid ${theme}66;border-radius:14px;padding:0 10px;margin:4px 0 10px}
  .cx-search input{border:0!important;background:none!important;min-height:44px;flex:1;font:inherit;outline:none;padding:0}
  .cx-hint{font-size:.78rem;color:#6b7a74;margin:0 0 8px}
  .cx-list{display:flex;flex-direction:column;gap:6px}
  .cx-row{all:unset;cursor:pointer;display:flex;justify-content:space-between;align-items:center;gap:8px;background:#fff;border:1px solid #e6ebe8;border-radius:14px;padding:10px 12px}
  .cx-row b{font-size:.95rem}.cx-row small{display:block;color:#6b7a74;font-size:.74rem}
  .cx-count{font-weight:800;color:${theme};white-space:nowrap;font-size:.85rem}
  .cx-back{all:unset;cursor:pointer;color:${theme};font-weight:700;font-size:.85rem;padding:8px 0;min-height:32px}
  .cx-card{background:#fff;border:1px solid #e6ebe8;border-radius:16px;padding:12px 13px;margin-bottom:10px}
  .cx-name{font-size:1.15rem;font-weight:800;margin:0}
  .cx-stats{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-top:10px}
  .cx-stats div{background:${theme}10;border-radius:12px;padding:7px 4px;text-align:center}
  .cx-stats b{display:block;font-size:1.25rem;color:${theme};line-height:1.2}
  .cx-stats span{font-size:.7rem;color:#5f6d67}
  .cx-tags{display:flex;flex-wrap:wrap;gap:4px;margin-top:8px}
  .cx-tags span{font-size:.72rem;font-weight:700;border-radius:99px;padding:2px 9px;background:#fdecea;color:#a3382a}
  .cx-pin{background:#fff6dd;border:1px solid #f0d78f;border-radius:14px;padding:9px 11px;margin-bottom:10px;font-size:.85rem}
  .cx-pin b{color:#8a5a00}
  .cx-pin small{display:block;color:#8a7350;font-size:.72rem;margin-top:2px}
  .cx-h{font-size:.85rem;font-weight:800;margin:4px 0 6px;color:#3d4a45}
  .cx-log{border-left:2px solid ${theme}55;margin-left:5px;padding-left:12px;display:flex;flex-direction:column;gap:9px}
  .cx-log div{position:relative;font-size:.84rem;line-height:1.5}
  .cx-log div::before{content:"";position:absolute;left:-17px;top:5px;width:8px;height:8px;border-radius:50%;background:${theme}}
  .cx-log div.memo::before{background:#e0a43a}
  .cx-log time{display:block;font-size:.7rem;color:#7b8781}
  .cx-log .who{font-size:.7rem;font-weight:700;color:${theme};margin-left:4px}
  .cx-form{background:#fff;border:1.5px dashed ${theme}77;border-radius:16px;padding:10px 11px;margin-bottom:10px;display:flex;flex-direction:column;gap:6px}
  .cx-form textarea{min-height:64px!important;font:inherit;resize:vertical;border:1px solid #d5ddd9;border-radius:10px;padding:8px}
  .cx-form .r{display:flex;gap:6px;align-items:center;flex-wrap:wrap}
  .cx-form select{min-height:38px!important;margin:0}
  .cx-form label.chk{display:flex;gap:6px;align-items:center;font-size:.8rem;margin:0;white-space:nowrap}
  .cx-form label.chk input{width:18px!important;height:18px!important;min-height:0!important;margin:0!important;padding:0!important;flex:none;accent-color:${theme}}
  .cx-form button{margin:0;min-height:38px}
  .cx-ok{font-size:.78rem;color:${theme};font-weight:700}
  .cx-empty{font-size:.85rem;color:#6b7a74;padding:10px 2px}
  .cx-new{all:unset;cursor:pointer;font-size:.8rem;font-weight:700;color:${theme};padding:6px 0}
  `;
  const style = document.createElement('style'); style.textContent = css; document.head.append(style);
  screen.style.setProperty('--cx-pad', pad + 'px');

  const icon = {
    cal:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>',
    ppl:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="8" r="3.5"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 14c2 .7 3 2.6 3 6"/></svg>',
    search:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#7b8781" stroke-width="2.2" stroke-linecap="round" aria-hidden="true" style="background:none;box-shadow:none"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>'
  };

  // 既存の中身を「予約」パネルへ
  const booking = document.createElement('div');
  booking.className = 'cx-panel'; booking.id = 'cx-booking'; booking.setAttribute('role','tabpanel');
  const camera = screen.querySelector('.phone-camera, .camera');
  [...screen.childNodes].forEach(n => { if(n !== camera) booking.append(n); });
  const people = document.createElement('div');
  people.className = 'cx-panel'; people.id = 'cx-people'; people.setAttribute('role','tabpanel'); people.hidden = true;
  const tabs = document.createElement('nav');
  tabs.className = 'cx-tabs'; tabs.setAttribute('role','tablist'); tabs.setAttribute('aria-label','画面の切り替え');
  tabs.innerHTML = `<button type="button" role="tab" aria-selected="true" aria-controls="cx-booking" data-t="booking">${icon.cal}予約</button><button type="button" role="tab" aria-selected="false" aria-controls="cx-people" data-t="people">${icon.ppl}顧客</button>`;
  screen.append(booking, people, tabs);
  tabs.addEventListener('click', e => {
    const b = e.target.closest('button'); if(!b) return;
    const toPeople = b.dataset.t === 'people';
    booking.hidden = toPeople; people.hidden = !toPeople;
    tabs.querySelectorAll('button').forEach(x => x.setAttribute('aria-selected', String(x === b)));
    if(toPeople){ view = view || {mode:'list'}; draw(); }
  });

  let view = {mode:'list'};
  let query = '';
  const norm = s => (s||'').replace(/[\s　]/g,'').toLowerCase();
  const nowStamp = () => {
    const d = new Date(); const p = n => String(n).padStart(2,'0');
    return d.getFullYear()+'-'+p(d.getMonth()+1)+'-'+p(d.getDate())+' '+p(d.getHours())+':'+p(d.getMinutes());
  };
  const visits = c => c.log.filter(x => x.type === 'visit').length;
  const lastVisit = c => (c.log.filter(x => x.type === 'visit').map(x => x.at).sort().pop() || '—').slice(0,10);
  const nextBooking = c => (c.log.filter(x => x.type === 'booking' && x.at >= nowStamp().slice(0,10)).map(x => x.at).sort()[0] || '—').slice(5,16).replace('-','/');
  const pinned = c => c.log.filter(x => x.type === 'memo' && x.pin).sort((a,b)=>b.at.localeCompare(a.at))[0];
  const esc = s => String(s).replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));

  function draw(){
    people.innerHTML = '';
    if(view.mode === 'detail'){ drawDetail(customers.find(c => c.id === view.id)); return; }
    const head = document.createElement('div');
    head.innerHTML = `<h3 style="margin:2px 0 6px">顧客をさがす</h3><label class="cx-search">${icon.search}<input type="search" id="cx-q" placeholder="名前で検索（例：山田）" autocomplete="off" aria-label="顧客の名前で検索"></label><p class="cx-hint">名前の一部でOK。タップすると履歴・${visitWord}回数・メモが見られます。</p>`;
    people.append(head);
    const input = head.querySelector('#cx-q'); input.value = query;
    const list = document.createElement('div'); list.className = 'cx-list'; people.append(list);
    const fill = () => {
      query = input.value;
      const q = norm(query);
      const hits = customers.filter(c => !q || norm(c.name).includes(q) || norm(c.kana||'').includes(q))
        .sort((a,b) => (b.log.map(x=>x.at).sort().pop()||'').localeCompare(a.log.map(x=>x.at).sort().pop()||''));
      list.innerHTML = '';
      if(!hits.length){ list.innerHTML = `<p class="cx-empty">「${esc(query)}」に当てはまるお客さまはいません。</p>`; return; }
      for(const c of hits){
        const b = document.createElement('button'); b.type = 'button'; b.className = 'cx-row';
        const pin = pinned(c);
        b.innerHTML = `<span><b>${esc(c.name)}</b><small>最終${visitWord} ${esc(lastVisit(c))}${pin ? '　📌 引き継ぎあり' : ''}</small></span><span class="cx-count">${visits(c)}回</span>`;
        b.addEventListener('click', () => { view = {mode:'detail', id:c.id}; draw(); people.scrollIntoView({block:'nearest'}); });
        list.append(b);
      }
    };
    input.addEventListener('input', fill); fill();
  }

  function drawDetail(c){
    if(!c){ view = {mode:'list'}; draw(); return; }
    const back = document.createElement('button'); back.type='button'; back.className='cx-back'; back.textContent = '‹ 顧客一覧へ';
    back.addEventListener('click', () => { view = {mode:'list'}; draw(); });
    people.append(back);
    const card = document.createElement('div'); card.className = 'cx-card';
    card.innerHTML = `<p class="cx-name">${esc(c.name)} さま</p>${c.kana ? `<small style="color:#7b8781">${esc(c.kana)}</small>` : ''}
      <div class="cx-stats"><div><b>${visits(c)}</b><span>${visitWord}回数</span></div><div><b style="font-size:.95rem;padding-top:4px">${esc(lastVisit(c).slice(5).replace('-','/'))}</b><span>最終${visitWord}</span></div><div><b style="font-size:.95rem;padding-top:4px">${esc(nextBooking(c))}</b><span>次回予約</span></div></div>
      ${(c.tags||[]).length ? `<div class="cx-tags">${c.tags.map(t=>`<span>${esc(t)}</span>`).join('')}</div>` : ''}`;
    people.append(card);
    const pin = pinned(c);
    if(pin){
      const p = document.createElement('div'); p.className = 'cx-pin';
      p.innerHTML = `<b>📌 引き継ぎ</b>　${esc(pin.text)}<small>${esc(pin.at)}　${esc(pin.staff)} が記録</small>`;
      people.append(p);
    }
    // メモ入力
    const form = document.createElement('form'); form.className = 'cx-form';
    form.innerHTML = `<div class="cx-h" style="margin:0">接客メモを残す</div>
      <textarea id="cx-memo" placeholder="例：前回のカラーが気に入っていた／次回は窓側希望 など" maxlength="300" required aria-label="接客メモ"></textarea>
      <div class="r"><select id="cx-staff" aria-label="記録するスタッフ">${staffList.map(s=>`<option>${esc(s)}</option>`).join('')}</select>
      <label class="chk"><input type="checkbox" id="cx-pin"> 引き継ぎとして上に表示</label></div>
      <div class="r"><button type="submit">メモを保存</button><span class="cx-ok" aria-live="polite"></span></div>`;
    form.addEventListener('submit', e => {
      e.preventDefault();
      const text = form.querySelector('#cx-memo').value.trim(); if(!text) return;
      c.log.push({type:'memo', at:nowStamp(), staff:form.querySelector('#cx-staff').value, text, pin:form.querySelector('#cx-pin').checked});
      drawDetail_refresh(c, '保存しました。履歴に残りました。');
    });
    people.append(form);
    // 履歴
    const h = document.createElement('div'); h.className = 'cx-h'; h.textContent = '履歴（新しい順）'; people.append(h);
    const log = document.createElement('div'); log.className = 'cx-log';
    for(const x of c.log.slice().sort((a,b)=>b.at.localeCompare(a.at))){
      const d = document.createElement('div'); if(x.type === 'memo') d.className = 'memo';
      const label = {visit:visitWord, booking:'予約', contact:'連絡', memo:'メモ'}[x.type] || '';
      d.innerHTML = `<time>${esc(x.at)}　${label}${x.staff ? `<span class="who">対応：${esc(x.staff)}</span>` : ''}</time>${x.pin ? '📌 ' : ''}${esc(x.text)}`;
      log.append(d);
    }
    people.append(log);
  }
  function drawDetail_refresh(c, msg){
    people.innerHTML = ''; drawDetail(c);
    const ok = people.querySelector('.cx-ok'); if(ok) ok.textContent = msg;
  }

  // 予約フォームから申請されたら、顧客の履歴にも残す
  const form = document.getElementById('request');
  if(form){
    form.addEventListener('submit', () => {
      const name = (document.getElementById('name')||{}).value || '';
      const day = (document.getElementById('day')||{}).value || '';
      const time = (document.getElementById('time')||{}).value || '';
      const receipt = document.getElementById('receipt');
      setTimeout(() => {
        if(!name.trim() || !receipt || !/受け付け/.test(receipt.textContent)) return;
        let c = customers.find(x => norm(x.name) === norm(name));
        if(!c){ c = {id:'n'+Date.now(), name:name.trim(), log:[], tags:[]}; customers.push(c); }
        c.log.push({type:'booking', at:(day+' '+time).trim(), text:'仮予約の申請（予約フォームから）'});
        if(!people.hidden) draw();
      }, 0);
    }, true);
  }
})();
