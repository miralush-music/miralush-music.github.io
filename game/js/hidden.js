/* 미라러쉬 아일랜드 · 🔍 섬 도감 친구 찾기
   숨은그림찾기 미니게임 — 모든 그림은 이 파일 안의 SVG 도형으로 그립니다.
   이미지 파일 0개 · 외부 라이브러리 0개 */

/* ──────────────────────────────────────────────────────────
   1. 도감 친구 스프라이트 (viewBox 는 스프라이트마다 다름)
   ────────────────────────────────────────────────────────── */
const SPRITES = {
  cat: { vb: '0 0 64 76', d: `
    <ellipse cx="32" cy="72" rx="19" ry="4" fill="#0c2b3c" opacity=".16"/>
    <path d="M45 66c8-1 13-5 14-12 1-5-3-8-6-6 3-3 2-8-3-7-3 1-5 4-6 8" fill="none" stroke="#e7a95f" stroke-width="5.5" stroke-linecap="round"/>
    <ellipse cx="30" cy="50" rx="16" ry="20" fill="#f3c47f"/>
    <ellipse cx="30" cy="57" rx="9.5" ry="11" fill="#ffe8c6"/>
    <path d="M15 32 13 15l15 7z" fill="#f3c47f"/>
    <path d="M45 32 47 15 32 22z" fill="#f3c47f"/>
    <path d="M17 30 16 21l8 4z" fill="#f7b3a4"/>
    <path d="M43 30 44 21 36 25z" fill="#f7b3a4"/>
    <circle cx="30" cy="31" r="14.5" fill="#f9d196"/>
    <path d="M19 19c3-3 8-4 12-3" stroke="#e2a45c" stroke-width="2" fill="none" stroke-linecap="round"/>
    <circle cx="24" cy="31" r="2.2" fill="#42301f"/>
    <circle cx="37" cy="31" r="2.2" fill="#42301f"/>
    <circle cx="24.7" cy="30.1" r=".8" fill="#fff"/>
    <circle cx="37.7" cy="30.1" r=".8" fill="#fff"/>
    <path d="M29 36h3l-1.5 2.2z" fill="#e2806f"/>
    <path d="M30.5 38.4q-3 2.6-5 .4M30.5 38.4q3 2.6 5 .4" stroke="#c2766a" stroke-width="1.1" fill="none" stroke-linecap="round"/>
    <path d="M18 36h-7M18 39l-7 2M42 36h7M42 39l7 2" stroke="#d9b39a" stroke-width="1" stroke-linecap="round"/>
    <path d="M21 53q4 2 8 0M31 60q4 2 8 0" stroke="#e2a45c" stroke-width="1.8" fill="none" stroke-linecap="round"/>
  `},
  duck: { vb: '0 0 74 54', d: `
    <ellipse cx="38" cy="47" rx="27" ry="5" fill="#2f8fbb" opacity=".2"/>
    <path d="M9 31c0-8 11-14 25-14s22 6 22 14-10 13-23 13S9 39 9 31z" fill="#fffaf0"/>
    <path d="M9 32c2 6 9 9 20 9 9 0 16-3 19-6" fill="#efe3ce" opacity=".7"/>
    <path d="M14 27c4-6 13-9 23-9" stroke="#e6dcc6" stroke-width="2" fill="none"/>
    <circle cx="55" cy="18" r="11" fill="#fffaf0"/>
    <path d="M64 14c7 0 10 3 10 5s-4 4-10 2z" fill="#f6a92c"/>
    <path d="M64 20c4 1 6 1 8 0" stroke="#dd8f1c" stroke-width="1" fill="none"/>
    <circle cx="57" cy="15" r="1.9" fill="#3a2a1e"/>
    <circle cx="57.6" cy="14.4" r=".7" fill="#fff"/>
    <path d="M27 27c8-4 17-3 21 2-6 5-16 6-21-2z" fill="#f2e5ce"/>
    <path d="M9 27l-7-5 3 7-3 5z" fill="#fffaf0"/>
  `},
  butterfly: { vb: '0 0 68 56', d: `
    <path d="M34 27C25 9 7 6 4 16c-2 9 11 15 30 11z" fill="#f6a9cf"/>
    <path d="M34 27C43 9 61 6 64 16c2 9-11 15-30 11z" fill="#f9c0dd"/>
    <path d="M34 31C25 43 11 47 9 39c-1-6 10-10 25-8z" fill="#e58fbe"/>
    <path d="M34 31C43 43 57 47 59 39c1-6-10-10-25-8z" fill="#f3a9cd"/>
    <circle cx="18" cy="18" r="3" fill="#fff6fa" opacity=".9"/>
    <circle cx="50" cy="18" r="3" fill="#fff6fa" opacity=".9"/>
    <circle cx="20" cy="39" r="2" fill="#fff6fa" opacity=".8"/>
    <circle cx="48" cy="39" r="2" fill="#fff6fa" opacity=".8"/>
    <ellipse cx="34" cy="29" rx="2.6" ry="10" fill="#7a5a7e"/>
    <circle cx="34" cy="19" r="3" fill="#6b4a70"/>
    <path d="M32 17C29 12 25 9 21 8M36 17c3-5 7-8 11-9" stroke="#6b4a70" stroke-width="1.4" fill="none" stroke-linecap="round"/>
  `},
  dog: { vb: '0 0 74 64', d: `
    <ellipse cx="37" cy="60" rx="22" ry="4" fill="#0c2b3c" opacity=".15"/>
    <path d="M15 27C7 25 5 36 10 42c3 4 7 3 8-2z" fill="#c98a52"/>
    <path d="M59 27c8-2 10 9 5 15-3 4-7 3-8-2z" fill="#c98a52"/>
    <ellipse cx="37" cy="45" rx="20" ry="15" fill="#e3a563"/>
    <circle cx="37" cy="29" r="16" fill="#f0b878"/>
    <path d="M22 24c2-7 8-11 15-11s13 4 15 11c-6-4-10-5-15-5s-9 1-15 5z" fill="#e3a563"/>
    <ellipse cx="37" cy="34" rx="9" ry="7" fill="#fdeacd"/>
    <ellipse cx="37" cy="31" rx="4" ry="3" fill="#4a3226"/>
    <circle cx="31" cy="26" r="2.3" fill="#3a2a1e"/>
    <circle cx="44" cy="26" r="2.3" fill="#3a2a1e"/>
    <circle cx="31.7" cy="25.2" r=".8" fill="#fff"/>
    <circle cx="44.7" cy="25.2" r=".8" fill="#fff"/>
    <path d="M37 34v3" stroke="#4a3226" stroke-width="1.2"/>
    <path d="M35 37.5q2 3.5 5 0" stroke="#c2766a" stroke-width="1.4" fill="none" stroke-linecap="round"/>
    <path d="M35 38.6q2 5 4 1z" fill="#f08a8a"/>
    <ellipse cx="27" cy="55" rx="6.5" ry="4" fill="#fdeacd"/>
    <ellipse cx="47" cy="55" rx="6.5" ry="4" fill="#fdeacd"/>
  `},
  rabbit: { vb: '0 0 54 66', d: `
    <ellipse cx="27" cy="62" rx="16" ry="4" fill="#0c2b3c" opacity=".14"/>
    <ellipse cx="19" cy="17" rx="6" ry="15" fill="#f2e6df" transform="rotate(-12 19 17)"/>
    <ellipse cx="19" cy="18" rx="3" ry="10" fill="#f4c6c9" transform="rotate(-12 19 18)"/>
    <ellipse cx="35" cy="16" rx="6" ry="15" fill="#f2e6df" transform="rotate(10 35 16)"/>
    <ellipse cx="35" cy="17" rx="3" ry="10" fill="#f4c6c9" transform="rotate(10 35 17)"/>
    <ellipse cx="27" cy="52" rx="13" ry="12" fill="#f7efe9"/>
    <circle cx="27" cy="36" r="13" fill="#fdf7f3"/>
    <circle cx="22" cy="35" r="2.1" fill="#4a3a3a"/>
    <circle cx="32" cy="35" r="2.1" fill="#4a3a3a"/>
    <path d="M25 40h4l-2 2.4z" fill="#e89aa4"/>
    <path d="M27 42.5q-2.4 2.4-4.4.6M27 42.5q2.4 2.4 4.4.6" stroke="#d08d96" stroke-width="1" fill="none" stroke-linecap="round"/>
    <circle cx="41" cy="52" r="5.5" fill="#fffaf7"/>
    <path d="M14 47q-4 1-4 5" stroke="#e8dcd4" stroke-width="2" fill="none" stroke-linecap="round"/>
  `},
  fish: { vb: '0 0 68 40', d: `
    <path d="M6 20c9-14 32-14 41 0-9 14-32 14-41 0z" fill="#7fc9e8"/>
    <path d="M47 20 64 8v24z" fill="#5fb3d8"/>
    <path d="M24 9l5 7-5 7z" fill="#b3e2f5"/>
    <path d="M14 14c6-4 14-4 18 0" stroke="#a9dcf2" stroke-width="2" fill="none"/>
    <path d="M18 26c5 3 12 3 17 0" stroke="#a9dcf2" stroke-width="2" fill="none"/>
    <circle cx="16" cy="18" r="2.4" fill="#1d4a63"/>
    <circle cx="16.8" cy="17.1" r=".8" fill="#fff"/>
    <path d="M8 20c2 0 3 1 3 2" stroke="#4d9ec0" stroke-width="1.2" fill="none" stroke-linecap="round"/>
    <circle cx="55" cy="6" r="2" fill="#bfe8f7" opacity=".8"/>
    <circle cx="60" cy="2.5" r="1.4" fill="#bfe8f7" opacity=".7"/>
  `},
  shell: { vb: '0 0 56 48', d: `
    <path d="M28 45C10 45 2 31 5 20c2-7 8-12 13-9 1-7 6-10 10-10s9 3 10 10c5-3 11 2 13 9 3 11-5 25-23 25z" fill="#f8c6d3"/>
    <path d="M28 45C14 45 6 34 7 24c9 4 15 12 21 21z" fill="#f2abc0"/>
    <path d="M28 45c14 0 22-11 21-21-9 4-15 12-21 21z" fill="#f2abc0"/>
    <path d="M28 45V12M28 45 15 16M28 45 41 16M28 45 10 25M28 45 46 25M28 45 21 9M28 45 35 9" stroke="#eda2b8" stroke-width="1.3" fill="none" stroke-linecap="round"/>
    <ellipse cx="28" cy="43" rx="9" ry="3" fill="#e795ad"/>
    <circle cx="20" cy="30" r="1.6" fill="#fff" opacity=".8"/>
  `},
  starfish: { vb: '0 0 60 56', d: `
    <path d="M30 4l7 16 18 2-13 12 4 18-16-9-16 9 4-18L5 22l18-2z" fill="#f4a463" stroke="#e08a45" stroke-width="2" stroke-linejoin="round"/>
    <circle cx="30" cy="24" r="2" fill="#e08a45"/>
    <circle cx="22" cy="30" r="1.6" fill="#ffd0a8"/>
    <circle cx="38" cy="30" r="1.6" fill="#ffd0a8"/>
    <circle cx="30" cy="38" r="1.6" fill="#ffd0a8"/>
    <circle cx="30" cy="14" r="1.4" fill="#ffd0a8"/>
  `},
  crab: { vb: '0 0 70 50', d: `
    <ellipse cx="35" cy="30" rx="19" ry="13" fill="#ef7a5a"/>
    <path d="M20 26c4 6 10 9 15 9s11-3 15-9" stroke="#d8613f" stroke-width="2" fill="none"/>
    <path d="M22 24q-4-10-12-11 1 9 6 12" fill="#ef7a5a" stroke="#d8613f" stroke-width="1.6"/>
    <path d="M48 24q4-10 12-11-1 9-6 12" fill="#ef7a5a" stroke="#d8613f" stroke-width="1.6"/>
    <path d="M27 18v-7M43 18v-7" stroke="#d8613f" stroke-width="2"/>
    <circle cx="27" cy="10" r="3" fill="#fff"/>
    <circle cx="43" cy="10" r="3" fill="#fff"/>
    <circle cx="27" cy="10" r="1.5" fill="#3a2a1e"/>
    <circle cx="43" cy="10" r="1.5" fill="#3a2a1e"/>
    <path d="M31 34q4 3 8 0" stroke="#a8432a" stroke-width="1.6" fill="none" stroke-linecap="round"/>
    <path d="M16 34l-8 5M18 38l-7 7M54 34l8 5M52 38l7 7" stroke="#d8613f" stroke-width="2" stroke-linecap="round"/>
  `},
  gull: { vb: '0 0 82 48', d: `
    <path d="M41 24C31 12 17 5 3 7c8 9 18 15 30 19z" fill="#eef4f7"/>
    <path d="M41 24C51 12 65 5 79 7c-8 9-18 15-30 19z" fill="#fbfdfe"/>
    <path d="M3 7c8 9 18 15 30 19-1-7-5-14-11-18z" fill="#b9c9d3"/>
    <path d="M79 7c-8 9-18 15-30 19 1-7 5-14 11-18z" fill="#cddae2"/>
    <ellipse cx="41" cy="27" rx="12" ry="10" fill="#fffdf6"/>
    <path d="M41 33c-4 0-7 3-7 6s3 5 7 5 7-2 7-5-3-6-7-6z" fill="#f2f7f9"/>
    <circle cx="41" cy="15" r="7.5" fill="#fffdf6"/>
    <circle cx="39" cy="14" r="1.7" fill="#2c4152"/>
    <path d="M48 15l10-2-8 7z" fill="#f2a13c"/>
    <path d="M33 36l-2 7M49 36l2 7" stroke="#e0a763" stroke-width="2.2" stroke-linecap="round"/>
    <path d="M30 30l-9 3 8 5z" fill="#e6eef2"/>
  `},
  owl: { vb: '0 0 60 68', d: `
    <path d="M30 8c14 0 22 12 22 26 0 18-10 30-22 30S8 52 8 34C8 20 16 8 30 8z" fill="#b98a5f"/>
    <path d="M30 40c7 0 12 6 12 12 0 8-6 12-12 12s-12-4-12-12c0-6 5-12 12-12z" fill="#eacba3"/>
    <path d="M14 15l4-9 5 9zM46 15l-4-9-5 9z" fill="#a3764d"/>
    <circle cx="22" cy="30" r="8" fill="#fff7e6"/>
    <circle cx="38" cy="30" r="8" fill="#fff7e6"/>
    <circle cx="22" cy="30" r="3.6" fill="#33251a"/>
    <circle cx="38" cy="30" r="3.6" fill="#33251a"/>
    <circle cx="23" cy="28.6" r="1.2" fill="#fff"/>
    <circle cx="39" cy="28.6" r="1.2" fill="#fff"/>
    <path d="M30 33l3 5h-6z" fill="#f0a04a"/>
    <path d="M12 40c-4 6-4 12 0 16M48 40c4 6 4 12 0 16" stroke="#a3764d" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M24 64l-3 3M36 64l3 3" stroke="#f0a04a" stroke-width="2.4" stroke-linecap="round"/>
  `},
  hedgehog: { vb: '0 0 72 50', d: `
    <ellipse cx="36" cy="47" rx="26" ry="4" fill="#0c2b3c" opacity=".14"/>
    <path d="M8 36c2-10 6-18 14-22 4-5 10-6 14-2 4-5 11-4 14 2 6 4 10 12 12 22-4 6-10 9-16 9H24c-6 0-12-3-16-9z" fill="#8a6a4f"/>
    <path d="M14 26l3-8 4 7 4-9 4 8 4-8 4 9 4-7 4 8" fill="#63492f"/>
    <path d="M50 30c9 0 15 5 15 10s-7 9-15 9-13-4-13-9c0-5 4-10 13-10z" fill="#f6dcb8"/>
    <circle cx="63" cy="37" r="2.6" fill="#3a2a1e"/>
    <circle cx="55" cy="34" r="1.8" fill="#3a2a1e"/>
    <path d="M62 41q-4 3-8 1" stroke="#d3ae86" stroke-width="1.4" fill="none" stroke-linecap="round"/>
    <ellipse cx="26" cy="46" rx="6" ry="3" fill="#6d5138"/>
    <ellipse cx="44" cy="46" rx="6" ry="3" fill="#6d5138"/>
    <path d="M22 20l4-4M34 16l3-3" stroke="#5b4230" stroke-width="1.6" stroke-linecap="round" opacity=".55"/>
  `},
  firefly: { vb: '0 0 48 48', d: `
    <circle cx="24" cy="28" r="21" fill="#ffe98a" opacity=".3"/>
    <circle cx="24" cy="28" r="12" fill="#fff8c0" opacity=".55"/>
    <ellipse cx="20" cy="17" rx="8" ry="4.5" fill="#ffffff" opacity=".7" transform="rotate(-20 20 17)"/>
    <ellipse cx="28" cy="17" rx="8" ry="4.5" fill="#ffffff" opacity=".7" transform="rotate(20 28 17)"/>
    <ellipse cx="24" cy="25" rx="5" ry="7.5" fill="#42506a"/>
    <circle cx="24" cy="19.5" r="3.6" fill="#2b3548"/>
    <circle cx="24" cy="35" r="8" fill="#fff3a0" opacity=".8"/>
    <circle cx="24" cy="35" r="4" fill="#fffbe0"/>
    <circle cx="24" cy="35" r="2.2" fill="#fff"/>
    <path d="M21 15c-2-3-4-4-6-4M27 15c2-3 4-4 6-4" stroke="#2e3a4f" stroke-width="1.2" fill="none" stroke-linecap="round"/>
  `},
  moth: { vb: '0 0 62 46', d: `
    <ellipse cx="18" cy="18" rx="14" ry="10" fill="#f0e2c4" transform="rotate(-12 18 18)"/>
    <ellipse cx="44" cy="18" rx="14" ry="10" fill="#f0e2c4" transform="rotate(12 44 18)"/>
    <ellipse cx="20" cy="31" rx="10" ry="7" fill="#e3d0ac"/>
    <ellipse cx="42" cy="31" rx="10" ry="7" fill="#e3d0ac"/>
    <path d="M18 16q4 3 8 1M44 16q-4 3-8 1" stroke="#b98a5f" stroke-width="1.4" fill="none"/>
    <ellipse cx="31" cy="25" rx="3.4" ry="10" fill="#b98a5f"/>
    <circle cx="31" cy="15" r="3.2" fill="#a3764d"/>
    <path d="M29 13c-2-3-4-4-7-4M33 13c2-3 4-4 7-4" stroke="#a3764d" stroke-width="1.3" fill="none" stroke-linecap="round"/>
    <circle cx="14" cy="18" r="2" fill="#a3764d" opacity=".7"/>
    <circle cx="48" cy="18" r="2" fill="#a3764d" opacity=".7"/>
  `},
  fox: { vb: '0 0 80 58', d: `
    <ellipse cx="38" cy="55" rx="24" ry="4" fill="#0c2b3c" opacity=".12"/>
    <path d="M52 52c14 3 23-5 23-16 0-9-6-14-11-12-3 1-5 4-5 8-1-5-5-8-9-6" fill="#e08a4e"/>
    <path d="M75 24c4 1 7 4 7 7-3 1-6-1-8-4z" fill="#fff7ec"/>
    <ellipse cx="38" cy="43" rx="18" ry="15" fill="#e78e52"/>
    <circle cx="26" cy="27" r="14" fill="#f2a05c"/>
    <path d="M15 22 11 7l12 7z" fill="#f2a05c"/>
    <path d="M38 22 42 7 30 14z" fill="#f2a05c"/>
    <path d="M16 20 14 11l6 4z" fill="#5a3a2a"/>
    <path d="M37 20l2-9-6 4z" fill="#5a3a2a"/>
    <ellipse cx="19" cy="31" rx="7.5" ry="5.5" fill="#fff7ec"/>
    <path d="M27 33c-4 0-6 2-6 4 0 2 3 3 6 3" fill="#fff7ec"/>
    <circle cx="11" cy="36" r="2.4" fill="#3a2a1e"/>
    <circle cx="24" cy="27" r="2" fill="#3a2a1e"/>
    <path d="M14 41q3 2 6 0" stroke="#c2766a" stroke-width="1.2" fill="none" stroke-linecap="round"/>
    <path d="M28 54v-5M46 54v-5" stroke="#c9763e" stroke-width="4" stroke-linecap="round"/>
  `},
  snail: { vb: '0 0 62 54', d: `
    <path d="M8 46c0-6 6-10 14-10h22c5 0 9 4 9 10z" fill="#e7c9a1"/>
    <circle cx="26" cy="26" r="14" fill="#d9a86a"/>
    <path d="M26 26c0-5 4-8 8-7 4 1 5 6 2 8-2 2-6 1-6-2" stroke="#b7864a" stroke-width="2.4" fill="none" stroke-linecap="round"/>
    <circle cx="52" cy="41" r="2" fill="#3a2a1e"/>
    <path d="M54 37c2-4 4-5 6-5M54 37c2-2 5-3 7-2" stroke="#c9a179" stroke-width="1.4" fill="none" stroke-linecap="round"/>
    <path d="M14 44h34" stroke="#d3b189" stroke-width="1.5" stroke-linecap="round"/>
  `}
};

