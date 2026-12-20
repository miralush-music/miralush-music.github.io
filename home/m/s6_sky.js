/* 화면 6 — 별자리 (폰) — 12/17 9번
   space/(우주 별자리) 페이지에서 폰일 때만 맨 위에 덮는 판: 오늘의 한 줄 + 이 기분 노래 듣기 + 섬으로 돌아가기.
   '별자리 지도 전체 보기'를 누르면 이 판만 닫히고 지금 우주 별자리(별자리 노래 듣기 등)가 그대로 나옴. PC는 그대로. */
(function () {
  'use strict';
  var ML = window.ML; if (!ML) return;
  var closed = false;
  function page() {
    if (closed || !ML.phone()) { ML.hide(); return; }
    var d = ML.data, line = ML.today(d.lines), song = ML.today(d.moodSongs);
    var back = /from=island/.test(location.search) ? '../island-rooms/' : '../island-rooms/?tour=1';
    var a = ML.show('<div class="m-pg"><div class="m-sky" style="background-image:url(' + ML.url('m/img/sky.jpg') + ')">' +
      '<p class="m-k">MIRA LUSH  CONSTELLATION</p>' +
      '<div class="m-panel"><p class="t m-title-wave" data-wave="오늘의 한 줄 · 위로 별자리">오늘의 한 줄 · 위로 별자리</p><q>' + ML.esc(line) + '</q>' +
      '<button type="button" class="m-go" id="mSkyPlay">이 기분 노래 듣기</button><div id="mSkyBox"></div>' +
      '<a class="m-back" href="' + back + '">← 섬으로 돌아가기</a><br>' +
      '<button type="button" class="m-small" id="mSkyAll">별자리 지도 전체 보기</button></div></div></div>');
    var on = false;
    a.querySelector('#mSkyPlay').onclick = function () {
      var bx = document.getElementById('mSkyBox');
      if (on) { bx.innerHTML = ''; on = false; this.textContent = '이 기분 노래 듣기'; return; }
      bx.innerHTML = '<div class="m-play"><iframe src="https://www.youtube.com/embed/' + song + '?autoplay=1&playsinline=1&rel=0&modestbranding=1" title="오늘의 별자리 노래" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe></div>';
      on = true; this.textContent = '노래 끄기';
      ML.ev('m_play', { ch: 'sky' });
    };
    a.querySelector('#mSkyAll').onclick = function () { closed = true; ML.hide(); ML.ev('m_sky_all'); };
    ML.ev('m_screen', { screen: 'sky' });
  }
  page.own = true;
  ML.screens.page = page;
})();
