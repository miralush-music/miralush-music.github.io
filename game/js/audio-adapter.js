/* audio-adapter.js — 음악 재생만 담당하는 모듈
 *
 * 게임 로직(game.js)은 아래 네 가지만 알면 된다.
 *   playTrack(track), pause(), resume(), setVolume(0~100), onTick(cb), onStateChange(cb)
 *
 * 지금은 mode:'youtube' — 유튜브 IFrame 플레이어로 재생한다.
 * 스팀(로컬) 빌드로 갈 때는 tracks.js 의 각 곡에 audioSrc('.mp3' / '.ogg' 경로)를 채우고
 * createAudioAdapter({ mode:'local' }) 로 바꾸기만 하면 게임 로직은 그대로 쓸 수 있다.
 * audioSrc 가 있는 곡은 youtube 모드에서도 자동으로 로컬 파일로 재생한다.
 */

const YT_API_URL = 'https://www.youtube.com/iframe_api';
const YT_TIMEOUT_MS = 8000;
const PLAY_WATCHDOG_MS = 6000;

export function createAudioAdapter(options = {}) {
  const mode = options.mode || 'youtube';   // 'youtube' | 'local'
  const host = options.host || document.body;

  let current = null;
  let playing = false;
  let usingFallback = false;   // 유튜브가 붙지 않을 때 쓰는 대체 시계
  let volume = typeof options.volume === 'number' ? options.volume : 70;

  let ytNs = null;
  let player = null;
  let playerPromise = null;
  let audio = null;            // local 모드용 HTMLAudioElement

  let fakePos = 0;
  const fakeDur = (track) => (track && track.duration) || 240;

  let ticker = null;
  let watchdog = null;

  const tickCbs = new Set();
  const stateCbs = new Set();

  /* ── 상태 알림 ── */
  function snapshot() {
    const position = getPosition();
    const duration = getDuration();
    return {
      track: current,
      playing,
      fallback: usingFallback,
      mode,
      volume,
      position,
      duration,
      progress: duration > 0 ? Math.min(1, position / duration) : 0
    };
  }
  function emitState() {
    const s = snapshot();
    stateCbs.forEach((cb) => { try { cb(s); } catch (e) { console.warn(e); } });
  }
  function emitTick() {
    const s = snapshot();
    tickCbs.forEach((cb) => { try { cb(s); } catch (e) { console.warn(e); } });
  }

  function startTicker() {
    if (ticker) return;
    ticker = setInterval(() => {
      if (usingFallback && playing) fakePos += 0.5;
      emitTick();
    }, 500);
  }
  function stopTicker() {
    if (ticker) { clearInterval(ticker); ticker = null; }
  }

  function getPosition() {
    if (usingFallback) return fakePos;
    if (player && player.getCurrentTime) {
      const t = player.getCurrentTime();
      return Number.isFinite(t) ? t : 0;
    }
    if (audio) return audio.currentTime || 0;
    return 0;
  }
  function getDuration() {
    if (usingFallback) return fakeDur(current);
    if (player && player.getDuration) {
      const d = player.getDuration();
      if (Number.isFinite(d) && d > 0) return d;
    }
    if (audio) return audio.duration || 0;
    return fakeDur(current);
  }

  /* ── 유튜브 IFrame API ── */
  function loadYoutubeApi() {
    if (window.YT && window.YT.Player) { ytNs = window.YT; return Promise.resolve(window.YT); }
    if (playerPromise) return playerPromise;
    playerPromise = new Promise((resolve, reject) => {
      const timer = setTimeout(() => reject(new Error('youtube api timeout')), YT_TIMEOUT_MS);
      const done = () => {
        clearTimeout(timer);
        if (window.YT && window.YT.Player) { ytNs = window.YT; resolve(window.YT); }
        else reject(new Error('youtube api unavailable'));
      };
      const prev = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => { if (typeof prev === 'function') prev(); done(); };
      const tag = document.createElement('script');
      tag.src = YT_API_URL;
      tag.async = true;
      tag.onerror = () => { clearTimeout(timer); reject(new Error('youtube api blocked')); };
      document.head.appendChild(tag);
    });
    return playerPromise;
  }

  async function ensurePlayer() {
    if (player) return player;
    const YT = await loadYoutubeApi();
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => reject(new Error('player timeout')), YT_TIMEOUT_MS);
      const mount = document.createElement('div');
      mount.id = 'ml-yt-' + Math.random().toString(36).slice(2, 8);
      host.appendChild(mount);
      player = new YT.Player(mount.id, {
        width: 118,
        height: 66,
        playerVars: {
          autoplay: 0, controls: 0, playsinline: 1, rel: 0,
          modestbranding: 1, disablekb: 1, fs: 0, iv_load_policy: 3, origin: location.origin
        },
        events: {
          onReady: () => {
            clearTimeout(timer);
            sizeIframe();
            player.setVolume(volume);
            resolve(player);
          },
          onStateChange: (e) => {
            const S = YT.PlayerState;
            if (e.data === S.PLAYING) {
              playing = true; usingFallback = false;
              if (host && host.classList) host.classList.remove('yt-error');
              startTicker();
            }
            else if (e.data === S.PAUSED) { playing = false; }
            else if (e.data === S.ENDED) { // 한 곡을 계속 반복한다
              try { player.seekTo(0); player.playVideo(); } catch (_) {}
            }
            emitState();
          },
          onError: () => {
            console.warn('[audio] 유튜브 재생 실패 — 대체 시계로 진행합니다.');
            startFallback();
          }
        }
      });
    });
  }

  /* 유튜브가 붙지 않아도 게임이 멈추지 않도록, 요청한 곡을 기준으로 시간만 흐르게 한다. */
  function startFallback() {
    // 영상이 열리지 않으면 검은 상자를 남기지 않는다 (음악 없이도 음표는 계속 모인다)
    if (host && host.classList) host.classList.add('yt-error');
    usingFallback = true;
    playing = true;
    fakePos = 0;
    clearTimeout(watchdog);
    startTicker();
    emitState();
  }

  function clearWatchdog() { if (watchdog) { clearTimeout(watchdog); watchdog = null; } }

  /* 유튜브가 넣은 width/height 속성보다 화면 크기에 맞는 크기를 우선한다 */
  function sizeIframe() {
    try {
      const frame = player && player.getIframe && player.getIframe();
      if (!frame) return;
      const narrow = window.matchMedia('(max-width: 940px)').matches;
      frame.style.width = narrow ? '96px' : '118px';
      frame.style.height = narrow ? '54px' : '66px';
      frame.style.borderRadius = '9px';
      frame.style.display = 'block';
    } catch (_) {}
  }

  /* ── local 모드 (.mp3 / .ogg) ── */
  function ensureAudio() {
    if (audio) return audio;
    audio = new Audio();
    audio.preload = 'auto';
    audio.addEventListener('ended', () => {
      audio.currentTime = 0;
      audio.play().catch(() => {});
    });
    audio.addEventListener('play', () => { playing = true; emitState(); });
    audio.addEventListener('pause', () => { playing = false; emitState(); });
    audio.addEventListener('error', () => {
      console.warn('[audio] 로컬 음원을 열지 못했습니다:', current && current.audioSrc);
      startFallback();
    });
    return audio;
  }

  function localPlay(track) {
    if (!track.audioSrc) {
      console.warn('[audio] local 모드인데 audioSrc 가 없습니다:', track.id);
      startFallback();
      return;
    }
    const el = ensureAudio();
    stopTicker();
    usingFallback = false;
    el.src = track.audioSrc;
    el.volume = volume / 100;
    el.play().catch(() => startFallback());
    startTicker();
    emitState();
  }

  /* ── 공개 인터페이스 ── */
  async function playTrack(track) {
    if (!track) return;
    clearWatchdog();
    current = track;
    fakePos = 0;

    if (mode === 'local' || track.audioSrc) { localPlay(track); return; }

    playing = true;              // 누른 순간을 재생으로 본다 (아래 감시 타이머가 정정)
    usingFallback = false;
    emitState();
    startTicker();

    try {
      const p = await ensurePlayer();
      p.loadVideoById(track.youtubeId);
      p.setVolume(volume);
      p.playVideo();
    } catch (err) {
      console.info('[audio] 유튜브 플레이어를 쓰지 못해 대체 시계로 재생합니다.', err && err.message);
      startFallback();
      return;
    }

    // 임베드가 막혀도 음표는 계속 모이도록 6초 뒤 한 번만 확인한다.
    watchdog = setTimeout(() => {
      if (!playing && !usingFallback) {
        let state = -1;
        try { state = player.getPlayerState(); } catch (_) {}
        if (state !== 1) startFallback();
      }
    }, PLAY_WATCHDOG_MS);
  }

  function pause() {
    clearWatchdog();
    if (usingFallback) {
      playing = false; emitState(); return;
    }
    if (audio && !audio.paused) { audio.pause(); return; }
    try { if (player && player.pauseVideo) player.pauseVideo(); } catch (_) {}
    playing = false;
    emitState();
  }

  function resume() {
    if (!current) return;
    if (usingFallback) { playing = true; emitState(); return; }
    if (audio) { audio.play().catch(() => startFallback()); return; }
    try { if (player && player.playVideo) player.playVideo(); } catch (_) { startFallback(); }
    playing = true;
    emitState();
  }

  function toggle() { if (playing) pause(); else resume(); }

  function setVolume(v) {
    volume = Math.max(0, Math.min(100, Math.round(Number(v) || 0)));
    try { if (player && player.setVolume) player.setVolume(volume); } catch (_) {}
    if (audio) audio.volume = volume / 100;
    emitState();
  }

  function onTick(cb) { if (typeof cb === 'function') { tickCbs.add(cb); return () => tickCbs.delete(cb); } }
  function onStateChange(cb) { if (typeof cb === 'function') { stateCbs.add(cb); return () => stateCbs.delete(cb); } }

  function destroy() {
    clearWatchdog();
    stopTicker();
    tickCbs.clear();
    stateCbs.clear();
    if (audio) { audio.pause(); audio = null; }
    try { if (player && player.destroy) player.destroy(); } catch (_) {}
    player = null;
  }

  return {
    mode, playTrack, pause, resume, toggle, setVolume,
    onTick, onStateChange, getState: snapshot, destroy,
    get playing() { return playing; }
  };
}
