/* 미라러쉬 폰 화면 뼈대 — 12/17 9번 (피클 7장 시안)
   폰(700px 이하)에서만 움직임. PC는 아무것도 안 바뀜.
   화면은 한 파일씩: s2_channel.js(채널 입구) s3_more.js(더 보기) s4_map.js(섬 지도) s5_sea.js(바다) s6_sky.js(별자리)
   데이터는 channels.json 하나. 주소: 채널 입구 = home/?ch=채널 / 화면 = #m/more · #m/map · #m/sea/jazz
   분석(GA4): m_screen {screen} · m_play {ch} · m_sea {sea} · m_channel {ch} — 실패해도 화면은 그대로 */
(function () {
  'use strict';
  var mq = window.matchMedia('(max-width:700px)');
  var here = (document.currentScript && document.currentScript.src) || '';
  var BASE = here.replace(/m\/app\.js.*$/, '');   /* …/home/ */
  var ML = window.ML = { base: BASE, screens: {}, data: null, phone: function () { return mq.matches; } };

  ML.ev = function (name, p) { if (typeof gtag === 'function') { try { gtag('event', name, p || {}); } catch (e) {} } };
  ML.esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  ML.url = function (p) { return /^https?:/.test(p) ? p : BASE + p; };
  ML.ch = function (slug) { return ML.data && ML.data.channels[slug]; };
  ML.sea = function (id) { return ML.data && ML.data.seas.filter(function (s) { return s.id === id; })[0]; };
  ML.seaOf = function (slug) { return ML.data && ML.data.seas.filter(function (s) { return s.chs.indexOf(slug) >= 0; })[0]; };
  ML.param = function (k) { var m = location.search.match(new RegExp('[?&]' + k + '=([^&#]*)')); return m ? decodeURIComponent(m[1]) : ''; };
  ML.today = function (arr) { var d = new Date(); return arr[(d.getFullYear() * 372 + (d.getMonth() + 1) * 31 + d.getDate()) % arr.length]; };
  ML.bar = function () {
    return '<div class="m-bar"><a href="' + BASE + '" aria-label="미라러쉬 첫 화면으로">Mira Lush<small>미라러쉬</small></a></div>';
  };

  var app;
  function box() {
    if (app) return app;
    app = document.createElement('div');
    app.id = 'mApp'; app.setAttribute('role', 'region'); app.setAttribute('aria-live', 'polite');
    document.body.appendChild(app);
    return app;
  }
  ML.show = function (html) {
    var a = box(); a.innerHTML = ML.bar() + html; a.classList.add('on'); a.scrollTop = 0;
    document.body.classList.add('m-open');
    return a;
  };
  ML.hide = function () { if (app) { app.classList.remove('on'); app.innerHTML = ''; } document.body.classList.remove('m-open'); };
  ML.go = function (h) { if (location.hash === h) route(); else location.hash = h; };

  function route() {
    if (!mq.matches || !ML.data) return;
    var m = location.hash.match(/^#m\/([a-z]+)(?:\/([a-z0-9-]+))?/);
    if (!m) { if (ML.screens.page && ML.screens.page.own) ML.screens.page(); else ML.hide(); return; }
    var fn = ML.screens[m[1]];
    if (!fn) { ML.hide(); return; }
    fn(m[2] || '');
    ML.ev('m_screen', { screen: m[1] + (m[2] ? '/' + m[2] : '') });
  }
  ML.route = route;

  function start() {
    fetch(BASE + 'm/channels.json?v=1220b', { cache: 'no-cache' })
      .then(function (r) { return r.json(); })
      .then(function (d) {
        ML.data = d;
        if (ML.screens.entry) ML.screens.entry();
        route();
      })
      .catch(function () { /* 데이터가 안 오면 폰도 지금 홈 그대로 */ });
  }
  window.addEventListener('hashchange', route);
  if (mq.addEventListener) mq.addEventListener('change', function () { if (!mq.matches) ML.hide(); else route(); });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
