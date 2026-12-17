---
title: 풍납 백제 문화공원을 대상으로 드론 및 3D 모델링 시각화
summary: "[지리정보기술의 적용] 수업에서 드론을 활용한 모델링 프로젝트를 진행했습니다. 풍납동 백제 문화공원은 백제 마을 유적 자리에 있지만 평범한 동네 공원처럼 쓰이고 있어, 드론 매핑과 LiDAR 스캔으로 옛 집터 복원 프로젝트를 진행했습니다."
lede: "서울 송파구의 풍납 백제 문화공원은 복원 가옥 몇 채가 있는 평범한 동네 공원처럼 쓰이고 있었습니다. 드론 사진과 아이폰 LiDAR로 공원과 유물을 3D 모델로 만들고, 가옥과 토기 모델을 옛 집터 위치에 놓아 마을 모습을 3D 장면으로 보여 준 3인 수업 프로젝트입니다."
did: "3인 팀. 아이폰 LiDAR 스캔과 가옥 주위 궤도 비행을 제안·수행, Unity 장면 단독 구성"
covers:
  - src: /images/p04/cesium-aerial.jpg
    alt: "웹 3D 지도에서 본 공원 조감 장면. 복원 가옥 여러 채가 공원 위에 배치되어 있다"
    caption: "드론 사진으로 만든 공원 3D 모델 위에 가옥 모델을 배치한 장면."
code: P04
short: 드론 3D 모델링
period: 2024 가을학기
kind: 수업 프로젝트 (지리정보기술의 적용)
team: 3인
role: 아이폰 LiDAR 스캔과 궤도 비행 제안·수행, Unity 장면 구성. 비행 계획·Pix4D 처리·Cesium 배치는 팀 공동
stack: [DJI Mavic 2 Pro, Pix4Dcapture, Pix4Dmapper, iPhone 14 Pro LiDAR, MeshLab, Cesium ion, Unity]
featured: false
order: 4
badge: ""
links: {}
---

## 방치된 백제 유적 공원

풍납 백제 문화공원은 백제 시대 마을 유적 자리에 있는 공원으로, 개장 때는 주변 생활환경 개선을 기대했습니다. 그런데 답사해 보니 복원 가옥 몇 채가 있는 평범한 동네 소공원처럼 쓰이고 있었습니다. 그래서 이 자리에 있었던 마을의 모습을 3D 장면으로 되살려 보기로 했습니다.

## 1단계. 드론으로 공원 바닥을 3D로

드론(DJI Mavic 2 Pro)을 격자 경로로 자동 비행시키며 공원을 촬영했고, 사진 중복도는 종 80%, 횡 70%로 설정했습니다. 비행 고도 45m는 공원을 둘러싼 아파트 높이를 고려해 정했습니다.

이 사진을 Pix4D로 처리해 공원 약 2ha의 3D 모델을 만들고, 필요한 영역만 잘라 바닥(베이스맵)으로 썼습니다.

<figure class="fig">
<img src="/images/p04/pix4d-processing.jpg" alt="Pix4D 처리 화면. 바둑판 비행으로 촬영한 위치가 위쪽에 줄지어 표시되고 아래에 공원 3D 모델이 보인다" loading="lazy" />
<figcaption>드론 사진으로 계산한 공원 3D 모델. 위쪽에 줄지어 있는 점들이 사진을 찍은 위치입니다.</figcaption>
</figure>

## 2단계. 작은 유물은 아이폰 LiDAR로

작은 대상은 가까이서 스캔하는 편이 낫겠다고 보고 제 아이폰 14 Pro로 토기와 복원 가옥을 스캔했습니다. 토기는 잘 나왔지만, 가옥은 손에 들고 땅에서 스캔하다 보니 지붕을 찍을 수 없어 모델이 엉성했습니다.

## 3단계. 지붕이 안 찍혀, 가옥 주위를 도는 비행으로

그래서 드론이 가옥 한 채를 중심으로 원을 그리며 도는 궤도 비행(POI 비행)을 제안했습니다. 15m 높이에서 원형으로 돌며 25장을 찍었고, 이 사진으로 만든 모델을 가옥 모델로 썼습니다.

<figure class="fig">
<img src="/images/p04/poi-orbit-app.jpg" alt="드론 비행 앱의 궤도 비행 설정 화면. 비행 높이 15m, 촬영 이미지 25장" loading="lazy" />
<figcaption>궤도 비행 설정 화면. 가옥을 중심으로 원을 그리며 15m 높이에서 25장을 찍도록 설정했습니다.</figcaption>
</figure>

## 4단계. 옛 집터 위치에 배치하기

바닥 모델 위 옛 집터 위치에 가옥과 토기 모델을 놓았습니다. 처음에는 Cesium에 올렸는데, 모델 위치를 세밀하게 조정하기 번거로워 Unity에 같은 모델을 올려 직접 움직이며 장면을 구성했습니다.

<div class="fig-pair">
<figure>
<img src="/images/p04/cesium-aerial.jpg" alt="웹 3D 지도에서 본 공원 조감 장면. 복원 가옥 여러 채가 공원 위에 배치되어 있다" loading="lazy" />
<figcaption>Cesium(웹 3D 지도)에 배치한 장면.</figcaption>
</figure>
<figure>
<img src="/images/p04/unity-aerial.jpg" alt="Unity 장면. 공원 바닥 모델 위에 가옥 모델이 배치되어 있다" loading="lazy" />
<figcaption>Unity에 배치한 장면.</figcaption>
</figure>
</div>

## 결과

- 공원 약 2ha의 3D 모델 위에 가옥·토기 모델을 옛 집터 위치에 놓은 장면을 Cesium과 Unity로 만들었습니다.
