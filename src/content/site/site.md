---
name: 정형민
description: 정형민의 포트폴리오. 지리학 전공, 공간 데이터 분석과 지도 서비스 개발 프로젝트를 문제·역할·기술 선택·어려움·결과·회고 순서로 정리했습니다.
links:
  github: https://github.com/caramelpopcornKHU
  tistory: https://caramelpopcorn.tistory.com/
  email: hyungmin3739@gmail.com
about:
  - 저는 공간데이터, 지도, GIS 개발자입니다. 게임학부에 재학하며 Java, C++, 이산수학, 자료구조, 컴퓨터 구조 등 개발에 대한 기본기를 쌓았고, 가상의 게임을 창조하는 것보다 현실의 문제를 해결하는 학문에 관심이 생겨 공간정보와 GIS를 다루는 경희대학교 지리학과에 편입했습니다.
  - 지리학과에서는 여러 GIS 툴과 Python, R을 사용하여 공간 통계 및 데이터 분석을 진행했습니다. 공간 데이터를 다룰 수 있게 되니 공간 데이터를 활용한 서비스에 다시 흥미가 생겨 LX 공간정보 개발자 과정을 수료했고, 현재는 지도 서비스, 대규모 공간 정보 처리, HD Map 기술 등을 AI와 함께 분석하고 만들어 나가고 있습니다.
timeline:
  - period: 2019.03 – 2021.02
    kind: edu
    title: 게임학부 수료
  - period: 2021.03 – 2025.08
    kind: edu
    title: 경희대학교 지리학과 편입·졸업
  - period: 2023 가을학기
    kind: project
    title: 제주도를 대상으로한 토지피복분류
    detail: "[원격탐사활용] 수업의 개인 최종 과제"
    project: p01-landsat-landcover
  - period: "2024.06"
    kind: award
    title: 대한지리학회 청년 학술대회 포스터 공모전 우수상
    detail: 서울시 노인수요시설 포스터
    project: p02-seoul-senior-2sfca
  - period: "2024.08"
    kind: project
    title: 머신러닝을 활용한 교통수단 선택 예측
    detail: 공간정보·주소정보 부트캠프 팀 프로젝트
    project: p03-mobility-choice-ml
  - period: "2024.08"
    kind: award
    title: 제1회 공간정보·주소정보·파이썬 프로그래밍 우수상
    detail: 학과 내 부트캠프 프로젝트
  - period: 2024 가을학기
    kind: project
    title: 풍납 백제 문화공원을 대상으로 드론 및 3D 모델링 시각화
    detail: "[지리정보기술의 적용] 수업의 드론 활용 팀 프로젝트"
    project: p04-drone-3d-modeling
  - period: 2025.03 – 2025.06
    kind: project
    title: GEO-SOM 알고리즘을 활용한 서울시 건축물 군집 프로젝트
    detail: "[GIS 프로젝트] 수업의 3인 팀 프로젝트 팀장"
    project: p05-geosom-retrospective
  - period: 2025.06 – 2025.11
    kind: edu
    title: LX 공간정보 응용소프트웨어 전문가 양성과정
    detail: 832시간 수료
  - period: 2025.09 – 2025.11
    kind: project
    title: 아이119 - 소아 응급실 안내 앱
    detail: 개발자 과정 최종 프로젝트 6인 팀 프로젝트 팀장
    project: p06-child119
  - period: "2025.11"
    kind: award
    title: LX 공간정보 응용SW 전문가 양성과정 공로상
certs:
  - ADsP (2025.03)
  - TOEIC 890 (2025.01)
  - OPIC IH (2026.03)
skills:
  - group: 언어
    items:
      - name: Python
        note: 데이터 전처리, 군집·분류 모델, LLM 판정 파이프라인, FastAPI 자동화 서버
        projects: [p03-mobility-choice-ml, p05-geosom-retrospective, p06-child119]
      - name: R
        note: 시설 데이터 정제, 브이월드 API 지오코딩
        projects: [p02-seoul-senior-2sfca]
      - name: Kotlin
        note: 안드로이드 길 안내 화면(카카오내비 SDK)
        projects: [p06-child119]
      - name: Java, C/C++
        note: 게임학부와 LX 과정에서 학습
        projects: []
  - group: 공간 분석·GIS
    items:
      - name: QGIS
        note: 커널밀도, 2SFCA 버퍼·clip·필드 계산
        projects: [p02-seoul-senior-2sfca]
      - name: GeoDa
        note: 전역 Moran's I (25개 자치구, 역거리 가중치)
        projects: [p02-seoul-senior-2sfca]
      - name: ArcGIS
        note: LISA(국지 군집), 원격탐사 전처리
        projects: [p02-seoul-senior-2sfca, p01-landsat-landcover]
      - name: Erdas Imagine
        note: 감독분류(Minimum Distance), 무감독분류(ISODATA), 오차행렬·Kappa
        projects: [p01-landsat-landcover]
      - name: 2SFCA 접근성 분석
        note: 노인 인구 대비 시설 접근성 계산
        projects: [p02-seoul-senior-2sfca]
      - name: GeoServer · PostGIS
        note: GeoServer 클라우드 VM 설치·배포·설정, 공간 데이터 서빙
        projects: [p06-child119]
      - name: Google Colab & Jupyter
        note: 데이터 분석 및 ML 프로젝트
        projects: [p05-geosom-retrospective]
  - group: 데이터 분석·ML
    items:
      - name: pandas · numpy · scikit-learn
        note: 로지스틱 회귀·SVM·랜덤 포레스트 분류
        projects: [p03-mobility-choice-ml, p05-geosom-retrospective]
      - name: K-Means · Gap Statistic · GEO-SOM
        note: 서울 건물 42만 동 군집화
        projects: [p05-geosom-retrospective]
  - group: 백엔드·인프라
    items:
      - name: MongoDB
        note: 외부 API의 데이터 레이크
        projects: [p06-child119]
      - name: PostgreSQL
        note: RDB 및 대규모 공간정보 저장 및 GiST 인덱싱
        projects: [p06-child119]
      - name: Google Cloud Platform
        note: 클라우드 VM을 활용한 파이썬 스크립트 cron 작업
        projects: [p06-child119]
---
