/* game.js — 음표 정원의 게임 흐름
   섬을 걸어 음표 줍기 → 소품 사서 섬에 놓기 → 곡 도감 해금/재생, 세 가지가 전부다.
   캐릭터(hero)는 방향키·WASD·섬 클릭·모바일 조이스틱으로 섬 위를 걷고,
   음표 가까이 닿으면 저절로 담긴다. */

import { TRACKS, trackById } from './tracks.js';
import { ITEMS, itemById, TIERS } from './items.js';
import { createAudioAdapter } from './audio-adapter.js';

const SAVE_KEY = 'miralush.island.garden.v1';
const BASE_RATE = 30;         // 음악을 틀어 두면 1분에 30개 (저절로 모이는 몫)
const NIGHT_BONUS = 1.5;      // 밤에는 불 켜 둔 소품이 1.5배
const TICK_MS = 250;
const NOTE_LIFETIME = 42000;  // 섬에 내려온 음표가 사라지기까지
const NOTES_MAX = 9;          // 섬에 동시에 머무는 음표 수
const NOTE_PICK_R = 30;       // 이 거리(px) 안으로 걸어가면 자동으로 담긴다
const SPEED_PX = 150;         // 걷는 속도 하한 (px/초) — 섬이 넓으면 조금 더 빠르게

/* 섬 위 빈 자리 — 섬 그림(0~100%) 기준 좌표. s 는 소품 크기 배율 */
const SLOTS = [
  { x: 33, y: 48, s: 0.84 }, { x: 43, y: 46, s: 0.84 }, { x: 53, y: 46, s: 0.84 }, { x: 63, y: 48, s: 0.84 },
  { x: 25, y: 60, s: 0.96 }, { x: 37, y: 59, s: 0.96 }, { x: 49, y: 58, s: 0.96 }, { x: 61, y: 59, s: 0.96 }, { x: 73, y: 60, s: 0.96 },
  { x: 32, y: 71, s: 1.1 }, { x: 45, y: 70, s: 1.1 }, { x: 58, y: 71, s: 1.1 }
];

/* 캐릭터가 걸을 수 있는 풀밭 — 섬 그림 기준 타원 */
const WALK = { cx: 50, cy: 64.5, rx: 31, ry: 21.5 };
const HERO_START = { x: 50, y: 73 };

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
  clicks: 0,
  hero: { x: HERO_START.x, y: HERO_START.y }
});

