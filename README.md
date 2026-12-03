# EST-16-Next

Next.js 수업 실습 저장소. 실습별 Next.js 프로젝트를 폴더 단위로 관리.

## 구성

| 폴더 | 내용 |
| --- | --- |
| `page-router/` | Pages Router 기반 사진 갤러리(VISTA) 실습 — 파일 기반 라우팅, 전역·페이지별 레이아웃, SSG/SSR/ISR 데이터 페칭, On-demand ISR, 동적 라우트, `next/image`, GSAP 스크롤 애니메이션 |
| `app-router/` | App Router 기반 사진 갤러리(VISTA) 실습 — `layout.tsx` 루트 레이아웃, 라우트 그룹, Server Component 데이터 페칭, `metadata`·`generateMetadata`, Client Component(`'use client'`), Cache Components(`'use cache'`·`cacheLife`·`cacheTag`·`updateTag`), 동적 라우트·`generateStaticParams`, `loading.tsx` 스트리밍, Server Actions·`useActionState`·쿠키, TanStack Query, GSAP 스크롤 애니메이션 |

## 실습 상세

### page-router

Pages Router 구조로 만든 사진 갤러리 사이트 `VISTA`. [Picsum Photos](https://picsum.photos) API 사용.

**페이지 (`src/pages/`)**

- `_app.tsx` — 전역 CSS 로드, 모든 페이지를 `GlobalLayout`으로 감싸는 전역 레이아웃 설정, `NextPageWithLayout` 타입과 `Component.getLayout`으로 페이지별 레이아웃 적용
- `_document.tsx` — `<Html lang="ko-KR">` 등 HTML 문서 뼈대 커스터마이징
- `index.tsx` (`/`) — 메인 페이지
  - `getStaticProps` + `revalidate: 10`으로 ISR, `getRandomPhotos`로 랜덤 사진 목록 표시
  - `useGSAP` + `ScrollTrigger`로 사진 항목 스크롤 등장 애니메이션 (`scope`로 범위 한정)
  - `getLayout`으로 `SubLayout` 적용
- `photos/index.tsx` (`/photos`) — `getStaticProps`(SSG)로 사진 목록 빌드 시 1회 요청, `getServerSideProps`(SSR)와의 차이 비교 주석, `InferGetStaticPropsType`으로 props 타입 추론, `next/image`의 `sizes`·`loading`(eager/lazy) 최적화
- `photos/[id].tsx` (`/photos/:id`) — 동적 라우트 상세 페이지
  - `getStaticPaths`로 일부 경로(`40`, `41`, `42`)만 미리 생성 (Partial Static Generation)
  - `fallback` 옵션(`false` / `true` / `'blocking'`) 비교, `router.isFallback`으로 로딩 화면 처리
  - `getStaticProps`에서 데이터 없으면 `notFound: true` 반환 (`redirect` 예시 포함)
  - `og:image`·`og:title`·`og:description` 메타 태그, LCP 이미지 `preload`
- `search/index.tsx` (`/search?q=`) — 작가 이름 검색 페이지
  - `getServerSideProps`로 `query.q` 기반 서버 필터링 → `getStaticProps` + `revalidate: 600`(ISR) 방식으로 전환 (기존 코드 주석 보존)
  - `useSearchParams`로 `q` 읽고 클라이언트에서 `filter`로 결과 계산
  - `next/form`의 `<Form action="/search">`로 쿼리스트링 이동, `defaultValue`·`key`로 비제어 입력
  - 검색 결과 그리드, 상세 페이지(`/photos/:id`) 링크, `getLayout`으로 `SubLayout` 적용
- `admin/index.tsx` (`/admin`) — On-demand ISR 실습, 버튼 클릭 시 `/api/revalidate` POST 호출, `pending` 상태로 버튼 비활성화, 결과 메시지·시각 표시
- `login/index.tsx` (`/login`) — 로그인 페이지 자리
- `404.tsx` — 커스텀 404 페이지, 홈으로 돌아가는 `Link`
- `api/hello.ts` (`/api/hello`) — API Route 기본 예제
- `api/revalidate.ts` (`/api/revalidate`) — `res.revalidate("/")`로 메인 페이지 재생성, 성공/실패 유니언 타입 응답

**컴포넌트 (`src/components/`)**

- `GlobalLayout.tsx` — 공통 `viewport`·`description` 메타, Header/main/Footer 레이아웃, GSAP `ScrollSmoother`로 `#smooth-wrapper`/`#smooth-content` 부드러운 스크롤 적용
- `SubLayout.tsx` — 페이지별 레이아웃(`getLayout`)용 상단 배너 래퍼
- `Header.tsx` — `navItems` 기반 내비게이션, `useRouter().pathname` + `isActive` 함수로 하위 경로까지 현재 메뉴 활성화, `aria-current="page"` 지정
- `Footer.tsx` — 푸터

**유틸·타입 (`src/utils/`, `src/types/`)**

- `utils/photos.ts` — `fetchPhotos`(목록), `fetchPhotoById`(상세, 404 시 `null`), `getRandomPhotos`(랜덤 이미지 리다이렉트 URL 목록) API 함수
- `utils/navigation.ts` — 내비게이션 메뉴 데이터
- `utils/tw.ts` — `clsx` + `tailwind-merge` 조합 클래스 유틸
- `types/photo.ts` — `Photo` 인터페이스

**설정**

- `next.config.ts` — `images.remotePatterns`로 `picsum.photos`·`fastly.picsum.photos` 원격 이미지 허용, Turbopack `root`·CSS 로더(`@tailwindcss/turbopack`) 설정, `reactStrictMode`
- `src/styles/globals.css` — Tailwind CSS v4 `@import`, `@theme inline` 색상 변수, 다크 모드 대응, `ScrollSmoother`용 `#smooth-wrapper`·`#smooth-content` 스타일

### app-router

`page-router`의 VISTA 사이트를 App Router 구조로 옮기는 실습. [Picsum Photos](https://picsum.photos) API 사용.

**라우트 (`src/app/`)**

- `layout.tsx` — 루트 레이아웃, `<html lang="ko-KR">`, `metadata`(title·description) 정의, Header/main/Footer 공통 배치, `LayoutProps<"/">` 타입, 전체를 `SmoothScroll`로, `children`을 `QueryProvider`로 감쌈
- `(top-badge-layout)/` — 라우트 그룹(URL에 나타나지 않음), 상단 배지 레이아웃을 메인·검색 페이지에만 적용
  - `layout.tsx` — 그룹 공통 상단 배지 레이아웃
  - `page.tsx` (`/`) — 메인 페이지(기존 `app/page.tsx` 이동), `getRandomPhotos`로 랜덤 사진 표시, `<form action={refreshHomePhotos}>`로 Server Action 호출해 사진 즉시 갱신
  - `PhotoList.tsx` — `'use client'` 사진 목록, `useGSAP` + `ScrollTrigger`로 스크롤 등장 애니메이션, 이미지 `onLoad` 시 `ScrollTrigger.refresh()`
  - `search/page.tsx` (`/search?q=`) — `searchParams`(Promise)를 `await`해 작가 이름 서버 필터링, `<Suspense>`로 결과 스트리밍, `next/form`의 `<Form action="/search">`
  - `search/SearchForm.tsx` — `useState` 제어 입력 + `useRouter().push`로 검색 이동하는 Client Component 버전
- `photos/page.tsx` (`/photos`) — `async` Server Component에서 `fetchPhotos` 직접 호출, `next/image`의 `sizes`·`loading`(eager/lazy) 최적화, 사진별 `/photos/:id` 링크
- `photos/loading.tsx` — 사진 목록 그리드 모양 스켈레톤 UI (`animate-pulse`, `aria-busy`)
- `photos/[id]/page.tsx` (`/photos/:id`) — 동적 라우트 상세 페이지
  - `params`(Promise)를 `await`해 `id` 추출, 데이터 없으면 `notFound()`
  - `generateMetadata`로 작가명 기반 `title`·`openGraph` 동적 메타데이터
  - `generateStaticParams`로 `40`·`41`·`42` 경로 미리 생성
  - `next/image`의 `preload`·`sizes="100vw"`
- `photos/[id]/loading.tsx` — 상세 화면 모양 스켈레톤 UI
- `photos/query_page/page.tsx` (`/photos/query_page`) — `'use client'` 페이지에서 TanStack Query `useSuspenseQuery`로 사진 목록 조회, `queryKey`·`staleTime`·`refetchOnMount`·`refetchOnWindowFocus`·`refetchInterval`·`gcTime` 옵션 실습
- `photos/query_page/loading.tsx` — 쿼리 페이지 로딩 표시
- `providers/query-provider.tsx` — `useState` 지연 초기화로 `QueryClient` 생성, `QueryClientProvider` + `ReactQueryDevtools`
- `register/page.tsx` (`/register`) — 회원가입 페이지
- `register/SignUpForm.tsx` — `useActionState(createUser, null)`로 Server Action 결과 메시지·`isPending` 상태 처리
- `login/page.tsx` (`/login`) — 로그인 페이지, `/register` 회원가입 링크
- `not-found.tsx` — 커스텀 404 페이지, 홈으로 돌아가는 `Link`

**Server Actions (`src/actions/`)**

- `createUser.ts` — `'use server'` 회원가입 액션, `FormData` 검증, JSONPlaceholder로 POST, `cookies().set`으로 `access_token` 저장(`httpOnly`·`secure`·`sameSite`·`path`·`maxAge` 옵션 주석), 완료 후 `redirect('/login')`
- `refreshHomePhotos.ts` — `updateTag('home-photos')`로 메인 사진 캐시 즉시 무효화

**컴포넌트 (`src/components/`)**

- `Header.tsx` — Server Component로 전환, `<Suspense fallback={<NavList pathname="" />}>`로 `ActiveNavList` 감쌈
- `ActiveNavList.tsx` — `'use client'`, `next/navigation`의 `usePathname`으로 현재 경로를 읽어 `NavList`에 전달 (클라이언트 경계 최소화)
- `NavList.tsx` — `navItems` 기반 메뉴 렌더링, `isActive`로 하위 경로까지 활성화, `aria-current="page"` 지정
- `SmoothScroll.tsx` — `'use client'`, GSAP `ScrollSmoother`로 `#smooth-wrapper`/`#smooth-content` 부드러운 스크롤 (옵션별 주석)
- `Footer.tsx` — 푸터

**유틸·타입 (`src/utils/`, `src/types/`)**

- `utils/photos.ts` — `fetchPhotos`(목록), `fetchPhotoById`(상세, 404 시 `null`), `getRandomPhotos` API 함수
  - `fetchPhotoById`에 `'use cache'` + `cacheLife('days')`, `fetchPhotos`는 캐시 해제(주석 처리)
  - `getRandomPhotos`에 `'use cache'` + `cacheLife({ revalidate: 10 })` + `cacheTag('home-photos')`, `?random=${i}`로 요청마다 다른 이미지
  - cache / stream / block 렌더링 방식과 Pages Router(`getStaticProps`+`revalidate`, `getServerSideProps`) 대응 관계 주석, 서버 컴포넌트 fetch 요청 중복 제거 주석
- `utils/navigation.ts` — 내비게이션 메뉴 데이터
- `utils/tw.ts` — `clsx` + `tailwind-merge` 조합 클래스 유틸
- `types/photo.ts` — `Photo` 인터페이스

**설정**

- `next.config.ts` — `cacheComponents`·`partialPrefetching` 활성화, `experimental.agentFeedback`, Turbopack `root`·CSS 로더(`@tailwindcss/turbopack`) 설정, `images.remotePatterns`로 `picsum.photos`·`fastly.picsum.photos` 원격 이미지 허용
- `src/app/globals.css` — Tailwind CSS v4 `@import`, `@theme inline` 색상 변수, 다크 모드 대응

## 실행 방법

```bash
cd page-router   # 또는 cd app-router
npm install
npm run dev
```

## 기술

- Next.js 16.4.6 (Pages Router, App Router, Turbopack, Cache Components)
- React 19.3.0
- TypeScript 5
- Tailwind CSS 4.3.3
- clsx 2.1.1, tailwind-merge 3.7.1
- GSAP 3.15.1, @gsap/react 2.1.2
- TanStack Query 5.108.4, React Query Devtools 5.108.4 (`app-router`)
- ESLint 9
