/* game.js — 음표 정원의 게임 흐름
   음표 모으기 → 소품 사서 섬에 놓기 → 곡 도감 해금/재생, 세 가지가 전부다. */

import { TRACKS, trackById } from './tracks.js';
import { ITEMS, itemById } from './items.js';
import { createAudioAdapter } from './audio-adapter.js';

const SAVE_KEY = 'miralush.island.garden.v1';
const BASE_RATE = 30;         // 음악을 틀어 두면 1분에 30개
const NIGHT_BONUS = 1.5;      // 밤에는 불 켜 둔 소품이 1.5배
const TICK_MS = 250;
const MAX_FLOATERS = 6;

/* 섬 위 빈 자리 — 섬 그림(0~100%) 기준 좌표. s 는 소품 크기 배율 */
const SLOTS = [
  { x: 33, y: 48, s: 0.84 }, { x: 43, y: 46, s: 0.84 }, { x: 53, y: 46, s: 0.84 }, { x: 63, y: 48, s: 0.84 },
  { x: 25, y: 60, s: 0.96 }, { x: 37, y: 59, s: 0.96 }, { x: 49, y: 58, s: 0.96 }, { x: 61, y: 59, s: 0.96 }, { x: 73, y: 60, s: 0.96 },
  { x: 32, y: 71, s: 1.1 }, { x: 45, y: 70, s: 1.1 }, { x: 58, y: 71, s: 1.1 }
];

const PHASES = [
  { id: 'day', label: '☀ 낮', cls: 'is-day' },
  { id: 'sunset', label: '🌇 노을', cls: 'is-sunset' },
  { id: 'night', label: '🌙 밤', cls: 'is-night' }
];

/* ── 저장 ── */
const freshState = () => ({
  notes: 0,
  total: 0,
  slots: new Array(SLOTS.length).fill(null),   // {item, on} | null
  owned: {},                                    // 구매한 소품
  tracks: ['t01', 't02'],
  current: 't01',
  volume: 70,
  phase: 'day',
  nightSeen: false,
  clicks: 0
});

function loadState() {
  const base = freshState();
  let raw = null;
  try { raw = localStorage.getItem(SAVE_KEY); } catch (_) { return base; }
  if (!raw) return base;
  try {
    const saved = JSON.parse(raw);
    const merged = Object.assign(base, saved);
    if (!Array.isArray(merged.slots) || merged.slots.length !== SLOTS.length) {
      merged.slots = base.slots.slice();
    }
    merged.notes = Math.max(0, Number(merged.notes) || 0);
    merged.total = Math.max(0, Number(merged.total) || 0);
    merged.volume = Math.max(0, Math.min(100, Number(merged.volume)));
    if (!PHASES.some((p) => p.id === merged.phase)) merged.phase = 'day';
    if (!Array.isArray(merged.tracks) || !merged.tracks.length) merged.tracks = ['t01', 't02'];
    if (!trackById(merged.current)) merged.current = 't01';
    return merged;
  } catch (_) {
    return base;
  }
}

const state = loadState();
let saveTimer = null;
function save(now) {
  const write = () => {
    try { localStorage.setItem(SAVE_KEY, JSON.stringify(state)); } catch (_) {}
  };
  if (now) { clearTimeout(saveTimer); saveTimer = null; write(); return; }
  if (saveTimer) return;
  saveTimer = setTimeout(() => { saveTimer = null; write(); }, 600);
}

/* ── 화면 요소 ── */
const $ = (id) => document.getElementById(id);
const el = {
  stage: $('stage'), island: $('island'), slots: $('slots'), floaters: $('floaters'), tip: $('stageTip'),
  noteCount: $('noteCount'), rateLine: $('rateLine'), phaseBtn: $('phaseBtn'), resetBtn: $('resetBtn'),
  tabShop: $('tabShop'), tabTracks: $('tabTracks'), paneShop: $('paneShop'), paneTracks: $('paneTracks'),
  trackBadge: $('trackBadge'), shop: $('shop'), tracks: $('tracks'),
  miniCover: $('miniCover'), nowTitle: $('nowTitle'), nowSub: $('nowSub'), playBtn: $('playBtn'),
  vol: $('vol'), ytLink: $('ytLink'), ytHost: $('ytHost'), toast: $('toast')
};

