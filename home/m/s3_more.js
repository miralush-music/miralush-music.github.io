/* 화면 3 — 한눈에 보기 (폰) — 12/17 9번 · 12/20 미드나잇
   섬 지도 · 기분 따라 듣기 · 다른 채널 · 책 · 유튜브·카페를 한 화면에서. 옛 홈을 여는 잔여 단추·문구는 두지 않음(12/20 확정). */
(function () {
  'use strict';
  var ML = window.ML; if (!ML) return;
  function svg(p) { return '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + p + '</svg>'; }
  var I = {
    pin: svg('<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>'),
    head: svg('<path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="3" y="14" width="4" height="7" rx="1.5"/><rect x="17" y="14" width="4" height="7" rx="1.5"/>'),
    dots: svg('<g fill="currentColor" stroke="none"><circle cx="8" cy="8" r="2.4"/><circle cx="16" cy="8" r="2.4"/><circle cx="8" cy="16" r="2.4"/><circle cx="16" cy="16" r="2.4"/></g>'),
    book: svg('<rect x="5" y="3" width="14" height="18" rx="1.5"/><path d="M9 3v18"/>'),
    play: svg('<circle cx="12" cy="12" r="9"/><path d="M10 8.5l5 3.5-5 3.5z"/>'),
    /* 12/20 16:56 형님 — 아래 2칸 추가: 미라러쉬 섬(아일랜드) 입구 · 별자리 우주 입구 */
    isle: svg('<path d="M3 18.4c1.5-1.4 3-1.4 4.5 0s3 1.4 4.5 0 3-1.4 4.5 0 3 1.4 4.5 0"/><path d="M6.4 15c1.6-3 3.4-4.5 5.6-4.5s4 1.5 5.6 4.5z"/><circle cx="17.2" cy="6.4" r="2.2"/>'),
    star: svg('<path d="M12 3.2l2.6 5.4 5.9.9-4.3 4.1 1 5.9L12 16.7l-5.2 2.8 1-5.9-4.3-4.1 5.9-.9z"/>'),
    /* 12/20 17:10 형님 — 8번째 칸: 아일랜드 전체 지도(펼친 지도) 입구 */
    mapall: svg('<path d="M3 6.5l6-2 6 2 6-2v13l-6 2-6-2-6 2z"/><path d="M9 4.5v13M15 6.5v13"/>')
  }; 
  /* 12/20 망고 — 펼친 안 칩마다 자기 특색 (형님 지시 5번): 기분 칩 아이콘(달·빗방울·별·차·커피·하트) */
  var MOODS = [['tired', '지친 날', 'moon'], ['rain', '비 오는 날', 'drop'], ['sleep', '잠 안 올 때', 'star'], ['drive', '운전', 'car'], ['work', '일할 때', 'cup'], ['love', '설레는 날', 'heart']];
  var MICO = {
    moon: '<path d="M20 14.6A8.5 8.5 0 1 1 9.4 4a6.6 6.6 0 0 0 10.6 10.6z"/>',
    drop: '<path d="M12 3.2s6.2 6.5 6.2 10.6a6.2 6.2 0 0 1-12.4 0C5.8 9.7 12 3.2 12 3.2z"/>',
    star: '<path d="M12 3.4l2.6 5.4 5.9.9-4.3 4.1 1 5.9L12 16.9l-5.2 2.8 1-5.9-4.3-4.1 5.9-.9z"/>',
    car: '<path d="M4 16.5v-3.2l2.1-4.8h11.8l2.1 4.8v3.2"/><path d="M4 13.3h16"/><circle cx="7.6" cy="16.6" r="1.5"/><circle cx="16.4" cy="16.6" r="1.5"/>',
    cup: '<path d="M5 9h11v4.6a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4z"/><path d="M16 10.2h1.4a2.4 2.4 0 0 1 0 4.8H16"/><path d="M8.2 5.2c0-1 .8-1 .8-2M11.6 5.2c0-1 .8-1 .8-2"/>',
    heart: '<path d="M12 19.6s-7-4.4-7-9.3A3.9 3.9 0 0 1 12 8a3.9 3.9 0 0 1 7 2.3c0 4.9-7 9.3-7 9.3z"/>'
  };
  var YT_MARK = '<svg viewBox="0 0 24 24" fill="#fff" aria-hidden="true"><path d="M9 7.2v9.6l8-4.8z"/></svg>';

  /* 12/19 23:05 형님 선택 시안 more_mockup_CB-2 — 카드마다 색·아이콘 틀·오른쪽 단추 글자 그대로 */
  function card(id, ico, title, sub, inner, go, badge) {
    return '<div class="m-card mc-' + id + '" data-k="' + id + '" role="button" tabindex="0" aria-expanded="false"><div class="row"><span class="m-ico">' + ico + '</span>' +
      '<span class="m-tx">' + (badge ? '<em class="m-badge">' + badge + '</em>' : '') + '<b>' + title + '</b><span>' + sub + '</span></span><span class="m-gobtn" aria-hidden="true">' + go + '</span></div>' +
      (inner ? '<div class="m-open-box">' + inner + '</div>' : '') + '</div>';
  }

  /* 12/20 16:56 형님 — 바로 나가는 입구 2칸(섬 · 별자리 우주): 누르면 카드를 펼치지 않고 그 주소로 바로 이동 */
  function linkCard(id, ico, href, title, sub, go) {
    return '<a class="m-card mc-' + id + '" data-k="' + id + '" href="' + href + '"><div class="row"><span class="m-ico">' + ico + '</span>' +
      '<span class="m-tx"><b>' + title + '</b><span>' + sub + '</span></span><span class="m-gobtn" aria-hidden="true">' + go + '</span></div></a>';
  }

  ML.screens.more = function () {
    var d = ML.data, L = d.links;
    var seas = d.seas.map(function (s) { return '<a class="m-pill m-hasico m-sea-' + s.id + '" href="#m/sea/' + s.id + '"><i class="m-ic m-sealogo" style="background-image:url(' + ML.url(s.img) + ')" aria-hidden="true"></i><span>' + ML.esc(s.name) + '</span></a>'; }).join('');
    var moods = MOODS.map(function (m) { return '<button type="button" class="m-pill m-hasico m-mood-chip m-md-' + m[0] + '" data-mood-go="' + m[0] + '" aria-pressed="false"><i class="m-ic" aria-hidden="true">' + svg(MICO[m[2]]) + '</i><span>' + m[1] + '</span></button>'; }).join('');
    /* 유튜브 → 네이버 카페 → 다음 카페 → 네이버 블로그 순서 그대로 (형님 지시 6번), 각 로고 색(망고 12/20) */
    var out = '<a class="m-pill m-hasico m-ch-chip m-out-yt" href="' + L.youtube + '" target="_blank" rel="noopener"><i class="m-ic m-brand" aria-hidden="true">' + YT_MARK + '</i><span>유튜브 ↗</span></a>' +
      '<a class="m-pill m-hasico m-ch-chip m-out-nc" href="' + L.cafeNaver + '" target="_blank" rel="noopener"><i class="m-ic m-brand" aria-hidden="true">N</i><span>네이버 카페 ↗</span></a>' +
      '<a class="m-pill m-hasico m-ch-chip m-out-dc" href="' + L.cafe + '" target="_blank" rel="noopener"><i class="m-ic m-brand" aria-hidden="true">D</i><span>다음 카페 ↗</span></a>' +
      '<a class="m-pill m-hasico m-ch-chip m-out-nb" href="' + L.blog + '" target="_blank" rel="noopener"><i class="m-ic m-brand" aria-hidden="true">B</i><span>네이버 블로그 ↗</span></a>';
    var a = ML.show('<div class="m-pg">' +
      '<p class="m-k w">MIRA LUSH · MENU</p><h1 class="m-h m-h-wave" data-wave="한눈에 보기">한눈에 보기</h1><div class="m-rule"></div>' +
      '<div class="m-list">' +
      /* 12/20 — 아래 '다른 채널'·'전체 섬 지도 보기'와 헷갈리지 않게: 첫 칸은 다섯 바다가 그려진 '바다별 섬 지도'(#m/map)로 */
      card('map', I.pin, '바다별 섬 지도', '다섯 바다가 그려진 섬 지도에서 골라 들어갑니다', '', '지도 보기 →', '추천 입구') +
      card('mood', I.head, '기분 따라 듣기', '지친 날 · 비 오는 날 · 잔잔한 오후', moods, '고르기 ›') +
      card('seas', I.dots, '다른 채널', '조선 · 재즈 · 새벽 · 쉼 · 쇼츠 바다로 갈아탑니다', seas, '갈아타기 ›') +
      card('book', I.book, '책', '시집 · 동화 · 소설을 한자리에', '<div data-bookcards></div>', '펼치기 ›') +
      card('out', I.play, '유튜브 · 카페', '미라러쉬 채널과 카페로 나갑니다', out, '열기 ↗') +
      linkCard('island', I.isle, '../island-rooms/?tour=1', '미라러쉬 섬으로 가기', '등불 켜진 섬 아일랜드로 바로 들어갑니다', '들어가기 →') +
      linkCard('stars', I.star, '../space/', '별자리 우주로 가기', '오늘의 별과 별자리 우주를 보러 갑니다', '보러 가기 →') +
      /* 12/20 — 히어로 ② '전체 섬 지도 보기 →'와 같은 이름·같은 곳(../universe/)으로 맞춰 헷갈리지 않게 */
      linkCard('islemap', I.mapall, '../universe/', '전체 섬 지도 보기', '다섯 바다의 모든 섬을 한 지도에 펼쳐 봅니다', '전체 보기 →') +
      '</div>' +
      '<div class="m-foot">누르면 그 자리로 바로 갑니다' +
      '<span class="m-sig">— <br><br>MIRA LUSH · 미라러쉬</span></div></div>');

    /* 12/20 17:01 형님 — 지금 재생/선택 중인 기분 칩(#moodSheet 열림 + data-mood)을 뚜렷하게 빛나게 */
    function syncMoodActive() {
      var sh = document.getElementById('moodSheet');
      var key = (sh && sh.classList.contains('on')) ? (sh.getAttribute('data-mood') || '') : '';
      Array.prototype.forEach.call(a.querySelectorAll('.m-pill.m-mood-chip'), function (p) {
        var hit = !!key && p.classList.contains('m-md-' + key);
        p.classList.toggle('is-active', hit);
        p.setAttribute('aria-pressed', hit ? 'true' : 'false');
      });
    }
    window.__mMoodSync = syncMoodActive;
    var sh0 = document.getElementById('moodSheet');
    if (sh0 && window.MutationObserver) {
      if (window.__mMoodObs) { try { window.__mMoodObs.disconnect(); } catch (x) {} }
      window.__mMoodObs = new MutationObserver(function () { if (window.__mMoodSync) window.__mMoodSync(); });
      window.__mMoodObs.observe(sh0, { attributes: true, attributeFilter: ['class', 'data-mood'] });
    }
    syncMoodActive();

    a.onclick = function (e) {
      var t = e.target;
      var mg = t.closest('[data-mood-go]');
      if (mg) { var bk = mg.getAttribute('data-mood-go'); var b = document.querySelector('.mood[data-mood="' + bk + '"]'); if (b) b.click(); syncMoodActive(); return; }
      if (t.closest('.m-open-box')) return;
      var c = t.closest('.m-card'); if (!c) return;
      if (c.tagName === 'A') return;   /* 섬·별자리 우주·아일랜드 전체 지도 입구 3칸은 링크 그대로 이동 */
      var k = c.getAttribute('data-k');
      if (k === 'map') { ML.go('#m/map'); return; }
      var on = !c.classList.contains('on');
      /* 12/20 17:06 형님 — single-open 아코디언: 새 카드를 펼치면 이미 펼쳐 있던 다른 카드는 자동으로 접힌다 */
      if (on) Array.prototype.forEach.call(a.querySelectorAll('.m-list .m-card.on'), function (o) {
        if (o === c) return;
        o.classList.remove('on'); o.setAttribute('aria-expanded', 'false');
      });
      c.classList.toggle('on', on); c.setAttribute('aria-expanded', on ? 'true' : 'false');
      if (on && k === 'book') loadBooks();
      ML.ev('m_more_open', { item: k });
    };
    a.onkeydown = function (e) { if ((e.key === 'Enter' || e.key === ' ') && e.target.classList.contains('m-card')) { e.preventDefault(); e.target.click(); } };
  };

  function loadBooks() {
    if (window.MiraBooks) { Array.prototype.forEach.call(document.querySelectorAll('#mApp [data-bookcards]:empty'), window.MiraBooks.paint); return; }
    if (document.getElementById('mBookJs')) return;
    var s = document.createElement('script'); s.id = 'mBookJs'; s.src = ML.base + '../assets/bookcards.js?v=1220b'; document.body.appendChild(s);
  }
})();
