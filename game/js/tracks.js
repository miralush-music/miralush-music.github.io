/* 곡 목록 — 미라러쉬 섬 = 미라러쉬 6곡 + 다른 채널 4곡 (형님 규칙 60:40, 12/9 실장)
   - artist: 없으면 Mira Lush
   - youtubeId: 지금 재생에 쓰는 유튜브 영상 ID
   - audioSrc:  나중에 스팀(로컬) 빌드에서 쓸 음원 경로. 값이 있으면 audio-adapter 가
                유튜브 대신 HTMLAudioElement 로 재생한다. 지금은 모두 null.
   - unlock:    도감 해금 조건
                {type:'free'}                        처음부터 열림
                {type:'notes', value:400}           누적 음표 400개
                {type:'item', value:'lantern'}      그 소품을 섬에 놓으면
                {type:'phase', value:'night'}       밤 하늘을 한 번 보면
*/
export const TRACKS = [
  {
    id: 't01', title: '생각이 맑아지는 음악', mood: '아침 · 맑음',
    youtubeId: 'XhArM_AqoZQ', audioSrc: null, duration: 0, hue: 196,
    unlock: { type: 'free' }
  },
  {
    id: 't02', title: '마음이 따뜻하게 차오르는 음악', mood: '노을 · 포근함',
    youtubeId: 'Xi-pZr-XZtY', audioSrc: null, duration: 0, hue: 18,
    unlock: { type: 'free' }
  },
  {
    id: 't03', title: '눈밭 속 작은 유리 온실', mood: '겨울 · 고요',
    youtubeId: 'Mk09-NctFB8', audioSrc: null, duration: 0, hue: 202,
    unlock: { type: 'notes', value: 60 }
  },
  {
    id: 't04', title: '아무 일 없어도 마음이 좋은 음악', mood: '오후 · 느긋함',
    youtubeId: 'PBrPG1ZKKCM', audioSrc: null, duration: 0, hue: 38,
    unlock: { type: 'notes', value: 150 }
  },
  {
    id: 't05', title: '시원해지는 음악', mood: '바다 · 산들바람',
    youtubeId: 'LBoxgXOE1q4', audioSrc: null, duration: 0, hue: 186,
    unlock: { type: 'item', value: 'lantern' }
  },
  {
    id: 't06', title: '오늘이 괜찮아지는 음악', mood: '저녁 · 다정함',
    youtubeId: 'Gz2LRSH2Nt4', audioSrc: null, duration: 0, hue: 268,
    unlock: { type: 'notes', value: 400 }
  },
  {
    id: 't07', title: '눈 내리는 밤의 골목 산책', artist: '골목하우스', mood: '밤 · 포근함',
    youtubeId: 'xdE-qbtAgl8', audioSrc: null, duration: 0, hue: 330,
    unlock: { type: 'item', value: 'garland' }
  },
  {
    id: 't08', title: '막차가 끊긴 도쿄의 밤', artist: 'Yoake Radio FM', mood: '밤 · 시티팝',
    youtubeId: 'HIcs4zTqitQ', audioSrc: null, duration: 0, hue: 220,
    unlock: { type: 'notes', value: 700 }
  },
  {
    id: 't09', title: '파리 카페의 따뜻한 밤', artist: 'Afternoon Paris Jazz', mood: '저녁 · 재즈',
    youtubeId: 'l8z5RWBgTj4', audioSrc: null, duration: 0, hue: 12,
    unlock: { type: 'item', value: 'campfire' }
  },
  {
    id: 't10', title: '등불 비치는 골목의 로파이', artist: 'Tokyo Kissa Lofi', mood: '새벽 · 로파이',
    youtubeId: '4BhAI2Rzc3g', audioSrc: null, duration: 0, hue: 96,
    unlock: { type: 'phase', value: 'night' }
  }
];

export const trackById = (id) => TRACKS.find((t) => t.id === id) || null;
