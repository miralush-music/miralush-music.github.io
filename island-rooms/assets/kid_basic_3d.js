/* ════════════════════════════════════════════════════════════════════════
   kid_basic 3D 입체 캐릭터 (2026-12-20)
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
  var TORSO = { y0: 0.366, y1: 0.868, rTopX: 0.212, rBotX: 0.276, rTopZ: 0.150, rBotZ: 0.196 };
  var SEAM = 55 * Math.PI / 180;      // 머리: 정면 시트를 쓰는 좌우 각도(±55°), 그 밖은 옆/뒤 시트
  var SEAM_T_F = 64 * Math.PI / 180;  // 몸통: 정면 시트(±64°), 그 바깥은 옆 시트 → 뒤 시트
  var SEAM_T_B = 116 * Math.PI / 180;
  /* 머리 꼭대기(모발 정수리): 2D 시트의 정수리 끝줄은 가는 머리카락 한 올이라 구에 사상하면
     줄무늬가 생긴다. dy가 RH0~RH1 사이에서 시트 픽셀 → 머리카락 기본색으로 부드럽게 바꾼다. */
  var RH0 = 0.75, RH1 = 0.93, HAIR_RGB = [90, 64, 40];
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
  function loadSheetPixels(url) {
    return new Promise(function (resolve, reject) {
      var img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = function () {
        try {
          var c = document.createElement('canvas'); c.width = 512; c.height = 512;
          var g = c.getContext('2d', { willReadFrequently: true });
          g.drawImage(img, 0, 0, 512, 512);
          resolve(fillSheet(g.getImageData(0, 0, 512, 512).data, 512, 512));
        } catch (e) { reject(e); }
      };
      img.onerror = function () { reject(new Error('kid_basic_3d: 이미지 실패 ' + url)); };
      img.src = url;
    });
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

  /* ── 머리: 등장방형(equirect) 투영 텍스처 베이크 ──
     THREE.SphereGeometry 의 기본 UV 규약 그대로:
       u → phi = u·2π,  x = -cos(phi)·sinθ,  z = sin(phi)·sinθ,  y = cosθ,  uv.y = 1 에서 꼭대기 */
  function bakeHead(front, back, left) {
    var W = HEAD_TEX_W, H = HEAD_TEX_H;
    var c = document.createElement('canvas'); c.width = W; c.height = H;
    var g = c.getContext('2d');
    var img = g.createImageData(W, H), o = img.data;
    var rxPx = HEAD.rx / K, ryPx = HEAD.ry / K, rzPx = HEAD.rz / K, cy = HEAD.cy;
    for (var y = 0; y < H; y++) {
      var vuv = 1 - (y + 0.5) / H;
      var theta = (1 - vuv) * Math.PI;
      var st = Math.sin(theta), ct = Math.cos(theta);
      for (var x = 0; x < W; x++) {
        var phi = ((x + 0.5) / W) * Math.PI * 2;
        var dx = -Math.cos(phi) * st, dy = ct, dz = Math.sin(phi) * st;
        var az = Math.atan2(dx, dz), aaz = Math.abs(az);
        var sheet, px, py;
        var wy = cy + dy * HEAD.ry;
        if (aaz <= SEAM) {                                   // 정면(얼굴)
          sheet = front; px = F_CX + dx * rxPx; py = FEET_F - wy / K;
        } else if (aaz >= Math.PI - SEAM) {                  // 뒷머리
          sheet = back; px = B_CX - dx * rxPx; py = FEET_B - wy / K;
        } else {                                             // 옆머리 · 귀 (왼쪽 시트, 오른쪽은 좌우 반전)
          sheet = left; px = L_CX - (dx >= 0 ? 1 : -1) * dz * rzPx; py = FEET_L - wy / K;
        }
        var ix = px | 0; if (ix < 0) ix = 0; else if (ix > 511) ix = 511;
        var iy = py | 0; if (iy < 0) iy = 0; else if (iy > 511) iy = 511;
        var si = (iy * 512 + ix) * 4, di = (y * W + x) * 4;
        var r0 = sheet[si], g0 = sheet[si + 1], b0 = sheet[si + 2];
        if (dy > RH0) {                                      // 정수리: 머리카락 기본색으로 보간
          var tt = (dy - RH0) / (RH1 - RH0); if (tt > 1) tt = 1;
          tt = tt * tt * (3 - 2 * tt);
          r0 = r0 + (HAIR_RGB[0] - r0) * tt; g0 = g0 + (HAIR_RGB[1] - g0) * tt; b0 = b0 + (HAIR_RGB[2] - b0) * tt;
        }
        o[di] = r0; o[di + 1] = g0; o[di + 2] = b0; o[di + 3] = 255;
      }
    }
    g.putImageData(img, 0, 0);
    return c;
  }

  /* ── 몸통: 원통 언랩 텍스처 베이크 (앞 시트/뒤 시트를 좌우 대칭으로) ──
     CylinderGeometry(thetaStart = π) 규약: u=0 이 뒤 중심, u=0.5 가 앞 중심
       theta = π + u·2π,  x = r·sinθ,  z = r·cosθ */
  function bakeTorso(front, back, left) {
    var W = TORSO_TEX_W, H = TORSO_TEX_H;
    var c = document.createElement('canvas'); c.width = W; c.height = H;
    var g = c.getContext('2d');
    var img = g.createImageData(W, H), o = img.data;
    for (var y = 0; y < H; y++) {
      var vuv = 1 - (y + 0.5) / H;                          // 0 바닥 → 1 위
      var wy = TORSO.y0 + vuv * (TORSO.y1 - TORSO.y0);
      var rx = TORSO.rBotX + vuv * (TORSO.rTopX - TORSO.rBotX);
      var rz = TORSO.rBotZ + vuv * (TORSO.rTopZ - TORSO.rBotZ);
      for (var x = 0; x < W; x++) {
        var theta = Math.PI + ((x + 0.5) / W) * Math.PI * 2;
        var X = rx * Math.sin(theta), Z = rz * Math.cos(theta);
        var az = Math.atan2(X, Z), aaz = Math.abs(az);
        var sheet, px, py;
        if (aaz <= SEAM_T_F) {                               // 앞면
          sheet = front; px = F_CX + X / K; py = FEET_F - wy / K;
        } else if (aaz >= SEAM_T_B) {                        // 뒷면
          sheet = back;  px = B_CX - X / K; py = FEET_B - wy / K;
        } else {                                             // 옆면 (왼쪽 시트, 오른쪽은 좌우 반전)
          sheet = left;  px = L_CX - (X >= 0 ? 1 : -1) * Z / K; py = FEET_L - wy / K;
        }
        var ix = px | 0; if (ix < 0) ix = 0; else if (ix > 511) ix = 511;
        var iy = py | 0; if (iy < 0) iy = 0; else if (iy > 511) iy = 511;
        var si = (iy * 512 + ix) * 4, di = (y * W + x) * 4;
        o[di] = sheet[si]; o[di + 1] = sheet[si + 1]; o[di + 2] = sheet[si + 2]; o[di + 3] = 255;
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
    shoulderGeo.scale(TORSO.rTopX + 0.006, 0.085, TORSO.rTopZ + 0.008);
    var shoulders = new THREE.Mesh(shoulderGeo, mMintTop);
    shoulders.position.y = TORSO.y1 - 0.028; shoulders.name = 'kid_shoulders';
    group.add(shoulders);

    var bottomGeo = new THREE.CircleGeometry(1, 28);
    bottomGeo.scale(TORSO.rBotX, TORSO.rBotZ, 1);
    bottomGeo.rotateX(Math.PI / 2);
    var bottom = new THREE.Mesh(bottomGeo, mMintBot);
    bottom.position.y = TORSO.y0 + 0.002;
    group.add(bottom);

    /* 3) 후드 고리 + 목 */
    var collarGeo = new THREE.TorusGeometry(0.144, 0.042, 10, 26);
    var collar = new THREE.Mesh(collarGeo, mCollar);
    collar.rotation.x = Math.PI / 2; collar.position.set(0, 0.834, 0.006);
    group.add(collar);
    var neck = new THREE.Mesh(new THREE.CylinderGeometry(0.082, 0.088, 0.13, 16), mSkin);
    neck.position.y = 0.862;
    group.add(neck);

    /* 4) 팔 (어깨를 축으로 걸음 swings) */
    function makeArm(side) {                                 // side: +1 = 캐릭터 왼쪽(+X)
      var g = new THREE.Group();
      g.position.set(side * 0.205, 0.775, 0);
      var sleeve = new THREE.Mesh(new THREE.CapsuleGeometry(0.058, 0.205, 6, 14), mSleeve);
      sleeve.position.y = -0.158;
      g.add(sleeve);
      var cuff = new THREE.Mesh(new THREE.CylinderGeometry(0.062, 0.062, 0.042, 14), mCuff);
      cuff.position.y = -0.305;
      g.add(cuff);
      var hand = new THREE.Mesh(new THREE.SphereGeometry(0.054, 14, 10), mSkin);
      hand.position.set(0, -0.358, 0.006);
      g.add(hand);
      g.rotation.z = -side * 0.14;                           // 살짝 바깥으로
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
      if (!sheetCache[u]) sheetCache[u] = loadSheetPixels(u);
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
      info: { headTex: [HEAD_TEX_W, HEAD_TEX_H], torsoTex: [TORSO_TEX_W, TORSO_TEX_H], height: HEAD.cy + HEAD.ry - 0.0 }
    };

    function applyTextures(frontPx, backPx, leftPx) {
      if (disposed) return;
      var headCanvas = bakeHead(frontPx, backPx, leftPx);
      var torsoCanvas = bakeTorso(frontPx, backPx, leftPx);
      var headTex = new THREE.CanvasTexture(headCanvas);
      headTex.colorSpace = THREE.SRGBColorSpace;
      headTex.anisotropy = 4;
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
    _internals: { K: K, HEAD: HEAD, TORSO: TORSO, COL: COL, fillSheet: fillSheet, bakeHead: bakeHead, bakeTorso: bakeTorso }
  };
})(typeof window !== 'undefined' ? window : globalThis);