function loadState() {
  const fresh = freshState();
  let raw = null;
  try { raw = localStorage.getItem(SAVE_KEY); } catch (_) { return fresh; }
  if (!raw) return fresh;
  try {
    const saved = JSON.parse(raw);
    if (!saved || typeof saved !== 'object') return fresh;
    const merged = Object.assign({}, fresh, saved);

    // 자리와 소품 — 저장본이 어긋나 있으면 이 게임이 아는 값만 남긴다
    if (!Array.isArray(merged.slots) || merged.slots.length !== SLOTS.length) {
      merged.slots = fresh.slots.slice();
    } else {
      merged.slots = merged.slots.map((s) => (
        s && typeof s === 'object' && itemById(s.item) ? { item: s.item, on: s.on !== false } : null
      ));
    }
    merged.owned = (merged.owned && typeof merged.owned === 'object') ? merged.owned : {};

    merged.notes = Math.max(0, Number(merged.notes) || 0);
    merged.total = Math.max(0, Number(merged.total) || 0);
    merged.clicks = Math.max(0, Number(merged.clicks) || 0);
    const vol = Number(merged.volume);
    merged.volume = Number.isFinite(vol) ? Math.max(0, Math.min(100, Math.round(vol))) : fresh.volume;
    if (!PHASES.some((p) => p.id === merged.phase)) merged.phase = 'day';

    const known = Array.isArray(merged.tracks) ? merged.tracks.filter((id) => trackById(id)) : [];
    merged.tracks = known.length ? Array.from(new Set(known)) : fresh.tracks.slice();
    if (!trackById(merged.current) || !merged.tracks.includes(merged.current)) merged.current = 't01';

    const h = merged.hero;
    if (h && Number.isFinite(Number(h.x)) && Number.isFinite(Number(h.y))) {
      merged.hero = clampToWalk({ x: Number(h.x), y: Number(h.y) });
    } else {
      merged.hero = { x: HERO_START.x, y: HERO_START.y };
    }
    return merged;
  } catch (_) {
    return fresh;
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
  stage: $('stage'), island: $('island'), slots: $('slots'), notes: $('notes'), hero: $('hero'),
  joy: $('joy'), joyKnob: $('joyKnob'), moveHint: $('moveHint'), tip: $('stageTip'),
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

/* ── 섬 좌표 ↔ 화면 좌표 ── */
let islandBox = null;
function islandRect() {
  if (!islandBox || !islandBox.width) islandBox = el.island.getBoundingClientRect();
  return islandBox;
}
function invalidateBox() { islandBox = null; }
window.addEventListener('resize', invalidateBox);
window.addEventListener('orientationchange', invalidateBox);
document.addEventListener('scroll', invalidateBox, { passive: true });
window.addEventListener('scroll', invalidateBox, { passive: true });
if (window.ResizeObserver) new ResizeObserver(invalidateBox).observe(el.island);

function clampToWalk(p) {
  const nx = (p.x - WALK.cx) / WALK.rx;
  const ny = (p.y - WALK.cy) / WALK.ry;
  const d = Math.hypot(nx, ny);
  if (d > 1) {
    p.x = WALK.cx + (nx / d) * WALK.rx;
    p.y = WALK.cy + (ny / d) * WALK.ry;
  }
  return p;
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

/* ── 소품 단계 (12/9 실장) — 한 번 열린 단계는 소품을 치워도 닫히지 않는다 ── */
const placedCount = () => state.slots.filter(Boolean).length;
function tierOpen(t) {
  if (!t || t <= 1) return true;
  if (!state.tierOpen || typeof state.tierOpen !== 'object') state.tierOpen = {};
  if (state.tierOpen[t]) return true;
  const c = TIERS[t];
  return !!c && placedCount() >= c.placed && state.tracks.length >= c.tracks;
}
function checkTiers(quiet) {
  if (!state.tierOpen || typeof state.tierOpen !== 'object') state.tierOpen = {};
  let opened = null;
  Object.keys(TIERS).map(Number).filter((t) => t > 1).forEach((t) => {
    if (!state.tierOpen[t] && tierOpen(t)) { state.tierOpen[t] = true; opened = t; }
  });
  if (opened) {
    renderShop();
    if (!quiet) { toast(`🎉 ${TIERS[opened].label} 소품이 열렸어요! 섬 꾸미기에서 확인해 보세요`); try { chime(783.99); } catch (_) {} }
    save();
  }
}
function tierHint(t) {
  const c = TIERS[t];
  return `🔒 소품 ${c.placed}개를 섬에 놓고, 곡 ${c.tracks}개를 모으면 열려요 (지금 소품 ${placedCount()} · 곡 ${state.tracks.length})`;
}

/* ── 소품 목록 ── */
function renderShop() {
  const frag = document.createDocumentFragment();
  let lastTier = 0;
  ITEMS.forEach((item) => {
    const tier = item.tier || 1;
    const open = tierOpen(tier);
    if (tier !== lastTier) {
      lastTier = tier;
      const h = document.createElement('li');
      h.className = 'tierhead' + (open ? '' : ' locked');
      h.innerHTML = `<b>${TIERS[tier] ? TIERS[tier].label : ''}</b>` + (open ? '' : `<small>${tierHint(tier)}</small>`);
      frag.appendChild(h);
    }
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
    } else if (!open) {
      li.classList.add('locked');
      act.textContent = '🔒';
      act.disabled = true;
      act.title = tierHint(tier);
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
    s.textContent = unlocked ? `${track.artist || 'Mira Lush'} · ${track.mood}` : unlockHint(track);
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
  checkTiers(quiet);
  return newly;
}

/* ── 캐릭터 ── */
const heroPos = { x: state.hero.x, y: state.hero.y };
const DEFAULTS = { up: false, down: false, left: false, right: false };
const held = Object.assign({}, DEFAULTS);
let moveTarget = null;
let facing = 1;
let heroWalking = false;
let heroLastSave = 0;
let joyVec = { x: 0, y: 0 };

function placeHeroEl() {
  const rect = islandRect();
  el.hero.style.left = heroPos.x.toFixed(2) + '%';
  el.hero.style.top = heroPos.y.toFixed(2) + '%';
  el.hero.style.zIndex = String(Math.round(heroPos.y * 10) + 1);
  el.hero.classList.toggle('left', facing < 0);
  el.hero.classList.toggle('walking', heroWalking);
  return rect;
}

function rememberHero() {
  state.hero = { x: Math.round(heroPos.x * 10) / 10, y: Math.round(heroPos.y * 10) / 10 };
}

function setFacing(pxDx) {
  if (pxDx < -0.4) facing = -1;
  else if (pxDx > 0.4) facing = 1;
}

function updateHero(dt) {
  const rect = islandRect();
  if (!rect.width || !rect.height) return;
  const walkSpeed = Math.min(260, Math.max(SPEED_PX, rect.width * 0.19));

  let vx = joyVec.x;
  let vy = joyVec.y;
  if (held.left) vx -= 1;
  if (held.right) vx += 1;
  if (held.up) vy -= 1;
  if (held.down) vy += 1;
  const manual = vx !== 0 || vy !== 0;
  if (manual) moveTarget = null;

  let dirX = 0, dirY = 0, speed = SPEED_PX;

  if (manual) {
    const mag = Math.hypot(vx, vy);
    if (mag > 0.001) {
      dirX = vx / mag;
      dirY = vy / mag;
      // 조이스틱은 민감도 만큼 천천히 — 살짝 밀면 살금살금
      speed = walkSpeed * Math.min(1, Math.max(0.35, mag));
    }
  } else if (moveTarget) {
    const dxPx = ((moveTarget.x - heroPos.x) / 100) * rect.width;
    const dyPx = ((moveTarget.y - heroPos.y) / 100) * rect.height;
    const dist = Math.hypot(dxPx, dyPx);
    const step = walkSpeed * dt;
    if (dist <= Math.max(2.5, step)) {
      heroPos.x = moveTarget.x;
      heroPos.y = moveTarget.y;
      moveTarget = null;
      setFacing(dxPx);
    } else {
      dirX = dxPx / dist;
      dirY = dyPx / dist;
      speed = walkSpeed;
    }
  }

  const moving = dirX !== 0 || dirY !== 0;
  if (moving) {
    const dxPx = dirX * speed * dt;
    const dyPx = dirY * speed * dt;
    heroPos.x += (dxPx / rect.width) * 100;
    heroPos.y += (dyPx / rect.height) * 100;
    clampToWalk(heroPos);
    setFacing(dxPx);
  }

  heroWalking = moving;
  placeHeroEl();

  if (moving) {
    const now = performance.now();
    if (now - heroLastSave > 2500) {
      heroLastSave = now;
      rememberHero();
      save();
    }
  }
}

/* ── 음표 ── */
const NOTE_WHITE = '#fff8e6';
const NOTE_GOLD = '#ffd35e';
function noteSvg(color) {
  return `<svg viewBox="0 0 40 40" aria-hidden="true">
    <g fill="${color}" stroke="rgba(13,51,80,.26)" stroke-width="1.1" stroke-linejoin="round">
      <ellipse cx="13.5" cy="30" rx="7" ry="5.2" transform="rotate(-22 13.5 30)"/>
      <rect x="18.6" y="7" width="3.2" height="23" rx="1.6"/>
      <path d="M21.8 7c6.4 1.4 9.6 5.2 8.2 11.4-1.4-4.4-4.2-6.6-8.2-7.6z"/>
    </g>
  </svg>`;
}

const notes = [];   // { x, y, value, node, until }
let noteSeq = 0;

function randomSpot() {
  const a = Math.random() * Math.PI * 2;
  const r = Math.sqrt(Math.random()) * 0.9;
  return { x: WALK.cx + Math.cos(a) * WALK.rx * r, y: WALK.cy + Math.sin(a) * WALK.ry * r };
}

function spawnNoteAt(x, y, value) {
  const spot = clampToWalk({ x, y });
  const val = value || 1;
  const gold = val > 1;
  const node = document.createElement('div');
  node.className = 'note-item' + (gold ? ' gold' : '');
  node.style.left = spot.x.toFixed(2) + '%';
  node.style.top = spot.y.toFixed(2) + '%';
  node.style.zIndex = String(Math.round(spot.y * 10));
  node.innerHTML = noteSvg(gold ? NOTE_GOLD : NOTE_WHITE);
  node.setAttribute('aria-hidden', 'true');
  el.notes.appendChild(node);

  const id = ++noteSeq;
  const entry = { id, x: spot.x, y: spot.y, value: val, node, until: performance.now() + NOTE_LIFETIME };
  notes.push(entry);
  return entry;
}

function spawnNote() {
  const gold = Math.random() < 0.09;
  const spot = randomSpot();
  return spawnNoteAt(spot.x, spot.y, gold ? 5 : 1);
}

function removeNote(entry, collected) {
  const i = notes.indexOf(entry);
  if (i >= 0) notes.splice(i, 1);
  if (entry.node) {
    entry.node.classList.add(collected ? 'taken' : 'fade');
    const node = entry.node;
    entry.node = null;
    setTimeout(() => node.remove(), collected ? 320 : 480);
  }
}

function pickNote(entry) {
  if (!notes.includes(entry)) return;
  const rect = islandRect();
  const px = (entry.x / 100) * rect.width;
  const py = (entry.y / 100) * rect.height;
  addNotes(entry.value);
  state.clicks += 1;
  spark(px, py, '+' + entry.value);
  removeNote(entry, true);
  el.hero.classList.remove('hop');
  void el.hero.offsetWidth;
  el.hero.classList.add('hop');
  chime(entry.value > 1 ? 880 : 0);
}

function updateNotes() {
  if (!notes.length) return;
  const rect = islandRect();
  if (!rect.width) return;
  const now = performance.now();
  const hx = (heroPos.x / 100) * rect.width;
  const hy = (heroPos.y / 100) * rect.height;

  for (let i = notes.length - 1; i >= 0; i--) {
    const n = notes[i];
    if (now > n.until) { removeNote(n, false); continue; }
    const dx = (n.x / 100) * rect.width - hx;
    const dy = (n.y / 100) * rect.height - hy;
    if (Math.hypot(dx, dy) <= NOTE_PICK_R) pickNote(n);
  }
}

let noteTimer = null;
function nextSpawnDelay() {
  const perMin = Math.max(6, ratePerMin() * 0.45);
  const base = 60000 / perMin;
  return Math.max(850, base * (0.7 + Math.random() * 0.6));
}
function startNoteFlow() {
  if (noteTimer) return;
  const step = () => {
    noteTimer = null;
    if (!audio.getState().playing) return;
    if (notes.length < NOTES_MAX) spawnNote();
    noteTimer = setTimeout(step, nextSpawnDelay());
  };
  noteTimer = setTimeout(step, 600);
}
function stopNoteFlow() {
  if (noteTimer) { clearTimeout(noteTimer); noteTimer = null; }
}
function clearNotes() {
  notes.splice(0, notes.length).forEach((n) => { if (n.node) n.node.remove(); n.node = null; });
}

/* ── 음표 더하기 ── */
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
    // 좁은 화면에서는 상점이 섬 아래에 있다 — 놓을 자리를 고르러 섬으로 올라가 준다
    if (window.matchMedia && window.matchMedia('(max-width: 940px)').matches) {
      try { el.stage.scrollIntoView({ behavior: 'smooth', block: 'center' }); } catch (_) {}
    }
  } else {
    defaultTip();
  }
  renderShop();
}

function buyItem(id) {
  const item = itemById(id);
  if (!item || state.owned[id] || state.notes < item.cost || !tierOpen(item.tier || 1)) return;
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
    if (s.playing && s.fallback) sub = '영상 연결이 느려 음표는 계속 내려와요';
    else if (s.playing) sub = `${track.artist || 'Mira Lush'} · ${track.mood}`;
    else sub = '멈춤 · 재생을 누르면 음표가 다시 내려와요';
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
    defaultTip();
  }
}
function defaultTip() {
  const s = audio.getState();
  el.tip.textContent = s.playing
    ? '음표 가까이 걸어가면 저절로 담겨요'
    : '음악을 틀면 음표가 섬에 내려와요';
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
  clearNotes();
  stopNoteFlow();
  heroPos.x = HERO_START.x;
  heroPos.y = HERO_START.y;
  moveTarget = null;
  facing = 1;
  placeHeroEl();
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
    if (!item || state.owned[id] || !tierOpen(item.tier || 1)) return;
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

/* ── 입력: 키보드 ── */
const KEYMAP = {
  ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right',
  KeyW: 'up', KeyS: 'down', KeyA: 'left', KeyD: 'right'
};
function isTypingTarget(node) {
  if (!node || node.nodeType !== 1) return false;
  const tag = node.tagName;
  return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || node.isContentEditable;
}
window.addEventListener('keydown', (e) => {
  if (e.altKey || e.ctrlKey || e.metaKey) return;
  if (isTypingTarget(e.target)) return;
  const dir = KEYMAP[e.code];
  if (!dir) return;
  e.preventDefault();
  if (!held[dir]) held[dir] = true;
  moveTarget = null;
}, { passive: false });
window.addEventListener('keyup', (e) => {
  const dir = KEYMAP[e.code];
  if (!dir) return;
  held[dir] = false;
});
function releaseKeys() { Object.keys(held).forEach((k) => { held[k] = false; }); }
window.addEventListener('blur', releaseKeys);
document.addEventListener('visibilitychange', () => { if (document.hidden) releaseKeys(); });

/* ── 입력: 섬 탭/클릭 이동 ── */
let rippleTimer = null;
function tapRipple(x, y) {
  const r = document.createElement('span');
  r.className = 'tapring';
  r.style.left = x + 'px';
  r.style.top = y + 'px';
  el.island.appendChild(r);
  clearTimeout(rippleTimer);
  rippleTimer = setTimeout(() => r.remove(), 620);
}

el.stage.addEventListener('pointerdown', (e) => {
  if (e.button !== undefined && e.button > 0) return;
  const t = e.target;
  if (t.closest('.slot, .joy, .movehint, .tip, button, a, input, label')) return;
  const rect = islandRect();
  if (!rect.width) return;
  const p = clampToWalk({
    x: ((e.clientX - rect.left) / rect.width) * 100,
    y: ((e.clientY - rect.top) / rect.height) * 100
  });
  moveTarget = { x: p.x, y: p.y };
  releaseKeys();
  tapRipple(((p.x / 100) * rect.width), ((p.y / 100) * rect.height));
});

/* ── 입력: 모바일 조이스틱 ── */
const joy = { id: null, cx: 0, cy: 0, r: 36 };
function setKnob(dx, dy) {
  el.joyKnob.style.setProperty('--jx', dx.toFixed(1) + 'px');
  el.joyKnob.style.setProperty('--jy', dy.toFixed(1) + 'px');
}
function joyStart(e) {
  if (joy.id !== null) return;
  joy.id = e.pointerId;
  const rect = el.joy.getBoundingClientRect();
  joy.cx = rect.left + rect.width / 2;
  joy.cy = rect.top + rect.height / 2;
  joy.r = rect.width * 0.34;
  try { el.joy.setPointerCapture(e.pointerId); } catch (_) {}
  el.joy.classList.add('active');
  joyMove(e);
  e.preventDefault();
}
function joyMove(e) {
  if (e.pointerId !== joy.id) return;
  const dx = e.clientX - joy.cx;
  const dy = e.clientY - joy.cy;
  const dist = Math.hypot(dx, dy);
  if (dist < 0.001) { joyVec.x = 0; joyVec.y = 0; setKnob(0, 0); return; }
  const k = Math.min(1, dist / joy.r);
  const ux = dx / dist;
  const uy = dy / dist;
  const dead = 0.12;
  const mag = k <= dead ? 0 : (k - dead) / (1 - dead);
  joyVec.x = ux * mag;
  joyVec.y = uy * mag;
  setKnob(ux * joy.r * k, uy * joy.r * k);
  moveTarget = null;
  e.preventDefault();
}
function joyEnd(e) {
  if (e.pointerId !== joy.id) return;
  joy.id = null;
  joyVec.x = 0; joyVec.y = 0;
  setKnob(0, 0);
  el.joy.classList.remove('active');
}
el.joy.addEventListener('pointerdown', joyStart);
el.joy.addEventListener('pointermove', joyMove);
el.joy.addEventListener('pointerup', joyEnd);
el.joy.addEventListener('pointercancel', joyEnd);
el.joy.addEventListener('lostpointercapture', joyEnd);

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
    startNoteFlow();
    if (!notes.length) spawnNote();   // 재생을 누르면 첫 음표는 바로
  } else {
    stopNoteFlow();
  }
});

