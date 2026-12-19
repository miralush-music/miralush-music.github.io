/* 미라러쉬 책 카드 — 홈 '미라러쉬 서점' 칸과 섬 '내 책장'이 같이 쓰는 한 벌 (12/15 9번, 수익 1단계 ①)
   쓰기: <div data-bookcards></div> 를 두고 이 파일을 부르면 카드가 그려진다.
   - 사는 곳(store)이 비어 있으면 "곧 나와요"(누를 수 없음). 형님 OK 뒤 store·url 만 채우면 바로 "보러 가기"가 된다.
   - 홈에서 칸 전체를 숨기려면: <section id="bookstore" data-show="off"> (on 이면 보임) — 한 줄 설정
   - 분석(16번 표): 책 누름 = bookstore_click {book, store} / 바깥 판매처로 나감 = outbound_buy {kind:'book', target}
   표지·소개 글 출처: 4_글·책\책\14_전자책_시안(표지 최신본) · 각 책 전자책_등록글(짧은 소개) */
(function () {
  'use strict';
  var BOOKS = [
    {
      id: 'poem_radio', kind: '시집', title: '내일도 라디오는 켜 두고', by: '김한',
      cover: 'books/poem_radio.jpg?v=1220b', ratio: '640 / 916',
      line: '꺼 버리면 집이 너무 조용해져서, 오늘도 라디오는 켜 두고.',
      store: '', url: ''
    },
    {
      id: 'dad_late', kind: '그림책', title: '아빠는 늦게 와도', by: '김한',
      cover: 'books/dad_late.jpg?v=1220b', ratio: '1 / 1',
      line: '늦게 오는 아빠와 기다리는 아이의 겨울밤 이야기 · 한국어·영어 함께',
      store: '', url: ''
    }
  ];

  var here = (document.currentScript && document.currentScript.src) || '';
  var BASE = here ? here.replace(/[^/]*$/, '') : '../assets/';

  var CSS = '' +
    '.bk-row{display:flex;gap:14px;overflow-x:auto;scroll-snap-type:x mandatory;padding:4px 2px 10px;-webkit-overflow-scrolling:touch}' +
    '.bk{flex:0 0 46%;max-width:210px;scroll-snap-align:start;display:flex;flex-direction:column;gap:8px;text-decoration:none;color:inherit}' +
    '.bk-cover{position:relative;border-radius:6px 10px 10px 6px;overflow:hidden;background:#e9dfd2;box-shadow:0 6px 16px rgba(60,40,20,.18),inset 4px 0 0 rgba(0,0,0,.08)}' +
    '.bk-cover img{display:block;width:100%;height:100%;object-fit:cover}' +
    /* 12/20 망고 — 배지를 표지 그림 안이 아니라 표지 바로 위 줄에 둬서 표지 제목을 가리지 않게 */
    '.bk-kind{align-self:flex-start;display:inline-block;margin-bottom:-2px;font-size:11px;line-height:1;padding:4px 9px;border-radius:999px;background:rgba(255,255,255,.88);color:#5b463a;border:1px solid rgba(120,80,50,.16)}' +
    '.bk b{font-size:15px;line-height:1.3;word-break:keep-all}' +
    '.bk small{font-size:12.5px;line-height:1.45;color:var(--muted,#7a665a);word-break:keep-all}' +
    '.bk-go{align-self:flex-start;margin-top:2px;min-height:36px;padding:8px 14px;border-radius:999px;border:1px solid rgba(120,80,50,.22);background:#fff;font:inherit;font-size:13px;font-weight:600;color:#6b4a33;cursor:pointer}' +
    '.bk-go[disabled]{cursor:default;color:#9a8678;background:#f6efe6;border-style:dashed}' +
    '@media (min-width:720px){.bk{flex-basis:200px}}';

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function ev(name, params) { try { if (window.gtag) window.gtag('event', name, params); } catch (e) { /* 무시 */ } }

  function card(b) {
    var ready = !!(b.store && b.url);
    return '<div class="bk" data-book="' + esc(b.id) + '">' +
      '<span class="bk-kind">' + esc(b.kind) + '</span>' +
      '<div class="bk-cover" style="aspect-ratio:' + b.ratio + '"><img loading="lazy" src="' + BASE + b.cover + '" alt="' + esc(b.kind + ' 《' + b.title + '》 표지') + '"></div>' +
      '<b>' + esc(b.title) + '</b>' +
      '<small>' + esc(b.line) + '</small>' +
      (ready
        ? '<a class="bk-go" href="' + esc(b.url) + '" target="_blank" rel="noopener" data-store="' + esc(b.store) + '">보러 가기 ↗</a>'
        : '<button class="bk-go" type="button" disabled>곧 나와요</button>') +
      '</div>';
  }

  function paint(el) {
    el.innerHTML = '<div class="bk-row">' + BOOKS.map(card).join('') + '</div>';
    el.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('a.bk-go');
      if (!a) return;
      var id = a.closest('.bk').getAttribute('data-book');
      var store = a.getAttribute('data-store') || '';
      ev('bookstore_click', { book: id, store: store });
      ev('outbound_buy', { kind: 'book', target: store });
    });
  }

  function init() {
    var sec = document.getElementById('bookstore');
    if (sec && sec.getAttribute('data-show') === 'off') { sec.hidden = true; return; }
    if (!document.getElementById('bkCss')) {
      var st = document.createElement('style'); st.id = 'bkCss'; st.textContent = CSS; document.head.appendChild(st);
    }
    Array.prototype.forEach.call(document.querySelectorAll('[data-bookcards]'), paint);
    if (sec) sec.hidden = false;
  }
  window.MiraBooks = { list: BOOKS, paint: paint };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
