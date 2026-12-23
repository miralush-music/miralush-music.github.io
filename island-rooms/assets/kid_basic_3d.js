/* ════════════════════════════════════════════════════════════════════════
   kid_basic 3D 입체 캐릭터 (2026-12-20 · 2026-12-23 1차 수정 · 2026-12-23 2차 보완)
   ────────────────────────────────────────────────────────────────────────
   12/23 1차 수정(라이브 12/20 판 → 이 파일): 버그 4건
   ① 얼굴 UV 가로 복제 · 뒷통수 갈라짐   ② 목 깃 틈
   ③ 후드티 앞판 갈라짐·가로 반복        ④ 어깨·팔 살구색 구 돌출
   (②③④ 와 머리 복제 해결은 2차에서도 그대로 — 몸통·깃·팔·다리 코드는 1차와 같다)
   ────────────────────────────────────────────────────────────────────────
   12/23 2차 보완(1차 수정본 → 이 파일): 3건
   ⓐ 옆면 귀 뭉개짐: 1차는 옆 시트(left)의 "머리카락이 시작하는 열(LX)~오른쪽 실루엣"을
      55~125°에 가로로 늘려 감았다. 그래서 귀가 앞쪽(az 55~80°)까지 끌려 나와 뭉개지고,
      LX가 행마다 계단처럼 바뀌어 관자놀이·정수리 경계가 조각났다.
      → 옆 반구는 시트 그대로의 정투영(orthographic)으로 감는다:
        px = L_CX - sign(az)·cos(az)·sinθ·rzPx  (az 55°~134°). 귀는 시트에 그려진 자리
        (az ≈ 107~133°)에 그대로 앉고 늘어나지 않는다.
   ⓑ 관자놀이·정수리 머리카락 깨짐: 1차 정면·뒷면 사상은 sin(az)·실루엣반폭이라 sinθ(구의
      높이) 인자가 빠져 있었다 → 위도가 낮을수록(정수리 쪽) 그림이 가로로 늘어나 결이 깨졌고,
      옆 시트의 LX 표도 행마다 튀었다. → 정면·뒷면·옆 모두 정투영(dx·rxPx / cos(az)·sinθ·rzPx)
      으로 통일하고, 시트 실루엣을 넘지 않도록 "매끄럽게 다듬은 실루엣 반폭"으로만 자른다.
      겹침 경계는 정면 55°(폭 12°)·옆/뒤 134°(폭 10°) 교차 페이드 — 귀(≤133°)는 페이드 밖.
      옆 시트(left)의 눈·볼·입·이마는 같은 시트 위쪽 머리카락을 위아래 되감기(ping-pong)로
      메워 '옆머리 전용'으로 쓰고, 뒷면 시트(back)의 양쪽 귀 조각도 머리카락으로 메운다.
      (정면 얼굴은 정면 시트 얼굴만 쓴다 — 눈 복제 없음)
   ⓒ 앞면 눈 외곽 거칠음·계단현상: 1차는 정면도 sin(az)·실루엣반폭(행마다·좌우마다 값이
      달라 눈이 비틀림)이었고 최근접(이웃) 샘플링만 했다. → 정면은 BEFORE(라이브)와 같은
      정투영(dx·rxPx)으로 되돌리고(±55° 안쪽 얼굴은 실루엣 절단이 걸리지 않음),
      시트 샘플링을 쌍선형 보간 + 2×2 슈퍼샘플링(텍셀당 4샘플 평균)으로 올렸다.
      텍스처 anisotropy 8 · 밉맵 유지.
   ────────────────────────────────────────────────────────────────────────
   기존 2D 시트 4장(avatar_kid_basic.webp · _smile.webp · _back.webp · _left.webp)만
   그대로 읽어서, 얼굴·머리·비율을 3D 메시 표면에 원근 투영(구면·원통 언랩)해 입힌다.
   · 새로 그린 얼굴·외부 모델·유료 에셋 없음. 추가 이미지 파일도 필요 없다(런타임 캔버스 베이크).
   · 메시: 머리(타원 구) + 몸통(원뿔대 원통) + 어깨 돔 + 후드 고리 + 양팔 + 양다리 + 부츠.
   · 정면은 기존 그림과 같은 구도(정투영)가 되도록 소스 픽셀을 그대로 사상하고,
     옆·뒤는 _left · _back 시트에서 가져온다. 실루엣 밖(투명) 픽셀은 같은 행의
     가장 가까운 불투명 픽셀로 채워 구 표면 전체에 구멍(투명)이 생기지 않게 한다.

   사용:
     페이지에 <script src="assets/kid_basic_3d.js"> 를 먼저 불러둔다(닫는 태그는 파일 안에 쓰지 않는다).
     const kid = KidBasic3D.create({
       THREE,                       // three 모듈 네임스페이스
       basePath: 'assets/',         // avatar_kid_basic*.webp 가 있는 곳
       expression: 'normal'         // 'normal' | 'smile'
     });
     playerViz.add(kid.group);
     // 매 프레임: playerViz.rotation.y = player.yaw;  kid.setPose({ walkPhase, moving });
     // 표정 변경: kid.setExpression('smile');
     // 정리:     kid.dispose();
   ════════════════════════════════════════════════════════════════════════ */
