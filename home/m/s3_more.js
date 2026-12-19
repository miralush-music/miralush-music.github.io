/* 화면 3 — 더 보기 (폰) — 12/17 9번
   섬 지도 · 기분 따라 듣기 · 다른 채널 · 책 · 유튜브·카페. 홈에 있던 것은 '예전 홈 전체 보기'로 그대로 남김. */
(function () {
  'use strict';
  var ML = window.ML; if (!ML) return;
  function svg(p) { return '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + p + '</svg>'; }
  var I = {
    pin: svg('<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>'),
    head: svg('<path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="3" y="14" width="4" height="7" rx="1.5"/><rect x="17" y="14" width="4" height="7" rx="1.5"/>'),
    dots: svg('<g fill="currentColor" stroke="none"><circle cx="8" cy="8" r="2.4"/><circle cx="16" cy="8" r="2.4"/><circle cx="8" cy="16" r="2.4"/><circle cx="16" cy="16" r="2.4"/></g>'),
    book: svg('<rect x="5" y="3" width="14" height="18" rx="1.5"/><path d="M9 3v18"/>'),
    play: svg('<circle cx="12" cy="12" r="9"/><path d="M10 8.5l5 3.5-5 3.5z"/>')
  };
  var MOODS = [['tired', '지친 날'], ['rain', '비 오는 날'], ['sleep', '잠 안 올 때'], ['drive', '운전'], ['work', '일할 때'], ['love', '설레는 날']];

  /* 12/19 23:05 형님 선택 시안 more_mockup_CB-2 — 카드마다 색·아이콘 틀·오른쪽 단추 글자 그대로 */
  function card(id, ico, title, sub, inner, go, badge) {
    return '<div class="m-card mc-' + id + '" data-k="' + id + '" role="button" tabindex="0" aria-expanded="false"><div class="row"><span class="m-ico">' + ico + '</span>' +
      '<span class="m-tx">' + (badge ? '<em class="m-badge">' + badge + '</em>' : '') + '<b>' + title + '</b><span>' + sub + '</span></span><span class="m-gobtn" aria-hidden="true">' + go + '</span></div>' +
      (inner ? '<div class="m-open-box">' + inner + '</div>' : '') + '</div>';
  }

  ML.screens.more = function () {
    var d = ML.data, L = d.links;
    var seas = d.seas.map(function (s) { return '<a class="m-pill" href="#m/sea/' + s.id + '">' + ML.esc(s.name) + '</a>'; }).join('');
    var moods = MOODS.map(function (m) { return '<button type="button" class="m-pill" data-mood-go="' + m[0] + '">' + m[1] + '</button>'; }).join('');
    var out = '<a class="m-pill" href="' + L.youtube + '" target="_blank" rel="noopener">유튜브 ↗</a>' +
      '<a class="m-pill" href="' + L.cafeNaver + '" target="_blank" rel="noopener">네이버 카페 ↗</a>' +
      '<a class="m-pill" href="' + L.cafe + '" target="_blank" rel="noopener">다음 카페 ↗</a>' +
      '<a class="m-pill" href="' + L.blog + '" target="_blank" rel="noopener">네이버 블로그 ↗</a>' +
      '<button type="button" class="m-pill" data-old="channels">다른 곳 모두 보기</button>';
    var a = ML.show('<div class="m-pg">' +
      '<p class="m-k w">MIRA LUSH · MENU</p><h1 class="m-h">더 보기</h1><div class="m-rule"></div>' +
      '<div class="m-list">' +
      card('map', I.pin, '섬 지도로 가기', '다섯 바다가 있는 섬 지도로 갑니다', '', '들어가기 →', '추천 입구') +
      card('mood', I.head, '기분 따라 듣기', '지친 날 · 비 오는 날 · 잔잔한 오후', moods, '고르기 ›') +
      card('seas', I.dots, '다른 채널', '조선 · 재즈 · 새벽 · 쉼으로 갈아탑니다', seas, '갈아타기 ›') +
      card('book', I.book, '책', '시집 · 동화 · 소설을 한자리에', '<div data-bookcards></div>', '펼치기 ›') +
      card('out', I.play, '유튜브 · 카페', '미라러쉬 채널과 카페로 나갑니다', out, '열기 ↗') +
      '</div>' +
      '<div class="m-foot">누르면 그 자리로 바로 갑니다<br><button type="button" class="m-small" data-old="top">예전 홈 전체 보기 (플레이리스트 · 쇼츠 · 게임)</button>' +
      '<span class="m-sig">— <br><br>MIRA LUSH · 미라러쉬</span></div></div>');

    a.onclick = function (e) {
      var t = e.target;
      var mg = t.closest('[data-mood-go]');
      if (mg) { var b = document.querySelector('.mood[data-mood="' + mg.getAttribute('data-mood-go') + '"]'); if (b) b.click(); return; }
      var old = t.closest('[data-old]');
      if (old) { openOld(old.getAttribute('data-old')); return; }
      if (t.closest('.m-open-box')) return;
      var c = t.closest('.m-card'); if (!c) return;
      var k = c.getAttribute('data-k');
      if (k === 'map') { ML.go('#m/map'); return; }
      var on = !c.classList.contains('on');
      c.classList.toggle('on', on); c.setAttribute('aria-expanded', on ? 'true' : 'false');
      if (on && k === 'book') loadBooks();
      ML.ev('m_more_open', { item: k });
    };
    a.onkeydown = function (e) { if ((e.key === 'Enter' || e.key === ' ') && e.target.classList.contains('m-card')) { e.preventDefault(); e.target.click(); } };
  };

  function loadBooks() {
    if (window.MiraBooks) { Array.prototype.forEach.call(document.querySelectorAll('#mApp [data-bookcards]:empty'), window.MiraBooks.paint); return; }
    if (document.getElementById('mBookJs')) return;
    var s = document.createElement('script'); s.id = 'mBookJs'; s.src = ML.base + '../assets/bookcards.js?v=1217'; document.body.appendChild(s);
  }
  /* 예전 홈(플레이리스트·쇼츠·채널·게임) 그대로 보기 */
  function openOld(where) {
    ML.hide();
    history.replaceState(null, '', location.pathname + location.search + '#' + where);
    document.body.classList.add('more');
    var t = document.getElementById(where), n = document.querySelector('nav');
    if (t) window.scrollTo(0, Math.max(0, t.getBoundingClientRect().top + window.pageYOffset - (n ? n.offsetHeight : 0)));
    ML.ev('m_old_home', { to: where });
  }
})();