/* ──────────────────────────────────────────────────────────
   2. 세 무대의 그림 (viewBox 0 0 1000 700)
   ────────────────────────────────────────────────────────── */
const DEFS = `
<defs>
  <linearGradient id="skyG" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" style="stop-color:var(--sky-a)"/>
    <stop offset=".58" style="stop-color:var(--sky-b)"/>
    <stop offset="1" style="stop-color:var(--sky-c)"/>
  </linearGradient>
  <linearGradient id="grassG" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" style="stop-color:var(--grass)"/>
    <stop offset="1" style="stop-color:var(--grass-2)"/>
  </linearGradient>
  <linearGradient id="waterG" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" style="stop-color:var(--water-a)"/>
    <stop offset="1" style="stop-color:var(--water-b)"/>
  </linearGradient>
  <linearGradient id="sandG" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" style="stop-color:var(--sand)"/>
    <stop offset="1" style="stop-color:var(--sand-2)"/>
  </linearGradient>
  <radialGradient id="glowG">
    <stop offset="0" style="stop-color:#fffdf2"/>
    <stop offset=".42" style="stop-color:var(--glow)"/>
    <stop offset="1" style="stop-color:var(--glow);stop-opacity:0"/>
  </radialGradient>
</defs>`;

const STARS = (n, seed) => {
  let s = seed, out = '';
  const rnd = () => (s = (s * 9301 + 49297) % 233280) / 233280;
  for (let i = 0; i < n; i++) {
    const x = Math.round(rnd() * 960 + 20), y = Math.round(rnd() * 330 + 14);
    const r = (rnd() * 1.6 + .7).toFixed(1);
    out += `<circle cx="${x}" cy="${y}" r="${r}"${rnd() > .82 ? ' opacity=".7"' : ''}/>`;
  }
  return out;
};

