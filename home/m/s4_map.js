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
    /* 12/20 망고 — 살아 있는 섬 지도: 섬 주변 은은한 빛(섬 색)이 숨 쉬고, 금빛·하늘빛 별가루 24개가 샤르르 떠다니며 반짝.
       좌표·크기·속도는 고정 씨앗으로 늘 같게(매번 다르면 깜빡임), 전부 pointer-events:none 이라 .m-spot 터치는 그대로. */
    var GLOW = { jazz: '242,163,92', joseon: '111,214,184', dawn: '127,157,240', rest: '243,226,196', shorts: '255,133,119' };
    var glow = d.seas.map(function (s) {
      var p = S[s.id]; if (!p) return '';
      var c = GLOW[s.id] || '242,163,92';
      return 'radial-gradient(20% 13% at ' + p[0] + '% ' + p[1] + '%,rgba(' + c + ',.46),rgba(' + c + ',.14) 55%,rgba(' + c + ',0) 78%)';
    }).join(',');
    var COLORS = ['#ffe3a6', '#ffd27a', '#cfe8ff', '#a9d4ff', '#fff3d6'];
    var seed = 20261220;
    function rnd() { seed = (seed * 1664525 + 1013904223) % 4294967296; return seed / 4294967296; }
    var sparks = '';
    for (var i = 0; i < 24; i++) {
      var sx = (4 + rnd() * 92).toFixed(1), sy = (4 + rnd() * 92).toFixed(1);
      var ss = (2 + rnd() * 2.6).toFixed(1), sc = COLORS[i % COLORS.length];
      var sdx = ((rnd() * 2 - 1) * 30).toFixed(1), sdy = (-8 - rnd() * 24).toFixed(1);
      var sd = (6 + rnd() * 5).toFixed(2), sdl = (-rnd() * sd).toFixed(2), stw = (1.8 + rnd() * 2.2).toFixed(2);
      sparks += '<i' + (i % 4 === 0 ? ' class="st"' : '') + ' style="left:' + sx + '%;top:' + sy + '%;--s:' + ss + 'px;--c:' + sc +
        ';--dx:' + sdx + 'px;--dy:' + sdy + 'px;--d:' + sd + 's;--dl:' + sdl + 's;--tw:' + stw + 's"></i>';
    }
    var a = ML.show('<div class="m-pg">' +
      '<div class="m-map-top"><p class="m-k">MIRA LUSH ISLAND</p><h1 class="m-h">섬 지도</h1><p class="m-p" style="color:#fff">다섯 바다, 다섯 섬</p>' +
      '<a class="m-moon" href="../island-rooms/?tour=1" aria-label="미라러쉬 섬 안으로 들어가기">미라러쉬</a></div>' +
      '<div class="m-map"><img src="' + ML.url('m/img/map.jpg') + '" alt="밤바다 위 다섯 섬: 재즈 바다, 조선 바다, 새벽·일본 바다, 쉼 바다, 쇼츠 바다" draggable="false">' + spots +
      '<div class="m-glow" aria-hidden="true" style="background:' + glow + '"></div><div class="m-sparks" aria-hidden="true">' + sparks + '</div></div>' +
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
