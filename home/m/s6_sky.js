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
      '<div class="m-sky-deco" aria-hidden="true">' +
        '<i class="ms" style="left:8%;top:11%;width:2.4px;height:2.4px;--o:.75;--d:5.4s;--dl:-1s"></i>' +
        '<i class="ms" style="left:22%;top:21%;width:2px;height:2px;--o:.6;--d:6.8s;--dl:-2.6s"></i>' +
        '<i class="ms" style="left:34%;top:8%;width:1.8px;height:1.8px;--o:.5;--d:7.6s;--dl:-4.1s"></i>' +
        '<i class="ms" style="left:47%;top:16%;width:2.6px;height:2.6px;--o:.72;--d:5.9s;--dl:-.7s"></i>' +
        '<i class="ms" style="left:58%;top:6%;width:2px;height:2px;--o:.56;--d:6.4s;--dl:-3.4s"></i>' +
        '<i class="ms" style="left:69%;top:19%;width:2.2px;height:2.2px;--o:.66;--d:7.1s;--dl:-5.2s"></i>' +
        '<i class="ms" style="left:81%;top:9%;width:1.8px;height:1.8px;--o:.48;--d:8.2s;--dl:-1.9s"></i>' +
        '<i class="ms" style="left:91%;top:24%;width:2.4px;height:2.4px;--o:.7;--d:6.1s;--dl:-4.7s"></i>' +
        '<i class="ms" style="left:14%;top:36%;width:1.8px;height:1.8px;--o:.46;--d:8.6s;--dl:-6.1s"></i>' +
        '<i class="ms" style="left:76%;top:34%;width:2px;height:2px;--o:.55;--d:7.3s;--dl:-3.1s"></i>' +
        '<i class="mm mm1"></i><i class="mm mm2"></i>' +
      '</div>' +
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
