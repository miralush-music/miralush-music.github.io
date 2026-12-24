/* 화면 3 — 한눈에 보기 (폰) — 12/17 9번 · 12/20 미드나잇 · 12/24 최종 구성
   12/24 형님 확정 — 초심플 3칸. PC '무엇을 할까요? Play' 큰 카드와 같은 결의 사진 배경 카드:
     다른 음악들의 섬(#m/map 수채화 섬 지도 · Island) · 기분 따라 듣기(../mood/ 직행 · Mood) · 미라러쉬 섬(../island-rooms/ · Isle).
   섬 전체 지도·별자리 운세·사주는 뺐다(섬 전체 보기는 #m/map 맨 위 '전체 지도 보기 →'(../universe/) 링크로 옮겼다).
   책 메뉴는 뺐다(추후 출간 시 미라러쉬 섬 내부 책방에서 연동). 기분 6알약 펼침도 없애고 ../mood/로 바로 들어간다.
   유튜브·카페·블로그는 맨 아래 작은 글씨 링크 한 줄로만 둔다.

   ── 항목 추가 · 삭제 · 재정렬 방법 (아래 MORE_ITEMS 배열 하나만 고치면 됩니다) ──
   · 순서 : 배열에 적힌 순서 그대로 화면에 위→아래로 그려집니다. 객체의 위치를 옮기면 순서가 바뀝니다.
   · 빼기 : 그 객체를 지우거나 줄 앞에 // 를 붙여 주석 처리합니다.
   · 넣기 : 아래를 복사해 필드를 채워 넣습니다.
       { type:'link', id:'키', word:'Island', title:'제목', href:'../mood/' }   // 바로 이동하는 카드
       { type:'card', id:'키', word:'Mood', title:'제목' }                     // id 가 'map' 이면 지도 화면(#m/map)으로 이동
   · word  : 우상단 큰 세리프 영문 워터마크 (Island · Mood · Isle) — 홈 PC 큰 카드와 같은 꼴
   · 배경 사진·초점·스크림은 common.css 의 .mc-<id> .mb-bg / .mb-veil (지금: mc-map · mc-mood · mc-isle)
   현재 구성(3칸): map(card→#m/map · Island · 다른 음악들의 섬) · mood(link→../mood/ · Mood · 기분 따라 듣기) · isle(link→../island-rooms/ · Isle · 미라러쉬 섬)
*/
(function () {
  'use strict';
  var ML = window.ML; if (!ML) return;
  function svg(p) { return '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + p + '</svg>'; }
  var I = {
    pin: svg('<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>'),
    head: svg('<path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="3" y="14" width="4" height="7" rx="1.5"/><rect x="17" y="14" width="4" height="7" rx="1.5"/>'),
    dots: svg('<g fill="currentColor" stroke="none"><circle cx="8" cy="8" r="2.4"/><circle cx="16" cy="8" r="2.4"/><circle cx="8" cy="16" r="2.4"/><circle cx="16" cy="16" r="2.4"/></g>'),
    book: svg('<rect x="5" y="3" width="14" height="18" rx="1.5"/><path d="M9 3v18"/>'),
    play: svg('<circle cx="12" cy="12" r="9"/><path d="M10 8.5l5 3.5-5 3.5z"/>'),
    /* 12/20 16:56 형님 — 아래 2칸 추가: 미라러쉬 섬(아일랜드) 입구 · 별자리 우주 입구 */
    isle: svg('<path d="M3 18.4c1.5-1.4 3-1.4 4.5 0s3 1.4 4.5 0 3-1.4 4.5 0 3 1.4 4.5 0"/><path d="M6.4 15c1.6-3 3.4-4.5 5.6-4.5s4 1.5 5.6 4.5z"/><circle cx="17.2" cy="6.4" r="2.2"/>'),
    star: svg('<path d="M12 3.2l2.6 5.4 5.9.9-4.3 4.1 1 5.9L12 16.7l-5.2 2.8 1-5.9-4.3-4.1 5.9-.9z"/>'),
    /* 12/20 17:10 형님 — 아일랜드 전체 지도(펼친 지도) 입구 */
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

  /* ══ 한눈에 보기 항목 목록 (이 배열이 곧 화면 순서) ═══════════════════════
     12/24 형님 확정 — 초심플 3칸. 추가·삭제·재정렬은 이 배열만 고치면 됩니다. */
  var MORE_ITEMS = [
    { type: 'card', id: 'map',  word: 'Island', title: '다른 음악들의 섬' },
    { type: 'link', id: 'mood', word: 'Mood',   href: '../mood/', title: '기분 따라 듣기' },
    { type: 'link', id: 'isle', word: 'Isle',   href: '../island-rooms/', title: '미라러쉬 섬' }
  ];

  /* 12/24 형님 — 폰 카드에도 PC와 같은 은은한 살아 있음: ① 맵 = 밤바다 물빛 윤슬 ② 기분 = 창가 햇살 광선·보케 (장식 전용 pointer-events:none) */
  var CARD_FX = {
    map: '<span class="mb-fx mb-water" aria-hidden="true"><i class="w1"></i><i class="w2"></i><i class="w3"></i><i class="w4"></i><i class="w5"></i><i class="w6"></i></span>',
    mood: '<span class="mb-fx mb-sun" aria-hidden="true"><i class="ray r1"></i><i class="ray r2"></i><i class="b1"></i><i class="b2"></i><i class="b3"></i><i class="b4"></i><i class="b5"></i><i class="b6"></i></span>'
  };

  /* 12/24 형님 — PC 큰 카드(무엇을 할까요? Play)와 같은 사진 배경 카드 한 장:
     배경 사진(.mb-bg) + 남청 스크림(.mb-veil) + 은은한 효과(.mb-fx) + 우상단 영문 워터마크 + 좌하단 흰 명조 제목 + 오른쪽 작은 → */
  function photoCard(it) {
    var inner =
      '<span class="mb-bg" aria-hidden="true"></span>' +
      '<span class="mb-veil" aria-hidden="true"></span>' +
      (CARD_FX[it.id] || '') +
      '<span class="mb-top"><span class="serif-word mb-word" aria-hidden="true">' + it.word + '</span></span>' +
      '<span class="mb-body"><span class="mb-title">' + it.title + '</span><span class="mb-arr" aria-hidden="true">→</span></span>';
    if (it.type === 'link') {
      return '<a class="m-card m-big mc-' + it.id + '" data-k="' + it.id + '" href="' + it.href + '" aria-label="' + it.title + '">' + inner + '</a>';
    }
    return '<div class="m-card m-big mc-' + it.id + '" data-k="' + it.id + '" role="button" tabindex="0" aria-expanded="false" aria-label="' + it.title + '">' + inner + '</div>';
  }

  ML.screens.more = function () {
    var d = ML.data, L = d.links;
    var listHtml = MORE_ITEMS.map(photoCard).join('');
    var a = ML.show('<div class="m-pg m-more-pg">' +
      '<h1 class="m-h">한눈에 보기</h1><div class="m-rule"></div>' +
      '<div class="m-list">' + listHtml + '</div>' +
      '<div class="m-foot m-foot-mini"><div class="m-mini-links">' +
        '<a href="' + L.youtube + '" target="_blank" rel="noopener"><i class="m-ic m-brand m-out-yt" aria-hidden="true">' + YT_MARK + '</i><span>유튜브 ↗</span></a>' +
        '<a href="' + L.cafeNaver + '" target="_blank" rel="noopener"><i class="m-ic m-brand m-out-nc" aria-hidden="true">N</i><span>네이버 카페 ↗</span></a>' +
        '<a href="' + L.blog + '" target="_blank" rel="noopener"><i class="m-ic m-brand m-out-nb" aria-hidden="true">B</i><span>블로그 ↗</span></a>' +
      '</div></div></div>');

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
      if (c.tagName === 'A') return;   /* 기분 따라 듣기·미라러쉬 섬 칸은 링크 그대로 이동 */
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
