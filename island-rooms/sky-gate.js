/* 12/16 형님 21:04 — 섬 하늘의 별자리 문
   섬 하늘에 작은 별자리 하나 → 누르면 "별자리로 떠날까요? [떠나기] [섬에 머물기]"
   떠나기 = 하늘로 올라가는 짧은 장면(0.8초) 뒤 우주 별자리(../space/?from=island) / 머물기 = 창만 닫힘
   방 안·1인칭·첫 입장 카드·사주 섬에서는 숨김. 혼자 움직이는 것 없음(누를 때만 움직임). */
(function () {
  if (document.getElementById('skyGate')) return;
  var css = document.createElement('style');
  css.id = 'skyGateCss';
  css.textContent =
    '#skyGate{position:fixed;left:14px;top:calc(env(safe-area-inset-top) + 168px);z-index:30;width:104px;height:74px;padding:0;border:0;background:none;cursor:pointer;-webkit-tap-highlight-color:transparent}' +
    '#skyGate svg{width:100%;height:100%;filter:drop-shadow(0 0 6px rgba(255,240,200,.75))}' +
    '#skyGate span{position:absolute;left:0;right:0;bottom:-18px;font:700 12px/1 "Pretendard","Noto Sans KR",sans-serif;color:#fffbe8;text-shadow:0 1px 4px rgba(10,20,50,.9);text-align:center;white-space:nowrap}' +
    '#skyGate.off{display:none}' +
    'body.entry-open #skyGate,body.saju-mode #skyGate{display:none!important}' +
    '#skyAsk{position:fixed;inset:0;z-index:95;display:none;align-items:center;justify-content:center;background:rgba(8,12,30,.45);padding:20px}' +
    '#skyAsk.on{display:flex}' +
    '#skyAsk .card{width:min(340px,100%);border-radius:22px;padding:24px 20px 18px;text-align:center;color:#f3f6ff;background:linear-gradient(170deg,#16233d,#22385a);box-shadow:0 18px 50px rgba(0,0,0,.45)}' +
    '#skyAsk b{display:block;font:700 21px/1.4 "Nanum Myeongjo",serif;margin:6px 0 6px}' +
    '#skyAsk p{margin:0 0 18px;font:15px/1.55 "Pretendard","Noto Sans KR",sans-serif;color:#c9d3e6;word-break:keep-all}' +
    '#skyAsk button{display:block;width:100%;min-height:50px;border:0;border-radius:14px;font:800 17px/1 "Pretendard","Noto Sans KR",sans-serif;cursor:pointer}' +
    '#skyAsk .go{color:#3a2210;background:linear-gradient(100deg,#f3bd7c,#e3894d)}' +
    '#skyAsk .stay{margin-top:10px;background:rgba(255,255,255,.1);color:#e8eefc}' +
    '#skyRise{position:fixed;inset:0;z-index:99;pointer-events:none;opacity:0;transform:translateY(-100%);' +
    'background:radial-gradient(1.4px 1.4px at 12% 18%,#fff 60%,transparent),radial-gradient(1.2px 1.2px at 78% 12%,#fff 60%,transparent),radial-gradient(1.6px 1.6px at 88% 44%,#ffe9c4 60%,transparent),radial-gradient(1.2px 1.2px at 30% 72%,#fff 60%,transparent),radial-gradient(1.4px 1.4px at 62% 86%,#fff 60%,transparent),radial-gradient(1.2px 1.2px at 6% 58%,#fff 60%,transparent),radial-gradient(1.2px 1.2px at 46% 34%,#fff 60%,transparent),linear-gradient(180deg,#060a1c 0%,#0e1a3a 60%,#1c3159 100%)}' +
    '#skyRise.on{transition:transform .8s cubic-bezier(.3,.7,.2,1),opacity .5s ease;transform:none;opacity:1}' +
    'body.sky-rising canvas{transition:transform .8s cubic-bezier(.3,.7,.2,1);transform:translateY(40%)}' +
    '@media(prefers-reduced-motion:reduce){#skyRise.on{transition:none}body.sky-rising canvas{transition:none;transform:none}}' +
    /* 12/17 형님 02:11 — 폰만 피클 시안 7 '섬 안 별자리' 모양(작은 창). PC는 위 모양 그대로 */
    '#skyAsk .ph,#skyAsk .ph-k,#skyAsk .ph-top{display:none}' +
    '@media(max-width:700px){#skyAsk .pc,#skyAsk .ico,#skyAsk p.say{display:none}#skyAsk .ph{display:inline}' +
    '#skyAsk{background:rgba(7,11,26,.9);-webkit-backdrop-filter:blur(5px);backdrop-filter:blur(5px)}' +   /* 15번 16:53: 섬 단추 위 글씨 겹침 → 창 뒤를 밤하늘처럼 어둡게 덮음 */
    '#skyAsk .ph-top{display:block;position:absolute;left:0;right:0;top:calc(env(safe-area-inset-top) + 22px);margin:0;text-align:center;font:400 12px/1 "Nanum Myeongjo","Noto Serif KR",serif;letter-spacing:.24em;color:#e6e9f2}' +
    '#skyAsk .card{width:min(300px,100%);padding:20px 16px 18px;border-radius:14px;background:rgba(30,40,64,.72);border:1px solid rgba(226,232,248,.3);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px)}' +
    '#skyAsk .ph-k{display:block;margin:0 0 10px;font:500 10.5px/1 "Pretendard","Noto Sans KR",sans-serif;color:#f2a35c}' +
    '#skyAsk b{font:400 19px/1.4 "Nanum Myeongjo","Noto Serif KR",serif;margin:0 0 18px}' +
    '#skyAsk .btns{display:flex;gap:10px}#skyAsk .btns button{flex:1 1 0;min-height:44px;border-radius:999px;font:600 15px/1 "Pretendard","Noto Sans KR",sans-serif}' +
    '#skyAsk .go{color:#2B1A0E;background:#EAB27E}#skyAsk .stay{margin-top:0;background:rgba(255,255,255,.06);border:1px solid rgba(226,232,248,.35)}}';
  document.head.appendChild(css);

  /* 별자리 모양: 점 6개를 잇는 작은 국자 모양 (코드로 그림, 그림 파일 없음) */
  var pts = [[10, 52], [28, 44], [44, 48], [58, 36], [76, 22], [94, 30]];
  var lines = '', dots = '';
  for (var i = 0; i < pts.length; i++) {
    if (i) lines += '<line x1="' + pts[i - 1][0] + '" y1="' + pts[i - 1][1] + '" x2="' + pts[i][0] + '" y2="' + pts[i][1] + '"/>';
    dots += '<circle cx="' + pts[i][0] + '" cy="' + pts[i][1] + '" r="' + (i === 3 ? 3.6 : 2.6) + '"/>';
  }
  var gate = document.createElement('button');
  gate.id = 'skyGate'; gate.type = 'button'; gate.setAttribute('aria-label', '하늘의 별자리 — 누르면 별자리로 떠날 수 있어요');
  gate.innerHTML = '<svg viewBox="0 0 104 64" aria-hidden="true"><g stroke="rgba(255,246,220,.7)" stroke-width="1.4">' + lines + '</g><g fill="#fffbe8">' + dots + '</g></svg><span>✨ 별자리</span>';
  document.body.appendChild(gate);

  var ask = document.createElement('div');
  ask.id = 'skyAsk'; ask.setAttribute('role', 'dialog'); ask.setAttribute('aria-modal', 'true'); ask.setAttribute('aria-labelledby', 'skyAskT');
  ask.innerHTML = '<p class="ph-top">MIRA LUSH  CONSTELLATION</p><div class="card"><div class="ico" style="font-size:30px">🌌</div><span class="ph-k">오늘의 별자리</span>' +
    '<b id="skyAskT"><span class="pc">별자리로 떠날까요?</span><span class="ph">이 별자리로 떠날까요?</span></b><p class="say">하늘로 올라가 우주 별자리에서<br>조용히 음악을 들어요.</p>' +
    '<div class="btns"><button type="button" class="go" id="skyGo"><span class="pc">떠나기</span><span class="ph">떠날까요</span></button><button type="button" class="stay" id="skyStay"><span class="pc">섬에 머물기</span><span class="ph">머물기</span></button></div></div>';
  document.body.appendChild(ask);
  var rise = document.createElement('div'); rise.id = 'skyRise'; document.body.appendChild(rise);

  function ev(name, p) { if (typeof gtag === 'function') { try { gtag('event', name, p || {}); } catch (e) {} } }
  gate.addEventListener('click', function () { ask.classList.add('on'); ev('sky_gate_open'); });
  document.getElementById('skyStay').addEventListener('click', function () { ask.classList.remove('on'); ev('sky_gate_stay'); });
  ask.addEventListener('click', function (e) { if (e.target === ask) ask.classList.remove('on'); });
  document.getElementById('skyGo').addEventListener('click', function () {
    ev('sky_gate_go');
    ask.classList.remove('on');
    document.body.classList.add('sky-rising');
    requestAnimationFrame(function () { rise.classList.add('on'); });
    setTimeout(function () { location.href = '../space/?from=island'; }, 850);
  });
  /* 뒤로 가기로 돌아왔을 때(페이지 그대로 다시 보임) 장면 지우기 */
  window.addEventListener('pageshow', function () { document.body.classList.remove('sky-rising'); rise.classList.remove('on'); });

  /* 방 안·1인칭에서는 숨김 (섬의 debug 값으로 봄) */
  setInterval(function () {
    var d = null;
    try { d = window.__islandRooms && window.__islandRooms.debug && window.__islandRooms.debug(); } catch (e) {}
    gate.classList.toggle('off', !!(d && (d.room || d.fp)));
  }, 400);
})();
