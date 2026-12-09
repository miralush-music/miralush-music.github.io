/* 섬 소품 목록
   그린 그림은 모두 이 파일의 SVG(직접 그림)이고, 바깥 이미지 파일을 쓰지 않는다.
   rate: 분당 음표 보너스, light: 밤에 불을 켜 두면 보너스가 1.5배가 되는 소품 */

const palm = `
<svg viewBox="0 0 100 100" class="art" aria-hidden="true">
  <ellipse cx="50" cy="93" rx="20" ry="4.5" fill="#0b4b63" opacity=".16"/>
  <path d="M47 93c1-20 2-32 5-44" stroke="#b07a44" stroke-width="5.5" fill="none" stroke-linecap="round"/>
  <path d="M52 51c-10-9-22-10-30-4 9 6 20 7 30 4Z" fill="#3f9953"/>
  <path d="M52 50c10-10 24-11 32-5-10 7-21 8-32 5Z" fill="#4aa85e"/>
  <path d="M52 50c-5-13-3-26 5-33 6 11 3 24-5 33Z" fill="#5cbc6c"/>
  <path d="M51 53c-11 4-18 11-21 20 10-2 17-9 21-20Z" fill="#37904c"/>
  <circle cx="52" cy="52" r="3" fill="#7d5730"/>
</svg>`;

const lantern = `
<svg viewBox="0 0 100 100" class="art" aria-hidden="true">
  <ellipse cx="50" cy="93" rx="15" ry="4" fill="#0b4b63" opacity=".16"/>
  <circle cx="50" cy="34" r="24" class="halo" fill="#ffdf9b" opacity=".55"/>
  <rect x="47" y="48" width="5" height="45" rx="2.5" fill="#7a5a3c"/>
  <path d="M37 30h26v18a7 7 0 0 1-7 7H44a7 7 0 0 1-7-7z" fill="#ffd47a" stroke="#c98f3d" stroke-width="2.2"/>
  <rect x="34" y="24" width="32" height="6" rx="3" fill="#8a6239"/>
  <path d="M42 33h3v16h-3zM55 33h3v16h-3z" fill="#fff4d0" opacity=".85"/>
</svg>`;

const bench = `
<svg viewBox="0 0 100 100" class="art" aria-hidden="true">
  <ellipse cx="50" cy="93" rx="32" ry="4.5" fill="#0b4b63" opacity=".16"/>
  <g fill="#c08a4f" stroke="#9a6a36" stroke-width="1.6">
    <rect x="16" y="34" width="68" height="7" rx="3.5"/>
    <rect x="16" y="45" width="68" height="7" rx="3.5"/>
    <rect x="14" y="56" width="72" height="8" rx="4"/>
  </g>
  <g fill="#a9743f">
    <rect x="22" y="63" width="5.5" height="28" rx="2.5"/>
    <rect x="72" y="63" width="5.5" height="28" rx="2.5"/>
  </g>
  <rect x="26" y="34" width="4" height="30" rx="2" fill="#9a6a36" opacity=".55"/>
  <rect x="70" y="34" width="4" height="30" rx="2" fill="#9a6a36" opacity=".55"/>
</svg>`;

const turntable = `
<svg viewBox="0 0 100 100" class="art" aria-hidden="true">
  <ellipse cx="50" cy="94" rx="33" ry="4.5" fill="#0b4b63" opacity=".16"/>
  <rect x="15" y="58" width="70" height="34" rx="8" fill="#f2e8d4" stroke="#cbb99b" stroke-width="2"/>
  <circle cx="38" cy="76" r="15" fill="#2b2b33"/>
  <g fill="none" stroke="#55556a" stroke-width="1.2" opacity=".75">
    <circle cx="38" cy="76" r="11"/><circle cx="38" cy="76" r="7.5"/>
  </g>
  <circle cx="38" cy="76" r="3.6" fill="#ef7f5f"/>
  <rect x="60" y="65" width="3.4" height="21" rx="1.7" fill="#b9a98f" transform="rotate(16 62 76)"/>
  <circle cx="72" cy="86" r="3.2" fill="#c9b79b"/>
  <rect x="15" y="56" width="70" height="5" rx="2.5" fill="#ddcdb1"/>
</svg>`;