/* ── 음악 어댑터 ── */
const audio = createAudioAdapter({
  mode: 'youtube',           // 스팀(로컬)에서는 'local' 로 바꾸고 곡에 audioSrc 를 채우면 된다
  host: el.ytHost,
  volume: state.volume
});

/* ── 계산 ── */
const phaseBonus = () => (state.phase === 'night' ? NIGHT_BONUS : 1);
const fmt = (n) => Math.floor(n).toLocaleString('ko-KR');

function slotRate(slot) {
  if (!slot || !slot.item) return 0;
  const item = itemById(slot.item);
  if (!item) return 0;
  if (item.light && !slot.on) return 0;
  const mul = item.light ? phaseBonus() : 1;
  return item.rate * mul;
}
function ratePerMin() {
  return state.slots.reduce((sum, slot) => sum + slotRate(slot), 0) + BASE_RATE;
}
function firstEmptySlot() {
  return state.slots.findIndex((s) => !s);
}

/* ── 소품 그리기 ── */
function renderSlots() {
  const frag = document.createDocumentFragment();
  SLOTS.forEach((slot, i) => {
    const placed = state.slots[i];
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'slot' + (placed ? ' filled' : ' empty') + (placed && placed.on === false ? ' off' : '');
    btn.style.left = slot.x + '%';
    btn.style.top = slot.y + '%';
    btn.style.setProperty('--s', String(slot.s));
    btn.style.zIndex = String(Math.round(slot.y * 10));
    btn.dataset.slot = String(i);
    const item = placed ? itemById(placed.item) : null;
    if (item) {
      btn.innerHTML = item.art;
      if (item.light) btn.classList.add('light');
      btn.setAttribute('aria-label', item.name + (placed.on === false ? ' (꺼짐)' : '') + ' — 눌러서 켜고 끄기');
    } else {
      btn.innerHTML = '<span class="dot"></span>';
      btn.setAttribute('aria-label', '빈 자리 ' + (i + 1));
    }
    frag.appendChild(btn);
  });
  el.slots.replaceChildren(frag);
}

/* ── 지갑 · 속도 ── */
function renderWallet() {
  el.noteCount.textContent = fmt(state.notes);
  const playing = audio.getState().playing;
  const rate = Math.round(ratePerMin());
  el.rateLine.textContent = playing ? `+${rate}/분` : `정지 중 · +${rate}/분`;
}

/* ── 소품 목록 ── */
function renderShop() {
  const frag = document.createDocumentFragment();
  ITEMS.forEach((item) => {
    const owned = !!state.owned[item.id];
    const placedIndex = state.slots.findIndex((s) => s && s.item === item.id);
    const placed = placedIndex >= 0;
    const affordable = state.notes >= item.cost;

    const li = document.createElement('li');
    li.dataset.item = item.id;
    if (placingItem === item.id) li.classList.add('placing');

    const thumb = document.createElement('span');
    thumb.className = 'thumb';
    thumb.innerHTML = item.art;

    const meta = document.createElement('div');
    meta.className = 'meta';
    const name = document.createElement('b');
    name.textContent = item.name;
    const small = document.createElement('small');
    small.innerHTML = `+${item.rate}/분` + (item.light ? ' · 밤 1.5배' : '') + (owned ? '' : ` · ♪ ${item.cost}`);
    meta.append(name, small);

    const act = document.createElement('button');
    act.type = 'button';
    act.className = 'act';
    if (placed) {
      act.textContent = '치우기';
      act.classList.add('on');
      act.dataset.action = 'remove';
    } else if (owned) {
      act.textContent = placingItem === item.id ? '취소' : '놓기';
      act.dataset.action = 'place';
    } else {
      act.textContent = affordable ? '사기' : `♪ ${item.cost}`;
      act.dataset.action = 'buy';
      act.disabled = !affordable;
      if (!affordable) act.title = '음표가 조금 더 모이면 살 수 있어요';
    }

    li.append(thumb, meta, act);
    frag.appendChild(li);
  });
  el.shop.replaceChildren(frag);
}

