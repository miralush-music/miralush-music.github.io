/* 화면 4 — 섬 지도 (폰) — 12/17 9번 / 12/20 9번: 5개 바다 자리 전부 누르기·이름 칩·빛
   피클 시안 밤바다 섬 그림 위에 바다마다 누르는 자리(자리 = channels.json mapSpots [x%, y%, 너비%, 높이%]).
   누르면 그 바다(#m/sea/…)로. 채널 입구(?ch=)에서 온 사람은 자기 바다가 세 번 반짝임.
   자리 모양·빛·이름 칩(data-name)은 common.css .m-spot / 반응(translate 유지)은 react.css. */
(function () {
  'use strict';
  var ML = window.ML; if (!ML) return;
  ML.screens.map = function () {
    var d = ML.data, S = d.mapSpots, from = ML.param('ch'), mine = d.channels[from] ? (ML.seaOf(from) || {}).id : from;
    var spots = d.seas.map(function (s) {
      var p = S[s.id]; if (!p) return '';
      var w = p[2] || 44, hgt = p[3] || 20;
      return '<button type="button" class="m-spot' + (s.id === mine ? ' me' : '') + '" data-sea="' + s.id + '" data-name="' + ML.esc(s.name) + '"' +
        ' style="left:' + p[0] + '%;top:' + p[1] + '%;--sw:' + w + '%;--sh:' + hgt + '%" aria-label="' + ML.esc(s.name) + '로 들어가기"></button>';
    }).join('');
    var a = ML.show('<div class="m-pg">' +
      '<div class="m-map-top"><p class="m-k">MIRA LUSH ISLAND</p><h1 class="m-h">섬 지도</h1><p class="m-p" style="color:#fff">다섯 바다, 다섯 섬</p>' +
      '<a class="m-moon" href="../island-rooms/?tour=1" aria-label="미라러쉬 섬 안으로 들어가기">미라러쉬</a></div>' +
      '<div class="m-map"><img src="' + ML.url('m/img/map.jpg') + '" alt="밤바다 위 다섯 섬: 재즈 바다, 조선 바다, 새벽·일본 바다, 쉼 바다, 쇼츠 바다" draggable="false">' + spots + '</div>' +
      '<div class="m-foot">섬을 누르면 그 바다로 들어가, 그 바다의 노래를 들려줍니다' +
      '<br><a class="m-small" href="../island-rooms/?tour=1">미라러쉬 섬 안으로 걸어 들어가기 (낚시 · 꾸미기)</a>' +
      '<span class="m-sig">MIRA LUSH · ISLAND</span></div></div>');
    a.onclick = function (e) {
      var b = e.target.closest && e.target.closest('[data-sea]'); if (!b) return;
      ML.ev('m_sea', { sea: b.getAttribute('data-sea') });
      ML.go('#m/sea/' + b.getAttribute('data-sea'));
    };
  };
})();