const cat = `
<svg viewBox="0 0 100 100" class="art" aria-hidden="true">
  <ellipse cx="50" cy="93" rx="19" ry="4" fill="#0b4b63" opacity=".16"/>
  <path d="M36 93c0-16 4-24 14-24s14 8 14 24z" fill="#6b6f86"/>
  <path d="M78 90c7-1 10-6 8-11-2-4-6-4-8-1" fill="none" stroke="#6b6f86" stroke-width="5.5" stroke-linecap="round"/>
  <circle cx="50" cy="58" r="13" fill="#7b8099"/>
  <path d="M39 50l-3-11 10 6z" fill="#7b8099"/>
  <path d="M61 50l3-11-10 6z" fill="#7b8099"/>
  <path d="M39 49.5l-1.6-6 6 3.4z" fill="#f0b9c6"/>
  <path d="M61 49.5l1.6-6-6 3.4z" fill="#f0b9c6"/>
  <circle cx="45" cy="57" r="1.7" fill="#252a38"/>
  <circle cx="55" cy="57" r="1.7" fill="#252a38"/>
  <path d="M48 62h4l-2 2.2z" fill="#f0b9c6"/>
  <path d="M44 64.5q6 3.5 12 0" stroke="#4b5065" stroke-width="1.2" fill="none" stroke-linecap="round"/>
</svg>`;

const dog = `
<svg viewBox="0 0 100 100" class="art" aria-hidden="true">
  <ellipse cx="50" cy="93" rx="20" ry="4" fill="#0b4b63" opacity=".16"/>
  <path d="M35 93c0-15 4-23 15-23s15 8 15 23z" fill="#c98a54"/>
  <path d="M80 88c7-3 8-9 5-13" fill="none" stroke="#c98a54" stroke-width="5.5" stroke-linecap="round"/>
  <circle cx="50" cy="56" r="14" fill="#dda06a"/>
  <path d="M37 47c-7 2-9 12-5 17 4 3 7-2 7-7z" fill="#a96e3c"/>
  <path d="M63 47c7 2 9 12 5 17-4 3-7-2-7-7z" fill="#a96e3c"/>
  <circle cx="45" cy="55" r="1.8" fill="#2a2118"/>
  <circle cx="55" cy="55" r="1.8" fill="#2a2118"/>
  <ellipse cx="50" cy="63" rx="4.6" ry="3.6" fill="#3a2a1c"/>
  <path d="M47 67.5q3 3 6 0" stroke="#7a4a22" stroke-width="1.2" fill="none" stroke-linecap="round"/>
  <ellipse cx="50" cy="70" rx="3.4" ry="2.4" fill="#f0a1a1" opacity=".75"/>
</svg>`;

const campfire = `
<svg viewBox="0 0 100 100" class="art" aria-hidden="true">
  <ellipse cx="50" cy="92" rx="26" ry="5" fill="#0b4b63" opacity=".16"/>
  <circle cx="50" cy="72" r="26" fill="#ffbe6a" opacity=".22" class="halo"/>
  <g stroke="#8a6239" stroke-width="7" stroke-linecap="round">
    <path d="M26 88l48-12"/><path d="M74 88L26 76"/>
  </g>
  <g class="flames">
    <path class="flame f1" d="M50 24c9 12 15 20 15 29a15 15 0 0 1-30 0c0-9 6-17 15-29Z" fill="#ff8a4c"/>
    <path class="flame f2" d="M50 40c5 7 8 12 8 17a8 8 0 0 1-16 0c0-5 3-10 8-17Z" fill="#ffd65e"/>
  </g>
</svg>`;

