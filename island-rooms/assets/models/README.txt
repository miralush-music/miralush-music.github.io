고양이·강아지 모델 (miralush island-rooms 적용)
================================================

이 폴더는 `island-rooms/index.html` 한 장과 동물 모델 8개로 이루어져 있다.
저장소에 넣을 때는 index.html 을 사이트 루트에, 모델은 `assets/models/` 아래에 두면
페이지가 참조하는 상대 경로(`assets/models/<파일 이름>`)와 그대로 맞는다.

※ 2026-12-05: 성훈 님이 고른 귀여운 모델 8종으로 전부 교체했다(모두 CC0 1.0).
   고양이 방 — cat_1_chibi_toy_cat_vuena(러그를 걷는다) / cat_2_cute_kitten_white_mint(방석)
               / cat_3_black_cat_mint(오른쪽 방석) / cat_4_sleeping_curled_cat_mint(캣타워 판 위)
   강아지 방 — dog_01_cartoon_dog(개집 앞) / dog_02_corgi_cartoon(긴 의자 끝)
               / dog_03_golden_puppy(창가) / dog_04_cartoon_puppy(러그 가운데)
   출처·라이선스는 ../CREDITS.md 참고.
   이전 모델(cat_vuena · cat_quaternius_chibi/cubeworld · cat_kenney_cubepets ·
   dog_quaternius_cubeworld/shiba/husky/pug)은 파일만 남겨 두고 페이지에서 쓰지 않는다.


[페이지에 반영한 내용]
· 고양이 방: 첫째 Vuena 치비 고양이만 애니메이션 클립(13개)이 있어 러그를 걸으며 walk·idle 을
  오간다. 나머지 셋(Mint 정적 모델)은 방석과 캣타워 판 위에 고정하고, 검은 고양이는 밤이면
  창가 러그로 옮겨 앉는다.
· 강아지 방: 네 마리 모두 Mint 정적 모델이라 걷지 않고 개집 앞·긴 의자 끝·창가·러그 가운데에
  선다. 치비 강아지는 밤이면 담요 위로 옮겨 앉는다.
· 정적 모델은 애니메이션 믹서를 만들지 않는다(clips.length 가드). 움직임은 숨쉬기(아주 작은
  배율 변화)와 방 안 빛·시간대 변화로 준다.
· 모델마다 원래 크기가 달라(높이 0.56~1.91) 배율을 자리마다 따로 주고(고양이 0.33~1.08,
  강아지 0.55~0.59 · 목표 키 고양이 약 0.62 m, 강아지 약 1.0 m), 발끝은 모델을 놓은 뒤
  경계상자로 방바닥에 맞춘다.
· Vuena 고양이는 LOD0/LOD1 메시가 함께 들어 있어 LOD1 을 숨긴다.
· 모델이 늦거나 실패하면 그 자리의 블록 동물이 그대로 남는다(페이지가 비지 않음).
· prefers-reduced-motion 이면 모델은 자리만 잡고 애니메이션·이동을 멈춘다.
· 페이지 아래 출처 표기를 새 모델(Vuena · Mint · CC0)로 바꿨다.


[텍스처 크기]
새 모델 8종은 2048² 텍스처를 3장씩 들고 있어(11.9 MB) 그대로 올리면 휴대폰에서 무겁다.
지오메트리·UV·애니메이션은 원본 그대로 두고 텍스처만 다시 인코딩했다.
  · 알베도 1024² (JPEG q88 / PNG) · 노멀 512² (JPEG q92, 서브샘플링 없음) · ORM 512²
  · 합계 11.9 MB → 6.3 MB, 모델당 텍스처 메모리 약 4.5 MB(밉맵 포함)
  · GLB `asset.extras.texturesResizedBy` 에 이 사실을 적어 두었다.
