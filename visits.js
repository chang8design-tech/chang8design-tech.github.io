/* 教材封面的「← 機械學習首頁」旁邊加「💬 我要留言」，連到入口首頁最下方 */
(function () {
  var L = location, page = L.pathname.split('/')[1]; if (L.hostname !== 'chang8design-tech.github.io' || !page || /\.html?$/.test(page)) return;
  var add = function () {
    var a = [].filter.call(document.querySelectorAll('a'), function (x) { return x.textContent.indexOf('機械學習首頁') >= 0; })[0]; if (!a || document.getElementById('say-link')) return;
    var b = a.cloneNode(false); b.id = 'say-link'; b.href = '/?from=' + page + '#say'; b.textContent = '💬 我要留言'; b.removeAttribute('title'); b.removeAttribute('aria-label'); b.style.marginLeft = '14px'; b.style.whiteSpace = 'nowrap'; a.parentNode.insertBefore(b, a.nextSibling);
    var q = a.parentNode, c = getComputedStyle(q); if (c.display !== 'flex' || c.flexDirection !== 'column') return;      // 模擬機台的窄標題列：放在同一行，不撐高；放不下就不顯示
    var w = document.createElement('span'); w.style.whiteSpace = 'nowrap'; q.insertBefore(w, a); w.appendChild(a); w.appendChild(b); a.style.display = b.style.display = 'inline'; b.textContent = '💬留言'; b.style.marginLeft = '6px'; if (b.getBoundingClientRect().right > q.getBoundingClientRect().right + 1) b.style.display = 'none';
  };
  try { document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', add) : add(); } catch (e) { }
})();
/* 點閱次數統計：只送「哪一個教材」，不收姓名、IP 或任何識別碼 */
(function () {
  var URL = 'https://script.google.com/macros/s/AKfycbwaH3WB3WsGnMwY6blp-VvUsK3bzzHSj6LaQTZ-DOPcZKZyC-TKAH4XQoSGBfOprnjt/exec', L = location;
  if (L.hostname !== 'chang8design-tech.github.io') return;      // 本機預覽不算
  try {
    var page = decodeURIComponent(L.pathname).split('/')[1] || '首頁', now = Date.now(), day = new Date(now + 288e5).toISOString().slice(0, 10);
    if (/\.html?$/.test(page)) page = '首頁';
    var once = function (k) { try { k = 'visit-day:' + k; if (localStorage.getItem(k) === day) return 0; localStorage.setItem(k, day); return 1; } catch (e) { return 0; } };
    try { var k = 'visit:' + page; if (now - (sessionStorage.getItem(k) || 0) < 18e5) return; sessionStorage.setItem(k, now); } catch (e) { }      // 同一分頁 30 分鐘內重新整理只算一次
    navigator.sendBeacon(URL, JSON.stringify({ action: 'hit', p: page, n: once(page), s: once('*') }));
  } catch (e) { }
})();