/* ── 곡 도감 ── */
function unlockHint(track) {
  const u = track.unlock;
  if (u.type === 'notes') return `누적 음표 ${u.value.toLocaleString('ko-KR')}개를 모으면 열려요 (지금 ${fmt(state.total)}개)`;
  if (u.type === 'item') {
    const item = itemById(u.value);
    return `‘${item ? item.name : u.value}’ 소품을 섬에 놓으면 열려요`;
  }
  if (u.type === 'phase') return '밤 하늘을 한 번 보면 열려요';
  return '조건이 맞으면 열려요';
}

function renderTracks() {
  const frag = document.createDocumentFragment();
  TRACKS.forEach((track) => {
    const unlocked = state.tracks.includes(track.id);
    const playingNow = audio.getState().playing && audio.getState().track && audio.getState().track.id === track.id;

    const li = document.createElement('li');
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'track' + (unlocked ? '' : ' locked') + (playingNow ? ' playing' : '');
    btn.dataset.track = track.id;
    if (!unlocked) btn.setAttribute('aria-disabled', 'true');

    const cover = document.createElement('span');
    cover.className = 'cover';
    cover.style.setProperty('--h', track.hue);
    cover.innerHTML = '<span class="disc"></span>';

    const tk = document.createElement('span');
    tk.className = 'tk';
    const b = document.createElement('b');
    b.textContent = unlocked ? track.title : '아직 모르는 곡';
    const s = document.createElement('small');
    s.textContent = unlocked ? `Mira Lush · ${track.mood}` : unlockHint(track);
    tk.append(b, s);

    const st = document.createElement('span');
    st.className = 'st';
    st.textContent = !unlocked ? '🔒' : (playingNow ? '재생 중' : '듣기');

    btn.append(cover, tk, st);
    li.appendChild(btn);
    frag.appendChild(li);
  });
  el.tracks.replaceChildren(frag);
  el.trackBadge.textContent = `${state.tracks.length}/${TRACKS.length}`;
}

/* ── 해금 확인 ── */
function checkUnlocks(quiet) {
  const newly = [];
  TRACKS.forEach((track) => {
    if (state.tracks.includes(track.id)) return;
    const u = track.unlock;
    const ok = u.type === 'free'
      || (u.type === 'notes' && state.total >= u.value)
      || (u.type === 'item' && state.slots.some((s) => s && s.item === u.value))
      || (u.type === 'phase' && state.nightSeen);
    if (ok) { state.tracks.push(track.id); newly.push(track); }
  });
  if (newly.length) {
    renderTracks();
    if (!quiet) toast(`새 곡이 도감에 들어왔어요 — ${newly[0].title}${newly.length > 1 ? ` 외 ${newly.length - 1}곡` : ''}`);
    save();
  }
  return newly;
}

/* ── 음표 떠다니기 ── */
const NOTE_WHITE = '#fff8e6';
const NOTE_GOLD = '#ffd35e';
function noteSvg(color) {
  return `<svg viewBox="0 0 40 40" aria-hidden="true">
    <g fill="${color}">
      <ellipse cx="13.5" cy="30" rx="7" ry="5.2" transform="rotate(-22 13.5 30)"/>
      <rect x="18.6" y="7" width="3.2" height="23" rx="1.6"/>
      <path d="M21.8 7c6.4 1.4 9.6 5.2 8.2 11.4-1.4-4.4-4.2-6.6-8.2-7.6z"/>
    </g>
  </svg>`;
}

let spawnTimer = null;
function scheduleSpawn() {
  clearTimeout(spawnTimer);
  const delay = 1400 + Math.random() * 1100;
  spawnTimer = setTimeout(() => {
    if (audio.getState().playing && el.floaters.childElementCount < MAX_FLOATERS) spawnNote();
    scheduleSpawn();
  }, delay);
}

function spawnNote() {
  const gold = Math.random() < 0.1;
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'floater' + (gold ? ' gold' : '');
  btn.style.left = (24 + Math.random() * 52) + '%';
  btn.style.top = (50 + Math.random() * 22) + '%';
  btn.style.setProperty('--sx', (Math.random() * 24 - 12).toFixed(0) + 'px');
  btn.style.setProperty('--rise', '-150px');
  btn.innerHTML = noteSvg(gold ? NOTE_GOLD : NOTE_WHITE);
  btn.dataset.value = gold ? '5' : '1';
  btn.setAttribute('aria-label', gold ? '반짝이는 음표 5개 담기' : '음표 담기');
  btn.addEventListener('click', () => collectNote(btn));
  btn.addEventListener('animationend', () => btn.remove());
  el.floaters.appendChild(btn);
}

