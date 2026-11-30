# EST-16-Next

Next.js 수업 실습 저장소. 실습별 Next.js 프로젝트를 폴더 단위로 관리.

## 구성

| 폴더 | 내용 |
| --- | --- |
| `page-router/` | Pages Router 기반 사진 갤러리(VISTA) 실습 — 파일 기반 라우팅, 전역 레이아웃, SSG/SSR 데이터 페칭, 동적 라우트, `next/image` |

## 실습 상세

### page-router

Pages Router 구조로 만든 사진 갤러리 사이트 `VISTA`. [Picsum Photos](https://picsum.photos) API 사용.

**페이지 (`src/pages/`)**

- `_app.tsx` — 전역 CSS 로드, 모든 페이지를 `GlobalLayout`으로 감싸는 전역 레이아웃 설정
- `_document.tsx` — `<Html lang="ko-KR">` 등 HTML 문서 뼈대 커스터마이징
- `index.tsx` (`/`) — 메인 페이지, `next/head`로 페이지별 `<title>` 지정
- `photos/index.tsx` (`/photos`) — `getStaticProps`(SSG)로 사진 목록 빌드 시 1회 요청, `getServerSideProps`(SSR)와의 차이 비교 주석, `InferGetStaticPropsType`으로 props 타입 추론, `next/image`의 `sizes`·`loading`(eager/lazy) 최적화
- `photos/[id].tsx` (`/photos/:id`) — 동적 라우트 상세 페이지
  - `getStaticPaths`로 일부 경로(`40`, `41`, `42`)만 미리 생성 (Partial Static Generation)
  - `fallback` 옵션(`false` / `true` / `'blocking'`) 비교, `router.isFallback`으로 로딩 화면 처리
  - `getStaticProps`에서 데이터 없으면 `notFound: true` 반환 (`redirect` 예시 포함)
  - `og:image`·`og:title`·`og:description` 메타 태그, LCP 이미지 `preload`
- `search/index.tsx` (`/search`) — 검색 페이지 자리
- `login/index.tsx` (`/login`) — 로그인 페이지 자리
- `404.tsx` — 커스텀 404 페이지, 홈으로 돌아가는 `Link`
- `api/hello.ts` (`/api/hello`) — API Route 기본 예제

**컴포넌트 (`src/components/`)**

- `GlobalLayout.tsx` — 공통 `viewport`·`description` 메타, Header/main/Footer 레이아웃
- `Header.tsx` — `navItems` 기반 내비게이션, `useRouter().pathname`으로 현재 메뉴 활성화 표시
- `Footer.tsx` — 푸터

**유틸·타입 (`src/utils/`, `src/types/`)**

- `utils/photos.ts` — `fetchPhotos`(목록), `fetchPhotoById`(상세, 404 시 `null`) API 함수
- `utils/navigation.ts` — 내비게이션 메뉴 데이터
- `utils/tw.ts` — `clsx` + `tailwind-merge` 조합 클래스 유틸
- `types/photo.ts` — `Photo` 인터페이스

**설정**

- `next.config.ts` — `images.remotePatterns`로 `picsum.photos`·`fastly.picsum.photos` 원격 이미지 허용, Turbopack `root`·CSS 로더(`@tailwindcss/turbopack`) 설정, `reactStrictMode`
- `src/styles/globals.css` — Tailwind CSS v4 `@import`, `@theme inline` 색상 변수, 다크 모드 대응

## 실행 방법

```bash
cd page-router
npm install
npm run dev
```

## 기술

- Next.js 16.4.6 (Pages Router, Turbopack)
- React 19.3.0
- TypeScript 5
- Tailwind CSS 4.3.3
- clsx 2.1.1, tailwind-merge 3.7.1
- ESLint 9
