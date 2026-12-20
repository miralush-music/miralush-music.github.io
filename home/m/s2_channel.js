/* 화면 1·2 — 첫 화면 / 채널 입구 (폰) — 12/17 9번
   첫 화면 그림(머그잔)은 home/index.html 의 <picture> 가 폰에서 바꿔 보여 줌.
   home/?ch=채널(예: ?ch=redjazz) 또는 ?ch=바다(예: ?ch=joseon) = 그 바다 그림 + 칩 + 글 + 음악 듣기(그 채널 노래) + 더 보기
   '더 보기 ↓' 는 폰에서 #m/more(더 보기 화면)로. PC는 원래대로 아래로 펼침. */
(function () {
  'use strict';
  var ML = window.ML; if (!ML) return;
  /* 12/20 16:53 형님 — 단추에 아이콘(.entry-ico)이 들어가 textContent 로 덮으면 아이콘이 사라지므로 글씨 칸(.entry-lbl)만 바꾼다 */
  function setLbl(el, t) { if (!el) return; var l = el.querySelector('.entry-lbl'); if (l) l.textContent = t; else el.textContent = t; }

  /* 더 보기 → 폰 더 보기 화면 (PC 손님은 원래 동작) */
  document.addEventListener('click', function (e) {
    if (!ML.phone() || !ML.data) return;
    var t = e.target.closest && e.target.closest('#entryMore');
    if (!t) return;
    e.preventDefault(); e.stopPropagation();
    ML.ev('home_more', { from: 'phone' });
    ML.go('#m/more');
  }, true);

  ML.screens.entry = function () {
    if (!ML.phone()) return;
    var key = ML.param('ch');
    if (!key) return;
    var d = ML.data, ch = d.channels[key], sea = ch ? ML.seaOf(key) : ML.sea(key);
    if (!sea) return;
    var en = document.getElementById('entry'); if (!en) return;
    document.body.classList.add('m-ch');
    var pic = en.querySelector('img.pic'), pc = en.querySelector('picture source');
    if (pc) pc.srcset = ML.url(sea.img);
    if (pic) { pic.src = ML.url(sea.img); pic.alt = sea.name + ' 입구 그림'; }
    var chip = document.createElement('span'); chip.className = 'm-chip';
    chip.textContent = ch ? ch.name : sea.chip; en.appendChild(chip);
    var say = en.querySelector('.say');
    if (say) { say.setAttribute('data-wave', sea.title); say.innerHTML = ML.esc(sea.title).replace(/\n/g, '<br>'); }
    /* 12/20 17:30 형님 — 채널 입구 제목 빛 물결 + 버튼 릴레이 색을 그 바다 고유 색으로 */
    var SEA_RGB = { joseon: '111,214,184', jazz: '242,163,92', dawn: '127,157,240', rest: '243,226,196', shorts: '255,133,119' };
    var SEA_HI = { joseon: '#e4fff8', jazz: '#ffe6c6', dawn: '#e4ebff', rest: '#fffaf0', shorts: '#ffe4e0' };
    document.body.style.setProperty('--ch-rgb', SEA_RGB[sea.id] || '226,236,255');
    document.body.style.setProperty('--ch-hi', SEA_HI[sea.id] || '#eef4ff');
    var sub = document.createElement('p'); sub.className = 'm-sub'; sub.textContent = sea.sub;
    if (say) say.parentNode.insertBefore(sub, say.nextSibling);
    if (ch) {
      var isle = document.createElement('a'); isle.className = 'm-isle';
      isle.href = '../island-rooms/?island=' + encodeURIComponent(key);
      isle.textContent = ch.name + ' 섬 안으로 들어가기';
      en.appendChild(isle);
    }
    document.title = (ch ? ch.name : sea.name) + ' · Mira Lush 미라러쉬';

    /* 음악 듣기 = 이 채널(바다면 첫 채널) 노래 그 자리 재생 */
    var song = ch ? ch.song : '', yt = ch ? ch.youtube : '';
    if (!ch && !song) sea.chs.some(function (s) { var c = d.channels[s]; if (c && c.song) { song = c.song; yt = c.youtube; return true; } return false; });
    /* 12/20 망고 — 노래가 아직 없는 채널(조선 숏드라마)은 다른 채널 노래를 빌리지 않고 자기 유튜브 채널을 연다 */
    if (ch && !song && yt) { var eb = document.getElementById('entryPlay'); if (eb) setLbl(eb, '유튜브에서 보기 ↗'); }
    var on = false;
    document.addEventListener('click', function (e) {
      var b = e.target.closest && e.target.closest('#entryPlay');
      if (!b || !ML.phone()) return;
      e.preventDefault(); e.stopPropagation();
      var p = document.getElementById('entryPlayer');
      if (!song) { if (yt) window.open(yt, '_blank', 'noopener'); return; }
      if (on) { p.innerHTML = ''; p.hidden = true; on = false; b.classList.remove('playing'); setLbl(b, '음악 듣기'); return; }
      p.innerHTML = '<iframe src="https://www.youtube.com/embed/' + song + '?autoplay=1&playsinline=1&rel=0&modestbranding=1" title="' + ML.esc(ch ? ch.name : sea.name) + ' 음악" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>';
      p.hidden = false; on = true; b.classList.add('playing'); setLbl(b, '음악 끄기');
      ML.ev('m_play', { ch: key });
    }, true);
    ML.ev('m_channel', { ch: key });
  };
})();
