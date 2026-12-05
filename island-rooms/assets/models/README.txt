고양이·강아지 모델 (miralush island-rooms 적용)
================================================

이 폴더는 `island-rooms/index.html` 한 장과 동물 모델 8개로 이루어져 있다.
저장소에 넣을 때는 index.html 을 사이트 루트에, 모델은 `assets/models/` 아래에 두면
페이지가 참조하는 상대 경로(`assets/models/<파일 이름>`)와 그대로 맞는다.
(모델을 index.html 과 같은 폴더에 두더라도 페이지가 파일 이름만으로 한 번 더 찾는다.)

※ 2026-12-05: 방마다 네 마리가 서로 다른 동물이 되도록 모델을 늘렸다.
   고양이 방 — cat_quaternius_chibi / cat_quaternius_cubeworld / cat_kenney_cubepets / cat_vuena(방석)
   강아지 방 — dog_quaternius_cubeworld / dog_quaternius_shiba / dog_quaternius_husky / dog_quaternius_pug(밥그릇)
   출처·라이선스는 ../CREDITS.md 참고. cat_kenney_cubepets.glb 는 원래 밖의 colormap.png 를
   따로 읽는 파일이라, 텍스처를 GLB 안에 넣어 한 파일로 받게 해 두었다.


[페이지에 반영한 내용]
· 고양이 방: 마리마다 다른 모델 네 개. 세 마리는 방 안 커브를 걸으며 walk/run,
  네 번째(Vuena)는 방석 위에서 sit, 밤이면 창가 러그로 옮겨 잔다.
· 강아지 방: 마리마다 다른 모델 네 개. 세 마리는 커브를 걸으며 walk/gallop,
  네 번째(퍼그)는 밥그릇 앞에서 Idle, 밤이면 담요 위로 옮겨 잔다.
· 모델마다 원래 크기가 달라(높이 1.7~3.2) 배율을 자리마다 따로 주고(고양이 0.42~0.46,
  강아지 0.30~0.54), 발끝은 모델을 놓은 뒤 경계상자로 방바닥에 맞춘다.
· 클립 이름이 모델마다 달라 pickClip 이 뜻으로 고른다(walk·gallop·idle·sit·eat…).
· 모델이 늦거나 실패하면 그 자리의 블록 동물이 그대로 남는다(페이지가 비지 않음).
· prefers-reduced-motion 이면 모델은 자리만 잡고 애니메이션·이동을 멈춘다.
· 페이지 아래 출처 표기에 강아지 모델 줄(Quaternius · CC0)을 같은 양식으로 더했다.


[고양이 모델 — 기존 파일 그대로, 수정하지 않음]
파일: cat_vuena.glb (942,024 bytes)
sha256: 326acc214d5f700940df3313647464a5a74356c96eb412d4c841de0e8cbb1d6e

출처: Vuena — "Free Low-Poly Animals (CC0): rigged cat, fox and owl"
      https://github.com/Vuena/free-low-poly-animals-cc0
      (GLB/animal_cat.glb, 2026-12-04 내려받음)
      소개 페이지: https://vuena.itch.io/blocky-pets-free

라이선스: CC0 1.0 Universal (퍼블릭 도메인) — 저장소의 LICENSE 파일 참고.
          상업적 이용 가능, 크레딧 의무 없음(페이지에는 출처를 밝혀 둠).

구성: 19-bone 리깅, 30fps 클립 12개 (idle, idle_alt, walk, run, jump, eat,
      sit, sleep, attack, call, hit, death), 2048px 알베도/ORM 텍스처 내장.
      LOD0(7,188 tri)와 LOD1(2,452 tri) 두 메시가 한 파일에 들어 있어
      페이지에서는 LOD1 메시를 숨기고 LOD0만 쓴다.

이 파일은 사이트에 이미 있는 것과 바이트 단위로 같다(위 sha256 동일).
이 폴더만 따로 열어 확인할 수 있도록 사본을 함께 두었을 뿐이고,
저장소에 다시 올릴 필요는 없다.


[강아지 모델 — 새로 받은 파일]
파일: dog_quaternius_cubeworld.glb (296,880 bytes)
sha256: 4beaff05eca771dab58479316e410a721e5c04660169e5b6e231839855bbec2d

출처: Quaternius — "Cube World Kit" 의 Dog
      받은 곳: https://poly.pizza/m/2kUk0QqpCg
               (2026-12-05 내려받음 — Quaternius 본인이 올린 모델 페이지)
      원본 팩: https://quaternius.com/packs/cubeworldkit.html
               (Cube World Kit, 2023-08, 모델 108점 / 애니메이션·텍스처 포함)
      원본 팩 표기: License CC0 — "free to use in personal and commercial projects"

라이선스: CC0 1.0 Universal (퍼블릭 도메인)
          모델 페이지 표기: "Public Domain (CC0)"
          전문: https://creativecommons.org/publicdomain/zero/1.0/
          상업적 이용 가능, 크레딧 의무 없음(페이지에는 출처를 밝혀 둠).

구성: 16-bone 리깅 (All, Body, Head, Tail, FrontLeg.L/.R, BackLeg.L/.R 등),
      단일 메시 3,604 tri, 512×512 알베도 아틀라스(Atlas.png) 한 장 내장, LOD 없음.
      애니메이션 클립 8개 — 클립 이름 앞에 "AnimalArmature|AnimalArmature|AnimalArmature|"
      접두사가 붙어 있다:
        Walk (0.83s) · Run (0.50s) · Idle (6.67s) · Idle_Eating (3.33s) ·
        Jump_Start (0.25s) · Jump_Loop (1.00s) · Headbutt (0.63s) · Death (0.88s)
      모델 원점(0,0,0)이 발끝보다 약 0.021(모델 1배 기준) 아래에 있어,
      페이지에서는 그만큼 살짝 들어 올려 방바닥에 발을 맞춘다.
      파일 표기 생성 도구: FBX2glTF v0.9.7

이 파일은 수정하지 않고 원본 그대로 둔다.