const garland = `
<svg viewBox="0 0 100 100" class="art" aria-hidden="true">
  <ellipse cx="50" cy="93" rx="30" ry="4" fill="#0b4b63" opacity=".16"/>
  <g fill="#8a6239">
    <rect x="9" y="40" width="4.5" height="52" rx="2"/>
    <rect x="86.5" y="40" width="4.5" height="52" rx="2"/>
  </g>
  <path d="M12 44Q50 82 88 44" stroke="#8a6239" stroke-width="2" fill="none"/>
  <g class="bulbs">
    <circle cx="23" cy="55" r="4.6" fill="#ffd98a"/>
    <circle cx="36" cy="66" r="4.6" fill="#ffb3a0"/>
    <circle cx="50" cy="70" r="5" fill="#a8e6c8"/>
    <circle cx="64" cy="66" r="4.6" fill="#bcd6ff"/>
    <circle cx="77" cy="55" r="4.6" fill="#ffd98a"/>
  </g>
  <g fill="#fff8d8" opacity=".85">
    <circle cx="23" cy="55" r="1.6"/><circle cx="50" cy="70" r="1.8"/><circle cx="77" cy="55" r="1.6"/>
  </g>
</svg>`;

const flowerpot = `
<svg viewBox="0 0 100 100" class="art" aria-hidden="true">
  <ellipse cx="50" cy="93" rx="18" ry="4.5" fill="#0b4b63" opacity=".16"/>
  <path d="M36 66h28l-4 26H40z" fill="#d9825b" stroke="#b5643f" stroke-width="2"/><rect x="33" y="61" width="34" height="7" rx="3" fill="#e5946c"/><path d="M50 61V38M50 50c-6-2-10-7-10-12 6 1 10 6 10 12zM50 46c6-2 10-7 10-12-6 1-10 6-10 12z" stroke="#3f9953" stroke-width="3" fill="#5cbc6c"/><circle cx="50" cy="33" r="8" fill="#ff9db0"/><circle cx="50" cy="33" r="3.5" fill="#ffd36b"/><circle cx="38" cy="43" r="5" fill="#ffc06b"/><circle cx="62" cy="41" r="5" fill="#b9a0ff"/>
</svg>`;

const parasol = `
<svg viewBox="0 0 100 100" class="art" aria-hidden="true">
  <ellipse cx="50" cy="93" rx="30" ry="4.5" fill="#0b4b63" opacity=".16"/>
  <path d="M50 30v62" stroke="#8a6239" stroke-width="3.5"/><path d="M14 44c4-18 20-28 36-28s32 10 36 28c-6-4-12-4-18 0-6-4-12-4-18 0-6-4-12-4-18 0-6-4-12-4-18 0z" fill="#ff8f7a"/><path d="M32 44c0-14 8-25 18-28 10 3 18 14 18 28-6-4-12-4-18 0-6-4-12-4-18 0z" fill="#fff4dc"/><rect x="30" y="84" width="40" height="6" rx="3" fill="#7fc6e0"/>
</svg>`;

const hammock = `
<svg viewBox="0 0 100 100" class="art" aria-hidden="true">
  <ellipse cx="50" cy="93" rx="34" ry="4.5" fill="#0b4b63" opacity=".16"/>
  <path d="M18 92V36M82 92V36" stroke="#a9743f" stroke-width="5" stroke-linecap="round"/><path d="M18 46c10 22 54 22 64 0" fill="none" stroke="#9a6a36" stroke-width="1.5"/><path d="M20 47c10 24 50 24 60 0-6 10-20 14-30 14S26 57 20 47z" fill="#f2c15e" stroke="#d29a35" stroke-width="2"/><path d="M28 55l44 0" stroke="#fff3c9" stroke-width="2" stroke-dasharray="4 4"/><circle cx="18" cy="34" r="6" fill="#4aa85e"/><circle cx="82" cy="34" r="6" fill="#4aa85e"/>
</svg>`;