(function (global) {
  'use strict';

  /* ── 비율 (라이브 512×512 시트에서 측정, 단위 = 월드 유닛) ──
     기존 스프라이트와 같은 스케일(1.95 유닛 = 512px)을 써서 섬에서 키가 그대로 맞는다. */
  var K = 1.95 / 512;                 // 1 소스 픽셀 = 0.0038086 월드 유닛
  var FEET_F = 509, FEET_B = 509, FEET_L = 507;   // 각 시트에서 발바닥 y(px)
  var F_CX = 252, B_CX = 251, L_CX = 256;         // 각 시트에서 몸 중심 x(px)
  var HEAD = { cy: 1.249, rx: 0.453, ry: 0.369, rz: 0.411 };
  /* 몸통 윗끝(y1)은 시트에서 후드티 몸판이 그려지기 시작하는 행(289행)에 맞춘다. */
  var TORSO = { y0: 0.366, y1: 0.838, rTopX: 0.212, rBotX: 0.276, rTopZ: 0.150, rBotZ: 0.196 };
  var TORSO_A_F = 72 * Math.PI / 180, TORSO_A_B = 108 * Math.PI / 180;  // 몸통 옆 이음매 교차 페이드 구간
  /* 목 깃(후드 고리) · 어깨 돔 · 팔 배치 */
  var SHOULDER = { grow: 0.014, ry: 0.095, drop: 0.015 };   // 어깨 돔: 몸통 윗테두리를 덮도록 살짝 크게
  var COLLAR = { R: 0.125, tube: 0.050, y: 0.862, z: 0.004 }; // 목에 맞춘 후드 고리
  var ARM = { x: 0.246, y: 0.712, flare: 0.10, r: 0.054, len: 0.200 }; // 어깨 관절 위치·바깥 기울기·소매
  /* 머리 꼭대기(모발 정수리): 2D 시트의 정수리 끝줄은 가는 머리카락 한 올이라 구에 사상하면
     줄무늬가 생긴다. dy가 RH0~RH1 사이에서 시트 픽셀 → 머리카락 기본색으로 부드럽게 바꾼다. */
  var RH0 = 0.75, RH1 = 0.93, HAIR_RGB = [90, 64, 40];
  /* 머리 각도 구획(2차): |az|≤55° 정면(얼굴) · 55~134° 옆(옆 시트 정투영 — 귀 포함) · 134°~ 뒤.
     경계는 교차 페이드로 잇는다. 옆/뒤 경계(134°)는 귀 뒤끝(az≈133°) 바깥에 둔다. */
  var HEAD_S_F = 55 * Math.PI / 180, HEAD_FADE_F = 12 * Math.PI / 180;
  var HEAD_S_B = 134 * Math.PI / 180, HEAD_FADE_B = 10 * Math.PI / 180;
  var LIM_INSET = 1.0;     // 실루엣 절단(클램프)은 실루엣에서 1px 안쪽까지만
  var SS = 2;              // 머리 텍스처 슈퍼샘플링(SS×SS 샘플 평균)
  var ALPHA_MIN = 180;      // 이보다 반투명한 가장자리 픽셀(흰 배경과 섞인 안티앨리어싱)은 안 쓴다

  /* 시트에서 직접 뽑은 색 (팔·다리·부츠처럼 단색인 부분) */
  var COL = {
    hoodie: 0xa9caaa, hoodieTop: 0x9cc09d, hoodieBottom: 0x8fb894,
    collar: 0xb4d2b4,
    sleeve: 0xf7ecc9, cuff: 0x9fc1a1, hand: 0xf8cba0,
    pants: 0x87674b, boot: 0x8a5a2c, sole: 0xc9a06c
  };

  var SHEETS = {
    normal: 'avatar_kid_basic.webp',
    smile:  'avatar_kid_basic_smile.webp',
    back:   'avatar_kid_basic_back.webp',
    left:   'avatar_kid_basic_left.webp'
  };

  var HEAD_TEX_W = 1024, HEAD_TEX_H = 512;
  var TORSO_TEX_W = 512, TORSO_TEX_H = 256;

  /* ── 시트 픽셀 읽기 + 행 단위 가장자리 채움 ──
     투명 픽셀을 같은 행의 가장 가까운 불투명 픽셀 색으로 채운다(실루엣 밖 = 옷/머리색 연장).
     불투명 픽셀이 하나도 없는 행은 가까운 비어 있지 않은 행을 복사한다. */
  function loadSheetPixels(url, cx, role) {
    return new Promise(function (resolve, reject) {
      var img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = function () {
        try {
          var c = document.createElement('canvas'); c.width = 512; c.height = 512;
          var g = c.getContext('2d', { willReadFrequently: true });
          g.drawImage(img, 0, 0, 512, 512);
          var raw = g.getImageData(0, 0, 512, 512).data;
          var out = fillSheet(raw, 512, 512);
          out.bodyHW = bodyHalfWidths(raw, 512, 512, cx || 252);   // 몸판 반폭 표(채우기 전 원본으로 잰다)
          out.ext = rowExtents(raw, 512, 512, cx || 252);         // 머리: 행마다 실루엣 좌우 끝(반폭)
          if (role === 'left') repairLeftFace(out);               // 옆 시트: 얼굴(눈·볼·입·이마) → 머리카락
          if (role === 'back') repairBackEars(out);               // 뒷면 시트: 가장자리 귀 조각 → 머리카락
          out.lim = { L: smoothLimit(out.ext.L), R: smoothLimit(out.ext.R) };  // 매끈한 실루엣 절단선
          resolve(out);
        } catch (e) { reject(e); }
      };
      img.onerror = function () { reject(new Error('kid_basic_3d: 이미지 실패 ' + url)); };
      img.src = url;
    });
  }

  /* 실루엣 반폭을 행 방향으로 부드럽게 다듬은 절단선(클램프 한계).
     1차의 '행마다 다른 반폭'을 그대로 쓰면 행 사이 값이 튀어 얼굴·머리카락이
     물결치듯 비틀림 → 가우시안(반경 5행)으로 다듬고 1px 안쪽으로 둔다. */
  function smoothLimit(ext) {
    var out = new Float32Array(ext.length);
    var R = 5, i, k, w, sw, s, j, lim;
    for (i = 0; i < ext.length; i++) {
      sw = 0; s = 0;
      for (k = -R; k <= R; k++) {
        j = i + k; if (j < 0) j = 0; else if (j >= ext.length) j = ext.length - 1;
        w = Math.exp(-(k * k) / (2 * 2.2 * 2.2));
        s += ext[j] * w; sw += w;
      }
      lim = s / sw - LIM_INSET;
      if (lim < 1) lim = 1;
      out[i] = lim;
    }
    return out;
  }

  /* ── 옆 시트(left)의 얼굴 지우기 ──
     옆 시트는 '걷는 옆모습'이라 귀 앞쪽에 눈·볼·입·이마가 그려져 있다. 옆 반구(55~134°)를
     이 시트의 정투영으로 감으면 정면 얼굴 옆에 눈이 한 번 더 보이므로(1차 이전의 눈 복제),
     귀 앞쪽 얼굴 영역을 같은 시트 위쪽(앞머리)의 머리카락을 위아래 되감기(ping-pong)로 이어
     메운다. 잘라 낼 범위는 행마다 '얼굴 오른쪽 끝' 열(귀 앞 윤곽선)까지 — 귀는 그대로 둔다. */
  var LF_Y0 = 172, LF_SRC0 = 116, LF_SRC1 = 170;   // 얼굴 시작 행 / 채움 원본(앞머리) 행 구간
  /* 행마다 '얼굴 오른쪽 끝' 열 — 왼쪽 시트에서 잰 값. 귀(231~267행, 270~302열)는 포함하지 않는다. */
  var LF_CUT = new Int16Array(512);
  (function () {
    var t = [
      222, 222, 223, 223, 223, 224, 224, 224, 224, 225, 225, 225, 226, 226, 227, 227, 227, 228, 228,
      229, 229, 230, 231, 243, 243, 244, 245, 245, 246, 247, 247, 248, 249, 250, 250, 251, 252, 253,
      254, 255, 256, 257, 258, 257, 258, 258, 258, 258, 258, 257, 257, 257, 257, 257, 265, 265, 265,
      265, 265, 265, 265, 265, 265, 265, 264, 264, 264, 264, 264, 264, 263, 263, 274, 273, 272, 272,
      272, 271, 271, 271, 271, 271, 271, 271, 272, 272, 272, 273, 274, 275, 276, 277, 278, 280, 276,
      277, 277, 276, 275, 274, 274, 273, 273, 272, 271, 271, 271
    ];
    for (var i = 0; i < t.length; i++) LF_CUT[174 + i] = t[i];
    LF_CUT[172] = 222; LF_CUT[173] = 222;            // 이마 맨 윗줄(172~173행)
  })();
  function lfCut(y) {
    if (y < LF_Y0) return 0;
    return LF_CUT[y < 512 ? y : 511];
  }
  function repairLeftFace(buf) {
    var span = LF_SRC1 - LF_SRC0;   // 54행 되감기 주기
    for (var y = LF_Y0; y <= 280; y++) {
      var cut = lfCut(y);
      if (cut <= 0) continue;
      var d = y - LF_Y0;
      var m = d % (span * 2);
      var sy = (m <= span) ? (LF_SRC1 - m) : (LF_SRC0 + (m - span));
      var di = y * 512 * 4, si = sy * 512 * 4;
      for (var x = 0; x < cut && x < 512; x++) {
        buf[di + x * 4] = buf[si + x * 4];
        buf[di + x * 4 + 1] = buf[si + x * 4 + 1];
        buf[di + x * 4 + 2] = buf[si + x * 4 + 2];
        buf[di + x * 4 + 3] = 255;
      }
    }
  }

  /* ── 뒷면 시트(back)의 귀 조각 지우기 ──
     뒷모습 시트의 아래 양쪽 가장자리에 살짝 그려진 귀를 안쪽 머리카락을 되비춰 메운다.
     3D의 귀는 옆 시트(left)의 귀 하나만 쓴다(뒤에서도 그 귀가 옆면에 보인다). */
  function isSkinPx(r, g, b) {
    return r > 185 && g > 140 && b > 105 && (r - b) > 25 && g <= r;
  }
  function repairBackEars(buf) {
    var y, x, x0, x1, inner, sx, i, si, di, pad = 3;
    for (y = 230; y <= 272; y++) {
      for (var side = 0; side < 2; side++) {
        x0 = side === 0 ? 130 : 300; x1 = side === 0 ? 222 : 384;
        inner = -1;
        for (x = x0; x < x1; x++) {
          i = (y * 512 + x) * 4;
          if (buf[i + 3] >= 128 && isSkinPx(buf[i], buf[i + 1], buf[i + 2])) {
            if (side === 0) inner = x + pad;                           // 왼쪽 귀: 피부의 오른쪽 끝
            else if (inner < 0 || x - pad < inner) inner = x - pad;      // 오른쪽 귀: 피부의 왼쪽 끝
          }
        }
        if (inner < 0) continue;
        if (side === 0) { if (inner < 160) continue; } else { if (inner > 341) continue; }
        for (x = (side === 0 ? x0 : inner); x < (side === 0 ? inner : x1); x++) {
          sx = 2 * inner - x;
          if (sx < 0) sx = 0; else if (sx > 511) sx = 511;
          di = (y * 512 + x) * 4; si = (y * 512 + sx) * 4;
          buf[di] = buf[si]; buf[di + 1] = buf[si + 1]; buf[di + 2] = buf[si + 2]; buf[di + 3] = 255;
        }
      }
    }
  }

  /* 행마다 실루엣의 좌·우 반폭(px). 머리 구에 시트를 행별로 실루엣 끝까지 꽉 차게 감는 데 쓴다.
     (구 반폭을 고정값으로 쓰면 시트 머리카락이 좁은 행에서 실루엣 밖(배경 채움 색)을
      샘플링해 가로 줄무늬가 생긴다.) 빈 행은 가까운 내용 있는 행 값으로 잇는다. */
  function rowExtents(src, w, h, cx) {
    var L = new Float32Array(h), R = new Float32Array(h);
    var y, x, l, r;
    for (y = 0; y < h; y++) {
      l = -1; r = -1;
      for (x = 0; x < w; x++) {
        if (src[(y * w + x) * 4 + 3] >= 128) { if (l < 0) l = x; r = x; }
      }
      if (l >= 0) { L[y] = Math.max(1, cx - l); R[y] = Math.max(1, r - cx); }
      else { L[y] = -1; R[y] = -1; }
    }
    var pl = -1, pr = -1;
    for (y = 0; y < h; y++) {
      if (L[y] > 0) { pl = L[y]; pr = R[y]; } else if (pl > 0) { L[y] = pl; R[y] = pr; }
    }
    pl = -1; pr = -1;
    for (y = h - 1; y >= 0; y--) {
      if (L[y] > 0) { pl = L[y]; pr = R[y]; } else if (pl > 0) { L[y] = pl; R[y] = pr; }
    }
    return { L: L, R: R };
  }

  /* ── 시트에서 후드티 몸판(초록)의 반폭(px)을 행마다 잰다 ──
     몸 중심에서 바깥으로 훑다가 소매(크림색)가 나오면 멈춘다 → 소매를 뺀 몸판 실루엣만 남는다.
     중심 ±24px 안의 흰 줄(끈)은 건너뛴다. */
  function isSleeveCream(r, g, b, a) {
    return a >= ALPHA_MIN && r > 228 && g > 212 && b > 160 && (r - g) < 32;
  }
  function bodyHalfWidths(src, w, h, cx) {
    var hw = new Float32Array(h);
    for (var y = 0; y < h; y++) {
      var sum = 0, n = 0;
      for (var s = -1; s <= 1; s += 2) {
        var found = 0;
        for (var d = 24; d <= 60; d++) {
          var x = cx + s * d; if (x < 0 || x > w - 1) break;
          var i = (y * w + x) * 4;
          if (src[i + 3] < ALPHA_MIN) { found = d; break; }
          if (isSleeveCream(src[i], src[i + 1], src[i + 2], src[i + 3])) { found = d - 1; break; }
          found = d;
        }
        if (found > 0) { sum += found; n++; }
      }
      hw[y] = n ? sum / n : 0;
    }
    /* 소매 시보리·소매에 닿은 행(57px 이상)은 버리고 바로 윗행 값으로 잇는다. */
    var out = new Float32Array(h), last = 51;
    for (y = 0; y < h; y++) {
      var v = hw[y];
      if (v <= 0 || v >= 57) v = last; else last = v;
      out[y] = v;
    }
    /* 3행 이동평균으로 행 사이 흔들림을 다듬는다. */
    var sm = new Float32Array(h);
    for (y = 0; y < h; y++) {
      sm[y] = (out[y > 0 ? y - 1 : 0] + out[y] + out[y < h - 1 ? y + 1 : h - 1]) / 3;
    }
    return sm;
  }

  function fillSheet(src, w, h) {
    /* 시트의 외곽선은 자주빛이 섞여 있다(원본 PNG부터). 2D 판에서는 어두운 선으로 보이지만
       구에 사상해 넓게 퍼지면 보라색 줄무늬로 보인다 → 같은 밝기의 어두운 갈색으로 바꿔 둔다. */
    var work = new Uint8ClampedArray(src.length);
    work.set(src);
    for (var k = 0; k < work.length; k += 4) {
      var r0 = work[k], g0 = work[k + 1], b0 = work[k + 2];
      if (work[k + 3] >= ALPHA_MIN && r0 > g0 + 18 && b0 > g0 + 6) {
        var L = 0.299 * r0 + 0.587 * g0 + 0.114 * b0;
        work[k] = Math.min(255, L * 1.45); work[k + 1] = Math.min(255, L * 1.05); work[k + 2] = Math.min(255, L * 0.72);
      }
    }
    src = work;
    /* 시트 가장자리에는 흰 배경과 섞인 밝은 테두리 픽셀(백테)이 alpha 255 로 남아 있다.
       그 픽셀을 행 채움에 쓰면 구 전체에 밝은 줄이 생기므로, 불투명 마스크를 안쪽으로 1px 깎는다. */
    var solid = new Uint8Array(w * h);
    for (var yy = 0; yy < h; yy++) for (var xx = 0; xx < w; xx++) if (work[(yy * w + xx) * 4 + 3] >= ALPHA_MIN) solid[yy * w + xx] = 1;
    for (yy = 0; yy < h; yy++) for (xx = 0; xx < w; xx++) {
      var p = yy * w + xx;
      if (!solid[p]) continue;
      if (xx === 0 || xx === w - 1 || yy === 0 || yy === h - 1 || !solid[p - 1] || !solid[p + 1] || !solid[p - w] || !solid[p + w]) work[p * 4 + 3] = 0;
    }
    /* 1px 깎기로도 남는 흰 테두리(밝고 채도 낮은 픽셀이 alpha 255로 경계에 붙어 있는 것 —
       머리카락 가닥 사이 경계 등)가 구에 사상되면 정수리에 밝은 조각으로 보인다.
       → 경계에서 3px 안쪽까지 보고, 밝고 채도 낮은 픽셀은 채움에서 빼서 안쪽 색으로 잇는다. */
    var edge = new Uint8Array(w * h), edge2 = new Uint8Array(w * h);
    for (yy = 0; yy < h; yy++) for (xx = 0; xx < w; xx++) {
      var pe = yy * w + xx;
      if (work[pe * 4 + 3] < ALPHA_MIN) continue;
      if (xx === 0 || xx === w - 1 || yy === 0 || yy === h - 1 ||
          work[(pe - 1) * 4 + 3] < ALPHA_MIN || work[(pe + 1) * 4 + 3] < ALPHA_MIN ||
          work[(pe - w) * 4 + 3] < ALPHA_MIN || work[(pe + w) * 4 + 3] < ALPHA_MIN) edge[pe] = 1;
    }
    for (var di2 = 0; di2 < 2; di2++) {
      edge2.set(edge);
      for (yy = 1; yy < h - 1; yy++) for (xx = 1; xx < w - 1; xx++) {
        var pd = yy * w + xx;
        if (!edge[pd]) continue;
        edge2[pd - 1] = 1; edge2[pd + 1] = 1; edge2[pd - w] = 1; edge2[pd + w] = 1;
      }
      edge.set(edge2);
    }
    for (yy = 1; yy < h - 1; yy++) for (xx = 1; xx < w - 1; xx++) {
      var pf = yy * w + xx;
      if (!edge[pf] || work[pf * 4 + 3] < ALPHA_MIN) continue;
      var fr = work[pf * 4], fg = work[pf * 4 + 1], fb = work[pf * 4 + 2];
      var fmn = Math.min(fr, fg, fb), fmx = Math.max(fr, fg, fb);
      if (fmn > 160 && (fmx - fmn) < 55) work[pf * 4 + 3] = 0;
    }
    var out = new Uint8ClampedArray(src.length);
    out.set(src);
    var has = new Uint8Array(h);
    for (var y = 0; y < h; y++) {
      var base = y * w * 4;
      var r = -1, g = -1, b = -1, x, i;
      for (x = 0; x < w; x++) {                       // 왼쪽 → 오른쪽
        i = base + x * 4;
        if (src[i + 3] >= ALPHA_MIN) { r = src[i]; g = src[i + 1]; b = src[i + 2]; has[y] = 1; }
        else if (r >= 0) { out[i] = r; out[i + 1] = g; out[i + 2] = b; out[i + 3] = 255; }
      }
      r = -1; g = -1; b = -1;
      for (x = w - 1; x >= 0; x--) {                  // 오른쪽 → 왼쪽 (앞쪽 빈 곳 채움)
        i = base + x * 4;
        if (src[i + 3] >= ALPHA_MIN) { r = src[i]; g = src[i + 1]; b = src[i + 2]; }
        else if (r >= 0) { out[i] = r; out[i + 1] = g; out[i + 2] = b; out[i + 3] = 255; }
      }
    }
    /* 통째로 빈 행(머리 위·아래)은 가장 가까운 내용 있는 행으로 */
    var lastGood = -1;
    for (y = 0; y < h; y++) {
      if (has[y]) { lastGood = y; continue; }
      if (lastGood >= 0) copyRow(out, lastGood, y, w);
    }
    lastGood = -1;
    for (y = h - 1; y >= 0; y--) {
      if (has[y]) { lastGood = y; continue; }
      if (lastGood >= 0) copyRow(out, lastGood, y, w);
    }
    return out;
  }
  function copyRow(buf, fromY, toY, w) {
    buf.copyWithin(toY * w * 4, fromY * w * 4, fromY * w * 4 + w * 4);
  }
  function clampRow(py) {
    var iy = Math.round(py);
    return iy < 0 ? 0 : (iy > 511 ? 511 : iy);
  }

  /* ── 머리: 등장방형(equirect) 투영 텍스처 베이크 ──
     THREE.SphereGeometry 의 기본 UV 규약 그대로:
       u → phi = u·2π,  x = -cos(phi)·sinθ,  z = sin(phi)·sinθ,  y = cosθ,  uv.y = 1 에서 꼭대기
     세 시트를 각도로 나눠 쓴다(2차 — 모두 정투영):
       |az| ≤ 55°    정면 시트(얼굴)      px = F_CX + dx·rxPx
       55~134°       옆 시트(옆머리·귀)    px = L_CX - sign(az)·dz·rzPx
       134°~         뒷면 시트(뒷머리)    px = B_CX - dx·rxPx
     (dx, dz = 구면의 x, z 성분 = sin(az)·sinθ, cos(az)·sinθ — 정투영 그대로라 시트 그림이
      늘어나지 않는다. 1차의 '실루엣 반폭 × sin(az)'은 sinθ가 빠져 위도에 따라 그림이
      늘어났고, 옆 시트의 LX 표는 행마다 계단처럼 바뀌어 관자놀이·정수리가 조각났다.)
     시트 실루엣 밖으로 나가지 않게 매끄럽게 다듬은 반폭(lim)으로 자르고, 경계는 교차 페이드.
     시트 픽셀은 쌍선형 보간, 텍셀당 SS×SS 슈퍼샘플링으로 눈·귀 외곽의 계단현상을 줄인다. */
  function bakeHead(front, back, left) {
    var W = HEAD_TEX_W, H = HEAD_TEX_H;
    var c = document.createElement('canvas'); c.width = W; c.height = H;
    var g = c.getContext('2d');
    var img = g.createImageData(W, H), o = img.data;
    var cy = HEAD.cy;
    var rxPx = HEAD.rx / K, rzPx = HEAD.rz / K;
    var limF = front.lim, limB = back.lim, limL = left.lim;
    var S_F = HEAD_S_F, FADE_F = HEAD_FADE_F, S_B = HEAD_S_B, FADE_B = HEAD_FADE_B;

    /* 경도(열): az = atan2(-cosφ, sinφ) 는 phi만의 함수 → 서브열마다 미리 계산 */
    var CW = W * SS;
    var cSx = new Float32Array(CW), cCz = new Float32Array(CW), cSgn = new Float32Array(CW);
    var cWF = new Float32Array(CW), cWS = new Float32Array(CW), cWB = new Float32Array(CW);
    for (var ci = 0; ci < CW; ci++) {
      var phi = (((ci + 0.5) / SS) / W) * Math.PI * 2;
      var az = Math.atan2(-Math.cos(phi), Math.sin(phi));
      var aaz = Math.abs(az);
      cSx[ci] = Math.sin(az); cCz[ci] = Math.cos(az); cSgn[ci] = cSx[ci] >= 0 ? 1 : -1;
      var wf, ws, wb;
      if (aaz <= S_F - FADE_F) { wf = 1; ws = 0; wb = 0; }
      else if (aaz < S_F + FADE_F) {
        var t0 = (aaz - (S_F - FADE_F)) / (2 * FADE_F); t0 = t0 * t0 * (3 - 2 * t0);
        wf = 1 - t0; ws = t0; wb = 0;
      } else if (aaz <= S_B - FADE_B) { wf = 0; ws = 1; wb = 0; }
      else if (aaz < S_B + FADE_B) {
        var t1 = (aaz - (S_B - FADE_B)) / (2 * FADE_B); t1 = t1 * t1 * (3 - 2 * t1);
        wf = 0; ws = 1 - t1; wb = t1;
      } else { wf = 0; ws = 0; wb = 1; }
      cWF[ci] = wf; cWS[ci] = ws; cWB[ci] = wb;
    }
    /* 위도(행): theta·dy·각 시트의 소스 행과 자름 한계 행 */
    var CH = H * SS;
    var rSt = new Float32Array(CH), rPyF = new Float32Array(CH), rPyB = new Float32Array(CH), rPyL = new Float32Array(CH);
    var rF = new Int32Array(CH), rB = new Int32Array(CH), rL = new Int32Array(CH), rTt = new Float32Array(CH);
    for (var ri = 0; ri < CH; ri++) {
      var theta = (((ri + 0.5) / SS) / H) * Math.PI;
      var st0 = Math.sin(theta), ct = Math.cos(theta);
      var wy = cy + ct * HEAD.ry;
      rSt[ri] = st0;
      rPyF[ri] = FEET_F - wy / K; rPyB[ri] = FEET_B - wy / K; rPyL[ri] = FEET_L - wy / K;
      rF[ri] = clampRow(rPyF[ri]); rB[ri] = clampRow(rPyB[ri]); rL[ri] = clampRow(rPyL[ri]);
      var tt = (ct - RH0) / (RH1 - RH0); tt = tt < 0 ? 0 : (tt > 1 ? 1 : tt); tt = tt * tt * (3 - 2 * tt);
      rTt[ri] = tt;
    }

    /* 시트 픽셀 쌍선형 보간(결과는 _r, _g, _b) */
    var _r = 0, _g = 0, _b = 0;
    function bil(sheet, px, py) {
      if (px < 0) px = 0; else if (px > 510) px = 510;
      if (py < 0) py = 0; else if (py > 510) py = 510;
      var x0 = px | 0, y0 = py | 0, fx = px - x0, fy = py - y0;
      var i00 = (y0 * 512 + x0) * 4, i10 = i00 + 4, i01 = i00 + 2048, i11 = i01 + 4;
      var w00 = (1 - fx) * (1 - fy), w10 = fx * (1 - fy), w01 = (1 - fx) * fy, w11 = fx * fy;
      _r = sheet[i00] * w00 + sheet[i10] * w10 + sheet[i01] * w01 + sheet[i11] * w11;
      _g = sheet[i00 + 1] * w00 + sheet[i10 + 1] * w10 + sheet[i01 + 1] * w01 + sheet[i11 + 1] * w11;
      _b = sheet[i00 + 2] * w00 + sheet[i10 + 2] * w10 + sheet[i01 + 2] * w01 + sheet[i11 + 2] * w11;
    }

    var inv = 1 / (SS * SS);
    for (var y = 0; y < H; y++) {
      for (var x = 0; x < W; x++) {
        var ar = 0, ag = 0, ab = 0;
        for (var sy = 0; sy < SS; sy++) {
          var ri2 = y * SS + sy;
          var st = rSt[ri2], dt = rTt[ri2];
          var pyF = rPyF[ri2], pyB = rPyB[ri2], pyL = rPyL[ri2];
          var rowF = rF[ri2], rowB = rB[ri2], rowL = rL[ri2];
          for (var sx2 = 0; sx2 < SS; sx2++) {
            var ci2 = x * SS + sx2;
            var wF = cWF[ci2], wS = cWS[ci2], wB = cWB[ci2];
            var dx = cSx[ci2] * st, dz = cCz[ci2] * st, sg = cSgn[ci2];
            var r0 = 0, g0 = 0, b0 = 0;
            if (wF > 0.001) {                                  // 정면 시트(정투영 + 매끈한 자름)
              var pxF = F_CX + dx * rxPx;
              if (dx >= 0) { if (pxF > F_CX + limF.R[rowF]) pxF = F_CX + limF.R[rowF]; }
              else { if (pxF < F_CX - limF.L[rowF]) pxF = F_CX - limF.L[rowF]; }
              bil(front, pxF, pyF);
              r0 += wF * _r; g0 += wF * _g; b0 += wF * _b;
            }
            if (wS > 0.001) {                                  // 옆 시트(정투영: 귀·옆머리가 제자리에)
              var pxL = L_CX - sg * dz * rzPx;
              if (pxL > L_CX + limL.R[rowL]) pxL = L_CX + limL.R[rowL];
              else if (pxL < L_CX - limL.L[rowL]) pxL = L_CX - limL.L[rowL];
              bil(left, pxL, pyL);
              r0 += wS * _r; g0 += wS * _g; b0 += wS * _b;
            }
            if (wB > 0.001) {                                  // 뒷면 시트(정투영, 좌우 반전)
              var pxB = B_CX - dx * rxPx;
              if (dx >= 0) { if (pxB < B_CX - limB.L[rowB]) pxB = B_CX - limB.L[rowB]; }
              else { if (pxB > B_CX + limB.R[rowB]) pxB = B_CX + limB.R[rowB]; }
              bil(back, pxB, pyB);
              r0 += wB * _r; g0 += wB * _g; b0 += wB * _b;
            }
            if (dt > 0) {                                      // 정수리: 머리카락 기본색으로 보간
              r0 += (HAIR_RGB[0] - r0) * dt; g0 += (HAIR_RGB[1] - g0) * dt; b0 += (HAIR_RGB[2] - b0) * dt;
            }
            ar += r0; ag += g0; ab += b0;
          }
        }
        var di = (y * W + x) * 4;
        o[di] = ar * inv; o[di + 1] = ag * inv; o[di + 2] = ab * inv; o[di + 3] = 255;
      }
    }
    g.putImageData(img, 0, 0);
    return c;
  }


  /* ── 몸통: 원통 언랩 텍스처 베이크 (앞 반구=정면 시트 몸판, 뒷 반구=뒷면 시트 몸판) ──
     CylinderGeometry(thetaStart = π) 규약: u=0 이 뒤 중심, u=0.5 가 앞 중심
       theta = π + u·2π,  x = r·sinθ,  z = r·cosθ
     옆 시트(걷는 옆모습)를 쓰면 앞을 휘두르는 소매·손이 몸통에 그려져 앞판이 갈라져
     보이고 같은 무늬가 가로로 반복됐다 → 몸통에는 옆 시트를 쓰지 않는다.
     정면·뒷면 시트의 후드티 몸판만, 행마다 잰 반폭(bodyHW)을 반지름으로 해서
     원통 둘레에 시트의 정투영(orthographic) 그대로 감는다: px = cx ± hw·sin(a). */
  function bakeTorso(front, back) {
    var W = TORSO_TEX_W, H = TORSO_TEX_H;
    var c = document.createElement('canvas'); c.width = W; c.height = H;
    var g = c.getContext('2d');
    var img = g.createImageData(W, H), o = img.data;
    var hwF = front.bodyHW, hwB = back.bodyHW;
    for (var y = 0; y < H; y++) {
      var vuv = 1 - (y + 0.5) / H;                          // 0 바닥 → 1 위
      var wy = TORSO.y0 + vuv * (TORSO.y1 - TORSO.y0);
      var pyF = FEET_F - wy / K, pyB = FEET_B - wy / K;
      var iyF = Math.round(pyF), iyB = Math.round(pyB);
      if (iyF < 0) iyF = 0; else if (iyF > 511) iyF = 511;
      if (iyB < 0) iyB = 0; else if (iyB > 511) iyB = 511;
      var hwRowF = hwF[iyF] || 51, hwRowB = hwB[iyB] || 51;
      for (var x = 0; x < W; x++) {
        var theta = Math.PI + ((x + 0.5) / W) * Math.PI * 2;
        var a = theta - Math.PI * 2;                         // -π..π, 0 = 앞 중심
        var sinA = Math.sin(a), aaz = Math.abs(a);
        var sgn = sinA >= 0 ? 1 : -1;
        var ixF, ixB, w = 0;
        if (aaz <= TORSO_A_F) {                              // 앞 반구: 정면 시트 몸판
          ixF = Math.round(F_CX + sinA * hwRowF); ixB = ixF;
        } else if (aaz >= TORSO_A_B) {                       // 뒷 반구: 뒷면 시트 몸판
          ixB = Math.round(B_CX - sinA * hwRowB); ixF = ixB; w = 1;
        } else {                                             // 옆 이음매: 앞·뒤 몸판 가장자리 안쪽을 교차 페이드
          var ts = sgn * 0.93;                           // 시트 몸판 먹선 바로 안쪽
          ixF = Math.round(F_CX + ts * hwRowF); ixB = Math.round(B_CX - ts * hwRowB);
          w = (aaz - TORSO_A_F) / (TORSO_A_B - TORSO_A_F); w = w * w * (3 - 2 * w);
        }
        if (ixF < 0) ixF = 0; else if (ixF > 511) ixF = 511;
        if (ixB < 0) ixB = 0; else if (ixB > 511) ixB = 511;
        var di = (y * W + x) * 4;
        if (w <= 0) {
          var siF = (iyF * 512 + ixF) * 4;
          o[di] = front[siF]; o[di + 1] = front[siF + 1]; o[di + 2] = front[siF + 2]; o[di + 3] = 255;
        } else if (w >= 1) {
          var siB = (iyB * 512 + ixB) * 4;
          o[di] = back[siB]; o[di + 1] = back[siB + 1]; o[di + 2] = back[siB + 2]; o[di + 3] = 255;
        } else {
          var sf = (iyF * 512 + ixF) * 4, sb = (iyB * 512 + ixB) * 4;
          o[di] = front[sf] + (back[sb] - front[sf]) * w;
          o[di + 1] = front[sf + 1] + (back[sb + 1] - front[sf + 1]) * w;
          o[di + 2] = front[sf + 2] + (back[sb + 2] - front[sf + 2]) * w;
          o[di + 3] = 255;
        }
      }
    }
    g.putImageData(img, 0, 0);
    return c;
  }

  /* ── 몸통 지오메트리: 위가 좁고 아래가 넓은 타원 단면 원통 ── */
  function makeTorsoGeometry(THREE) {
    var geo = new THREE.CylinderGeometry(1, 1, 1, 28, 4, true, Math.PI, Math.PI * 2);
    var pos = geo.attributes.position;
    for (var i = 0; i < pos.count; i++) {
      var t = pos.getY(i) + 0.5;                             // 0 바닥 → 1 위
      var rx = TORSO.rBotX + t * (TORSO.rTopX - TORSO.rBotX);
      var rz = TORSO.rBotZ + t * (TORSO.rTopZ - TORSO.rBotZ);
      pos.setXYZ(i, pos.getX(i) * rx, TORSO.y0 + t * (TORSO.y1 - TORSO.y0), pos.getZ(i) * rz);
    }
    pos.needsUpdate = true;
    geo.computeVertexNormals();
    return geo;
  }

  /* ── 3D 입체 인형 조립 ── */
  function create(opts) {
    var THREE = opts && opts.THREE;
    if (!THREE) throw new Error('KidBasic3D.create: THREE 가 필요합니다');
    var base = (opts && opts.basePath) || 'assets/';
    if (base.charAt(base.length - 1) !== '/') base += '/';
    var expression = (opts && opts.expression === 'smile') ? 'smile' : 'normal';

    var group = new THREE.Group();
    group.name = 'kid_basic_3d';

    /* 재질 */
    var mat = function (color) { return new THREE.MeshLambertMaterial({ color: color }); };
    var mHead = new THREE.MeshLambertMaterial({ color: 0xffffff });
    var mTorso = new THREE.MeshLambertMaterial({ color: 0xffffff });
    var mMint = mat(COL.hoodie), mMintTop = mat(COL.hoodieTop), mMintBot = mat(COL.hoodieBottom);
    var mCollar = mat(COL.collar), mSkin = mat(COL.hand), mSleeve = mat(COL.sleeve), mCuff = mat(COL.cuff);
    var mPants = mat(COL.pants), mBoot = mat(COL.boot), mSole = mat(COL.sole);
    var allMats = [mHead, mTorso, mMint, mMintTop, mMintBot, mCollar, mSkin, mSleeve, mCuff, mPants, mBoot, mSole];

    /* 1) 머리 */
    var headGeo = new THREE.SphereGeometry(1, 48, 32);
    headGeo.scale(HEAD.rx, HEAD.ry, HEAD.rz);
    var head = new THREE.Mesh(headGeo, mHead);
    head.position.y = HEAD.cy; head.name = 'kid_head';
    head.castShadow = false; head.receiveShadow = false;
    group.add(head);

    /* 2) 몸통 + 어깨 돔 + 밑면 */
    var torso = new THREE.Mesh(makeTorsoGeometry(THREE), mTorso);
    torso.name = 'kid_torso';
    group.add(torso);

    var shoulderGeo = new THREE.SphereGeometry(1, 24, 14);
    /* 어깨 돔: 몸통 윗테두리(열린 원통)보다 조금 넓혀 그 테두리를 완전히 덮는다 → 위에서 내려다봐도 틈이 없다 */
    shoulderGeo.scale(TORSO.rTopX + SHOULDER.grow, SHOULDER.ry, TORSO.rTopZ + SHOULDER.grow);
    var shoulders = new THREE.Mesh(shoulderGeo, mMintTop);
    shoulders.position.y = TORSO.y1 - SHOULDER.drop; shoulders.name = 'kid_shoulders';
    group.add(shoulders);

    var bottomGeo = new THREE.CircleGeometry(1, 28);
    bottomGeo.scale(TORSO.rBotX, TORSO.rBotZ, 1);
    bottomGeo.rotateX(Math.PI / 2);
    var bottom = new THREE.Mesh(bottomGeo, mMintBot);
    bottom.position.y = TORSO.y0 + 0.002;
    group.add(bottom);

    /* 3) 후드 고리(목 깃) + 목
       목 깃을 목 둘레에 딱 맞춰 내리고, 고리 안쪽 지름(0.075)을 목 반지름(0.084)보다 작게 해
       고리와 목 사이에 틈이 없다. 고리 아래쪽은 어깨 돔·몸통 속으로 파묻힌다. */
    var collarGeo = new THREE.TorusGeometry(COLLAR.R, COLLAR.tube, 12, 28);
    var collar = new THREE.Mesh(collarGeo, mCollar);
    collar.rotation.x = Math.PI / 2; collar.position.set(0, COLLAR.y, COLLAR.z);
    collar.name = 'kid_collar';
    group.add(collar);
    var neck = new THREE.Mesh(new THREE.CylinderGeometry(0.084, 0.090, 0.13, 16), mSkin);
    neck.position.y = 0.862;
    neck.name = 'kid_neck';
    group.add(neck);

    /* 4) 팔 (어깨 관절을 축으로 걸음 swings)
       팔은 어깨(몸통 윗각)보다 아래·바깥에서 시작해 몸통 옆을 따라 내려간다.
       소매는 크림색(살구색) 구라서 몸통 안에 파묻히면 후드티 앞을 뚫고 나온다 → 관절을 바깥으로
       옮기고 바깥으로 기울여(flare>0) 몸통 바깥에만 보이게 한다. */
    function makeArm(side) {                                 // side: +1 = 캐릭터 왼쪽(+X)
      var g = new THREE.Group();
      g.position.set(side * ARM.x, ARM.y, 0);
      var sleeve = new THREE.Mesh(new THREE.CapsuleGeometry(ARM.r, ARM.len, 6, 14), mSleeve);
      sleeve.position.y = -(ARM.len / 2 + ARM.r) + 0.004;
      g.add(sleeve);
      var cuff = new THREE.Mesh(new THREE.CylinderGeometry(ARM.r + 0.004, ARM.r + 0.004, 0.040, 14), mCuff);
      cuff.position.y = -(ARM.len + ARM.r) - 0.002;
      g.add(cuff);
      var hand = new THREE.Mesh(new THREE.SphereGeometry(0.048, 14, 10), mSkin);
      hand.position.set(0, -(ARM.len + ARM.r) - 0.048, 0.006);
      g.add(hand);
      g.rotation.z = side * ARM.flare;                       // 바깥으로 벌린다(+side 쪽이 바깥)
      g.userData.side = side;
      return g;
    }
    var armL = makeArm(1), armR = makeArm(-1);
    group.add(armL); group.add(armR);

    /* 5) 다리 + 부츠 */
    function makeLeg(side) {
      var g = new THREE.Group();
      g.position.set(side * 0.098, 0.44, 0);
      var pants = new THREE.Mesh(new THREE.CapsuleGeometry(0.072, 0.135, 6, 14), mPants);
      pants.position.y = -0.128;
      g.add(pants);
      var ankle = new THREE.Mesh(new THREE.CylinderGeometry(0.073, 0.079, 0.12, 14), mBoot);
      ankle.position.y = -0.292;
      g.add(ankle);
      var footGeo = new THREE.SphereGeometry(1, 16, 12);
      footGeo.scale(0.088, 0.066, 0.125);
      var foot = new THREE.Mesh(footGeo, mBoot);
      foot.position.set(0, -0.376, 0.036);
      g.add(foot);
      var soleGeo = new THREE.CylinderGeometry(0.084, 0.088, 0.028, 16);
      soleGeo.scale(1, 1, 1.42);
      var sole = new THREE.Mesh(soleGeo, mSole);
      sole.position.set(0, -0.428, 0.036);
      g.add(sole);
      g.userData.side = side;
      return g;
    }
    var legL = makeLeg(1), legR = makeLeg(-1);
    group.add(legL); group.add(legR);

    /* ── 텍스처 준비(비동기): 시트 3장(또는 4장) 로드 → 베이크 ── */
    var urls = {
      normal: base + SHEETS.normal,
      smile: base + SHEETS.smile,
      back: base + SHEETS.back,
      left: base + SHEETS.left
    };
    var sheetCache = {};
    function getSheet(u) {
      if (!sheetCache[u]) {
        var cx = (u === urls.back) ? B_CX : (u === urls.left ? L_CX : F_CX);   // 시트별 몸 중심 x
        var role = (u === urls.back) ? 'back' : (u === urls.left ? 'left' : 'front');
        sheetCache[u] = loadSheetPixels(u, cx, role);
      }
      return sheetCache[u];
    }
    var disposed = false;
    var handle = {
      group: group,
      is3D: true,
      expression: expression,
      ready: null,
      setExpression: setExpression,
      setPose: setPose,
      dispose: dispose,
      _sheets: sheetCache,     // 검증용(로드된 시트 픽셀 버퍼)
      info: { headTex: [HEAD_TEX_W, HEAD_TEX_H], torsoTex: [TORSO_TEX_W, TORSO_TEX_H], height: HEAD.cy + HEAD.ry - 0.0 }
    };

    function applyTextures(frontPx, backPx, leftPx) {
      if (disposed) return;
      var headCanvas = bakeHead(frontPx, backPx, leftPx);
      var torsoCanvas = bakeTorso(frontPx, backPx);
      var headTex = new THREE.CanvasTexture(headCanvas);
      headTex.colorSpace = THREE.SRGBColorSpace;
      headTex.anisotropy = 8;
      try { headTex.generateMipmaps = true; headTex.minFilter = THREE.LinearMipmapLinearFilter; } catch (e) {}
      var torsoTex = new THREE.CanvasTexture(torsoCanvas);
      torsoTex.colorSpace = THREE.SRGBColorSpace;
      torsoTex.anisotropy = 4;
      var oldH = mHead.map, oldT = mTorso.map;
      mHead.map = headTex; mHead.needsUpdate = true;
      mTorso.map = torsoTex; mTorso.needsUpdate = true;
      if (oldH && oldH.dispose) { try { oldH.dispose(); } catch (e) {} }
      if (oldT && oldT.dispose) { try { oldT.dispose(); } catch (e) {} }
    }

    function loadAndApply(expr) {
      var frontUrl = urls[expr] || urls.normal;
      return Promise.all([getSheet(frontUrl), getSheet(urls.back), getSheet(urls.left)])
        .then(function (arr) {
          applyTextures(arr[0], arr[1], arr[2]);
          return handle;
        });
    }

    function setExpression(expr) {
      expr = (expr === 'smile') ? 'smile' : 'normal';
      if (expr === handle.expression && mHead.map) return Promise.resolve(handle);
      handle.expression = expr;
      return loadAndApply(expr).catch(function (e) {
        console.warn('[kid_basic_3d] 표정 텍스처 실패 — 기본 유지', e);
        return handle;
      });
    }

    /* 걸음: 다리·팔을 교차로 흔든다. 서 있으면 부드럽게 제자리 */
    function setPose(state) {
      var moving = !!(state && state.moving);
      var ph = (state && state.walkPhase) || 0;
      var swing = moving ? Math.sin(ph) * 0.5 : 0;
      legL.rotation.x = swing; legR.rotation.x = -swing;
      armL.rotation.x = -swing * 0.7; armR.rotation.x = swing * 0.7;
      var breathe = moving ? 0 : Math.sin((state && state.t) || 0) * 0.006;
      group.scale.y = 1 + breathe;
    }

    function dispose() {
      disposed = true;
      try {
        group.traverse(function (o) { if (o.geometry && o.geometry.dispose) o.geometry.dispose(); });
        allMats.forEach(function (m) { if (m.map && m.map.dispose) m.map.dispose(); if (m.dispose) m.dispose(); });
      } catch (e) {}
      if (group.parent) group.parent.remove(group);
    }

    handle.ready = loadAndApply(expression).catch(function (e) {
      console.warn('[kid_basic_3d] 텍스처 준비 실패', e);
      return Promise.reject(e);
    });
    return handle;
  }

  global.KidBasic3D = {
    create: create,
    /* 테스트·검증용 노출 */
    _internals: { K: K, HEAD: HEAD, TORSO: TORSO, COL: COL, fillSheet: fillSheet, bakeHead: bakeHead, bakeTorso: bakeTorso,
      repairLeftFace: repairLeftFace, repairBackEars: repairBackEars, smoothLimit: smoothLimit, lfCut: lfCut }
  };
})(typeof window !== 'undefined' ? window : globalThis);