/* ── 시간이 흐르면 음표가 쌓인다 (소품이 저절로 모아 주는 몫) ── */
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

/* ── 걷기 · 줍기 루프 ── */
let lastFrame = 0;
function frame(t) {
  if (!lastFrame) lastFrame = t;
  const dt = Math.min(0.05, Math.max(0, (t - lastFrame) / 1000));
  lastFrame = t;
  updateHero(dt);
  updateNotes();
  requestAnimationFrame(frame);
}

/* ── 시작 ── */
applyPhase();
renderSlots();
renderShop();
renderTracks();
audio.setVolume(state.volume);
placeHeroEl();
renderPlayer();
defaultTip();
checkUnlocks(true);
requestAnimationFrame(frame);

/* 개발/점검용 손잡이 — 콘솔과 자동 검증에서 쓴다 */
window.__mlGame = {
  audio,
  state,
  hero: {
    pos: () => ({ x: heroPos.x, y: heroPos.y, moving: heroWalking, facing }),
    setPos: (x, y) => { const p = clampToWalk({ x, y }); heroPos.x = p.x; heroPos.y = p.y; moveTarget = null; placeHeroEl(); },
    keys: held,
    walkArea: WALK
  },
  notes: () => notes.map((n) => ({ x: n.x, y: n.y, value: n.value })),
  spawnNoteAt: (x, y, v) => spawnNoteAt(x, y, v),
  clearNotes
};

window.addEventListener('pagehide', () => { rememberHero(); save(true); });
document.addEventListener('visibilitychange', () => {
  if (document.hidden) { rememberHero(); save(true); }
});