const mailbox = `
<svg viewBox="0 0 100 100" class="art" aria-hidden="true">
  <ellipse cx="50" cy="93" rx="16" ry="4.5" fill="#0b4b63" opacity=".16"/>
  <rect x="47" y="56" width="6" height="36" rx="2" fill="#7a5a3c"/><path d="M30 38a14 14 0 0 1 14-14h14a14 14 0 0 1 14 14v22H30z" fill="#e8665a" stroke="#c04a3f" stroke-width="2"/><rect x="36" y="42" width="22" height="4" rx="2" fill="#fff1e6"/><path d="M72 30v-8h10v6z" fill="#ffd36b"/><path d="M72 22v20" stroke="#7a5a3c" stroke-width="2"/>
</svg>`;

const tent = `
<svg viewBox="0 0 100 100" class="art" aria-hidden="true">
  <ellipse cx="50" cy="93" rx="38" ry="4.5" fill="#0b4b63" opacity=".16"/>
  <path d="M14 90L50 24l36 66z" fill="#7fbfa4" stroke="#4f9479" stroke-width="2.4" stroke-linejoin="round"/><path d="M50 24l-12 66h24z" fill="#3e7d64"/><path d="M50 24l-6 66" stroke="#eaf7ef" stroke-width="1.5" opacity=".6"/><path d="M50 24V14" stroke="#8a6239" stroke-width="2.5"/><path d="M50 14l10 4-10 4z" fill="#ff8f7a"/>
</svg>`;

const swing = `
<svg viewBox="0 0 100 100" class="art" aria-hidden="true">
  <ellipse cx="50" cy="93" rx="32" ry="4.5" fill="#0b4b63" opacity=".16"/>
  <path d="M20 92L30 20M80 92L70 20M26 20h48" stroke="#a9743f" stroke-width="5" stroke-linecap="round"/><path d="M40 22v46M60 22v46" stroke="#c9b28a" stroke-width="2"/><rect x="34" y="66" width="32" height="6" rx="3" fill="#ff9db0" stroke="#d9707f" stroke-width="1.5"/>
</svg>`;

const lighthouse = `
<svg viewBox="0 0 100 100" class="art" aria-hidden="true">
  <ellipse cx="50" cy="93" rx="20" ry="4.5" fill="#0b4b63" opacity=".16"/>
  <circle cx="50" cy="20" r="18" class="halo" fill="#ffe69b" opacity=".5"/><path d="M38 90l4-58h16l4 58z" fill="#fff8ee" stroke="#c9b9a6" stroke-width="2"/><path d="M40 70h20l1 10H39zM41 48h18l1 10H40z" fill="#e8665a"/><rect x="40" y="22" width="20" height="10" rx="2" fill="#ffd36b" stroke="#c98f3d" stroke-width="2"/><path d="M38 22l12-10 12 10z" fill="#e8665a"/><rect x="47" y="78" width="6" height="12" rx="2" fill="#7a5a3c"/>
</svg>`;

const piano = `
<svg viewBox="0 0 100 100" class="art" aria-hidden="true">
  <ellipse cx="50" cy="93" rx="32" ry="4.5" fill="#0b4b63" opacity=".16"/>
  <rect x="18" y="44" width="64" height="30" rx="5" fill="#2b2b33"/><rect x="22" y="58" width="56" height="10" fill="#fff"/><g fill="#2b2b33"><rect x="27" y="58" width="3" height="6"/><rect x="33" y="58" width="3" height="6"/><rect x="42" y="58" width="3" height="6"/><rect x="48" y="58" width="3" height="6"/><rect x="54" y="58" width="3" height="6"/><rect x="63" y="58" width="3" height="6"/><rect x="69" y="58" width="3" height="6"/></g><path d="M22 74v18M78 74v18" stroke="#2b2b33" stroke-width="4"/><path d="M60 40c0-6 4-10 4-16M64 24l6 2" stroke="#e0a13c" stroke-width="2.5" fill="none"/><circle cx="59" cy="40" r="3.5" fill="#e0a13c"/>
</svg>`;