function collectNote(btn) {
  const value = Number(btn.dataset.value) || 1;
  if (btn.classList.contains('gone')) return;
  addNotes(value);
  state.clicks += 1;
  const rect = btn.getBoundingClientRect();
  const islandRect = el.island.getBoundingClientRect();
  spark(rect.left - islandRect.left, rect.top - islandRect.top, '+' + value);
  btn.classList.add('gone');
  setTimeout(() => btn.remove(), 380);
  chime(value > 1 ? 880 : 0);
}

function addNotes(value) {
  state.notes += value;
  state.total += value;
  renderWallet();
  checkUnlocks();
  save();
}

function spark(x, y, text) {
  const s = document.createElement('span');
  s.className = 'spark';
  s.textContent = text;
  s.style.left = x + 'px';
  s.style.top = y + 'px';
  el.island.appendChild(s);
  setTimeout(() => s.remove(), 950);
}

/* ── 소리 (직접 만든 짧은 차임) ── */
let actx = null;
const PENTA = [523.25, 587.33, 659.25, 783.99, 880];
function chime(forceFreq) {
  if (!state.volume) return;
  try {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    actx = actx || new AC();
    if (actx.state === 'suspended') actx.resume();
    const osc = actx.createOscillator();
    const gain = actx.createGain();
    osc.type = 'sine';
    osc.frequency.value = forceFreq || PENTA[Math.floor(Math.random() * PENTA.length)];
    const t = actx.currentTime;
    const peak = 0.045 * (state.volume / 100);
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(Math.max(0.0002, peak), t + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.4);
    osc.connect(gain).connect(actx.destination);
    osc.start(t);
    osc.stop(t + 0.42);
  } catch (_) { /* 소리는 없어도 게임은 돈다 */ }
}

/* ── 소품 사기 · 놓기 · 치우기 ── */
let placingItem = null;

function setPlacing(id) {
  placingItem = id;
  el.island.classList.toggle('placing', !!id);
  if (id) {
    const item = itemById(id);
    showTip(`섬의 빈 자리를 눌러 ‘${item.name}’을(를) 놓아 보세요`);
  } else {
    defaultTip();
  }
  renderShop();
}

function buyItem(id) {
  const item = itemById(id);
  if (!item || state.owned[id] || state.notes < item.cost) return;
  state.notes -= item.cost;
  state.owned[id] = true;
  renderWallet();
  chime(659.25);
  if (firstEmptySlot() < 0) {
    toast('섬이 가득 찼어요. 소품을 하나 치우고 놓아 주세요.');
    renderShop();
    save();
    return;
  }
  setPlacing(id);
  toast(`‘${item.name}’을(를) 샀어요. 빈 자리를 눌러 주세요.`);
  save();
}

function placeItem(index) {
  if (!placingItem) return;
  if (state.slots[index]) { showTip('이미 소품이 있는 자리예요. 빈 자리를 눌러 주세요'); return; }
  state.slots[index] = { item: placingItem, on: true };
  const item = itemById(placingItem);
  setPlacing(null);
  renderSlots();
  renderShop();
  renderWallet();
  el.island.querySelector(`.slot[data-slot="${index}"]`)?.classList.add('pop');
  defaultTip();
  toast(`‘${item.name}’을(를) 놓았어요 · +${item.rate}/분`);
  checkUnlocks();
  save();
}

function removeItem(index) {
  const slot = state.slots[index];
  if (!slot) return;
  const item = itemById(slot.item);
  if (placingItem === slot.item) setPlacing(null);
  state.slots[index] = null;
  checkUnlocks(true);
  renderSlots();
  renderShop();
  renderWallet();
  toast(`‘${item.name}’을(를) 다시 담았어요`);
  save();
}

