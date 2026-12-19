/* 누를 수 있는 것 '손 대면 반응' — 12/17 형님 02:22·02:23·02:25, 9번 (모양은 react.css)
   12/20 9번 — 작은 칸(.m-pill)·글씨(a.r-txt)·바다 자리(.m-spot)도 손 닿는 순간(0.1초 안) 반응.
   · pointerdown 은 .r-t 클래스가 아직 안 붙었어도 .m-pill, a.r-txt, button, .m-spot, .r-t 를 바로 잡음
   · 안쪽(.m-pill·단추·a.r-txt·.m-spot)을 누르면 바깥 큰 카드(.r-card)는 가로채지 않음 — 가장 가까운 것 하나만 반응
   · ML.show 직후 바로 + 화면이 바뀐 뒤 30ms 안에 mark() — 예전 120ms 지연을 없앰
   PC: 마우스가 단추·카드 80px 안에 오면 가까울수록 조금씩 커지고 빛, 마우스 쪽으로 최대 3px 끌림.
   폰: 손 닿는 순간 .r-hold/.r-press(커짐·빛) + 누른 자리에서 동그란 빛. 진동(navigator.vibrate)은 쓰지 않음(02:25). */
(function () {
  'use strict';
  var BIG = 'button,.btn,.card,.mood,.link,.listen,.more-btn,.act-go,.enter-card,.enter-isle,.m-card,.m-alb,.m-pill,.m-back,.m-go,.m-moon,.m-small,.m-spot,.bk,nav a';
  var CARD = '.card,.link,.enter-card,.m-card,.m-alb,.bk';   /* .bk = 더 보기 '책' 안 표지 카드 (12/20 망고 — 손 대면 1.04배) */
  var SKIP = '#backIsland,#homeBgm button,.ms-x';   /* 12/20 9번 — .m-spot 은 더 이상 빼지 않음 */
  var HOT = '.m-pill,a.r-txt,button,.m-spot,.bk,.r-t';             /* 누르는 순간 .r-press — 가까운 쪽이 먼저 */
  var HOLD = '.m-pill,button,a.r-txt,.m-spot,.bk,.r-card';         /* 누르는 동안 .r-hold — 안쪽이 바깥 .r-card보다 먼저 */
  var calm = window.matchMedia('(prefers-reduced-motion:reduce)');
  var list = [];

  function mark() {
    list = [];
    Array.prototype.forEach.call(document.querySelectorAll(BIG), function (el) {
      if (el.matches(SKIP)) return;
      if (!el.classList.contains('r-t')) { el.classList.add('r-t'); if (el.matches(CARD)) el.classList.add('r-card'); }
      list.push(el);
    });
    Array.prototype.forEach.call(document.querySelectorAll('a:not(.r-t):not(.r-txt)'), function (a) { a.classList.add('r-txt'); });
  }

  /* PC: 가까이 오면 미리 반응 */
  var mx = -1, my = -1, raf = 0;
  function near() {
    raf = 0;
    for (var i = 0; i < list.length; i++) {
      var el = list[i], r = el.getBoundingClientRect();
      if (r.width === 0 || r.bottom < -80 || r.top > innerHeight + 80) { if (el.classList.contains('r-near')) off(el); continue; }
      var dx = mx < r.left ? r.left - mx : (mx > r.right ? mx - r.right : 0);
      var dy = my < r.top ? r.top - my : (my > r.bottom ? my - r.bottom : 0);
      var d = Math.sqrt(dx * dx + dy * dy);
      if (d >= 80) { if (el.classList.contains('r-near')) off(el); continue; }
      var t = 1 - d / 80, s = el.style;
      s.setProperty('--nr', t.toFixed(3));
      if (!calm.matches) {
        var cx = (r.left + r.right) / 2, cy = (r.top + r.bottom) / 2, len = Math.max(1, Math.sqrt((mx - cx) * (mx - cx) + (my - cy) * (my - cy)));
        s.setProperty('--mx', ((mx - cx) / len * 3 * t).toFixed(2) + 'px');
        s.setProperty('--my', ((my - cy) / len * 3 * t).toFixed(2) + 'px');
      }
      el.classList.add('r-near');
    }
  }
  function off(el) { el.classList.remove('r-near'); el.style.removeProperty('--nr'); el.style.removeProperty('--mx'); el.style.removeProperty('--my'); }
  document.addEventListener('pointermove', function (e) {
    if (e.pointerType !== 'mouse') return;
    mx = e.clientX; my = e.clientY;
    if (!raf) raf = requestAnimationFrame(near);
  }, { passive: true });
  document.addEventListener('mouseleave', function () { list.forEach(off); });

  /* 폰: 손 닿는 순간 — .r-t 가 안 붙은 새 칸도 바로 */
  document.addEventListener('pointerdown', function (e) {
    if (e.pointerType === 'mouse') return;
    var el = e.target.closest && e.target.closest(HOT);
    if (!el) return;
    el.classList.add('r-press');
    setTimeout(function () { el.classList.remove('r-press'); }, 260);
    if (calm.matches) return;
    var ring = document.createElement('span'); ring.className = 'r-ring';
    ring.style.left = e.clientX + 'px'; ring.style.top = e.clientY + 'px';
    document.body.appendChild(ring);
    setTimeout(function () { if (ring.parentNode) ring.parentNode.removeChild(ring); }, 600);
  }, { passive: true });

  /* 형님 12/19 23:05 — 카드·섬 칸은 손가락 대고 있는 동안 그 칸이 살짝 커지고 테두리 밝게, 떼면 원래대로
     12/20 9번 — 작은 칸(.m-pill)·글씨(a.r-txt)·바다 자리(.m-spot)도 포함. 안쪽을 누르면 바깥 .r-card 는 가만히 */
  var held = null;
  document.addEventListener('pointerdown', function (e) {
    if (e.pointerType === 'mouse') return;
    var el = e.target.closest && e.target.closest(HOLD);
    if (!el) return;
    if (held && held !== el) held.classList.remove('r-hold');
    held = el; el.classList.add('r-hold');
  }, { passive: true });
  function letGo() { if (held) { held.classList.remove('r-hold'); held = null; } }
  ['pointerup', 'pointercancel', 'scroll'].forEach(function (n) { document.addEventListener(n, letGo, { passive: true, capture: true }); });

  /* 새로 그려지는 화면(폰 더 보기·섬 지도 등)도 같이 — 120ms → 30ms */
  var tm = 0;
  new MutationObserver(function () {
    if (tm) return;
    tm = setTimeout(function () { tm = 0; mark(); }, 30);
  }).observe(document.body, { childList: true, subtree: true });

  /* ML.show 로 화면이 바뀌면 그 자리에서 바로 반영(0.1초 안에 커지고 빛 나게) */
  if (window.ML && typeof window.ML.show === 'function' && !window.ML.show.__rMark) {
    var origShow = window.ML.show;
    var showMark = function () { held = null; var a = origShow.apply(this, arguments); mark(); return a; };
    showMark.__rMark = true;
    window.ML.show = showMark;
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mark); else mark();
})();
