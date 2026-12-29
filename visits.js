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