/* ── 1단계 · 마당 공원 ─────────────────────────────────── */
const artPark = () => `
${DEFS}
<rect class="skyfill" width="1000" height="700"/>
<g class="sun-g"><circle cx="842" cy="112" r="104" class="glowfill"/><circle cx="842" cy="112" r="40" class="c-sun"/></g>
<g class="moon-g">
  <circle cx="842" cy="108" r="92" class="glowfill" opacity=".6"/>
  <circle cx="842" cy="108" r="36" fill="#f8fbff"/>
  <circle cx="855" cy="98" r="6" fill="#e2ebf6"/><circle cx="829" cy="120" r="4.5" fill="#e2ebf6"/><circle cx="848" cy="126" r="3" fill="#e2ebf6"/>
</g>
<g class="starfield" fill="#fffbe8">${STARS(26, 7)}</g>
<g class="clouds" fill="#fffdf6">
  <g><ellipse cx="164" cy="130" rx="62" ry="23"/><ellipse cx="212" cy="118" rx="40" ry="25"/><ellipse cx="122" cy="140" rx="32" ry="15"/></g>
  <g opacity=".92"><ellipse cx="576" cy="92" rx="46" ry="18"/><ellipse cx="612" cy="82" rx="30" ry="19"/></g>
  <g opacity=".78"><ellipse cx="776" cy="196" rx="34" ry="13"/><ellipse cx="800" cy="190" rx="22" ry="12"/></g>
</g>

<!-- 먼 언덕 -->
<path class="c-hill-a" d="M0 436c120-58 268-22 400-52 132-30 262 22 400-6 78-16 142-6 200 2v140H0z"/>
<path class="c-hill-b" d="M0 488c150-42 296-6 452-30 156-24 300 18 548-10v180H0z" opacity=".9"/>

<!-- 잔디 마당 -->
<path class="grassfill" d="M0 514c148-26 268 8 420 0 152-8 316 12 580-16v202H0z"/>
<path class="c-grass-3" d="M0 514c148-26 268 8 420 0 152-8 316 12 580-16v20c-264 28-428 8-580 16-152 8-272-26-420 0z" opacity=".3"/>

<!-- 마당길 -->
<path d="M474 706c36-64 92-104 168-148 58-34 116-58 176-72" style="stroke:var(--sand-2)" stroke-width="46" stroke-linecap="round" fill="none" opacity=".5"/>

<!-- 고양이 방 -->
<g>
  <ellipse cx="828" cy="492" rx="150" ry="17" fill="#123247" opacity=".1"/>
  <rect x="706" y="318" width="246" height="172" rx="10" class="c-wall"/>
  <rect x="706" y="452" width="246" height="38" rx="4" class="c-wall-2" opacity=".6"/>
  <path class="c-roof" d="M682 326 828 234 974 326z"/>
  <path class="c-roof-2" d="M682 326 828 234l22 14-124 78z" opacity=".4"/>
  <rect x="900" y="252" width="30" height="56" rx="4" class="c-stone"/>
  <rect x="895" y="248" width="40" height="10" rx="4" class="c-stone-2"/>
  <g class="clouds" fill="#fffdf6" opacity=".55"><circle cx="918" cy="234" r="9"/><circle cx="931" cy="218" r="12"/><circle cx="946" cy="202" r="8"/></g>
  <path d="M792 490v-84a27 27 0 0 1 54 0v84z" class="c-wood"/>
  <path d="M792 490v-84a27 27 0 0 1 27-27v111z" class="c-wood-2" opacity=".5"/>
  <circle cx="836" cy="442" r="3.4" fill="#f5cd72"/>
  <rect x="730" y="344" width="56" height="52" rx="6" class="c-win"/>
  <rect x="866" y="344" width="56" height="52" rx="6" class="c-win"/>
  <rect x="730" y="344" width="56" height="52" rx="6" class="winlight"/>
  <rect x="866" y="344" width="56" height="52" rx="6" class="winlight"/>
  <g style="stroke:var(--wall-2)" stroke-width="3"><path d="M758 344v52M730 370h56M894 344v52M866 370h56"/></g>
  <rect x="722" y="396" width="72" height="9" rx="4" class="c-wall-2"/>
  <rect x="858" y="396" width="72" height="9" rx="4" class="c-wall-2"/>
  <rect x="726" y="405" width="64" height="15" rx="4" class="c-wood-2"/>
  <rect x="862" y="405" width="64" height="15" rx="4" class="c-wood-2"/>
  <g class="c-acc-p"><circle cx="740" cy="404" r="5"/><circle cx="758" cy="401" r="4"/><circle cx="776" cy="404" r="5"/><circle cx="874" cy="402" r="4"/><circle cx="892" cy="404" r="5"/><circle cx="910" cy="401" r="4"/></g>
  <g class="c-acc-y"><circle cx="749" cy="402" r="2.6"/><circle cx="767" cy="400" r="2.6"/><circle cx="883" cy="400" r="2.6"/><circle cx="901" cy="402" r="2.6"/></g>
</g>

<!-- 큰 나무 -->
<g>
  <ellipse cx="212" cy="500" rx="104" ry="17" class="c-grass-3" opacity=".45"/>
  <path class="c-trunk" d="M180 512c-4-52-6-98 4-140 5-22 12-38 20-48l24 4c-10 26-16 70-14 184z"/>
  <path class="c-trunk-2" d="M180 512c-4-52-6-98 4-140 4-18 10-32 17-42l9 2c-10 26-16 70-14 180z" opacity=".35"/>
  <path d="M200 386c-16-8-30-12-46-12M212 350c14-14 28-22 44-26" style="stroke:var(--trunk)" stroke-width="10" stroke-linecap="round" fill="none"/>
  <path d="M186 508c-10 2-18 6-24 12M214 508c10 2 18 6 24 12" style="stroke:var(--trunk-2)" stroke-width="8" stroke-linecap="round" fill="none"/>
  <ellipse cx="160" cy="258" rx="78" ry="62" class="c-tree-a"/>
  <ellipse cx="252" cy="238" rx="66" ry="54" class="c-tree-b"/>
  <ellipse cx="112" cy="312" rx="52" ry="40" class="c-tree-b"/>
  <ellipse cx="286" cy="300" rx="48" ry="36" class="c-tree-c" opacity=".7"/>
  <ellipse cx="196" cy="212" rx="52" ry="40" class="c-tree-c" opacity=".45"/>
  <g fill="#fffdf6" opacity=".2"><circle cx="140" cy="240" r="12"/><circle cx="236" cy="222" r="10"/><circle cx="176" cy="300" r="8"/><circle cx="268" cy="270" r="9"/></g>
  <rect x="252" y="318" width="32" height="28" rx="4" class="c-wood-2"/>
  <path class="c-roof" d="M246 320 268 302 290 320z"/>
  <circle cx="268" cy="332" r="5.5" fill="#3a2a1e" opacity=".42"/>
  <path d="M268 302v-8" stroke="#7b5233" stroke-width="2"/>
  <g fill="#fffdf6" opacity=".85"><circle cx="342" cy="566" r="4"/><circle cx="356" cy="580" r="3"/><circle cx="330" cy="586" r="3"/></g>
</g>

<!-- 연못 -->
<g>
  <ellipse cx="500" cy="568" rx="178" ry="64" class="c-sand-2" opacity=".5"/>
  <ellipse cx="500" cy="566" rx="170" ry="58" class="waterfill"/>
  <ellipse cx="470" cy="546" rx="112" ry="24" fill="#fffdf6" opacity=".16"/>
  <path d="M392 578q42 10 84 4" style="stroke:#fffdf6" stroke-width="3" fill="none" opacity=".45" stroke-linecap="round"/>
  <path d="M470 598q40 8 78 2" style="stroke:#fffdf6" stroke-width="3" fill="none" opacity=".35" stroke-linecap="round"/>
  <ellipse cx="424" cy="546" rx="24" ry="10" class="c-grass-2"/>
  <ellipse cx="566" cy="590" rx="19" ry="8" class="c-grass-2"/>
  <circle cx="422" cy="541" r="4" class="c-acc-p"/>
  <circle cx="568" cy="586" r="3.5" class="c-acc-p"/>
  <g style="stroke:var(--grass-3)" stroke-width="4" fill="none" stroke-linecap="round">
    <path d="M348 566q-4-22 4-34"/><path d="M358 570q2-20 12-28"/><path d="M338 572q-8-18-4-30"/>
  </g>
  <ellipse cx="344" cy="600" rx="17" ry="8" class="c-stone"/>
  <ellipse cx="646" cy="592" rx="13" ry="6" class="c-stone" opacity=".8"/>
</g>

<!-- 벤치 -->
<g>
  <ellipse cx="252" cy="618" rx="72" ry="9" fill="#123247" opacity=".09"/>
  <rect x="192" y="596" width="9" height="28" rx="3" class="c-wood-3"/>
  <rect x="300" y="596" width="9" height="28" rx="3" class="c-wood-3"/>
  <rect x="186" y="578" width="130" height="13" rx="5" class="c-wood"/>
  <rect x="186" y="546" width="130" height="9" rx="4" class="c-wood-2"/>
  <rect x="186" y="560" width="130" height="8" rx="4" class="c-wood-2"/>
  <rect x="186" y="546" width="8" height="44" rx="3" class="c-wood-3"/>
  <rect x="308" y="546" width="8" height="44" rx="3" class="c-wood-3"/>
</g>

<!-- 텃밭 -->
<g>
  <ellipse cx="96" cy="668" rx="82" ry="22" class="c-wood-3" opacity=".45"/>
  <g class="c-grass-2">
    <path d="M60 664q-6-22 6-30-2 20 4 30z"/><path d="M92 666q-6-24 6-32-2 22 4 32z"/><path d="M124 664q-6-20 6-28-2 18 4 28z"/>
  </g>
  <g fill="#f39a5c"><ellipse cx="60" cy="668" rx="7" ry="4"/><ellipse cx="92" cy="670" rx="7" ry="4"/><ellipse cx="124" cy="668" rx="7" ry="4"/></g>
</g>

<!-- 꽃밭 -->
<g>
  <ellipse cx="742" cy="630" rx="92" ry="24" class="c-wood-3" opacity=".4"/>
  <g style="stroke:var(--grass-3)" stroke-width="4" stroke-linecap="round">
    <path d="M700 626v-30M722 628v-34M746 630v-28M768 628v-36M790 630v-30"/>
  </g>
  <g class="c-acc-p"><circle cx="700" cy="592" r="8"/><circle cx="746" cy="598" r="8"/><circle cx="790" cy="596" r="8"/></g>
  <g class="c-acc-y"><circle cx="722" cy="590" r="8"/><circle cx="768" cy="588" r="8"/></g>
  <g fill="#fffdf6"><circle cx="700" cy="592" r="3"/><circle cx="746" cy="598" r="3"/><circle cx="790" cy="596" r="3"/><circle cx="722" cy="590" r="3"/><circle cx="768" cy="588" r="3"/></g>
  <g class="c-acc-g"><circle cx="712" cy="646" r="5"/><circle cx="782" cy="648" r="5"/></g>
</g>

<!-- 덤불 · 잔디결 -->
<g>
  <ellipse cx="288" cy="496" rx="52" ry="28" class="c-tree-b"/>
  <ellipse cx="322" cy="502" rx="38" ry="21" class="c-tree-a"/>
  <ellipse cx="640" cy="492" rx="42" ry="22" class="c-tree-b" opacity=".95"/>
  <ellipse cx="668" cy="498" rx="30" ry="17" class="c-tree-a"/>
</g>
<g style="stroke:var(--grass-3)" stroke-width="3" stroke-linecap="round" fill="none" opacity=".75">
  <path d="M420 660q6-16 14-20M434 662q0-16 8-22M556 646q6-14 12-18M576 648q2-14 10-18M660 676q6-16 14-20M212 646q6-14 12-18"/>
</g>
<g fill="#fffdf6" opacity=".85">
  <circle cx="452" cy="676" r="3"/><circle cx="466" cy="662" r="2.4"/><circle cx="530" cy="690" r="3"/><circle cx="700" cy="672" r="2.6"/><circle cx="368" cy="640" r="2.4"/>
</g>
<g class="c-acc-y" opacity=".9"><circle cx="470" cy="662" r="1.8"/><circle cx="532" cy="690" r="1.8"/></g>

<!-- 잔디 소품 · 새 -->
<g style="stroke:var(--sil)" stroke-width="2.6" fill="none" opacity=".45" stroke-linecap="round">
  <path d="M296 176q11-9 22 0M314 172q11-9 22 0M360 148q8-7 16 0"/>
</g>
<g>
  <rect x="250" y="504" width="6" height="10" rx="3" fill="#f6ead4"/>
  <path class="c-acc-r" d="M241 506c0-7 5-11 11-11s11 4 11 11z"/>
  <circle cx="249" cy="500" r="1.6" fill="#fffdf6" opacity=".85"/>
  <circle cx="255" cy="503" r="1.3" fill="#fffdf6" opacity=".8"/>
  <rect x="270" y="510" width="5" height="8" rx="2.5" fill="#f6ead4"/>
  <path class="c-acc-r" d="M263 512c0-6 4-9 9-9s9 3 9 9z"/>
</g>
<g class="c-acc-y"><circle cx="596" cy="608" r="4.5"/><circle cx="610" cy="620" r="3.5"/><circle cx="584" cy="618" r="3"/></g>
<g fill="#fffdf6" opacity=".9"><circle cx="596" cy="608" r="1.6"/><circle cx="610" cy="620" r="1.3"/></g>

<!-- 시간대 색 덮개 -->
<rect class="veil" width="1000" height="700"/>`;

