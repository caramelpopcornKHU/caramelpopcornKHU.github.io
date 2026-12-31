# 포트폴리오 깃블로그

Astro 정적 사이트. 배포 대상은 GitHub Pages 사용자 사이트 `caramelpopcornKHU.github.io`.

## 콘텐츠 원천 (이중 관리 금지)
문구 원천은 별도 저장소에서 관리하고 `npm run sync`로 가져온다. `src/content/`와 `public/images/`는 동기화된 복사본이므로 **여기서 직접 고치지 않는다.** 원천 경로는 `.env`의 `KB_PUBLIC`(레포에 포함하지 않음).

```bash
npm run sync     # 원천 → src/content (공개 금지 표현·이미지 alt 검사, 걸리면 중단)
npm run dev      # http://localhost:4321
npm run build    # dist/ 생성
npm run preview  # 빌드 결과 미리보기
```

## 구조
- `src/pages/index.astro`: Hero / Projects(featured 상단) / Skills / About(타임라인) / Contact
- `src/pages/projects/[id].astro`: 프로젝트 상세 (맨 위 한눈 요약 → 진행 순서 → 결과 → 한계)
- `src/layouts/Base.astro`: SEO·OG·JSON-LD, 다크모드(저장된 선택, 없으면 기본 다크)
- `scripts/make-brand.mjs`: popcorn lab 심볼·히어로 등고선·파비콘 생성 (`src/assets/*.svg`, `public/favicon.svg`). 결과 SVG를 직접 고치지 않는다
- `scripts/make-og.mjs`: `public/og.png` 생성 (Windows 맑은 고딕 사용, 다른 OS는 `FONT_REGULAR`·`FONT_BOLD` 지정). `site.md`의 이름·역할·한 줄 소개가 바뀌면 다시 실행
- `.github/workflows/deploy.yml`: main 브랜치 push 시 Pages 배포

## 배포 (사용자 승인 후에만)
1. `caramelpopcornKHU/caramelpopcornKHU.github.io` 레포 생성 (public)
2. 이 폴더를 push (`main`)
3. 레포 Settings → Pages → Source를 "GitHub Actions"로 지정
4. Actions 실행 결과 확인 후 https://caramelpopcornkhu.github.io 접속 확인
