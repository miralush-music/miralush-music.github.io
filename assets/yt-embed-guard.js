/* 미라러쉬 — 퍼가기 막힌 유튜브 영상 방어 (2026-12-08)
   · 붙이기 전에 oembed 로 퍼가기 가능 여부를 확인한다 (401·403·404 = 퍼가기 불가)
   · 확인한 결과는 localStorage 에 기억해 두고, 불가 영상은 재생하지 않고 다음 영상으로 넘긴다
   · 이미 붙인 플레이어에서 오류(101·150)가 나도 '재생할 수 없음' 화면 대신 다음 영상으로 넘긴다
   쓰는 곳: universe/ · space/ · shorts-plaza/ (영상을 직접 띄우는 페이지)

   ML_YT.canEmbed(id)  -> Promise<true|false>
   ML_YT.isBlocked(id) -> true|false (캐시)
   ML_YT.block(id)     -> 기억
   ML_YT.watch(iframe, id, onError) -> 재생 중 오류를 onError(code) 로 알린다
   ML_YT.watchUrl(id, vert) -> 유튜브에서 볼 주소 (세로 영상은 /shorts/) */
window.ML_YT = (function () {
  var STORE = 'miralush.yt.blocked.v1';
  /* 2026-12-08 oembed 확인: 이 영상은 퍼가기 불가(401) — 확인 전에도 바로 건너뛴다 */
  var KNOWN = { 'E-M1gcExD8Q': 1 };
  var blocked = {};
  try { blocked = JSON.parse(localStorage.getItem(STORE) || '{}') || {}; } catch (e) { blocked = {}; }
  Object.keys(KNOWN).forEach(function (k) { blocked[k] = 1; });
  function remember() { try { localStorage.setItem(STORE, JSON.stringify(blocked)); } catch (e) { /* 무시 */ } }

  var checks = {};
  function isBlocked(id) { return !!(id && blocked[id]); }
  function block(id) { if (!id || blocked[id]) return; blocked[id] = 1; remember(); }

  function canEmbed(id) {
    if (!id) return Promise.resolve(false);
    if (blocked[id]) return Promise.resolve(false);
    if (checks[id]) return checks[id];
    var u = 'https://www.youtube.com/oembed?url=' + encodeURIComponent('https://www.youtube.com/watch?v=' + id) + '&format=json';
    checks[id] = fetch(u, { mode: 'cors' }).then(function (r) {
      if (r.ok) return true;
      if (r.status === 401 || r.status === 403 || r.status === 404) { block(id); return false; }
      return true;   /* 확인하지 못했을 때(네트워크·CORS)는 막지 않는다 — onError 방어가 남아 있다 */
    }).catch(function () { return true; });
    return checks[id];
  }

  function watchUrl(id, vert) {
    return vert ? 'https://www.youtube.com/shorts/' + id : 'https://www.youtube.com/watch?v=' + id;
  }

  /* 재생 중 오류 감지: enablejsapi 플레이어가 보내는 message 를 듣는다 */
  var last = null;
  function watch(iframe, id, onError) {
    last = { el: iframe, id: id, cb: onError };
    var apiId = 'ml' + String(id || '').replace(/[^A-Za-z0-9_-]/g, '');
    var hello = JSON.stringify({ event: 'listening', id: apiId });
    function say() { try { iframe.contentWindow.postMessage(hello, '*'); } catch (e) { /* 무시 */ } }
    say();
    setTimeout(say, 1000);
    setTimeout(say, 2500);
  }
  window.addEventListener('message', function (e) {
    if (!last) return;
    if (e.source && last.el && e.source !== last.el.contentWindow) return;
    var d = e.data;
    if (typeof d === 'string') { try { d = JSON.parse(d); } catch (err) { return; } }
    if (!d || d.event !== 'onError') return;
    var code = d.info;
    if (code !== 100 && code !== 101 && code !== 150 && code !== 2 && code !== 5) return;
    block(last.id);
    var cb = last.cb;
    if (cb) { try { cb(code); } catch (e) { /* 무시 */ } }
  });

  return { canEmbed: canEmbed, isBlocked: isBlocked, block: block, watch: watch, watchUrl: watchUrl };
})();
