/* 화면 4 — 섬 지도 (폰) — 12/17 9번 / 12/20 9번: 5개 바다 자리 전부 누르기·이름 칩·빛 / 12/20 망고: 5개 바다 칩 • 점 자리에 바다별 미니 아이콘
   피클 시안 밤바다 섬 그림 위에 바다마다 누르는 자리(자리 = channels.json mapSpots [x%, y%, 너비%, 높이%]).
   누르면 그 바다(#m/sea/…)로. 채널 입구(?ch=)에서 온 사람은 자기 바다가 세 번 반짝임.
   자리 모양·빛·이름 칩(data-name)·바다 아이콘(.m-sea-ico)은 common.css .m-spot / 반응(translate 유지)은 react.css.
   12/20 망고 — 지도 그림 속 바다 이름 칩의 • 점 위에 홈 Island 카드와 똑같은 바다별 미니 SVG 아이콘을 올림:
   조선=미니 태극기 · 재즈=우드+금빛 콘트라베이스 · 새벽·일본=빨강·주황 호롱등 · 쉼=연두·민트 나뭇잎 · 쇼츠=코랄 레드 재생(▶).
   아이콘 모양만 여기 SEA_ICON 에 있고, 제자리(left/top %·크기·발광)는 common.css .m-spot .m-sea-ico. */