/* ── 2단계 · 바닷가 선착장 ─────────────────────────────── */
const artDock = () => `
${DEFS}
<rect class="skyfill" width="1000" height="700"/>
<rect y="330" width="1000" height="370" class="waterfill"/>
<g class="sun-g"><circle cx="768" cy="104" r="100" class="glowfill"/><circle cx="768" cy="104" r="38" class="c-sun"/></g>
<g class="moon-g">
  <circle cx="782" cy="104" r="88" class="glowfill" opacity=".55"/>
  <circle cx="782" cy="104" r="34" fill="#f8fbff"/>
  <circle cx="794" cy="94" r="5.5" fill="#e2ebf6"/><circle cx="770" cy="116" r="4" fill="#e2ebf6"/>
</g>
<g class="starfield" fill="#fffbe8">${STARS(30, 21)}</g>
<g class="clouds" fill="#fffdf6">
  <g><ellipse cx="196" cy="106" rx="58" ry="21"/><ellipse cx="240" cy="94" rx="38" ry="23"/><ellipse cx="156" cy="116" rx="30" ry="14"/></g>
  <g opacity=".9"><ellipse cx="470" cy="150" rx="40" ry="15"/><ellipse cx="500" cy="142" rx="26" ry="16"/></g>
  <g opacity=".8"><ellipse cx="690" cy="212" rx="34" ry="12"/><ellipse cx="714" cy="206" rx="20" ry="11"/></g>
</g>

<!-- 먼 섬 -->
<path class="c-hill-b" d="M28 332c22-28 54-40 88-40 30 0 52 12 66 28 14-16 34-24 58-24 26 0 46 12 58 36z" opacity=".75"/>
<path class="c-hill-a" d="M110 332c10-16 24-22 40-22s28 8 34 22z" opacity=".8"/>
<rect y="326" width="1000" height="7" fill="#fffdf6" opacity=".3"/>

<!-- 물결 -->
<g style="stroke:#fffdf6" fill="none" opacity=".34" stroke-linecap="round">
  <g stroke-width="3">
    <path d="M34 372q26 8 52 0t52 0 52 0"/><path d="M330 356q24 7 48 0t48 0"/>
    <path d="M660 348q22 6 44 0t44 0"/><path d="M840 372q26 8 52 0t52 0"/>
    <path d="M90 424q28 8 56 0t56 0"/><path d="M420 410q26 8 52 0t52 0"/>
    <path d="M700 430q26 8 52 0t52 0"/><path d="M200 480q28 8 56 0t56 0"/>
    <path d="M520 470q24 7 48 0t48 0"/><path d="M300 540q28 8 56 0t56 0"/>
    <path d="M60 590q26 8 52 0t52 0"/><path d="M180 646q28 8 56 0t56 0"/>
  </g>
  <g stroke-width="2" opacity=".8">
    <path d="M700 386h44M736 400h30M404 448h38M120 502h34"/>
  </g>
</g>

<!-- 해변 -->
<path class="sandfill" d="M0 700V566c86-18 196-6 300 22 66 18 104 56 112 112z"/>
<path d="M0 566c86-18 196-6 300 22" style="stroke:#fffdf6" stroke-width="6" fill="none" opacity=".4"/>
<path d="M20 690c60-40 150-64 240-70" style="stroke:var(--sand-2)" stroke-width="18" fill="none" opacity=".35" stroke-linecap="round"/>

<!-- 부두 -->
<g>
  <polygon points="352,606 792,478 812,512 374,644" class="c-wood"/>
  <polygon points="352,606 792,478 792,492 358,622" class="c-wood-2" opacity=".6"/>
  <g style="stroke:var(--wood-3)" stroke-width="2" opacity=".45">
    <path d="M452 596l6-34M492 587l7-36M532 578l7-36M572 569l7-36M612 560l7-36M652 551l7-36M692 542l7-36M732 533l7-36M772 524l7-36"/>
  </g>
  <rect x="452" y="588" width="14" height="52" rx="4" class="c-wood-3"/>
  <rect x="536" y="572" width="14" height="56" rx="4" class="c-wood-3"/>
  <rect x="620" y="556" width="14" height="60" rx="4" class="c-wood-3"/>
  <rect x="704" y="540" width="14" height="62" rx="4" class="c-wood-3"/>
  <rect x="784" y="516" width="14" height="54" rx="4" class="c-wood-3"/>
  <g style="stroke:var(--wood-2)" stroke-width="3" fill="none">
    <path d="M452 596q7-6 14 0M620 564q7-6 14 0"/>
  </g>
  <!-- 난간 -->
  <rect x="596" y="470" width="8" height="46" rx="3" class="c-wood-2"/>
  <rect x="770" y="432" width="8" height="52" rx="3" class="c-wood-2"/>
  <path d="M600 476q86-26 170-40" style="stroke:var(--wood-2)" stroke-width="5" fill="none" stroke-linecap="round"/>
  <!-- 등불 -->
  <path d="M790 486v-16" stroke="#5b4630" stroke-width="2"/>
  <g class="lamp"><circle cx="790" cy="500" r="26" fill="#ffd98a" opacity=".35"/><circle cx="790" cy="500" r="10" fill="#ffe9a8"/></g>
  <path d="M782 484h16l-2 22h-12z" fill="#f5cd72" stroke="#b08a3c" stroke-width="1.5"/>
</g>

<!-- 돛단배 -->
<g>
  <ellipse cx="892" cy="592" rx="66" ry="10" fill="#123247" opacity=".16"/>
  <path class="c-wood" d="M820 562h150l-20 32H840z"/>
  <path class="c-wood-2" d="M820 562h150l-4 8H824z"/>
  <rect x="892" y="448" width="6" height="116" class="c-wood-3"/>
  <path d="M902 458l56 84h-56z" fill="#fffdf6"/>
  <path d="M886 462l-44 78h44z" fill="#f8e3d3"/>
  <path class="c-acc-r" d="M898 448l22 8-22 10z"/>
  <path d="M846 594h96" style="stroke:var(--wood-3)" stroke-width="3"/>
</g>

<!-- 등대 -->
<g>
  <ellipse cx="926" cy="424" rx="94" ry="30" class="c-stone-2"/>
  <ellipse cx="926" cy="416" rx="80" ry="24" class="c-stone"/>
  <polygon points="884,414 908,182 948,182 972,414" class="c-wall"/>
  <polygon points="884,414 890,352 966,352 972,414" class="c-roof" opacity=".85"/>
  <polygon points="895,308 902,262 956,262 962,308" class="c-roof" opacity=".85"/>
  <rect x="904" y="160" width="48" height="26" rx="4" class="c-stone-2"/>
  <rect x="910" y="166" width="36" height="18" rx="3" class="c-win"/>
  <rect x="910" y="166" width="36" height="18" rx="3" class="winlight"/>
  <path class="c-roof-2" d="M900 160 928 138 956 160z"/>
  <rect x="926" y="138" width="4" height="12" fill="#7b6a52"/>
  <g class="beam" fill="#ffe9a8">
    <polygon points="948,176 1000,140 1000,196" opacity=".55"/>
    <polygon points="908,176 856,140 856,196" opacity=".35"/>
  </g>
  <g class="lamp"><circle cx="928" cy="175" r="46" fill="#ffe9a8" opacity=".3"/></g>
</g>

<!-- 모래성 · 파라솔 -->
<g>
  <path class="c-sand-2" d="M38 630h136v-40H38z"/>
  <rect x="46" y="556" width="44" height="38" rx="3" class="c-sand"/>
  <rect x="118" y="566" width="40" height="28" rx="3" class="c-sand"/>
  <path class="c-sand-2" d="M46 556h44l-22-16zM118 566h40l-20-14z"/>
  <rect x="96" y="530" width="3" height="18" fill="#8a6b45"/>
  <path class="c-acc-r" d="M99 530l16 5-16 5z"/>
  <path d="M38 630h136" style="stroke:var(--sand-2)" stroke-width="3"/>
</g>
<g>
  <rect x="237" y="452" width="6" height="162" rx="3" fill="#8a6b45"/>
  <path class="c-acc-r" d="M174 512a66 66 0 0 1 132 0z"/>
  <path fill="#fffdf6" opacity=".82" d="M174 512a66 66 0 0 1 66-66z"/>
  <path d="M240 446v66" style="stroke:#c9563f" stroke-width="2" opacity=".3"/>
  <path d="M174 512h132" style="stroke:#c9563f" stroke-width="2" opacity=".22"/>
  <circle cx="240" cy="446" r="5" class="c-acc-y"/>
</g>
<g>
  <rect x="196" y="616" width="76" height="26" rx="7" class="c-acc-p"/>
  <path d="M196 620h76M196 632h76" style="stroke:#fffdf6" stroke-width="3" opacity=".7"/>
  <path class="c-wood-2" d="M300 640h30l-4-24h-22z"/>
  <path d="M306 640h18l-6-10h-6z" fill="#f5cd72"/>
</g>

<!-- 자갈 · 조약돌 -->
<g class="c-stone">
  <ellipse cx="330" cy="630" rx="24" ry="11"/><ellipse cx="362" cy="644" rx="16" ry="8"/>
  <ellipse cx="96" cy="688" rx="26" ry="10"/>
</g>
<g class="c-stone-2" opacity=".8">
  <ellipse cx="330" cy="626" rx="13" ry="5"/><ellipse cx="96" cy="684" rx="14" ry="5"/>
</g>
</g>

<!-- 발자국 -->
<g fill="#cbb488" opacity=".55">
  <ellipse cx="300" cy="672" rx="6" ry="3"/><ellipse cx="316" cy="666" rx="6" ry="3"/>
  <ellipse cx="332" cy="676" rx="6" ry="3"/><ellipse cx="348" cy="670" rx="6" ry="3"/>
</g>
<rect class="veil" width="1000" height="700"/>`;