const windmill = `
<svg viewBox="0 0 100 100" class="art" aria-hidden="true">
  <ellipse cx="50" cy="93" rx="22" ry="4.5" fill="#0b4b63" opacity=".16"/>
  <path d="M40 90l4-46h12l4 46z" fill="#f2e8d4" stroke="#cbb99b" stroke-width="2"/><rect x="46" y="76" width="8" height="14" rx="3" fill="#8a6239"/><g class="spin" style="transform-origin:50px 42px"><path d="M50 42L50 12l8 4zM50 42l30 0-4 8zM50 42l0 30-8-4zM50 42l-30 0 4-8z" fill="#7fc6e0" stroke="#4f9ab5" stroke-width="1.5"/></g><circle cx="50" cy="42" r="4" fill="#8a6239"/>
</svg>`;

const fountain = `
<svg viewBox="0 0 100 100" class="art" aria-hidden="true">
  <ellipse cx="50" cy="93" rx="34" ry="4.5" fill="#0b4b63" opacity=".16"/>
  <ellipse cx="50" cy="82" rx="34" ry="9" fill="#cfd8de" stroke="#9aa9b3" stroke-width="2"/><ellipse cx="50" cy="80" rx="28" ry="6" fill="#8fd3ee"/><rect x="45" y="52" width="10" height="28" rx="3" fill="#cfd8de"/><ellipse cx="50" cy="52" rx="16" ry="5" fill="#cfd8de" stroke="#9aa9b3" stroke-width="2"/><path d="M50 50c0-14-6-18-12-16M50 50c0-14 6-18 12-16M50 50V28" stroke="#8fd3ee" stroke-width="3" fill="none" stroke-linecap="round"/>
</svg>`;

const balloon = `
<svg viewBox="0 0 100 100" class="art" aria-hidden="true">
  <ellipse cx="50" cy="93" rx="14" ry="4.5" fill="#0b4b63" opacity=".16"/>
  <path d="M28 40a22 24 0 1 1 44 0c0 14-12 22-17 28H45c-5-6-17-14-17-28z" fill="#ffb36b" stroke="#e08a3c" stroke-width="2"/><path d="M50 16c-8 6-10 30-5 52M50 16c8 6 10 30 5 52" stroke="#ff8f7a" stroke-width="3" fill="none"/><path d="M45 68l2 10M55 68l-2 10" stroke="#8a6239" stroke-width="1.5"/><rect x="42" y="78" width="16" height="11" rx="2" fill="#b07a44"/>
</svg>`;

const cabin = `
<svg viewBox="0 0 100 100" class="art" aria-hidden="true">
  <ellipse cx="50" cy="93" rx="38" ry="4.5" fill="#0b4b63" opacity=".16"/>
  <rect x="22" y="52" width="56" height="38" rx="2" fill="#c08a4f" stroke="#9a6a36" stroke-width="2"/><path d="M16 54L50 26l34 28z" fill="#8a4f3a" stroke="#6b3a2a" stroke-width="2" stroke-linejoin="round"/><rect x="44" y="66" width="12" height="24" rx="2" fill="#6b4a2e"/><rect x="28" y="62" width="11" height="10" rx="1.5" fill="#ffe08a" stroke="#9a6a36" stroke-width="1.5"/><rect x="61" y="62" width="11" height="10" rx="1.5" fill="#ffe08a" stroke="#9a6a36" stroke-width="1.5"/><rect x="64" y="30" width="7" height="14" fill="#7a5a3c"/>
</svg>`;