(function () {
  'use strict';
  var ML = window.ML; if (!ML) return;
  /* 홈 Island 카드(index.html .sc-sea-ico)와 같은 SVG — 그라데이션 id 는 폰 지도용으로 m… 접두어를 붙여 겹치지 않게 */
  var SEA_ICON = {
    joseon: '<svg viewBox="0 0 30 20" aria-hidden="true" focusable="false"><rect x=".5" y=".5" width="29" height="19" rx="2.4" fill="#fdfdf8" stroke="rgba(10,20,40,.35)" stroke-width="1"/><g transform="rotate(-90 15 10)"><circle cx="15" cy="10" r="4.9" fill="#1c4fa1"/><path d="M15 5.1 A4.9 4.9 0 0 1 15 14.9 A2.45 2.45 0 0 0 15 10 A2.45 2.45 0 0 1 15 5.1 Z" fill="#cd2e3a"/></g><g transform="translate(8.9 3.9) rotate(-45)" fill="#0d1117"><rect x="-2.4" y="-1.6" width="4.8" height=".85" rx=".2"/><rect x="-2.4" y="-.42" width="4.8" height=".85" rx=".2"/><rect x="-2.4" y=".76" width="4.8" height=".85" rx=".2"/></g><g transform="translate(21.1 3.9) rotate(45)" fill="#0d1117"><rect x="-2.4" y="-1.6" width="2" height=".85" rx=".2"/><rect x=".4" y="-1.6" width="2" height=".85" rx=".2"/><rect x="-2.4" y="-.42" width="4.8" height=".85" rx=".2"/><rect x="-2.4" y=".76" width="2" height=".85" rx=".2"/><rect x=".4" y=".76" width="2" height=".85" rx=".2"/></g><g transform="translate(21.1 16.1) rotate(-45)" fill="#0d1117"><rect x="-2.4" y="-1.6" width="2" height=".85" rx=".2"/><rect x=".4" y="-1.6" width="2" height=".85" rx=".2"/><rect x="-2.4" y="-.42" width="4.8" height=".85" rx=".2"/><rect x=".4" y="-.42" width="2" height=".85" rx=".2"/><rect x="-2.4" y=".76" width="2" height=".85" rx=".2"/><rect x=".4" y=".76" width="2" height=".85" rx=".2"/></g><g transform="translate(8.9 16.1) rotate(45)" fill="#0d1117"><rect x="-2.4" y="-1.6" width="4.8" height=".85" rx=".2"/><rect x="-2.4" y="-.42" width="2" height=".85" rx=".2"/><rect x=".4" y="-.42" width="2" height=".85" rx=".2"/><rect x="-2.4" y=".76" width="4.8" height=".85" rx=".2"/></g></svg>',
    jazz: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><defs><linearGradient id="mJazzBassWood" x1="0" y1="0" x2=".8" y2="1"><stop offset="0" stop-color="#e09a52"/><stop offset=".5" stop-color="#b96a2d"/><stop offset="1" stop-color="#7d3e16"/></linearGradient></defs><circle cx="12" cy="2.5" r="1.9" fill="#8a4a1f"/><circle cx="12" cy="2.5" r=".85" fill="#ffd166"/><rect x="10.5" y="3.8" width="3" height="3.4" rx=".7" fill="#8a4a1f"/><rect x="9.4" y="4.4" width="1.6" height=".7" rx=".3" fill="#ffd166"/><rect x="13" y="5.4" width="1.6" height=".7" rx=".3" fill="#ffd166"/><rect x="10.9" y="6.8" width="2.2" height="3" fill="#8a4a1f"/><path d="M12 8.7C8.4 8.7 6.2 10.5 6.4 12.8c.1 1.4 1.6 2 1.7 3.3.1.9-1.7 1.6-1.9 3.1-.3 2 2.4 3.4 5.8 3.4s6.1-1.4 5.8-3.4c-.2-1.5-2-2.2-1.9-3.1.1-1.3 1.6-1.9 1.7-3.3.2-2.3-2-4.1-5.6-4.1z" fill="url(#mJazzBassWood)"/><ellipse cx="9.6" cy="12.3" rx="1.5" ry="2.4" fill="#ffdca6" opacity=".3"/><path d="M9.1 14.1v2.6M14.9 14.1v2.6" stroke="#55250d" stroke-width=".75" stroke-linecap="round"/><path d="M11.2 6.9v10.3M12.8 6.9v10.3" stroke="#ffd166" stroke-width=".72"/><rect x="10" y="17.1" width="4" height="1" rx=".5" fill="#ffd166"/><path d="M10.9 18.5h2.2l-.5 3h-1.2z" fill="#ffd166"/><path d="M12 21.6v1.6" stroke="#ffd166" stroke-width="1.1" stroke-linecap="round"/></svg>',
    dawn: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><defs><radialGradient id="mDawnLantern" cx="50%" cy="44%" r="62%"><stop offset="0" stop-color="#fff3bd"/><stop offset=".34" stop-color="#ffb03e"/><stop offset=".72" stop-color="#ef5422"/><stop offset="1" stop-color="#b8221a"/></radialGradient></defs><rect x="8.4" y="1.1" width="7.2" height="2.4" rx="1.1" fill="#ffd47e"/><ellipse cx="12" cy="11.3" rx="7.7" ry="8.3" fill="url(#mDawnLantern)"/><path d="M5 8.4c2.2 1 11.8 1 14 0M4.4 11.4c2.6 1.1 12.6 1.1 15.2 0M5.2 14.4c2.2 1 11.4 1 13.6 0" fill="none" stroke="#7d150f" stroke-opacity=".55" stroke-width=".9" stroke-linecap="round"/><rect x="8.4" y="19.1" width="7.2" height="2.2" rx="1.1" fill="#ffd47e"/><path d="M12 21.3v2.2" stroke="#ffd47e" stroke-width="1.6" stroke-linecap="round"/></svg>',
    /* 쉼 바다 — 따뜻한 연두·민트 나뭇잎(잎맥·광택) */
    rest: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><defs><linearGradient id="mRestLeaf" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e9ffd4"/><stop offset=".45" stop-color="#a9e8a2"/><stop offset="1" stop-color="#5cc79c"/></linearGradient></defs><path d="M20.6 3.4C11 3.7 5.2 8.3 4.7 15.1c-.3 3.7 2.6 5.7 5.7 5.1 6.7-.9 10.2-7 10.2-16.8z" fill="url(#mRestLeaf)"/><path d="M19.5 4.7C14.6 8.6 10 14 7.4 20" fill="none" stroke="#f6ffe9" stroke-opacity=".85" stroke-width="1.2" stroke-linecap="round"/><path d="M13.7 10.1c1.6-.2 3.1-.1 4.5.4M10.6 14.2c1.2.2 2.6.6 3.9 1.2" fill="none" stroke="#f6ffe9" stroke-opacity=".55" stroke-width=".9" stroke-linecap="round"/></svg>',
    /* 쇼츠 바다 — 선명한 코랄 레드 재생(▶) 심볼 */
    shorts: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><defs><linearGradient id="mShortsPlay" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff9d8c"/><stop offset="1" stop-color="#ff5446"/></linearGradient></defs><rect x="2" y="4" width="20" height="16" rx="4.6" fill="url(#mShortsPlay)"/><path d="M10 8.3v7.4l6.1-3.7z" fill="#fff7f2"/></svg>'
  };
  ML.screens.map = function () {
    var d = ML.data, S = d.mapSpots, from = ML.param('ch'), mine = d.channels[from] ? (ML.seaOf(from) || {}).id : from;
    var spots = d.seas.map(function (s) {
      var p = S[s.id]; if (!p) return '';
      var w = p[2] || 44, hgt = p[3] || 20;
      var ico = SEA_ICON[s.id];
      return '<button type="button" class="m-spot' + (s.id === mine ? ' me' : '') + '" data-sea="' + s.id + '" data-name="' + ML.esc(s.name) + '"' +
        ' style="left:' + p[0] + '%;top:' + p[1] + '%;--sw:' + w + '%;--sh:' + hgt + '%" aria-label="' + ML.esc(s.name) + '로 들어가기">' +
        (ico ? '<i class="m-sea-ico" aria-hidden="true">' + ico + '</i>' : '') + '</button>';
    }).join('');
    /* 12/20 망고 — 살아 있는 섬 지도: 섬 주변 은은한 빛이 차례로 숨 쉬고(아래 glow), 금빛·하늘빛 별가루 24개가 샤르르 떠다니며 반짝.
       좌표·크기·속도는 고정 씨앗으로 늘 같게(매번 다르면 깜빡임), 전부 pointer-events:none 이라 .m-spot 터치는 그대로. */
    /* 12/20 망고(15:43 보완) — 다섯 섬 빛을 한 덩어리로 두지 않고 섬마다 <i> 하나씩(seas 순서 = 조선 → 재즈 → 새벽 → 쉼 → 쇼츠)으로 나눠, common.css mGlowRelay 10s 가 2s씩 차례로 빛나게 한다. 색은 섬 고유 색 대신 공통 은빛(226,236,255) 하나로 통일 */
    var glow = d.seas.map(function (s) {
      var p = S[s.id]; if (!p) return '';
      return '<i data-sea-glow="' + s.id + '" style="background:radial-gradient(20% 13% at ' + p[0] + '% ' + p[1] + '%,rgba(226,236,255,.44),rgba(226,236,255,.14) 55%,rgba(226,236,255,0) 78%)"></i>';
    }).join('');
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
      '<div class="m-map-top"><p class="m-k">MIRA LUSH ISLAND</p><h1 class="m-h m-h-wave" data-wave="섬 지도">섬 지도</h1><p class="m-p" style="color:#fff">다섯 바다, 다섯 섬</p>' +
      '<a class="m-moon" href="../island-rooms/?tour=1" aria-label="미라러쉬 섬 안으로 들어가기">미라러쉬</a></div>' +
      '<div class="m-map"><img src="' + ML.url('m/img/map.jpg') + '" alt="밤바다 위 다섯 섬: 재즈 바다, 조선 바다, 새벽·일본 바다, 쉼 바다, 쇼츠 바다" draggable="false">' + spots +
      '<div class="m-glow" aria-hidden="true">' + glow + '</div><div class="m-sparks" aria-hidden="true">' + sparks + '</div></div>' +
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