/* ── 3단계 · 밤의 야외극장 ─────────────────────────────── */
const artTheater = () => {
  const chair = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="0" y="0" width="34" height="26" rx="7" class="c-wood-2"/>
    <rect x="5" y="5" width="24" height="14" rx="5" class="c-wood-3" opacity=".4"/>
    <rect x="-3" y="23" width="40" height="8" rx="4" class="c-wood-3"/>
    <rect x="0" y="31" width="6" height="15" rx="3" class="c-wood-3"/>
    <rect x="28" y="31" width="6" height="15" rx="3" class="c-wood-3"/>
  </g>`;
  const chairs = [
    { y: 516, s: .8, xs: [202, 286, 370, 454, 538, 622] },
    { y: 570, s: .9, xs: [224, 308, 392, 476, 560, 644] },
    { y: 630, s: 1, xs: [248, 332, 416, 500, 584, 668] }
  ].map(r => r.xs.map(x => chair(x, r.y, r.s)).join('')).join('');
  return `
${DEFS}
<rect class="skyfill" width="1000" height="700"/>
<g class="moon-g">
  <circle cx="822" cy="104" r="98" class="glowfill" opacity=".6"/>
  <circle cx="822" cy="104" r="36" fill="#f9fcff"/>
  <circle cx="835" cy="94" r="6" fill="#e2ebf6"/><circle cx="810" cy="116" r="4.5" fill="#e2ebf6"/><circle cx="828" cy="122" r="3" fill="#e2ebf6"/>
</g>
<g class="sun-g"><circle cx="822" cy="104" r="96" class="glowfill"/><circle cx="822" cy="104" r="38" class="c-sun"/></g>
<g class="starfield" fill="#fffbe8">${STARS(52, 43)}</g>
<g class="starfield" opacity=".8"><path d="M556 92l58-26" style="stroke:#fffbe8" stroke-width="3" stroke-linecap="round" opacity=".7"/><path d="M560 94l30-14" style="stroke:#fffbe8" stroke-width="6" stroke-linecap="round" opacity=".5"/></g>

<!-- 먼 산 · 나무 그림자 -->
<path class="c-hill-b" d="M0 470c60-40 120-56 190-48 40 4 70 18 96 34 40-22 82-30 124-22 34 6 58 20 76 36H0z" opacity=".8"/>
<path class="c-hill-a" d="M700 470c50-26 96-34 150-30 54 4 106 18 150 30z" opacity=".8"/>

<!-- 잔디 -->
<path class="grassfill" d="M0 470c180-18 360 4 540-6 180-10 320 8 460-4v240H0z"/>
<path class="c-grass-3" d="M0 470c180-18 360 4 540-6 180-10 320 8 460-4v18c-140 12-280-6-460 4-180 10-360-12-540 6z" opacity=".28"/>

<!-- 극장 뒤편 깃대 · 나무 -->
<g>
  <path class="c-trunk" d="M46 486c0-46 6-84 20-114l20 6c-14 34-20 70-20 108z"/>
  <ellipse cx="54" cy="322" rx="60" ry="48" class="c-tree-c"/>
  <ellipse cx="102" cy="352" rx="44" ry="34" class="c-tree-b"/>
  <ellipse cx="22" cy="356" rx="34" ry="26" class="c-tree-c"/>
  <path d="M84 358c14-6 26-6 38 0" style="stroke:var(--trunk)" stroke-width="8" stroke-linecap="round" fill="none"/>
  <rect x="906" y="286" width="10" height="196" rx="4" class="c-wood-3"/>
  <g class="c-acc-y"><path d="M906 300l-54 10 54 14z"/><path d="M906 336l-54 10 54 14z"/></g>
</g>

<!-- 스크린 세 개 -->
<g>
  <rect x="392" y="198" width="234" height="268" rx="10" class="c-wood"/>
  <rect x="402" y="208" width="214" height="248" rx="6" class="c-wall"/>
  <g class="film">
    <rect x="402" y="208" width="214" height="248" rx="6" fill="#243a63"/>
    <circle cx="470" cy="262" r="20" fill="#f7f3df"/>
    <g fill="#fffbe8"><circle cx="520" cy="238" r="2"/><circle cx="548" cy="266" r="1.6"/><circle cx="578" cy="232" r="2.2"/><circle cx="562" cy="300" r="1.4"/><circle cx="444" cy="220" r="1.6"/></g>
    <path d="M402 400c40-34 70-46 104-30 24-24 52-30 76-12 16 12 24 26 34 42v56H402z" fill="#16233e"/>
    <circle cx="516" cy="300" r="3" fill="#ffe9a8"/>
  </g>
  <rect x="430" y="466" width="14" height="24" rx="3" class="c-wood-3"/>
  <rect x="574" y="466" width="14" height="24" rx="3" class="c-wood-3"/>
  <rect x="150" y="262" width="152" height="192" rx="8" class="c-wood"/>
  <rect x="160" y="272" width="132" height="172" rx="5" class="c-wall"/>
  <g class="film" opacity=".7"><rect x="160" y="272" width="132" height="172" rx="5" fill="#3a4d67"/><path d="M160 400c30-26 54-34 76-20 20-16 38-16 56-4v68H160z" fill="#22304a"/></g>
  <rect x="176" y="454" width="14" height="22" rx="3" class="c-wood-3"/>
  <rect x="262" y="454" width="14" height="22" rx="3" class="c-wood-3"/>
  <rect x="700" y="262" width="152" height="192" rx="8" class="c-wood"/>
  <rect x="710" y="272" width="132" height="172" rx="5" class="c-wall"/>
  <g class="film" opacity=".7"><rect x="710" y="272" width="132" height="172" rx="5" fill="#37485f"/><path d="M710 406c28-24 52-30 74-18 20-14 40-12 58 0v56H710z" fill="#1f2c44"/></g>
  <rect x="726" y="454" width="14" height="22" rx="3" class="c-wood-3"/>
  <rect x="812" y="454" width="14" height="22" rx="3" class="c-wood-3"/>
</g>

<!-- 줄 전구 -->
<g style="stroke:#d9c7a3" stroke-width="2" fill="none">
  <path d="M40 196Q200 262 350 200"/>
  <path d="M350 200Q500 152 660 206"/>
  <path d="M660 206Q820 262 960 198"/>
</g>
<g class="lamp" fill="#ffe9a8">
  <g><circle cx="104" cy="216" r="6"/><circle cx="162" cy="232" r="6"/><circle cx="206" cy="236" r="6"/><circle cx="250" cy="232" r="6"/><circle cx="306" cy="220" r="6"/></g>
  <g><circle cx="392" cy="182" r="6"/><circle cx="440" cy="172" r="6"/><circle cx="500" cy="168" r="6"/><circle cx="560" cy="174" r="6"/><circle cx="618" cy="190" r="6"/></g>
  <g><circle cx="700" cy="222" r="6"/><circle cx="752" cy="236" r="6"/><circle cx="800" cy="238" r="6"/><circle cx="852" cy="230" r="6"/><circle cx="904" cy="214" r="6"/></g>
  <g opacity=".35"><circle cx="104" cy="216" r="14"/><circle cx="206" cy="236" r="14"/><circle cx="306" cy="220" r="14"/><circle cx="440" cy="172" r="14"/><circle cx="560" cy="174" r="14"/><circle cx="700" cy="222" r="14"/><circle cx="800" cy="238" r="14"/><circle cx="904" cy="214" r="14"/></g>
</g>

<!-- 영사기 -->
<g>
  <path d="M262 486v44M244 530h36" style="stroke:var(--wood-3)" stroke-width="5" stroke-linecap="round"/>
  <rect x="238" y="452" width="52" height="34" rx="5" class="c-wood-2"/>
  <rect x="246" y="458" width="20" height="16" rx="3" class="c-stone-2"/>
  <polygon class="beam" points="290,462 402,318 402,406" fill="#ffe9a8" opacity=".28"/>
</g>

<!-- 팝콘 수레 -->
<g>
  <rect x="742" y="498" width="118" height="64" rx="8" class="c-acc-r"/>
  <g fill="#fffdf6" opacity=".85"><rect x="756" y="504" width="10" height="52" rx="3"/><rect x="782" y="504" width="10" height="52" rx="3"/><rect x="808" y="504" width="10" height="52" rx="3"/><rect x="834" y="504" width="10" height="52" rx="3"/></g>
  <path d="M734 498h132l-10-20H744z" class="c-acc-y"/>
  <g fill="#fffdf6"><circle cx="748" cy="499" r="7"/><circle cx="766" cy="499" r="7"/><circle cx="784" cy="499" r="7"/><circle cx="802" cy="499" r="7"/><circle cx="820" cy="499" r="7"/><circle cx="838" cy="499" r="7"/><circle cx="856" cy="499" r="7"/></g>
  <circle cx="764" cy="570" r="12" class="c-wood-3"/><circle cx="840" cy="570" r="12" class="c-wood-3"/>
  <circle cx="764" cy="570" r="5" class="c-stone-2"/><circle cx="840" cy="570" r="5" class="c-stone-2"/>
  <g fill="#fff8e6"><circle cx="790" cy="490" r="5"/><circle cx="802" cy="486" r="4"/><circle cx="814" cy="490" r="4.5"/><circle cx="824" cy="486" r="3.5"/></g>
  <g fill="#f7e2b0"><circle cx="796" cy="486" r="3"/><circle cx="818" cy="492" r="3"/></g>
</g>

<!-- 관객 의자 -->
<g>${chairs}</g>

<!-- 돗자리 -->
<g>
  <rect x="612" y="638" width="172" height="36" rx="14" class="c-acc-r" opacity=".4" transform="rotate(-2 700 656)"/>
  <path d="M624 650h150M624 664h150" style="stroke:#fffdf6" stroke-width="3" opacity=".5" stroke-linecap="round"/>
</g>

<!-- 나비 · 반딧불 (배경) -->
<g class="firefly-dot" fill="#fff3a8">
  <g><circle cx="176" cy="512" r="3.4"/><circle cx="176" cy="512" r="8" opacity=".35"/></g>
  <g><circle cx="392" cy="596" r="3"/><circle cx="392" cy="596" r="7" opacity=".35"/></g>
  <g><circle cx="536" cy="500" r="3.2"/><circle cx="536" cy="500" r="7" opacity=".35"/></g>
  <g><circle cx="688" cy="588" r="3"/><circle cx="688" cy="588" r="7" opacity=".3"/></g>
  <g><circle cx="852" cy="646" r="3.4"/><circle cx="852" cy="646" r="8" opacity=".3"/></g>
  <g><circle cx="256" cy="622" r="2.6"/><circle cx="256" cy="622" r="6" opacity=".3"/></g>
</g>

<!-- 잔디결 -->
<g style="stroke:var(--grass-3)" stroke-width="3" stroke-linecap="round" fill="none" opacity=".8">
  <path d="M116 690q6-18 14-22M132 692q2-18 10-24M360 686q6-16 12-20M520 678q6-16 12-20M760 690q6-18 14-22M782 692q2-18 10-24"/>
</g>
<rect class="veil" width="1000" height="700"/>`;
};

/* ────────────────────────────────────────────────────────
   3. 스테이지 정의 (친구 위치·크기)
   ──────────────────────────────────────────────────────── */
const STAGES = [
  {
    key: 'park', no: '1단계', name: '마당 공원', sub: '혼자만의 공원', tod: 'day', target: 90,
    art: artPark,
    friends: [
      { id: 'park-cat', name: '창가 고양이', sprite: 'cat', x: 900, y: 386, w: 38, where: '집 창가' },
      { id: 'park-duck', name: '연못 오리', sprite: 'duck', x: 508, y: 552, w: 62, where: '연못 위' },
      { id: 'park-fish', name: '연못 물고기', sprite: 'fish', x: 408, y: 596, w: 52, where: '연못 가장자리' },
      { id: 'park-butterfly', name: '꽃밭 나비', sprite: 'butterfly', x: 760, y: 522, w: 46, where: '꽃밭 위' },
      { id: 'park-dog', name: '벤치 강아지', sprite: 'dog', x: 250, y: 566, w: 48, where: '나무 벤치' },
      { id: 'park-rabbit', name: '텃밭 토끼', sprite: 'rabbit', x: 108, y: 638, w: 40, where: '남쪽 텃밭' }
    ],
    decoys: [{ sprite: 'snail', x: 600, y: 662, w: 40 }]
  },
  {
    key: 'dock', no: '2단계', name: '바닷가 선착장', sub: '조개와 등대, 작은 배', tod: 'day', target: 120,
    art: artDock,
    friends: [
      { id: 'dock-shell', name: '조개껍데기', sprite: 'shell', x: 150, y: 640, w: 46, where: '모래 위' },
      { id: 'dock-star', name: '불가사리', sprite: 'starfish', x: 242, y: 626, w: 46, where: '서쪽 모래톱' },
      { id: 'dock-crab', name: '꽃게', sprite: 'crab', x: 330, y: 662, w: 50, where: '모래 구멍가' },
      { id: 'dock-gull', name: '갈매기', sprite: 'gull', x: 560, y: 128, w: 56, where: '바닷가 위' },
      { id: 'dock-duck', name: '물놀이 오리', sprite: 'duck', x: 620, y: 402, w: 56, where: '바다 위' },
      { id: 'dock-dog', name: '모래성 강아지', sprite: 'dog', x: 100, y: 556, w: 44, where: '모래성' },
      { id: 'dock-cat', name: '선착장 고양이', sprite: 'cat', x: 700, y: 500, w: 36, where: '부두 위' },
      { id: 'dock-owl', name: '등대지기 올빼미', sprite: 'owl', x: 866, y: 388, w: 42, where: '등대 바위' }
    ],
    decoys: [{ sprite: 'snail', x: 352, y: 630, w: 32 }]
  },
  {
    key: 'theater', no: '3단계', name: '밤의 야외극장', sub: '스크린과 팝콘, 밤하늘', tod: 'night', target: 150,
    art: artTheater,
    friends: [
      { id: 'th-firefly', name: '반딧불', sprite: 'firefly', x: 246, y: 514, w: 34, where: '극장 왼쪽' },
      { id: 'th-cat', name: '달빛 고양이', sprite: 'cat', x: 508, y: 180, w: 38, where: '스크린 위' },
      { id: 'th-dog', name: '팝콘 도둑 강아지', sprite: 'dog', x: 806, y: 478, w: 44, where: '팝콘 수레' },
      { id: 'th-owl', name: '별자리 올빼미', sprite: 'owl', x: 128, y: 344, w: 42, where: '서쪽 나무' },
      { id: 'th-duck', name: '의자 위 오리', sprite: 'duck', x: 326, y: 588, w: 44, where: '관객 의자' },
      { id: 'th-hedgehog', name: '잔디 고슴도치', sprite: 'hedgehog', x: 168, y: 664, w: 46, where: '극장 잔디' },
      { id: 'th-rabbit', name: '스크린 속 토끼', sprite: 'rabbit', x: 440, y: 402, w: 36, where: '가운데 스크린', dark: true },
      { id: 'th-moth', name: '전구 나방', sprite: 'moth', x: 672, y: 228, w: 38, where: '줄 전구' },
      { id: 'th-fox', name: '달그림자 여우', sprite: 'fox', x: 924, y: 606, w: 56, where: '동쪽 나무 아래' },
      { id: 'th-butterfly', name: '달빛 나비', sprite: 'butterfly', x: 868, y: 372, w: 42, where: '동쪽 깃발 곁' }
    ],
    decoys: [{ sprite: 'snail', x: 700, y: 686, w: 36 }]
  }
];

/* ──────────────────────────────────────────────────────────
   4. 게임
   ────────────────────────────────────────────────────────── */
const TICKETS = ['찾았다!', '여기 숨었네!', '따라라~', '반가워!', '냠냠, 들켰다!', '까꿍!', '한장 발견!'];
const MISSES = ['여긴 없어요~', '앗, 빈 곳이에요', '다시 찾아볼까요?', '조금 더 살펴봐요'];
const REC_KEY = 'miralush.game.hidden.records.v1';
const PREF_KEY = 'miralush.game.hidden.pref.v1';

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const svgOf = (type) => {
  const sp = SPRITES[type];
  return `<svg viewBox="${sp.vb}" aria-hidden="true">${sp.d}</svg>`;
};

let stageIdx = 0;
let found = new Set();
let hintCount = 0;
let score = 0;
let startedAt = 0;
let tmr = null;
let hintTimer = null;
let tod = 'day';
let soundOn = true;

const recs = loadRecs();
const prefs = loadPrefs();
if (typeof prefs.sound === 'boolean') soundOn = prefs.sound;

function loadRecs() { try { return JSON.parse(localStorage.getItem(REC_KEY)) || {}; } catch (e) { return {}; } }
function saveRecs() { try { localStorage.setItem(REC_KEY, JSON.stringify(recs)); } catch (e) {} }
function loadPrefs() { try { return JSON.parse(localStorage.getItem(PREF_KEY)) || {}; } catch (e) { return {}; } }
function savePrefs() { try { localStorage.setItem(PREF_KEY, JSON.stringify(prefs)); } catch (e) {} }

/* ── 소리 (짧은 합성음만, 오디오 파일 없음) ─────────── */
let ac = null;
function beep(freq, dur = .12, type = 'sine', vol = .07) {
  if (!soundOn) return;
  try {
    if (!ac) ac = new (window.AudioContext || window.webkitAudioContext)();
    if (ac.state === 'suspended') ac.resume();
    const o = ac.createOscillator(), g = ac.createGain();
    o.type = type; o.frequency.value = freq;
    o.connect(g); g.connect(ac.destination);
    const t = ac.currentTime;
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(vol, t + .012);
    g.gain.exponentialRampToValueAtTime(.0001, t + dur);
    o.start(t); o.stop(t + dur + .03);
  } catch (e) {}
}
const sfxFound = () => { beep(880, .1, 'triangle', .06); setTimeout(() => beep(1320, .14, 'triangle', .05), 90); };
const sfxMiss = () => beep(170, .13, 'sine', .045);
const sfxWin = () => { [660, 880, 1180].forEach((f, i) => setTimeout(() => beep(f, .18, 'triangle', .055), i * 130)); };

/* ── 화면 그리기 ─────────────────────────────────────── */
const scene = $('#scene');
const artHost = $('#art');
const layer = $('#friendLayer');
const fxl = $('#fxLayer');
const noteBox = $('#sceneNote');

function stars(n) { return '★'.repeat(n) + '☆'.repeat(3 - n); }

function renderTabs() {
  const host = $('#stageTabs');
  host.innerHTML = STAGES.map((s, i) => {
    const r = recs[s.key];
    const rec = r ? `<span class="rec">${stars(r.s)} ${fmt(r.t)}</span>` : '';
    return `<button type="button" class="stab${i === stageIdx ? ' on' : ''}" data-i="${i}" role="tab" aria-selected="${i === stageIdx}">
      <span class="no">${s.no.replace('단계', '')}</span>${s.name}${rec}</button>`;
  }).join('');
  $$('.stab', host).forEach(b => b.addEventListener('click', () => enterStage(+b.dataset.i)));
}

function renderList() {
  const st = STAGES[stageIdx];
  const host = $('#flist');
  host.innerHTML = st.friends.map(f => `
    <li data-id="${f.id}" class="${found.has(f.id) ? 'on' : ''}">
      <span class="ico">${svgOf(f.sprite)}</span>
      <span class="nm">${f.name}<small>${f.where}</small></span>
      <span class="tick">✓</span>
    </li>`).join('');
}

function renderRecords() {
  const host = $('#recordRows');
  if (!host) return;
  host.innerHTML = STAGES.map(s => {
    const r = recs[s.key];
    return `<div class="rt"><span>${s.no} ${s.name}</span>${
      r ? `<span class="stars">${stars(r.s)} <b style="color:#c58b32;font-weight:800">${fmt(r.t)}</b></span>`
        : `<span class="none">☆☆☆</span>`
    }</div>`;
  }).join('');
}

function renderScene() {
  const st = STAGES[stageIdx];
  artHost.innerHTML = st.art();
  layer.innerHTML = '';

  const mk = (f, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'friend' + (f.dark ? ' dark' : '');
    b.dataset.id = f.id;
    b.style.left = (f.x / 1000 * 100) + '%';
    b.style.top = (f.y / 700 * 100) + '%';
    b.style.width = (f.w / 10) + '%';
    b.style.zIndex = String(10 + i);
    b.setAttribute('aria-label', f.name + ' — 숨은 친구');
    b.innerHTML = svgOf(f.sprite);
    if (found.has(f.id)) b.classList.add('found');
    b.addEventListener('click', (ev) => { ev.stopPropagation(); pick(f, b, ev); });
    return b;
  };
  st.friends.forEach((f, i) => layer.appendChild(mk(f, i)));
  (st.decoys || []).forEach((d, i) => {
    const b = mk({ ...d, id: 'decoy' + i, name: '숨은 친구' }, i);
    b.dataset.decoy = '1';
    layer.appendChild(b);
  });

  scene.dataset.tod = tod;
}

function enterStage(i, keepTod) {
  stageIdx = i;
  const st = STAGES[i];
  found = new Set();
  hintCount = 0;
  score = 0;
  if (!keepTod) tod = st.tod;
  clearInterval(tmr);
  $('#modal').hidden = true;
  $$('.tod-switch button').forEach(b => b.classList.toggle('on', b.dataset.tod === tod));
  renderTabs();
  renderScene();
  renderList();
  $('#stageName').textContent = st.name;
  $('#stageSub').textContent = st.no + ' · ' + st.sub;
  $('#totalNum').textContent = st.friends.length;
  updateProgress();
  $('#nextBtn').hidden = true;
  renderRecords();
  startedAt = Date.now();
  $('#timer').textContent = '00:00';
  tmr = setInterval(tickTimer, 250);
  note('그림 속 친구 ' + st.friends.length + '마리를 찾아보세요', 2600);
  fit();
}

function tickTimer() {
  $('#timer').textContent = fmt(Math.floor((Date.now() - startedAt) / 1000));
}
const fmt = (s) => String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0');

function updateProgress() {
  const st = STAGES[stageIdx];
  $('#foundNum').textContent = found.size;
  $('#foundCount').textContent = found.size + '/' + st.friends.length;
  $('#bar').style.width = (found.size / st.friends.length * 100) + '%';
  $('#score').textContent = score;
}

function note(msg, ms = 1600) {
  noteBox.textContent = msg;
  noteBox.classList.add('show');
  clearTimeout(noteBox._t);
  noteBox._t = setTimeout(() => noteBox.classList.remove('show'), ms);
}

/* ── 클릭 처리 ──────────────────────────────────────── */
function pick(f, btn, ev) {
  if (found.has(f.id)) return;
  if (btn.dataset.decoy) { wrong(ev, '여긴 그냥 돌멩이예요'); return; }
  found.add(f.id);
  score += 10;
  btn.classList.add('found');
  sparkle(f.x, f.y, 12);
  bubble(f, TICKETS[Math.floor(Math.random() * TICKETS.length)]);
  sfxFound();
  const li = $('#flist li[data-id="' + f.id + '"]');
  if (li) { li.classList.add('on'); }
  updateProgress();
  if (found.size === STAGES[stageIdx].friends.length) setTimeout(finish, 620);
}

function wrong(ev, msg) {
  score = Math.max(0, score - 1);
  updateProgress();
  sfxMiss();
  scene.classList.remove('scene-miss');
  void scene.offsetWidth;
  scene.classList.add('scene-miss');
  const r = scene.getBoundingClientRect();
  const x = ev && ev.clientX ? (ev.clientX - r.left) / r.width * 1000 : 500;
  const y = ev && ev.clientY ? (ev.clientY - r.top) / r.height * 700 : 350;
  const ring = document.createElement('div');
  ring.className = 'ring';
  ring.style.left = (x / 10) + '%';
  ring.style.top = (y / 7) + '%';
  ring.style.width = '60px'; ring.style.height = '60px';
  fxl.appendChild(ring);
  setTimeout(() => ring.remove(), 700);
  note(msg || MISSES[Math.floor(Math.random() * MISSES.length)], 1300);
}

function sparkle(x, y, n) {
  for (let i = 0; i < n; i++) {
    const a = (Math.PI * 2 * i) / n + Math.random() * .5;
    const d = 26 + Math.random() * 34;
    const s = document.createElement('div');
    s.className = 'spark';
    s.style.left = (x / 10) + '%';
    s.style.top = (y / 7) + '%';
    s.style.setProperty('--dx', (Math.cos(a) * d).toFixed(1) + 'px');
    s.style.setProperty('--dy', (Math.sin(a) * d - 12).toFixed(1) + 'px');
    s.style.animationDelay = (i * 18) + 'ms';
    fxl.appendChild(s);
    setTimeout(() => s.remove(), 1200);
  }
}

function bubble(f, text) {
  const b = document.createElement('div');
  b.className = 'bubble';
  b.textContent = text + ' ' + f.name;
  b.style.left = Math.min(78, Math.max(22, f.x / 10)) + '%';
  b.style.top = Math.max(6, f.y / 7 - 6) + '%';
  fxl.appendChild(b);
  setTimeout(() => b.remove(), 1600);
}

/* ── 힌트 ───────────────────────────────────────────── */
function useHint() {
  const st = STAGES[stageIdx];
  const left = st.friends.filter(f => !found.has(f.id));
  if (!left.length) { note('이미 다 찾았어요!'); return; }
  hintCount++;
  score = Math.max(0, score - 3);
  updateProgress();
  const f = left[Math.floor(Math.random() * left.length)];
  const btn = layer.querySelector('.friend[data-id="' + f.id + '"]');
  if (btn) {
    btn.classList.add('hinted');
    clearTimeout(hintTimer);
    hintTimer = setTimeout(() => btn.classList.remove('hinted'), 3200);
  }
  const li = $('#flist li[data-id="' + f.id + '"]');
  if (li) { li.classList.add('pulse'); setTimeout(() => li.classList.remove('pulse'), 950); }
  beep(1040, .1, 'sine', .05);
  note('반짝이는 곳을 봐요 — ' + f.where, 2200);
}

/* ── 완료 ───────────────────────────────────────────── */
function rateStars(sec, hints) {
  let s = 3;
  const target = STAGES[stageIdx].target;
  if (hints > 0) s--;
  if (hints >= 3) s--;
  if (sec > target * 1.6) s--;
  if (sec > target * 2.6) s--;
  return Math.max(1, Math.min(3, s));
}

function finish() {
  clearInterval(tmr);
  const st = STAGES[stageIdx];
  const sec = Math.floor((Date.now() - startedAt) / 1000);
  const s = rateStars(sec, hintCount);
  const prev = recs[st.key];
  let isNew = false;
  if (!prev || s > prev.s || (s === prev.s && sec < prev.t)) {
    isNew = !prev ? false : true;
    recs[st.key] = { t: sec, s, h: hintCount };
    saveRecs();
  }
  sfxWin();
  $('#modal').hidden = false;
  $('#mBadge').textContent = s === 3 ? '🏅' : (s === 2 ? '🎖️' : '🌱');
  $('#mTitle').textContent = st.name + ' 완성!';
  $('#mSub').textContent = st.no + ' · 숨은 친구 ' + st.friends.length + '마리를 모두 찾았어요';
  $('#mStars').innerHTML = [0, 1, 2].map(i => `<span class="${i < s ? 'on' : ''}">★</span>`).join('');
  $('#mTime').textContent = fmt(sec);
  $('#mHint').textContent = hintCount + '회';
  $('#mScore').textContent = score;
  $('#mNew').textContent = isNew ? '새 기록!' : '';
  const best = recs[st.key];
  $('#mBest').textContent = best ? ('최고 기록 ' + stars(best.s) + ' · ' + fmt(best.t)) : '';
  const nextBtn = $('#modalNext');
  if (stageIdx < STAGES.length - 1) { nextBtn.hidden = false; nextBtn.textContent = '다음 스테이지 →'; }
  else { nextBtn.hidden = true; }
  renderTabs();
  renderList();
  $('#nextBtn').hidden = true;
}

/* ── 무대 크기 맞추기 ──────────────────────────────── */
function fit() {
  const shell = $('.scene-shell');
  const foot = $('.scene-foot');
  const tabs = $('.stage-tabs');
  const top = $('.topbar');
  if (!shell) return;
  const mobile = window.matchMedia('(max-width:900px)').matches;
  const availW = shell.clientWidth;
  let availH;
  if (mobile) {
    availH = window.innerHeight - top.offsetHeight - 16 - tabs.offsetHeight - 6 - foot.offsetHeight - 8 - 132;
    availH = Math.min(availH, window.innerHeight * .5);
  } else {
    availH = shell.clientHeight - foot.offsetHeight - 8;
  }
  availH = Math.max(180, availH);
  const scale = Math.min(availW / 1000, availH / 700);
  const w = Math.round(1000 * scale), h = Math.round(700 * scale);
  scene.style.width = w + 'px';
  scene.style.height = h + 'px';
}

/* ── 이벤트 ─────────────────────────────────────────── */
scene.addEventListener('click', (ev) => {
  if (ev.target.closest('.friend')) return;
  if (ev.target.closest('.tod-switch') || ev.target.closest('.clock')) return;
  wrong(ev);
});
$('#hintBtn').addEventListener('click', useHint);
$('#retryBtn').addEventListener('click', () => enterStage(stageIdx, true));
$('#nextBtn').addEventListener('click', () => {
  if (stageIdx < STAGES.length - 1) enterStage(stageIdx + 1);
});
$('#modalRetry').addEventListener('click', () => { $('#modal').hidden = true; enterStage(stageIdx, true); });
$('#modalNext').addEventListener('click', () => { $('#modal').hidden = true; if (stageIdx < STAGES.length - 1) enterStage(stageIdx + 1); });
$('#modalClose').addEventListener('click', () => { $('#modal').hidden = true; $('#nextBtn').hidden = stageIdx >= STAGES.length - 1; });
$$('.tod-switch button').forEach(b => b.addEventListener('click', () => {
  tod = b.dataset.tod;
  scene.dataset.tod = tod;
  $$('.tod-switch button').forEach(x => x.classList.toggle('on', x === b));
  beep(tod === 'night' ? 520 : (tod === 'dusk' ? 660 : 780), .1, 'sine', .04);
}));
$('#soundBtn').addEventListener('click', () => {
  soundOn = !soundOn;
  prefs.sound = soundOn; savePrefs();
  $('#soundBtn').textContent = soundOn ? '🔊' : '🔈';
  $('#soundBtn').setAttribute('aria-pressed', String(soundOn));
  if (soundOn) beep(880, .1);
});
window.addEventListener('resize', fit);
document.addEventListener('visibilitychange', () => { if (!document.hidden) fit(); });

/* ── 시작 ───────────────────────────────────────────── */
$('#soundBtn').textContent = soundOn ? '🔊' : '🔈';
enterStage(0);
requestAnimationFrame(fit);
setTimeout(fit, 120);
if (window.ResizeObserver) {
  new ResizeObserver(fit).observe($('.layout'));
}
