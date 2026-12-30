/* 入口首頁最下方的留言區。只送暱稱、教材、留言；老師在後台按公開後才會顯示 */
(function () {
  var URL = 'https://script.google.com/macros/s/AKfycbwaH3WB3WsGnMwY6blp-VvUsK3bzzHSj6LaQTZ-DOPcZKZyC-TKAH4XQoSGBfOprnjt/exec', box = document.getElementById('say'); if (!box) return;
  var el = function (t, o, kids) { var e = Object.assign(document.createElement(t), o || {}); (kids || []).forEach(function (k) { e.append(k); }); return e; };
  document.head.append(el('style', { textContent:
    '#say{max-width:760px;margin:44px auto 0;padding:22px 20px;background:var(--card);border:1px solid var(--line);border-radius:14px;scroll-margin-top:14px}' +
    '#say h2{margin:0;font-size:24px;color:var(--acc)}#say h3{margin:26px 0 0;font-size:19px}#say p{margin:4px 0 0;color:var(--dim)}#say form{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:14px}' +
    '#say label{display:block;font-weight:bold;min-width:0}#say .w{grid-column:1/-1}#say input,#say select,#say textarea{display:block;width:100%;margin-top:4px;font:inherit;font-weight:normal;color:var(--ink);background:#1e2226;border:1px solid #6b747c;border-radius:8px;padding:9px 11px;min-height:44px}#say textarea{min-height:110px;resize:vertical}' +
    '#say button{font:inherit;font-weight:bold;cursor:pointer;border-radius:8px;min-height:44px;padding:8px 22px;border:1px solid var(--acc);background:none;color:var(--acc)}#say button.go2{background:var(--acc);color:#1e2226}#say button:disabled{opacity:.6;cursor:default}' +
    '#say :focus-visible{outline:3px solid #7dd3fc;outline-offset:2px}#say .end{display:flex;flex-wrap:wrap;gap:8px 14px;align-items:center}#say .st{flex:1 1 200px;color:var(--ink)}#say .st.bad{color:#ffb4a9}' +
    '#say ul{list-style:none;margin:10px 0 0;padding:0}#say li{padding:14px 0;border-top:1px solid var(--line);overflow-wrap:anywhere}#say li .d{color:var(--dim);font-size:14px;margin-left:10px}#say li div{white-space:pre-line;margin-top:4px}#say li .r{margin-top:10px;padding:8px 12px;background:#383e44;border-radius:8px}#say li .r b{color:var(--acc)}' +
    '@media(max-width:600px){#say{padding:18px 14px}#say form{grid-template-columns:1fr}}' }));
  /* 教材代號（網址第一段）→ 卡片名稱 */
  var names = { 首頁: '整個網站' }, sel = el('select', { name: 'p' });
  document.querySelectorAll('a.card').forEach(function (a) { var h = a.getAttribute('href').replace(/^https?:\/\/[^/]+\//, '').replace(/^\/?page\//, ''); if (/^[^/?#]+\/$/.test(h)) names[h.slice(0, -1)] = a.querySelector('h2').textContent.replace(/^[^\w\u4e00-\u9fff]+/, ''); });
  Object.keys(names).forEach(function (k) { sel.append(el('option', { value: k, textContent: names[k] })); });
  var from = new URLSearchParams(location.search).get('from'); if (from && names[from]) sel.value = from;
  var n = el('input', { name: 'n', maxLength: 12, required: true, autocomplete: 'off', placeholder: '例如：小車工' }), t = el('textarea', { name: 't', maxLength: 300, required: true, placeholder: '哪裡看不懂、哪裡很好用，都可以寫' });
  var st = el('span', { className: 'st' }), go = el('button', { className: 'go2', textContent: '送出留言' }), list = el('ul'), info = el('p', { textContent: '正在讀取留言…' }), more = el('button', { type: 'button', textContent: '看更多留言', hidden: true }), rows = [], show = 0;
  st.setAttribute('role', 'status');
  var say = function (m, bad) { st.textContent = m; st.className = bad ? 'st bad' : 'st'; };
  var form = el('form', {}, [el('label', {}, ['暱稱（12 個字以內）', n]), el('label', {}, ['想說哪個教材', sel]), el('label', { className: 'w' }, ['留言（300 個字以內）', t]), el('div', { className: 'w end' }, [go, st])]);
  box.append(el('h2', { textContent: '💬 留言區' }), el('p', { textContent: '請用暱稱，不要寫真實姓名、學號、電話或 Email。老師看過後才會公開。' }), form, el('h3', { textContent: '大家的留言' }), info, list, more);
  /* 一定要用 text/plain，Google 才收得到；逾時 25 秒 */
  var call = function (o) { var c = new AbortController(), k = setTimeout(function () { c.abort(); }, 25000); return fetch(URL, { method: 'POST', headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify(o), signal: c.signal }).then(function (r) { return r.json(); }).finally(function () { clearTimeout(k); }); };
  var paint = function () {
    rows.slice(show, show + 10).forEach(function (r) { var li = el('li', {}, [el('b', { textContent: r[2] }), el('span', { className: 'd', textContent: r[0].replace(/-/g, '/') + '　' + (names[r[1]] || r[1]) }), el('div', { textContent: r[3] })]); if (r[4]) li.append(el('div', { className: 'r' }, [el('b', { textContent: '老師回覆：' }), r[4]])); list.append(li); });
    show += 10; more.hidden = show >= rows.length;
  };
  more.onclick = paint;
  var load = function () {
    call({ action: 'board' }).then(function (r) { if (!r.ok) throw 0; rows = r.rows; info.textContent = rows.length ? '' : '還沒有留言，歡迎你當第一個。'; info.hidden = !!rows.length; paint(); })
      .catch(function () { info.textContent = '留言暫時讀不到，請稍後再重新整理。'; });
  };
  form.onsubmit = function (e) {
    e.preventDefault(); if (go.disabled) return;
    if (!n.value.trim() || t.value.trim().length < 2) return say('暱稱和留言都要寫，留言至少 2 個字。', true);
    go.disabled = true; say('送出中，請等幾秒…');
    call({ action: 'say', n: n.value.trim(), t: t.value.trim(), p: sel.value }).then(function (r) { if (!r.ok) return say((r.err || '沒有送出') + '。', true); t.value = ''; say('已送出，謝謝你！老師看過後才會出現在下面。'); })
      .catch(function () { say('沒有送出，請檢查網路後再按一次。你寫的內容還在。', true); }).finally(function () { go.disabled = false; });
  };
  if ('IntersectionObserver' in window) { var ob = new IntersectionObserver(function (x) { if (x[0].isIntersecting) { ob.disconnect(); load(); } }, { rootMargin: '500px' }); ob.observe(box); } else load();
  if (location.hash === '#say') box.scrollIntoView();
})();