function toggleSlot(index) {
  const slot = state.slots[index];
  if (!slot) { if (placingItem) placeItem(index); return; }
  if (placingItem) { showTip('빈 자리를 눌러 주세요'); return; }
  const item = itemById(slot.item);
  if (!item) return;
  if (!item.light) {
    // 불을 켜고 끄는 소품만 켜고 끌 수 있다. 나머지는 보너스를 알려 준다.
    const node = el.slots.querySelector(`.slot[data-slot="${index}"]`);
    if (node) {
      const r = node.getBoundingClientRect();
      const base = el.island.getBoundingClientRect();
      spark(r.left - base.left + r.width / 2, r.top - base.top, `+${Math.round(slotRate(slot))}/분`);
      node.classList.add('pop');
      setTimeout(() => node.classList.remove('pop'), 460);
    }
    return;
  }
  slot.on = slot.on === false;
  renderSlots();
  renderShop();
  renderWallet();
  toast(slot.on ? `‘${item.name}’ 불을 켰어요` : `‘${item.name}’ 불을 껐어요`);
  save();
}

/* ── 하늘 ── */
function applyPhase() {
  const phase = PHASES.find((p) => p.id === state.phase) || PHASES[0];
  PHASES.forEach((p) => el.stage.classList.remove(p.cls));
  el.stage.classList.add(phase.cls);
  el.phaseBtn.textContent = phase.label;
}
function cyclePhase() {
  const i = PHASES.findIndex((p) => p.id === state.phase);
  state.phase = PHASES[(i + 1) % PHASES.length].id;
  applyPhase();
  if (state.phase === 'night' && !state.nightSeen) {
    state.nightSeen = true;
    checkUnlocks();
  }
  renderWallet();
  renderShop();
  save();
}

/* ── 곡 재생 ── */
function playTrackById(id) {
  const track = trackById(id);
  if (!track) return;
  if (!state.tracks.includes(track.id)) return;
  state.current = track.id;
  audio.playTrack(track);
  renderTracks();
  save();
}

function renderPlayer() {
  const s = audio.getState();
  const track = s.track || trackById(state.current);
  el.nowTitle.textContent = track ? track.title : '아직 고른 곡이 없어요';
  let sub = '곡 도감에서 첫 곡을 골라 보세요';
  if (track) {
    if (s.playing && s.fallback) sub = '영상 연결이 느려 음표는 계속 모여요';
    else if (s.playing) sub = `Mira Lush · ${track.mood}`;
    else sub = '멈춤 · 재생을 누르면 음표가 다시 모여요';
  }
  el.nowSub.textContent = sub;
  el.playBtn.textContent = s.playing ? '❚❚' : '▶';
  el.playBtn.setAttribute('aria-label', s.playing ? '일시정지' : '재생');
  el.miniCover.classList.toggle('spin', s.playing);
  el.ytHost.classList.toggle('playing', !!s.playing);
  el.ytLink.hidden = !track;
  if (track) el.ytLink.href = `https://www.youtube.com/watch?v=${track.youtubeId}`;
  renderWallet();
}

/* ── 안내 문구 · 알림 ── */
let tipTimer = null;
function showTip(text, autoHide) {
  if (text) {
    el.tip.textContent = text;
    el.tip.classList.remove('hide');
    clearTimeout(tipTimer);
    if (autoHide) tipTimer = setTimeout(() => el.tip.classList.add('hide'), 4000);
  } else {
    el.tip.classList.remove('hide');
    el.tip.textContent = '떠다니는 음표를 눌러 담아 보세요';
  }
}
function defaultTip() {
  const s = audio.getState();
  el.tip.textContent = s.playing ? '떠다니는 음표를 눌러 담아 보세요' : '음악을 틀면 음표가 흘러와요';
  el.tip.classList.remove('hide');
}

let toastTimer = null;
function toast(message) {
  el.toast.textContent = message;
  el.toast.classList.add('on');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.toast.classList.remove('on'), 3200);
}

/* ── 탭 ── */
function switchTab(which) {
  const shop = which === 'shop';
  el.tabShop.classList.toggle('on', shop);
  el.tabTracks.classList.toggle('on', !shop);
  el.tabShop.setAttribute('aria-selected', String(shop));
  el.tabTracks.setAttribute('aria-selected', String(!shop));
  el.paneShop.classList.toggle('on', shop);
  el.paneTracks.classList.toggle('on', !shop);
}