export const ITEMS = [
  { id: 'palm',      name: '야자수',      note: '섬에 그늘을 만들어요',   cost: 30,  rate: 6,  light: false, art: palm },
  { id: 'lantern',   name: '따뜻한 등불',  note: '밤이면 더 환해져요',     cost: 60,  rate: 9,  light: true,  art: lantern },
  { id: 'bench',     name: '쉼터 의자',    note: '앉아서 음악 듣기 좋아요', cost: 100, rate: 12,  light: false, art: bench },
  { id: 'turntable', name: 'LP 턴테이블',  note: '섬의 작은 음악실',       cost: 150, rate: 16, light: false, art: turntable },
  { id: 'cat',       name: '고양이 친구',  note: '조용히 곁을 지켜요',     cost: 210, rate: 20, light: false, art: cat },
  { id: 'dog',       name: '강아지 친구',  note: '꼬리를 흔들며 기다려요', cost: 280, rate: 24, light: false, art: dog },
  { id: 'campfire',  name: '모닥불',       note: '밤에 불을 켜 두세요',    cost: 380, rate: 28, light: true,  art: campfire },
  { id: 'garland',   name: '별빛 가랜드',  note: '섬 위에 별을 매달아요',  cost: 500, rate: 34, light: true,  art: garland },
  /* 2단계 · 섬이 자라면 */
  { id: 'flowerpot', name: '꽃 화분',      note: '노래 들으면 꽃이 피어요', cost: 600,  rate: 38, light: false, art: flowerpot, tier: 2 },
  { id: 'parasol',   name: '바닷가 파라솔', note: '햇살 아래 한숨 돌려요',  cost: 700,  rate: 42, light: false, art: parasol,   tier: 2 },
  { id: 'mailbox',   name: '섬 우체통',    note: '누군가의 편지를 기다려요', cost: 800,  rate: 45, light: false, art: mailbox,   tier: 2 },
  { id: 'swing',     name: '나무 그네',    note: '흔들흔들 음악에 맞춰요',  cost: 900,  rate: 48, light: false, art: swing,     tier: 2 },
  { id: 'hammock',   name: '해먹',         note: '낮잠 자기 딱 좋아요',     cost: 1000, rate: 52, light: false, art: hammock,   tier: 2 },
  { id: 'tent',      name: '작은 텐트',    note: '밤새 별을 보며 쉬어요',   cost: 1100, rate: 55, light: true,  art: tent,      tier: 2 },
  /* 3단계 · 등대가 보이면 */
  { id: 'windmill',  name: '바람개비 풍차', note: '바람이 노래를 실어 와요', cost: 1400, rate: 62, light: false, art: windmill,   tier: 3 },
  { id: 'fountain',  name: '작은 분수',    note: '물소리도 음악이에요',     cost: 1700, rate: 68, light: false, art: fountain,   tier: 3 },
  { id: 'piano',     name: '섬 피아노',    note: '누가 몰래 치고 가요',     cost: 2000, rate: 75, light: false, art: piano,      tier: 3 },
  { id: 'balloon',   name: '열기구',       note: '다른 섬이 보일지도',      cost: 2400, rate: 82, light: false, art: balloon,    tier: 3 },
  { id: 'cabin',     name: '작은 오두막',  note: '내 섬의 첫 집',           cost: 2800, rate: 90, light: true,  art: cabin,      tier: 3 },
  { id: 'lighthouse',name: '등대',         note: '밤바다를 비춰요',         cost: 3200, rate: 100, light: true, art: lighthouse, tier: 3 }
];

/* 단계 — 섬에 놓은 소품 수 + 곡 도감 수가 둘 다 넘으면 열린다 */
export const TIERS = {
  1: { label: '1단계 · 처음 섬' },
  2: { label: '2단계 · 섬이 자라면', placed: 3, tracks: 3 },
  3: { label: '3단계 · 등대가 보이면', placed: 7, tracks: 6 }
};

export const itemById = (id) => ITEMS.find((i) => i.id === id) || null;
