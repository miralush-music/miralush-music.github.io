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

export const ITEMS = [
  { id: 'palm',      name: '야자수',      note: '섬에 그늘을 만들어요',   cost: 30,  rate: 6,  light: false, art: palm },
  { id: 'lantern',   name: '따뜻한 등불',  note: '밤이면 더 환해져요',     cost: 60,  rate: 9,  light: true,  art: lantern },
  { id: 'bench',     name: '쉼터 의자',    note: '앉아서 음악 듣기 좋아요', cost: 100, rate: 12,  light: false, art: bench },
  { id: 'turntable', name: 'LP 턴테이블',  note: '섬의 작은 음악실',       cost: 150, rate: 16, light: false, art: turntable },
  { id: 'cat',       name: '고양이 친구',  note: '조용히 곁을 지켜요',     cost: 210, rate: 20, light: false, art: cat },
  { id: 'dog',       name: '강아지 친구',  note: '꼬리를 흔들며 기다려요', cost: 280, rate: 24, light: false, art: dog },
  { id: 'campfire',  name: '모닥불',       note: '밤에 불을 켜 두세요',    cost: 380, rate: 28, light: true,  art: campfire },
  { id: 'garland',   name: '별빛 가랜드',  note: '섬 위에 별을 매달아요',  cost: 500, rate: 34, light: true,  art: garland }
];

export const itemById = (id) => ITEMS.find((i) => i.id === id) || null;