/* ── 처음부터 ── */
function resetGame() {
  const ok = window.confirm('처음부터 시작할까요?\n모은 음표와 섬에 놓은 소품, 도감이 모두 사라져요.');
  if (!ok) return;
  Object.assign(state, freshState());
  audio.pause();
  placingItem = null;
  el.island.classList.remove('placing');
  try { localStorage.removeItem(SAVE_KEY); } catch (_) {}
  save(true);
  applyPhase();
  renderSlots();
  renderShop();
  renderTracks();
  renderWallet();
  defaultTip();
  toast('섬을 처음 상태로 되돌렸어요');
}

/* ── 소품 가격 표시만 갱신 (음표가 모이는 동안 버튼을 다시 그리지 않도록) ── */
function refreshShopPrices() {
  el.shop.querySelectorAll('li').forEach((li) => {
    const id = li.dataset.item;
    const item = itemById(id);
    if (!item || state.owned[id]) return;
    const btn = li.querySelector('button.act');
    if (!btn || btn.dataset.action !== 'buy') return;
    const affordable = state.notes >= item.cost;
    if (btn.disabled === affordable) {
      btn.disabled = !affordable;
      btn.textContent = affordable ? '사기' : `♪ ${item.cost}`;
      btn.title = affordable ? '' : '음표가 조금 더 모이면 살 수 있어요';
    }
  });
}

/* ── 이벤트 연결 ── */
el.shop.addEventListener('click', (e) => {
  const btn = e.target.closest('button.act');
  if (!btn) return;
  const id = btn.closest('li').dataset.item;
  const action = btn.dataset.action;
  if (action === 'buy') buyItem(id);
  else if (action === 'place') setPlacing(placingItem === id ? null : id);
  else if (action === 'remove') {
    const index = state.slots.findIndex((s) => s && s.item === id);
    if (index >= 0) removeItem(index);
  }
});

el.slots.addEventListener('click', (e) => {
  const slot = e.target.closest('.slot');
  if (!slot) return;
  const index = Number(slot.dataset.slot);
  if (placingItem && !state.slots[index]) placeItem(index);
  else toggleSlot(index);
});

el.tracks.addEventListener('click', (e) => {
  const btn = e.target.closest('.track');
  if (!btn) return;
  const id = btn.dataset.track;
  const track = trackById(id);
  if (!state.tracks.includes(id)) { toast(unlockHint(track)); return; }
  if (audio.getState().track && audio.getState().track.id === id) { audio.toggle(); return; }
  playTrackById(id);
});

el.tabShop.addEventListener('click', () => switchTab('shop'));
el.tabTracks.addEventListener('click', () => switchTab('tracks'));
el.phaseBtn.addEventListener('click', cyclePhase);
el.resetBtn.addEventListener('click', resetGame);

el.playBtn.addEventListener('click', () => {
  if (audio.getState().playing) { audio.pause(); return; }
  if (audio.getState().track) { audio.resume(); return; }
  playTrackById(state.current || 't01');
});

el.vol.value = String(state.volume);
el.vol.addEventListener('input', () => {
  state.volume = Number(el.vol.value);
  audio.setVolume(state.volume);
  save();
});

audio.onStateChange(() => {
  renderPlayer();
  renderTracks();
  if (!placingItem) defaultTip();
  if (audio.getState().playing) {
    scheduleSpawn();
    if (!el.floaters.childElementCount) spawnNote();   // 재생을 누르면 첫 음표는 바로
  } else {
    clearTimeout(spawnTimer);
  }
});

/* ── 시간이 흐르면 음표가 쌓인다 ── */
let affordTick = 0;
setInterval(() => {
  const s = audio.getState();
  if (!s.playing) { renderWallet(); return; }
  const gain = (ratePerMin() / 60) * (TICK_MS / 1000);
  state.notes += gain;
  state.total += gain;
  renderWallet();
  if (Math.floor(state.total) !== Math.floor(state.total - gain)) checkUnlocks();
  if (++affordTick % 4 === 0) refreshShopPrices();
  save();
}, TICK_MS);

/* ── 시작 ── */
applyPhase();
renderSlots();
renderShop();
renderTracks();
audio.setVolume(state.volume);
renderPlayer();
defaultTip();
checkUnlocks(true);

/* 개발/점검용 손잡이 — 콘솔에서 재생 상태를 확인할 때 쓴다 */
window.__mlGame = { audio, state };

window.addEventListener('pagehide', () => save(true));
document.addEventListener('visibilitychange', () => { if (document.hidden) save(true); });
