/* 화면 5 — 바다 하나 (채널 카드) (폰) — 12/17 9번
   재즈 바다 = 피클 앨범 카드 4장. 다른 바다도 같은 틀(카드 그림 = channels.json cards, 없으면 그 채널 유튜브 그림, 그것도 없으면 바다 그림).
   카드 누르면 그 채널 입구(home/?ch=채널). */
(function () {
  'use strict';
  var ML = window.ML; if (!ML) return;
  var NUM = { 1: '한', 2: '두', 3: '세', 4: '네', 5: '다섯', 6: '여섯', 7: '일곱', 8: '여덟' };
  ML.screens.sea = function (id) {
    var d = ML.data, sea = ML.sea(id);
    if (!sea) { ML.go('#m/map'); return; }
    var list = sea.chs.filter(function (s) { return d.channels[s]; });
    var cards = list.map(function (slug) {
      var c = d.channels[slug], k = d.cards[slug] || {};
      var img = k.img ? ML.url(k.img) : (c.song ? 'https://i.ytimg.com/vi/' + c.song + '/hqdefault.jpg' : ML.url(sea.img));
      return '<a class="m-alb" href="' + ML.base + '?ch=' + encodeURIComponent(slug) + '"><img loading="lazy" src="' + img + '" alt="">' +
        '<span class="cap"><b>' + ML.esc(k.name || c.name) + '</b><small>' + ML.esc(k.sub || sea.name) + '</small></span></a>';
    }).join('');
    var n = list.length;
    ML.show('<div class="m-pg" data-sea="' + ML.esc(sea.id) + '">' +
      '<p class="m-k">' + ML.esc(sea.en) + ' · 섬 선택</p><h1 class="m-h m-h-wave" data-wave="' + ML.esc(sea.name) + '">' + ML.esc(sea.name) + '</h1>' +
      '<p class="m-q">어느 섬으로 갈까요?</p><p class="m-p" style="margin:0;color:#e2e6f0">누르면 그 섬으로 가서 그 섬을 들려줍니다</p>' +
      '<div class="m-grid" data-n="' + n + '" style="--n:' + n + '">' + cards + '</div>' +
      '<div class="m-foot">' + (NUM[n] || n) + ' 섬 모두 미라러쉬 안에 있습니다<br><a class="m-back" href="#m/map">← 섬 지도로 돌아가기</a></div></div>');
  };
})();
